import Parse from "./parse.js";
import { createDefaultRecordLists } from "./recordListServices.js";
import { addTestRecords } from "./recordServices.js";

// the user who is logged in, or null
export function currentUser() {
  return Parse.User.current();
}

export async function signUp(username, password, email) {
  const user = new Parse.User();
  user.set("username", username);
  user.set("password", password); // Parse hashes this server-side
  if (email) user.set("email", email);
  await user.signUp();

  // Create the two default recordLists: Collection and Want List
  const [collection, wantList] = await createDefaultRecordLists();

  // others must be able to find me by username, to share with me
  const acl = new Parse.ACL(user);
  acl.setPublicReadAccess(true);
  user.setACL(acl);
  // store the default list ids on the user, so getDefaultListIds needs no query
  user.set("collection_list_id", collection.get("list_id"));
  user.set("wantlist_list_id", wantList.get("list_id"));
  await user.save();

  await addTestRecords(collection);

  return user;
}

export async function logIn(username, password) {
  return Parse.User.logIn(username, password);
}

export async function logOut() {
  await Parse.User.logOut();
}
