import Parse from "./parse.js";
import { addToRecordList, getDefaultListIds } from "./recordListServices.js";

const Record = Parse.Object.extend("Record");

// Create a new Record and link it to a recordList via Stored_in
// recordData: { releaseCode, title, artistName, releaseYear?, cover? }
// recordList can be collection or wantList
// Note: cover URL will be automatically fetched and uploaded by beforeSave hook in cloud/main.js
export const newRecord = async (recordData, recordList) => {
  const user = Parse.User.current();
  if (!user) throw new Error("Must be logged in to create a record");
  const acl = new Parse.ACL(user);

  // (new records always start in the collection or the want list, never a crate)
  const type = recordList?.get("type");
  if (type !== "collection" && type !== "wantList") {
    throw new Error(
      `New records must go in a collection or wantList, got "${type}"`,
    );
  }

  // Create the new record object
  const record = new Record();
  record.set("release_code", String(recordData.releaseCode));
  record.set("title", recordData.title);
  record.set("artist_name", recordData.artistName);
  record.set("release_year", recordData.releaseYear);
  record.setACL(acl);
  // Store cover URL - beforeSave hook will fetch and upload it as Parse.File
  if (recordData.cover) {
    record.set("cover_url", recordData.cover);
  }
  await record.save();

  // add it to recordList
  try {
    await addToRecordList(record.id, recordList.get("list_id"));
  } catch (err) {
    // Delete record if not in a list
    await record.destroy();
    throw err;
  }
  return record;
};

// Which of my default lists already has this album: "collection", "want list" or null.
// releaseCode: the Discogs id (a search result's id). Only finds my own records,
// since Record rows are owner-only.
export const findInDefaultLists = async (releaseCode) => {
  if (!releaseCode) return null;
  const [{ collectionId, wantListId }, mine] = await Promise.all([
    getDefaultListIds(),
    new Parse.Query(Record).equalTo("release_code", String(releaseCode)).find(),
  ]);
  if (mine.length === 0) return null;
  const link = await new Parse.Query("Stored_in")
    .containedIn(
      "record_id",
      mine.map((r) => r.id),
    )
    .containedIn("record_list_id", [collectionId, wantListId])
    .first();
  if (!link) return null;
  return link.get("record_list_id") === collectionId ? "collection" : "want list";
};
