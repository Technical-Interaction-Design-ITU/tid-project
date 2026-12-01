import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

// Small outlined circle with a number in it, e.g. the record count on a crate.
// sx: optional extra styles (e.g. positioning) merged on top.
export default function CountBadge({ count, sx }) {
  return (
    <Box
      sx={[
        {
          width: 32,
          height: 32,
          borderRadius: "50%",
          border: 1,
          borderColor: "text.secondary",
          display: "grid",
          placeItems: "center",
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <Typography variant="caption">{count}</Typography>
    </Box>
  );
}
