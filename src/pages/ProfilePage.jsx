import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TopBar from "../components/TopBar.jsx";
import Typography from "@mui/material/Typography";
import { useToast } from "../hooks/useToast.js";

export default function Profile({ user, onLogOut }) {
  const showToast = useToast();

  // onLogOut (from App.jsx) logs out and clears the user, which sends us to /auth.
  // The toast is global, so it stays visible on the login page.
  async function handleLogOut() {
    try {
      await onLogOut();
      showToast("You've been logged out");
    } catch (err) {
      showToast(`Could not log out: ${err.message}`, "error");
    }
  }

  return (
    <>
      <TopBar title="Profile" />
      <Stack spacing={3} sx={{ alignItems: "flex-start" }}>
        <Typography color="text.secondary">
          Logged in as {user.get("username")}
        </Typography>
        <Button variant="outlined" onClick={handleLogOut}>
          Log Out
        </Button>
      </Stack>
    </>
  );
}
