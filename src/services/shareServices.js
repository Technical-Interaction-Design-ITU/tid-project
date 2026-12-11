import Parse from "./parse.js";

// Sharing lists (collection, wantList or crate) with other users, view only.
// All of it runs in Cloud Code (cloud/main.js): lists and records are
// owner-only, so only the server can read them for the person they're shared with.

// Share one of my lists with a user, by their username
// Returns { userId, username }
export const shareList = (listId, username) =>
  Parse.Cloud.run("shareList", { listId, username });

// Stop sharing one of my lists with a user
// (or, with my own userId, leave a list someone shared with me)
export const unshareList = (listId, userId) =>
  Parse.Cloud.run("unshareList", { listId, userId });

// Remove a list someone shared with me from my view. Only my share is deleted,
// the list itself stays in the owner's account
export const leaveSharedList = (listId) =>
  unshareList(listId, Parse.User.current().id);

// Who each of my lists is shared with: { [listId]: [{ userId, username }] }
export const getMyShares = () => Parse.Cloud.run("getMyShares");

// Who one of my lists is shared with: [{ userId, username }]
// (getMyShares for just this list)
export const getListShares = async (listId) =>
  (await Parse.Cloud.run("getMyShares", { listId }))[listId] ?? [];

// All lists shared with me, for the home page:
// [{ listId, name, ownerUsername, count }]
export const getSharedWithMe = () => Parse.Cloud.run("getSharedWithMe");

// One list shared with me, with its records (Record objects, like getRecordsInList):
// { listId, name, ownerUsername, records }
export const getSharedList = (listId) =>
  Parse.Cloud.run("getSharedList", { listId });

// Title for a shared list, e.g. "anna's Collection" or "anna's Summer crate"
export const sharedListTitle = (list) =>
  `${list.ownerUsername}'s ${list.name}`;
