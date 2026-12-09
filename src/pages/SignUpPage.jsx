import { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import PrimaryButton from "../components/buttons/PrimaryButton.jsx";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { useAuth } from "../hooks/useAuth.js";

// something@something.xx, at least 2 letters after the last dot (e.g. .io, .com, .info)
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
// 8+ characters, at least 1 number and 1 special character (anything not a letter, number or space)
const PASSWORD_RE = /^(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,}$/;

// Red speech bubble above a field, shown while `message` is set.
// (palette.error is cream in this theme, so the red is set here)
function ErrorBubble({ message, children }) {
  return (
    <Tooltip
      title={message ?? ""}
      open={Boolean(message)}
      placement="top"
      arrow
      describeChild
      disableHoverListener
      disableFocusListener
      disableTouchListener
      slotProps={{
        tooltip: {
          sx: { bgcolor: "#D32F2F", color: "#fff", fontSize: "0.875rem" },
        },
        arrow: { sx: { color: "#D32F2F" } },
      }}
    >
      {children}
    </Tooltip>
  );
}

export default function SignUpPage() {
  // signUp sets the user, and the routes then redirect to Home
  const { signUp } = useAuth();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirm] = useState("");
  // the one error shown: { field: "username" | "email" | "password" | "confirm" | "submit", message }
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // first problem with the form, or null
  function validate() {
    if (!username.trim())
      return { field: "username", message: "Enter a username." };
    if (!EMAIL_RE.test(email.trim()))
      return {
        field: "email",
        message: "Enter a valid email address, e.g. name@example.com.",
      };
    if (!PASSWORD_RE.test(password))
      return {
        field: "password",
        message:
          "Password must be at least 8 characters, with at least 1 number and 1 special character.",
      };
    if (password !== confirmPassword)
      return { field: "confirm", message: "Passwords do not match." };
    return null;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const problem = validate();
    setError(problem);
    if (problem) return;

    setLoading(true);
    try {
      await signUp(username.trim(), password, email.trim());
    } catch (err) {
      // Parse error codes: 202 username taken, 203 email taken, 125 invalid email
      const field =
        err.code === 202
          ? "username"
          : [203, 125].includes(err.code)
            ? "email"
            : "submit";
      setError({ field, message: err.message });
    } finally {
      setLoading(false);
    }
  }

  // message for one field, or undefined
  const msg = (field) => (error?.field === field ? error.message : undefined);
  // props for a field: screen readers hear it's invalid (no `error` prop: that outline is cream here)
  const invalid = (field) => ({
    slotProps: { htmlInput: { "aria-invalid": Boolean(msg(field)) } },
  });

  return (
    <Stack spacing={3}>
      <Typography variant="h1">Sign Up</Typography>

      {/* noValidate: all errors are our own bubbles, not the browser's. Typing clears the bubble. */}
      <Stack
        component="form"
        onSubmit={handleSubmit}
        noValidate
        onInput={() => setError(null)}
        spacing={2}
      >
        <ErrorBubble message={msg("username")}>
          <TextField
            label="Username"
            autoComplete="username"
            required
            {...invalid("username")}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </ErrorBubble>
        <ErrorBubble message={msg("email")}>
          <TextField
            label="Email"
            type="email"
            autoComplete="email"
            required
            {...invalid("email")}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </ErrorBubble>
        <ErrorBubble message={msg("password")}>
          <TextField
            label="Password"
            type="password"
            autoComplete="new-password"
            required
            {...invalid("password")}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </ErrorBubble>
        <ErrorBubble message={msg("confirm")}>
          <TextField
            label="Confirm password"
            type="password"
            autoComplete="new-password"
            required
            {...invalid("confirm")}
            value={confirmPassword}
            onChange={(e) => setConfirm(e.target.value)}
          />
        </ErrorBubble>
        <ErrorBubble message={msg("submit")}>
          <PrimaryButton type="submit" disabled={loading}>
            Create Account
          </PrimaryButton>
        </ErrorBubble>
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
