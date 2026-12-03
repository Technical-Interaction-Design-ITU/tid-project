import { useState } from "react";
import Box from "@mui/material/Box";
import AlbumRoundedIcon from "@mui/icons-material/AlbumRounded";

// Where a record's cover lives: `cover` is a URL string or a Parse.File,
// `cover_url` is the Discogs URL, used when no cover file is set.
function getCoverUrl(record) {
  if (typeof record.cover === "string") return record.cover;
  if (record.cover?.url) return record.cover.url();
  return record.cover_url ?? null;
}

// Square album cover. Shows a placeholder disc when there is no cover,
// or when the image fails to load.
// size: width and height in px
export default function RecordCover({ record, size = 88 }) {
  const url = getCoverUrl(record);
  // remembers which URL failed, so a record with a new cover tries again
  const [failedUrl, setFailedUrl] = useState(null);

  const box = {
    width: size,
    height: size,
    flexShrink: 0,
    borderRadius: 0.5,
  };

  if (!url || url === failedUrl) {
    return (
      <Box
        aria-hidden="true"
        sx={{
          ...box,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "background.default",
          color: "text.secondary",
        }}
      >
        <AlbumRoundedIcon />
      </Box>
    );
  }

  return (
    <Box
      component="img"
      src={url}
      alt={`${record.albumtitle} by ${record.artist}`}
      onError={() => {
        console.error("Failed to load cover image:", url);
        setFailedUrl(url);
      }}
      sx={{ ...box, objectFit: "cover" }}
    />
  );
}
