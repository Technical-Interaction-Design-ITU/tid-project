import Stack from "@mui/material/Stack";
import TopBar from "../components/navigation/TopBar.jsx";
import HomeView from "../components/home/HomeView.jsx";
import ConfirmDialog from "../components/dialogs/ConfirmDialog.jsx";
import ShareDialog from "../components/dialogs/ShareDialog.jsx";
import { useAuth } from "../hooks/useAuth.js";
import { useToast } from "../hooks/useToast.js";
import {
  getCrates,
  countRecordsInList,
  deleteCrate,
} from "../services/recordListServices.js";
import {
  getSharedWithMe,
  getMyShares,
  leaveSharedList,
  sharedListTitle,
} from "../services/shareServices.js";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

// The overview at "/": links to the collection and wantlist, and the user's crates.
// The lists themselves are separate pages (ListPage, CratePage).
function HomePage() {
  const navigate = useNavigate();
  const showToast = useToast();
  const { listIds } = useAuth();
  const [crates, setCrates] = useState(null); // null = still loading
  // lists others shared with me (null = still loading)
  const [sharedLists, setSharedLists] = useState(null);
  // who my lists are shared with: { [listId]: [{ userId, username }] }
  const [sharesByList, setSharesByList] = useState({});
  // crate for the ShareDialog, null when closed
  const [crateToShare, setCrateToShare] = useState(null);
  // shared list for the "Remove from my view" ConfirmDialog (kept after closing,
  // like crateToDelete; leaveOpen opens/closes it)
  const [listToLeave, setListToLeave] = useState(null);
  const [leaveOpen, setLeaveOpen] = useState(false);
  // record count per list: { collection, wantlist, crates: { [crate.id]: count } }.
  // Empty until loaded; the cards show no count badge until then.
  const [counts, setCounts] = useState({});
  // crate for the delete ConfirmDialog. Kept after closing, so the title
  // doesn't flash "undefined" during the fade-out; crateDeleteOpen opens/closes it.
  const [crateToDelete, setCrateToDelete] = useState(null);
  const [crateDeleteOpen, setCrateDeleteOpen] = useState(false);

  // load the user's crates, then the record counts of all lists
  // (runs again each time we come back to this page)
  useEffect(() => {
    if (!listIds) return; // only null for a moment for older users (see AuthProvider)
    getCrates()
      .then(async (result) => {
        setCrates(result); // show the crates right away, counts follow
        const [collectionCount, wantlistCount, ...crateCounts] =
          await Promise.all(
            [
              listIds.collectionId,
              listIds.wantListId,
              ...result.map((crate) => crate.get("list_id")),
            ].map(countRecordsInList),
          );
        setCounts({
          collection: collectionCount,
          wantlist: wantlistCount,
          crates: Object.fromEntries(
            result.map((crate, i) => [crate.id, crateCounts[i]]),
          ),
        });
      })
      .catch((err) => {
        console.error(err);
        setCrates((prev) => prev ?? []); // stop the spinner if loading the crates failed
      });
  }, [listIds]);

  // load the lists other users shared with me (they come with their counts)
  useEffect(() => {
    getSharedWithMe()
      .then(setSharedLists)
      .catch((err) => {
        console.error("Could not load shared lists:", err);
        setSharedLists([]); // show the "nothing shared" text instead
      });
    getMyShares()
      .then(setSharesByList)
      .catch((err) => console.error("Could not load my shares:", err));
  }, []);

  // the ShareDialog changed who a crate is shared with
  function handleSharesChange(listId, shares) {
    setSharesByList((prev) => ({ ...prev, [listId]: shares }));
  }

  function askLeaveSharedList(list) {
    setListToLeave(list);
    setLeaveOpen(true);
  }

  // called by ConfirmDialog; only my share is removed, the crate stays with its owner
  async function confirmLeaveSharedList() {
    await leaveSharedList(listToLeave.listId);
    setSharedLists((prev) =>
      prev.filter((l) => l.listId !== listToLeave.listId),
    );
    setLeaveOpen(false);
    showToast(`Removed "${sharedListTitle(listToLeave)}" from your view`);
  }

  // open the delete ConfirmDialog for a crate (from its ⋮ menu)
  function askDeleteCrate(crate) {
    setCrateToDelete(crate);
    setCrateDeleteOpen(true);
  }

  // dialog text, gets the record count from countRecordsInList
  function deleteCrateMessage(count) {
    if (count === 0) return "This can't be undone. The crate is empty.";
    const records = count === 1 ? "record" : "records";
    const stay = count === 1 ? "stays" : "stay";
    return `This can't be undone. The ${count} ${records} in it ${stay} in your collection.`;
  }

  // called by ConfirmDialog; errors are shown in the dialog
  async function confirmDeleteCrate() {
    await deleteCrate(crateToDelete.get("list_id"));
    setCrates((prev) => prev.filter((c) => c.id !== crateToDelete.id));
    setCrateDeleteOpen(false);
    showToast(`Deleted crate "${crateToDelete.get("list_name")}"`);
  }

  return (
    <>
      <TopBar title="Home" />
      <Stack spacing={2}>
        <HomeView
          crates={crates}
          sharedLists={sharedLists}
          sharesByList={sharesByList}
          counts={counts}
          onOpenCollection={() => navigate("/collection")}
          onOpenWantlist={() => navigate("/wantlist")}
          onOpenCrate={(crate) => navigate(`/crates/${crate.get("list_id")}`)}
          onOpenSharedList={(list) => navigate(`/shared/${list.listId}`)}
          onNewCrate={() => navigate("/new-crate")}
          onShareCrate={setCrateToShare}
          onDeleteCrate={askDeleteCrate}
          onLeaveSharedList={askLeaveSharedList}
        />
        <ShareDialog
          listId={crateToShare?.get("list_id") ?? null}
          listName={crateToShare?.get("list_name")}
          onClose={() => setCrateToShare(null)}
          onSharesChange={handleSharesChange}
        />
        <ConfirmDialog
          openKey={leaveOpen ? listToLeave.listId : null}
          title={`Remove "${listToLeave && sharedListTitle(listToLeave)}"?`}
          message={() =>
            `It's only removed from your home page, ${listToLeave?.ownerUsername} keeps it. You'll only see it again if they share it with you again.`
          }
          confirmLabel="Remove"
          onCancel={() => setLeaveOpen(false)}
          onConfirm={confirmLeaveSharedList}
        />
        <ConfirmDialog
          openKey={crateDeleteOpen ? crateToDelete.id : null}
          title={`Delete crate "${crateToDelete?.get("list_name")}"?`}
          load={() => countRecordsInList(crateToDelete.get("list_id"))}
          message={deleteCrateMessage}
          onCancel={() => setCrateDeleteOpen(false)}
          onConfirm={confirmDeleteCrate}
        />
      </Stack>
    </>
  );
}

export default HomePage;
