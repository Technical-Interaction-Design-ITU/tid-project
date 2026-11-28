import { useState } from "react";
import IconButton from "@mui/material/IconButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import MoreVertRoundedIcon from "@mui/icons-material/MoreVertRounded";

// A "⋮" button that opens a menu of actions. Used on ListCard and RecordCard.
// Renders nothing if there are no items, so cards without actions show no button.
//
// ariaLabel: name for the ⋮ button, e.g. "Options for Abbey Road"
// items: [{ icon, label, onClick, color }] - color "error" for destructive actions
// sx: placement of the ⋮ button, e.g. absolute in the card's top-right corner
export default function OptionsMenu({ ariaLabel, items, sx }) {
  const [anchor, setAnchor] = useState(null); // the ⋮ button while the menu is open

  if (!items?.length) return null;

  return (
    <>
      <IconButton
        aria-label={ariaLabel}
        aria-haspopup="true"
        aria-expanded={anchor ? "true" : undefined}
        onClick={(e) => setAnchor(e.currentTarget)}
        sx={sx}
      >
        <MoreVertRoundedIcon />
      </IconButton>
      <Menu
        anchorEl={anchor}
        open={Boolean(anchor)}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        {items.map((item) => (
          <MenuItem
            key={item.label}
            onClick={() => {
              setAnchor(null);
              item.onClick();
            }}
            sx={{
              minHeight: 44,
              ...(item.color && { color: `${item.color}.main` }),
            }}
          >
            <ListItemIcon sx={{ color: "inherit" }}>{item.icon}</ListItemIcon>
            <ListItemText>{item.label}</ListItemText>
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
