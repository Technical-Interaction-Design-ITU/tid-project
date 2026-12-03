import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import AlbumRoundedIcon from "@mui/icons-material/AlbumRounded";

// Number of records in a list: the record icon (same as in BottomNav) with the number next to it.
// Styling: theme/components.js (MuiCssBaseline, .RecordCount); where it sits is up to the parent.
// role="img" + aria-label: screen readers read it as one thing, "12 records", not a bare "12".
export default function RecordCount({ count }) {
  return (
    <Box
      className="RecordCount"
      role="img"
      aria-label={`${count} ${count === 1 ? "record" : "records"}`}
    >
      <AlbumRoundedIcon />
      <Typography variant="body2" component="span">
        {count}
      </Typography>
    </Box>
  );
}
