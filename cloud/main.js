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

Parse.Cloud.define();
