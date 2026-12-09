import Alert from "@mui/material/Alert";
import IconButton from "@mui/material/IconButton";
import ShareRoundedIcon from "@mui/icons-material/ShareRounded";
import Stack from "@mui/material/Stack";
import TopBar from "../components/TopBar.jsx";
import { useEffect, useState } from "react";
import RecordList from "../components/records/RecordList.jsx";
import { useToast } from "../hooks/useToast.js";
import AddToCrateDialog from "../components/crates/AddToCrateDialog.jsx";
import ShareDialog from "../components/dialogs/ShareDialog.jsx";
import {
  getDefaultListIds,
  moveToRecordList,
  deleteRecordFromLists,
} from "../services/recordListServices.js";

const titles = {
  collection: "My Collection",
  wantlist: "My Wantlist",
};

// The collection (/collection) or the wantlist (/wantlist), picked by `kind`.
// collection: records can be added to a crate
// wantlist: records can be moved to the collection
// both: records can be deleted from all lists
export default function ListPage({ kind }) {
  const showToast = useToast();
  // both list ids are loaded, because moving a record needs both
  // ({ collectionId, wantListId }, null until loaded)
  const [listIds, setListIds] = useState(null);
  const [listError, setListError] = useState(null);
  const [recordForCrate, setRecordForCrate] = useState(null); // record id while AddToCrateDialog is open
  const [shareOpen, setShareOpen] = useState(false);

  useEffect(() => {
    getDefaultListIds()
      .then(setListIds)
      .catch((err) => setListError(err.message));
  }, []);

  const currentListId =
    kind === "wantlist" ? listIds?.wantListId : listIds?.collectionId;

  // move a record from the wantList to the collection
  // (RecordList removes it from the screen once this resolves)
  async function handleAddToCollection(id, record) {
    await moveToRecordList(id, listIds.wantListId, listIds.collectionId);
    showToast(`Moved "${record.albumtitle}" to your collection`);
  }

  // delete a record from the collection / wantList AND all crates
  // (asked for confirmation in RecordList's ConfirmDialog; the Record row itself is kept)
  async function handleDelete(id, record) {
    const deletedLinks = await deleteRecordFromLists(id);
    const crateCount = deletedLinks.length - 1; // all links except the collection/wantList one
    const fromCrates =
      crateCount > 0
        ? ` and ${crateCount} ${crateCount === 1 ? "crate" : "crates"}`
        : "";
    showToast(`Deleted "${record.albumtitle}" from your ${kind}${fromCrates}`);
  }

  return (
    <>
      <TopBar
        title={titles[kind]}
        back
        action={
          currentListId && (
            <IconButton
              aria-label={`Share ${titles[kind]}`}
              onClick={() => setShareOpen(true)}
            >
              <ShareRoundedIcon />
            </IconButton>
          )
        }
      />
      <Stack spacing={2}>
        {listError ? (
          <Alert severity="error">Could not load list: {listError}</Alert>
        ) : (
          <RecordList
            listId={currentListId}
            onAddToCollection={
              kind === "wantlist" ? handleAddToCollection : undefined
            }
            onAddToCrate={kind === "collection" ? setRecordForCrate : undefined}
            onDelete={handleDelete}
          />
        )}
        <AddToCrateDialog
          recordId={recordForCrate}
          onClose={() => setRecordForCrate(null)}
          onAdded={(crate) => {
            showToast(`Added to "${crate.get("list_name")}"`);
            setRecordForCrate(null);
          }}
        />
        <ShareDialog
          listId={shareOpen ? currentListId : null}
          listName={titles[kind]}
          onClose={() => setShareOpen(false)}
        />
      </Stack>
    </>
  );
}
