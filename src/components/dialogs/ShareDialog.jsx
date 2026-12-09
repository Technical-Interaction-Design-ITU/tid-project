import { useEffect, useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import {
  shareList,
  unshareList,
  getListShares,
} from "../../services/shareServices.js";

// Share one of my lists (collection, wantList or crate) with other users, view only.
// Type a username to share; the people it is shared with are listed below,
// each with an ✕ to stop sharing with them.
//
// listId: the list's list_id, or null when the dialog is closed
// listName: shown in the title
// onSharesChange(listId, shares): optional, called after sharing / unsharing
//   with the new [{ userId, username }], e.g. to update "Shared with ..." on Home
export default function ShareDialog({
  listId,
  listName,
  onClose,
  onSharesChange,
}) {
  const open = listId !== null;
  const [shares, setShares] = useState(null); // null = still loading
  const [username, setUsername] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  // load who the list is shared with, each time the dialog opens
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    getListShares(listId)
      .then((result) => {
        if (!cancelled) setShares(result);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      });
    return () => {
      cancelled = true;
    };
  }, [open, listId]);

  function close() {
    if (saving) return;
    // reset, so the next open starts with a spinner and no old error
    setShares(null);
    setUsername("");
    setError(null);
    onClose();
  }

  function updateShares(next) {
    setShares(next);
    onSharesChange?.(listId, next);
  }

  async function handleShare(e) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const shared = await shareList(listId, username.trim());
      updateShares([...(shares ?? []), shared]);
      setUsername("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleUnshare(userId) {
    setSaving(true);
    setError(null);
    try {
      await unshareList(listId, userId);
      updateShares(shares.filter((s) => s.userId !== userId));
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open={open} onClose={close} fullWidth maxWidth="xs">
      <DialogTitle>Share &quot;{listName}&quot;</DialogTitle>
      <DialogContent>
        <Stack spacing={2}>
          <Typography variant="body2" color="text.secondary">
            People you share with can see this list, but not change it.
          </Typography>

          <Stack
            component="form"
            direction="row"
            spacing={1}
            onSubmit={handleShare}
            sx={{ alignItems: "center", pt: 1 }}
          >
            <TextField
              label="Username"
              size="small"
              fullWidth
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="off"
            />
            <Button
              type="submit"
              variant="contained"
              disabled={saving || !username.trim()}
            >
              Share
            </Button>
          </Stack>

          {error && <Alert severity="error">{error}</Alert>}

          {shares === null && !error && (
            <Box sx={{ display: "flex", justifyContent: "center", py: 2 }}>
              <CircularProgress aria-label="Loading shares" />
            </Box>
          )}
          {shares?.length === 0 && (
            <Typography color="text.secondary">
              Not shared with anyone yet.
            </Typography>
          )}
          {shares?.length > 0 && (
            <List disablePadding aria-label="Shared with">
              {shares.map((share) => (
                <ListItem
                  key={share.userId}
                  disableGutters
                  secondaryAction={
                    <IconButton
                      edge="end"
                      aria-label={`Stop sharing with ${share.username}`}
                      disabled={saving}
                      onClick={() => handleUnshare(share.userId)}
                    >
                      <CloseRoundedIcon />
                    </IconButton>
                  }
                >
                  <ListItemText primary={share.username} />
                </ListItem>
              ))}
            </List>
          )}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button variant="text" disabled={saving} onClick={close}>
          Done
        </Button>
      </DialogActions>
    </Dialog>
  );
}
