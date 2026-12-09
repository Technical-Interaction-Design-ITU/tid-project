import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";
import ListCard from "../ListCard.jsx";

// The overview shown on the collection page: two list cards, then the user's crates.
// All data and handlers come in as props - this component only draws.
// counts: { collection, wantlist, crates; missing counts show no badge
// crates: null while loading (shows a spinner)
export default function HomeView({
  crates,
  counts = {},
  onOpenCollection,
  onOpenWantlist,
  onOpenCrate,
  onNewCrate,
  onDeleteCrate,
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
          count={counts.crates?.[crate.id]}
          onClick={() => onOpenCrate(crate)}
          menuItems={[
            {
              icon: <DeleteRoundedIcon />,
              label: "Delete crate",
              color: "error",
              onClick: () => onDeleteCrate(crate),
            },
          ]}
        />
      ))}
    </Stack>
  );
}
