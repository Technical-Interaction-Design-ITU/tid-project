import { useState } from "react";
import SearchInput from "./SearchInput.jsx";
import Alert from "@mui/material/Alert";
import Avatar from "@mui/material/Avatar";
import CircularProgress from "@mui/material/CircularProgress";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import AlbumRoundedIcon from "@mui/icons-material/AlbumRounded";
import PrimaryButton from "../buttons/PrimaryButton.jsx";
import { useAlbumSearch } from "../../hooks/useAlbumSearch.js";

// Album autocomplete. Calls onSelect(album) with a searchAlbums result ({ id, artist, title, year, thumb, cover, ... }).
// initialQuery: optional text to start with (it is searched right away), e.g. from /add?q=...
export default function SearchBox({ onSelect, initialQuery = "" }) {
  const [q, setQ] = useState(initialQuery);
  const { results, error, loading: searching, tooShort, searchNow } = useAlbumSearch(q);
  function handleSubmit(e) {
    e.preventDefault();
    searchNow();
  }


  const shown = tooShort ? [] : results;

  return (
    <Stack spacing={2}>
      <Stack component="form" onSubmit={handleSubmit} spacing={2}>
        <SearchInput value={q} onChange={setQ} loading={searching === "live"} />
        <PrimaryButton
          type="submit"
          disabled={tooShort}
          loading={searching === "submit"}
          loadingIndicator={<CircularProgress size={22} color="inherit" />}
        >
          Search
        </PrimaryButton>
      </Stack>
      {error && <Alert severity="error">{error}</Alert>}
      {shown.length > 0 && (
        <Paper variant="outlined" sx={{ maxHeight: 400, overflowY: "auto" }}>
          <List disablePadding>
            {shown.map((a) => (
              <ListItem key={a.id} disablePadding>
                <ListItemButton
                  onClick={() => {
                    onSelect(a);
                    setQ("");
                  }}
                >
                  <ListItemAvatar>
                    <Avatar variant="rounded" src={a.thumb || undefined} alt="">
                      <AlbumRoundedIcon />
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={a.title}
                    secondary={`${a.artist}${a.year ? ` · ${a.year}` : ""}`}
                    slotProps={{
                      primary: { noWrap: true },
                      secondary: { noWrap: true },
                    }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Paper>
      )}
    </Stack>
  );
}
