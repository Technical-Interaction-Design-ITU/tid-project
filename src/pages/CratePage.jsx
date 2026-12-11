import Alert from "@mui/material/Alert";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import ShareRoundedIcon from "@mui/icons-material/ShareRounded";
import TopBar from "../components/navigation/TopBar.jsx";
import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import RecordList from "../components/records/RecordList.jsx";
import ShareDialog from "../components/dialogs/ShareDialog.jsx";
import { useToast } from "../hooks/useToast.js";
import {
  getCrate,
  removeFromRecordList,
} from "../services/recordListServices.js";
import { getSharedList, sharedListTitle } from "../services/shareServices.js";

// One crate, at /crates/:listId (my own crate: records can be removed, crate can be shared)
// shared: a list someone shared with me, at /shared/:listId (a crate, collection or
// wantList). View only: the list can't be changed, but each record can be
// searched for on the add record page, to add it to my own lists.
export default function CratePage({ shared = false }) {
  const { listId } = useParams();
  const navigate = useNavigate();
  const showToast = useToast();
  const [title, setTitle] = useState(null); // the crate's name, null while loading
  const [error, setError] = useState(null);
  const [shareOpen, setShareOpen] = useState(false);

  // my own crate: load its name (RecordList loads the records itself from listId)
  useEffect(() => {
    if (shared) return; // a shared list's name comes with its records, see below
    let cancelled = false;
    getCrate(listId)
      .then((crate) => {
        if (!cancelled) setTitle(crate.get("list_name"));
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      });
    return () => {
      cancelled = true;
    };
  }, [listId, shared]);

  // shared list: one call gives the name and the records (RecordList shows any error).
  // useCallback, so RecordList doesn't load again on every render
  const loadSharedRecords = useCallback(async (id) => {
    const list = await getSharedList(id);
    setTitle(sharedListTitle(list));
    return list.records;
  }, []);

  // remove a record from this crate only (stays in the collection)
  async function handleRemove(id, record) {
    await removeFromRecordList(id, listId);
    showToast(`Removed "${record.albumtitle}" from "${title}"`);
  }

  // open the add record page straight on this album's preview (add to collection /
  // want list). The record has the Discogs id, so no search is needed; the search
  // box is filled in too, in case the user wants another version.
  function handleSearch(id, record) {
    const q = `${record.artist ?? ""} ${record.albumtitle ?? ""}`.trim();
    // same shape as a SearchBox result
    const album = record.releaseCode && {
      id: record.releaseCode,
      title: record.albumtitle,
      artist: record.artist,
      year: record.year,
      cover: record.cover_url ?? record.cover?.url?.(),
    };
    navigate(`/add?q=${encodeURIComponent(q)}`, { state: { album } });
  }

  return (
    <>
      <TopBar
        title={title ?? "Crate"}
        back
        action={
          !shared &&
          title && (
            <IconButton
              aria-label={`Share ${title}`}
              onClick={() => setShareOpen(true)}
            >
              <ShareRoundedIcon />
            </IconButton>
          )
        }
      />
      <Stack spacing={2}>
        {error ? (
          <Alert severity="error">Could not load crate: {error}</Alert>
        ) : shared ? (
          <RecordList
            listId={listId}
            loadRecords={loadSharedRecords}
            onSearch={handleSearch}
          />
        ) : (
          <RecordList listId={listId} onRemove={handleRemove} />
        )}
      </Stack>
      {!shared && (
        <ShareDialog
          listId={shareOpen ? listId : null}
          listName={title}
          onClose={() => setShareOpen(false)}
        />
      )}
    </>
  );
}
