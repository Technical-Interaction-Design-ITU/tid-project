import Parse from "./parse.js";

// Calls the searchAlbums Cloud Function (cloud/main.js) so the Discogs token stays server-side.
// Returns [{ id, artist, title, year, thumb, cover, ... }]
export const searchAlbums = async (query) => {
  return await Parse.Cloud.run("searchAlbums", { q: query });
};