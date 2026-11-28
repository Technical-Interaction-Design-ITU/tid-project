import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import Typography from "@mui/material/Typography";
import OptionsMenu from "./OptionsMenu.jsx";

// Text style of the title per variant (sizes and layout: theme/components.js, MuiCard variants):
// tile:  big tappable tile, e.g. "My collection" / "Want list" (two side by side)
// crate: one crate in the crate list
const TITLE_VARIANT = {
  tile: "h3", // used by collection and WantList card
  crate: "subtitle1", // used on crate card
};

// A tappable card for a list: title top-left, optional record count bottom-right.
// count: optional, nothing is shown until someone passes it in
// menuItems: optional, adds a "⋮" menu (see OptionsMenu for the item shape)
// sx: extra styles for the Card, e.g. { flex: 1 } to share a row
export default function ListCard({
  variant = "crate",
  title,
  count,
  menuItems,
  onClick,
  sx,
}) {
  const hasMenu = Boolean(menuItems?.length);

  return (
    // position: relative, so the ⋮ button can sit in the top-right corner.
    // It is NOT inside CardActionArea: that is already a <button>, and a button
    // inside a button is invalid (and tapping ⋮ would also open the list).
    <Card variant={variant} sx={{ position: "relative", ...sx }}>
      <CardActionArea onClick={onClick}>
        {/* right padding keeps long titles clear of the ⋮ button */}
        <Typography
          variant={TITLE_VARIANT[variant]}
          sx={{ pr: hasMenu ? 5 : 0 }}
        >
          {title}
        </Typography>
        {count !== undefined && (
          <Box className="ListCard-count">
            <Typography variant="caption">{count}</Typography>
          </Box>
        )}
      </CardActionArea>

      <OptionsMenu
        ariaLabel={`Options for ${title}`}
        items={menuItems}
        sx={{ position: "absolute", top: 4, right: 4 }}
      />
    </Card>
  );
}
