import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import PlaylistAddRoundedIcon from "@mui/icons-material/PlaylistAddRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";
import RemoveCircleOutlineRoundedIcon from "@mui/icons-material/RemoveCircleOutlineRounded";
import LabeledIconButton from "./buttons/LabeledIconButton.jsx";
import OptionsMenu from "./OptionsMenu.jsx";
import RecordCover from "./records/RecordCover.jsx";

// Look of the card: theme/components.js (MuiCard variant "record"). Cover: records/RecordCover.jsx.
// All actions are optional (none = no buttons, e.g. AddRecordPage preview). Delete sits in a "⋮" menu,
// so it is harder to hit by accident; the rest are labeled buttons on the card.
// onAddToCollection: Wantlist view, moves the record to the collection
// onSearch: shared list view, searches for the album (to add it to my own lists)
// onAddToCrate: Collection view, opens AddToCrateDialog
// onDelete: Wantlist / Collection view, deletes from all the user's lists (asks first)
// onRemove: Crate view, removes from this crate only
// component: the card's element, "li" inside a RecordList, e.g. "div" when shown on its own
function RecordCard({
  record,
  component = "li",
  onAddToCollection,
  onSearch,
  onAddToCrate,
  onDelete,
  onRemove,
}) {
  // ariaLabel starts with the visible label, so voice control ("click delete") still works
  const button = (icon, label, onClick, color) => (
    <LabeledIconButton
      icon={icon}
      label={label}
      color={color}
      ariaLabel={`${label}: ${record.albumtitle}`}
      onClick={() => onClick(record.id)}
    />
  );

  return (
    <Card component={component} variant="record">
      <RecordCover record={record} />

      <Box className="RecordCard-text">
        <Typography variant="subtitle1" noWrap>
          {record.albumtitle}
        </Typography>
        <Typography variant="body2" color="text.secondary" noWrap>
          {record.artist}
          {record.year && ` · ${record.year}`}
        </Typography>
      </Box>

      <Box className="RecordCard-actions">
        {onAddToCollection && button(<AddRoundedIcon />, "Add to collection", onAddToCollection)}
        {onSearch && button(<SearchRoundedIcon />, "Search for record", onSearch)}
        {onAddToCrate && button(<PlaylistAddRoundedIcon />, "Add to crate", onAddToCrate)}
        {onRemove && button(<RemoveCircleOutlineRoundedIcon />, "Remove", onRemove, "error")}

        <OptionsMenu
          ariaLabel={`Options for ${record.albumtitle}`}
          items={
            onDelete && [
              {
                icon: <DeleteRoundedIcon />,
                label: "Delete",
                color: "danger",
                onClick: () => onDelete(record.id),
              },
            ]
          }
        />
      </Box>
    </Card>
  );
}

export default RecordCard;
