import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import PlaylistAddRoundedIcon from "@mui/icons-material/PlaylistAddRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";
import RemoveCircleOutlineRoundedIcon from "@mui/icons-material/RemoveCircleOutlineRounded";
import LabeledIconButton from "../buttons/LabeledIconButton.jsx";
import RecordCover from "./RecordCover.jsx";

// onDelete: Wantlist / Collection view, deletes from all the user's lists (asks first)
// onRemove: Crate view, removes from this crate only
// component: the row's element, "li" inside a RecordList, e.g. "div" when shown on its own
function Record({
  record,
  component = "li",
  onAddToCollection,
  onAddToCrate,
  onDelete,
  onRemove,
}) {

  const addToCollectionButton = onAddToCollection && (
    <LabeledIconButton
      icon={<AddRoundedIcon />}
      label="Add to collection"
      ariaLabel={`Add to collection: ${record.albumtitle}`}
      onClick={() => onAddToCollection(record.id)}
    />
  );

  const addToCrateButton = onAddToCrate && (
    <LabeledIconButton
      icon={<PlaylistAddRoundedIcon />}
      label="Add to crate"
      ariaLabel={`Add to crate: ${record.albumtitle}`}
      onClick={() => onAddToCrate(record.id)}
    />
  );

  const deleteButton = onDelete && (
    <LabeledIconButton
      icon={<DeleteRoundedIcon />}
      label="Delete"
      color="error"
      ariaLabel={`Delete: ${record.albumtitle}`}
      onClick={() => onDelete(record.id)}
    />
  );

  const removeButton = onRemove && (
    <LabeledIconButton
      icon={<RemoveCircleOutlineRoundedIcon />}
      label="Remove"
      color="error"
      ariaLabel={`Remove: ${record.albumtitle}`}
      onClick={() => onRemove(record.id)}
    />
  );

  return (
    <Box
      component={component}
      sx={{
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
      <RecordCover record={record} />

      <Box sx={{ minWidth: 0, flex: 1 }}>
        <Typography variant="subtitle1" noWrap>
          {record.albumtitle}
        </Typography>
        <Typography variant="body2" color="text.secondary" noWrap>
          {record.artist}
          {record.year ? ` · ${record.year}` : null}
        </Typography>
      </Box>

      {/* Action buttons, grouped closer together than the rest of the row */}
      <Box sx={{ display: "flex", gap: 0.5, flexShrink: 0 }}>
        {addToCollectionButton}
        {addToCrateButton}
        {deleteButton}
        {removeButton}
      </Box>
    </Box>
  );
}

export default Record;
