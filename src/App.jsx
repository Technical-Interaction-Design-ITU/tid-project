import { useState } from "react";
import { BrowserRouter } from "react-router";
import AppRoutes from "./routes.jsx";
import Container from "@mui/material/Container";
import { ThemeProvider } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import CssBaseline from "@mui/material/CssBaseline";
import theme from "./theme/index.js";
import desktopTheme from "./theme/desktop.js";
import BottomNav from "./components/navigation/BottomNav.jsx";
import ToastProvider from "./providers/ToastProvider.jsx";
import { currentUser, logOut } from "./services/authService.js";

export default function App() {
  const [user, setUser] = useState(() => currentUser());
  // Desktop theme from the `md` breakpoint up. noSsr: read the screen size on the first render (no flash).
  const isDesktop = useMediaQuery(theme.breakpoints.up("sm"), { noSsr: true });

  async function handleLogOut() {
    await logOut();
    setUser(null);
  }

  return (
    <ThemeProvider theme={isDesktop ? desktopTheme : theme}>
      <CssBaseline />
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        {/* Global toast: any page can call useToast() to show a confirmation */}
        <ToastProvider>
          <Container sx={{ pt: 3, pb: 12 }}>
            <AppRoutes
              user={user}
              onAuthenticated={setUser}
              onLogOut={handleLogOut}
            />
          </Container>
          {/* Outside <Routes> so it stays on every page — but only when logged in. */}
          {user && <BottomNav />}
        </ToastProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}
