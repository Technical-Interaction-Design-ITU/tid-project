import { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import Alert from "@mui/material/Alert";
import PrimaryButton from "../components/PrimaryButton.jsx";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useAuth } from "../hooks/useAuth.js";

// something@something.xx, at least 2 letters after the last dot (e.g. .io, .com, .info)
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
// 8+ characters, at least 1 number and 1 special character (anything not a letter, number or space)
const PASSWORD_RE = /^(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,}$/;

export default function SignUpPage() {
  // signUp sets the user, and the routes then redirect to Home
  const { signUp } = useAuth();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!username.trim() || !password) {
      setError("Username and password are required.");
      return;
    }
    if (!EMAIL_RE.test(email.trim())) {
      setError("Enter a valid email address, e.g. name@example.com.");
      return;
    }
    if (!PASSWORD_RE.test(password)) {
      setError(
        "Password must be at least 8 characters, with at least 1 number and 1 special character.",
      );
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      await signUp(username.trim(), password, email.trim());
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

  return (
    <Stack spacing={3}>
      <Typography variant="h1">Sign Up</Typography>
      {error && <Alert severity="error">{error}</Alert>}

      <Stack component="form" onSubmit={handleSubmit} spacing={2}>
        <TextField
          label="Username"
          autoComplete="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <TextField
          label="Password"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <TextField
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(e) => setConfirm(e.target.value)}
        />
        <PrimaryButton type="submit" disabled={loading}>
          Create Account
        </PrimaryButton>
      </Stack>

      <Typography color="text.secondary">
        Already have an account?{" "}
        <Link component={RouterLink} to="/auth">
          Log in
        </Link>
      </Typography>
    </Stack>
  );
}
