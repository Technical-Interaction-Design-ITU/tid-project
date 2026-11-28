import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import AlbumRoundedIcon from "@mui/icons-material/AlbumRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import PlaylistAddRoundedIcon from "@mui/icons-material/PlaylistAddRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";
import RemoveCircleOutlineRoundedIcon from "@mui/icons-material/RemoveCircleOutlineRounded";
import OptionsMenu from "./OptionsMenu.jsx";

const COVER = 88; // px

// All actions are optional and shown as items in a "⋮" menu (no actions = no menu, e.g. AddRecordPage preview).
// onAddToCollection: Wantlist view, moves the record to the collection
// onAddToCrate: Collection view, opens AddToCrateDialog
// onDelete: Wantlist / Collection view, deletes from all the user's lists (asks first)
// onRemove: Crate view, removes from this crate only
function RecordCard({ record, onAddToCollection, onAddToCrate, onDelete, onRemove }) {
  const menuItems = [];
  if (onAddToCollection)
    menuItems.push({
      icon: <AddRoundedIcon />,
      label: "Add to collection",
      onClick: () => onAddToCollection(record.id),
    });
  if (onAddToCrate)
    menuItems.push({
      icon: <PlaylistAddRoundedIcon />,
      label: "Add to crate",
      onClick: () => onAddToCrate(record.id),
    });
  if (onDelete)
    menuItems.push({
      icon: <DeleteRoundedIcon />,
      label: "Delete",
      color: "error",
      onClick: () => onDelete(record.id),
    });
  if (onRemove)
    menuItems.push({
      icon: <RemoveCircleOutlineRoundedIcon />,
      label: "Remove",
      color: "error",
      onClick: () => onRemove(record.id),
    });

  // Try cover first (Parse.File), fall back to cover_url (Discogs URL)
  let coverUrl = null;

  if (typeof record.cover === "string") {
    coverUrl = record.cover;
  } else if (record.cover?.url) {
    coverUrl = record.cover.url();
  } else if (record.cover_url) {
    // Fallback to the Discogs URL if cover file isn't set
    coverUrl = record.cover_url;
  }

  return (
    <Box
      component="li"
      sx={{
        position: "relative", // so the ⋮ button can sit in the top-right corner
        display: "flex",
        alignItems: "center",
        gap: 2,
        p: 1.5,
        bgcolor: "background.paper",
        borderRadius: 1,
        border: 1,
        borderColor: "divider",
      }}
    >
      {coverUrl ? (
        <Box
          component="img"
          src={coverUrl}
          alt={`${record.albumtitle} by ${record.artist}`}
          onError={(e) => {
            console.error("Failed to load cover image:", coverUrl);
            e.target.style.display = "none";
          }}
          sx={{
            width: COVER,
            height: COVER,
            flexShrink: 0,
            objectFit: "cover",
            borderRadius: 0.5,
          }}
        />
      ) : (
        <Box
          aria-hidden="true"
          sx={{
            width: COVER,
            height: COVER,
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: "background.default",
            borderRadius: 0.5,
            color: "text.secondary",
          }}
        >
          <AlbumRoundedIcon />
        </Box>
      )}

      {/* right padding keeps long titles clear of the ⋮ button */}
      <Box sx={{ minWidth: 0, flex: 1, pr: menuItems.length ? 4 : 0 }}>
        <Typography variant="subtitle1" noWrap>
          {record.albumtitle}
        </Typography>
        <Typography variant="body2" color="text.secondary" noWrap>
          {record.artist}
          {record.year && ` · ${record.year}`}
        </Typography>
      </Box>

      <OptionsMenu
        ariaLabel={`Options for ${record.albumtitle}`}
        items={menuItems}
        sx={{ position: "absolute", top: 4, right: 4 }}
      />
    </Box>
  );
}

export default RecordCard;
