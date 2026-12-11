import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import Typography from "@mui/material/Typography";
import OptionsMenu from "../OptionsMenu.jsx";
import RecordCount from "../RecordCount.jsx";

// Text style of the title per variant (sizes and layout: theme/components.js, MuiCard variants):
// defaultLists: "My collection" / "Want list" (side by side)
// crate: one crate in the crate list
const TITLE_VARIANT = {
  defaultLists: "h3", // used by collection and WantList card
  crate: "subtitle1", // used on crate card
};

// A tappable card for a list: title top-left, optional record count bottom-right.
// subtitle: optional small text under the title, e.g. "Shared with anna, bob"
// count: optional, nothing is shown until someone passes it in
// menuItems: optional, adds a "⋮" menu (see OptionsMenu for the item shape)
export default function ListCard({
  variant = "crate",
  title,
  subtitle,
  count,
  menuItems,
  onClick,
}) {
  return (
    <Card variant={variant}>
      <CardActionArea onClick={onClick}>
        <Typography variant={TITLE_VARIANT[variant]} className="ListCard-title">
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="body2" color="text.secondary" className="ListCard-title">
            {subtitle}
          </Typography>
        )}
        {count !== undefined && <RecordCount count={count} />}
      </CardActionArea>

      <OptionsMenu
        ariaLabel={`Options for ${title}`}
        items={menuItems}
      />
    </Card>
  );
}
