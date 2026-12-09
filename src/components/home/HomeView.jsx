import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";
import ShareRoundedIcon from "@mui/icons-material/ShareRounded";
import VisibilityOffRoundedIcon from "@mui/icons-material/VisibilityOffRounded";
import ListCard from "./ListCard.jsx";
import { sharedListTitle } from "../../services/shareServices.js";

// The overview shown on the collection page: two list cards, then the user's crates.
// All data and handlers come in as props - this component only draws.
// counts: { collection, wantlist, crates; missing counts show no badge
// crates: null while loading (shows a spinner)
// sharesByList: { [listId]: [{ username }] }, who my crates are shared with
//   (shown as "Shared with ..." under the crate's title)
// sharedLists: lists other users shared with me (from getSharedWithMe), view only,
//   so their menu only has "Remove from my view", never delete.
//   null while loading (no text yet); empty: a short text says nothing is shared yet.
// "Shared with anna, bob", or nothing when the crate isn't shared
const sharedWithText = (shares) =>
  shares?.length
    ? `Shared with ${shares.map((s) => s.username).join(", ")}`
    : undefined;

export default function HomeView({
  crates,
  sharedLists,
  sharesByList = {},
  counts = {},
  onOpenCollection,
  onOpenWantlist,
  onOpenCrate,
  onOpenSharedList,
  onNewCrate,
  onShareCrate,
  onDeleteCrate,
  onLeaveSharedList,
}) {
  return (
    <Stack spacing={2}>
      <Stack direction="row" spacing={2}>
        <ListCard
          variant="defaultLists"
          title="My collection"
          count={counts.collection}
          onClick={onOpenCollection}
          sx={{ flex: 1 }}
        />
        <ListCard
          variant="defaultLists"
          title="Want list"
          count={counts.wantlist}
          onClick={onOpenWantlist}
          sx={{ flex: 1 }}
        />
      </Stack>

      <Typography variant="subtitle1" color="text.secondary">
        Crates
      </Typography>

      <Button
        variant="dashed"
        startIcon={<AddRoundedIcon />}
        onClick={onNewCrate}
      >
        New crate
      </Button>

      {crates === null && (
        <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
          <CircularProgress aria-label="Loading crates" />
        </Box>
      )}

      {crates?.map((crate) => (
        <ListCard
          key={crate.id}
          variant="crate"
          title={crate.get("list_name")}
          subtitle={sharedWithText(sharesByList[crate.get("list_id")])}
          count={counts.crates?.[crate.id]}
          onClick={() => onOpenCrate(crate)}
          menuItems={[
            {
              icon: <ShareRoundedIcon />,
              label: "Share crate",
              onClick: () => onShareCrate(crate),
            },
            {
              icon: <DeleteRoundedIcon />,
              label: "Delete crate",
              color: "error",
              onClick: () => onDeleteCrate(crate),
            },
          ]}
        />
      ))}

      <Typography variant="subtitle1" color="text.secondary">
        Shared crates
      </Typography>

      {sharedLists?.length === 0 && (
        <Typography variant="body2" color="text.secondary">
          No one has shared a crate with you yet. When someone does, it shows
          up here.
        </Typography>
      )}

      {sharedLists?.map((list) => (
        <ListCard
          key={list.listId}
          variant="crate"
          title={sharedListTitle(list)}
          count={list.count}
          onClick={() => onOpenSharedList(list)}
          menuItems={[
            {
              icon: <VisibilityOffRoundedIcon />,
              label: "Remove from my view",
              onClick: () => onLeaveSharedList(list),
            },
          ]}
        />
      ))}
    </Stack>
  );
}
