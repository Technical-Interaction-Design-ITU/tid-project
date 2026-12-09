import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import Typography from "@mui/material/Typography";
import CountBadge from "./CountBadge.jsx";
import OptionsMenu from "../OptionsMenu.jsx";

// One crate in the list: title top-left, optional record count bottom-right.
// `count` is optional - nothing is shown until someone passes it in.
// subtitle: optional small text under the title, e.g. "Shared with anna, bob"
// menuItems: optional, adds a "⋮" menu (see OptionsMenu for the item shape),
//   e.g. "Share crate" / "Delete crate". No items = no ⋮ button.
export default function CrateCard({
  title,
  subtitle,
  count,
  menuItems,
  onClick,
}) {
  const hasMenu = Boolean(menuItems?.length);

  return (
    // position: relative, so the ⋮ button can sit in the top-right corner.
    // It is NOT inside CardActionArea: that is already a <button>, and a button
    // inside a button is invalid (and tapping ⋮ would also open the crate).
    <Card sx={{ position: "relative" }}>
      <CardActionArea
        onClick={onClick}
        sx={{
          minHeight: 88,
          p: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch",
          justifyContent: "space-between",
        }}
      >
        {/* right padding keeps long titles clear of the ⋮ button */}
        <Typography variant="subtitle1" sx={{ pr: hasMenu ? 5 : 0 }}>
          {title}
        </Typography>
        {subtitle && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ pr: hasMenu ? 5 : 0 }}
          >
            {subtitle}
          </Typography>
        )}
        {count !== undefined && (
          <CountBadge count={count} sx={{ alignSelf: "flex-end" }} />
        )}
      </CardActionArea>

      <OptionsMenu
        ariaLabel={`Options for crate ${title}`}
        items={menuItems}
        sx={{ position: "absolute", top: 4, right: 4 }}
      />
    </Card>
  );
}
