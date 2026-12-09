// Parse Cloud Functions for tid-project (CommonJS on Back4App; Parse is a global there)
/* global Parse, require */
const { searchAlbums, getCover } = require("./discogs.cjs");

// Album search. DISCOGS_TOKEN is set in Back4App: Server Settings -> Environment Variables.
// Frontend: Parse.Cloud.run("searchAlbums", { q })
Parse.Cloud.define("searchAlbums", async (request) =>
  searchAlbums(String(request.params.q ?? "")),
);

// Better cover for a search result. Frontend: Parse.Cloud.run("getCover", { id, cover })
Parse.Cloud.define("getCover", async (request) => {
  const { id, cover } = request.params;
  if (!/^\d+$/.test(String(id)))
    throw new Parse.Error(
      Parse.Error.INVALID_QUERY,
      "id must be a Discogs master id",
    );
  return getCover({ id, cover: cover || null });
});

// beforeSave hook: when a Record is created, find the best cover and store it as a Parse.File in `cover`.
// getCover tries MusicBrainz / Cover Art Archive first and falls back to `cover_url` (the Discogs image).
// The client only sets `cover_url`; RecordCard shows `cover` and uses `cover_url` when it's missing.
Parse.Cloud.beforeSave("Record", async (request) => {
  const record = request.object;
  if (request.original || record.get("cover")) return; // only new records without a cover file

  const releaseCode = String(record.get("release_code") ?? "");
  const discogsUrl = record.get("cover_url") || null;
  try {
    const coverUrl = /^\d+$/.test(releaseCode)
      ? await getCover({ id: releaseCode, cover: discogsUrl })
      : discogsUrl;
    if (!coverUrl) return;

    // fetch server-side (no CORS issues)
    const response = await fetch(coverUrl);
    if (!response.ok)
      throw new Error(`Failed to fetch image: ${response.status}`);
    const data = Array.from(new Uint8Array(await response.arrayBuffer()));

    const coverFile = new Parse.File("cover.jpg", data);
    await coverFile.save();
    record.set("cover", coverFile);
  } catch (error) {
    // Don't throw - save the record anyway, RecordCard falls back to cover_url
    console.error("beforeSave: Could not fetch and upload cover:", error);
  }
});

// ---------------------------------------------------------------------------
// Sharing: a user shares one of their lists (collection, wantList or crate)
// with another user, view only.
//
// Shared_list row: { list_id, owner_id, shared_with_id }
//   list_id: the Record_List's list_id (each list, crates included, has its own)
//   owner_id / shared_with_id: _User objectIds
//
// Lists, Stored_in rows and records are owner-only (ACL), so the person a list
// is shared with can't query them. These functions check the Shared_list row
// and then read with the master key. Shared_list rows are master-key only:
// written only here (beforeSave below), so nobody can share someone else's list
// with themselves, and read only here (empty ACL).
// ---------------------------------------------------------------------------
const SHARE = "Shared_list";
const master = { useMasterKey: true };

const notFound = () =>
  new Parse.Error(Parse.Error.OBJECT_NOT_FOUND, "List not found");

function requireUser(request) {
  if (!request.user)
    throw new Parse.Error(Parse.Error.INVALID_SESSION_TOKEN, "Must be logged in");
  return request.user;
}

const findList = (listId) =>
  new Parse.Query("Record_List")
    .equalTo("list_id", String(listId ?? ""))
    .first(master);

// one of the user's own lists, or an error
async function findOwnList(user, listId) {
  const list = await findList(listId);
  if (!list || list.get("user_id") !== user.id) throw notFound();
  return list;
}

// a list someone shared with the user, or an error
async function findSharedList(user, listId) {
  const list = await findList(listId);
  if (!list) throw notFound();
  const share = await new Parse.Query(SHARE)
    .equalTo("list_id", list.get("list_id"))
    .equalTo("shared_with_id", user.id)
    .first(master);
  if (!share) throw notFound(); // same error, so list ids can't be probed
  return list;
}

// { [userId]: username } for the given user ids
async function usernames(userIds) {
  if (userIds.length === 0) return {};
  const users = await new Parse.Query(Parse.User)
    .containedIn("objectId", userIds)
    .limit(1000)
    .find(master);
  return Object.fromEntries(users.map((u) => [u.id, u.get("username")]));
}

// Share one of my lists with a user, by their username.
// Frontend: Parse.Cloud.run("shareList", { listId, username })
// Returns { userId, username } of the person it is now shared with
Parse.Cloud.define("shareList", async (request) => {
  const user = requireUser(request);
  const list = await findOwnList(user, request.params.listId);
  const username = String(request.params.username ?? "").trim();
  if (!username)
    throw new Parse.Error(Parse.Error.VALIDATION_ERROR, "Enter a username");

  const recipient = await new Parse.Query(Parse.User)
    .equalTo("username", username)
    .first(master);
  if (!recipient)
    throw new Parse.Error(
      Parse.Error.OBJECT_NOT_FOUND,
      `No user called "${username}"`,
    );
  if (recipient.id === user.id)
    throw new Parse.Error(
      Parse.Error.VALIDATION_ERROR,
      "You can't share a list with yourself",
    );

  const existing = await new Parse.Query(SHARE)
    .equalTo("list_id", list.get("list_id"))
    .equalTo("shared_with_id", recipient.id)
    .first(master);
  if (existing)
    throw new Parse.Error(
      Parse.Error.DUPLICATE_VALUE,
      `Already shared with ${recipient.get("username")}`,
    );

  const share = new Parse.Object(SHARE);
  share.set("list_id", list.get("list_id"));
  share.set("owner_id", user.id);
  share.set("shared_with_id", recipient.id);
  share.setACL(new Parse.ACL()); // master key only, see the top of this section
  await share.save(null, master);

  return { userId: recipient.id, username: recipient.get("username") };
});

// Stop sharing a list with a user. The owner can remove anyone; the person
// it is shared with can remove themselves (leave the shared list).
// Frontend: Parse.Cloud.run("unshareList", { listId, userId })
Parse.Cloud.define("unshareList", async (request) => {
  const user = requireUser(request);
  const { listId, userId } = request.params;
  if (userId !== user.id) await findOwnList(user, listId);

  const share = await new Parse.Query(SHARE)
    .equalTo("list_id", String(listId ?? ""))
    .equalTo("shared_with_id", String(userId ?? ""))
    .first(master);
  if (share) await share.destroy(master);
  return true;
});

// Who my lists are shared with: all of them (home page), or one (share dialog).
// Frontend: Parse.Cloud.run("getMyShares", { listId? })
// Returns { [listId]: [{ userId, username }] }, lists shared with no one are left out
Parse.Cloud.define("getMyShares", async (request) => {
  const user = requireUser(request);
  const query = new Parse.Query(SHARE).equalTo("owner_id", user.id);
  if (request.params.listId)
    query.equalTo("list_id", String(request.params.listId));
  const shares = await query
    .ascending("createdAt")
    .limit(1000)
    .find(master);
  const names = await usernames([
    ...new Set(shares.map((s) => s.get("shared_with_id"))),
  ]);
  const byList = {};
  for (const share of shares) {
    const username = names[share.get("shared_with_id")];
    if (!username) continue; // deleted user
    const listId = share.get("list_id");
    if (!byList[listId]) byList[listId] = [];
    byList[listId].push({ userId: share.get("shared_with_id"), username });
  }
  return byList;
});

// list info sent to the person a list is shared with
const toSharedList = (list, ownerUsername) => ({
  listId: list.get("list_id"),
  name: list.get("list_name"),
  ownerUsername,
});

// All lists shared with me, with their record counts (for the home page).
// Frontend: Parse.Cloud.run("getSharedWithMe")
// Returns [{ listId, name, ownerUsername, count }]
Parse.Cloud.define("getSharedWithMe", async (request) => {
  const user = requireUser(request);
  const shares = await new Parse.Query(SHARE)
    .equalTo("shared_with_id", user.id)
    .ascending("createdAt")
    .limit(1000)
    .find(master);
  if (shares.length === 0) return [];

  const lists = await new Parse.Query("Record_List")
    .containedIn("list_id", shares.map((s) => s.get("list_id")))
    .limit(1000)
    .find(master);
  const byListId = Object.fromEntries(lists.map((l) => [l.get("list_id"), l]));
  const names = await usernames([...new Set(lists.map((l) => l.get("user_id")))]);

  // keep the order the lists were shared in; skip lists that no longer exist
  const shared = shares
    .map((s) => byListId[s.get("list_id")])
    .filter(Boolean);
  const counts = await Promise.all(
    shared.map((list) =>
      new Parse.Query("Stored_in")
        .equalTo("record_list_id", list.get("list_id"))
        .count(master),
    ),
  );
  return shared.map((list, i) => ({
    ...toSharedList(list, names[list.get("user_id")]),
    count: counts[i],
  }));
});

// One list shared with me, with its records, for the shared list page
// (one call: the access check runs once).
// Frontend: Parse.Cloud.run("getSharedList", { listId })
// Returns { listId, name, ownerUsername, records: [Record] }
Parse.Cloud.define("getSharedList", async (request) => {
  const user = requireUser(request);
  const list = await findSharedList(user, request.params.listId);
  const [names, links] = await Promise.all([
    usernames([list.get("user_id")]),
    new Parse.Query("Stored_in")
      .equalTo("record_list_id", list.get("list_id"))
      .limit(1000)
      .find(master),
  ]);
  const recordIds = links.map((link) => link.get("record_id"));
  const records =
    recordIds.length === 0
      ? []
      : await new Parse.Query("Record")
          .containedIn("objectId", recordIds)
          .limit(1000)
          .find(master);
  return { ...toSharedList(list, names[list.get("user_id")]), records };
});

// Shared_list rows are only written by the functions above (with the master key)
Parse.Cloud.beforeSave(SHARE, (request) => {
  if (!request.master)
    throw new Parse.Error(
      Parse.Error.OPERATION_FORBIDDEN,
      "Use the shareList cloud function",
    );
});

// When a list (e.g. a crate) is deleted, it is no longer shared with anyone
Parse.Cloud.afterDelete("Record_List", async (request) => {
  const shares = await new Parse.Query(SHARE)
    .equalTo("list_id", request.object.get("list_id"))
    .limit(1000)
    .find(master);
  await Parse.Object.destroyAll(shares, master);
});
