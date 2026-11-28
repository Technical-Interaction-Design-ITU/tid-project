import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import Typography from "@mui/material/Typography";
import OptionsMenu from "./OptionsMenu.jsx";

// Size and title style per variant:
// tile:  big tappable tile, e.g. "My collection" / "Want list" (two side by side)
// crate: one crate in the crate list
const VARIANTS = {
  tile: { size: { height: 120 }, titleVariant: "h3" },
  crate: { size: { minHeight: 88 }, titleVariant: "subtitle1" },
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
  const { size, titleVariant } = VARIANTS[variant];
  const hasMenu = Boolean(menuItems?.length);

  return (
    // position: relative, so the ⋮ button can sit in the top-right corner.
    // It is NOT inside CardActionArea: that is already a <button>, and a button
    // inside a button is invalid (and tapping ⋮ would also open the list).
    <Card sx={{ position: "relative", ...sx }}>
      <CardActionArea
        onClick={onClick}
        sx={{
          ...size,
          p: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch",
          justifyContent: "space-between",
        }}
      >
        {/* right padding keeps long titles clear of the ⋮ button */}
        <Typography variant={titleVariant} sx={{ pr: hasMenu ? 5 : 0 }}>
          {title}
        </Typography>
        {count !== undefined && (
          <Box
            sx={{
              alignSelf: "flex-end",
              width: 32,
              height: 32,
              borderRadius: "50%",
              border: 1,
              borderColor: "text.secondary",
              display: "grid",
              placeItems: "center",
            }}
          >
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
