import { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Fade from "@mui/material/Fade";
import useMediaQuery from "@mui/material/useMediaQuery";
import PrimaryButton from "../components/PrimaryButton.jsx";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { logIn } from "../services/authService.js";

export default function AuthPage({ onAuthenticated }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!username.trim() || !password) {
      setError("Please enter a username and password.");
      return;
    }
    setLoading(true);
    try {
      const user = await logIn(username.trim(), password);
      onAuthenticated(user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    // fixed to the viewport and centred; scrolls if the screen is too short (e.g. phone keyboard open)

    <Box
      sx={{
        position: "fixed",
        inset: 0,
        overflowY: "auto",
        display: "grid",
        placeItems: "center",
        p: 3,
      }}
    >
      {/* logo + form fade in when the page opens */}
      <Fade in appear timeout={reduceMotion ? 0 : 400} easing="ease-in-out">
        <Stack spacing={3} sx={{ width: "100%", maxWidth: 400 }}>
          <Box
            component="img"
            src={`${import.meta.env.BASE_URL}assets/img/crates-logo-2.svg`}
            alt="Crates"
            sx={{
              width: 400,
              maxWidth: "100%",
              alignSelf: "center",
              mb: 2,
              paddingBottom: 5,
              paddingLeft: 3,
            }}
          />
          <Typography variant="h1">Log In</Typography>
          {error && <Alert severity="error">{error}</Alert>}

          <Stack component="form" onSubmit={handleSubmit} spacing={2}>
            <TextField
              label="Username"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <TextField
              label="Password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <PrimaryButton type="submit" disabled={loading}>
              Log In
            </PrimaryButton>
          </Stack>

          <Typography color="text.secondary">
            No account yet?{" "}
            <Link component={RouterLink} to="/signup">
              Sign up
            </Link>
          </Typography>
        </Stack>
      </Fade>
    </Box>
  );
}
