import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import Typography from "@mui/material/Typography";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";
import OptionsMenu from "./OptionsMenu.jsx";

// One crate in the list: title top-left, optional record count bottom-right.
// `count` is optional - nothing is shown until someone passes it in.
// onDelete: optional, adds a "⋮" menu with "Delete crate" (the parent asks for confirmation)
export default function CrateCard({ title, count, onClick, onDelete }) {
  const menuItems = [];
  if (onDelete)
    menuItems.push({
      icon: <DeleteRoundedIcon />,
      label: "Delete crate",
      color: "error",
      onClick: onDelete,
    });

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
        <Typography variant="subtitle1" sx={{ pr: menuItems.length ? 5 : 0 }}>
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
        ariaLabel={`Options for crate ${title}`}
        items={menuItems}
        sx={{ position: "absolute", top: 4, right: 4 }}
      />
    </Card>
  );
}
