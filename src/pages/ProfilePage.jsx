import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TopBar from "../components/navigation/TopBar.jsx";
import Typography from "@mui/material/Typography";
import { useAuth } from "../hooks/useAuth.js";

export default function Profile() {
  // logOut clears the user, which sends us to /auth, and shows the confirmation-toast itself.
  const { user, logOut } = useAuth();

  return (
    <>
      <TopBar title="Profile" />
      <Stack spacing={3} sx={{ alignItems: "flex-start" }}>
        <Typography color="text.secondary">
          Logged in as {user.get("username")}
        </Typography>
        <Button variant="outlined" onClick={logOut}>
          Log Out
        </Button>
      </Stack>
    </>
  );
}
