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
import AuthProvider from "./providers/AuthProvider.jsx";

export default function App() {
  // Desktop theme from the `md` breakpoint up. noSsr: read the screen size on the first render (no flash).
  const isDesktop = useMediaQuery(theme.breakpoints.up("sm"), { noSsr: true });

  return (
    <ThemeProvider theme={isDesktop ? desktopTheme : theme}>
      <CssBaseline />
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        {/* Global toast: any page can call useToast() to show a confirmation */}
        <ToastProvider>
          {/* Global login state: any page can call useAuth() to get the user.
              Inside ToastProvider, so we can show toasts even for users not logged in*/}
          <AuthProvider>
            <Container sx={{ pt: 3, pb: 12 }}>
              <AppRoutes />
            </Container>
            {/* Outside <Routes> so it stays on every page (hides itself when logged out). */}
            <BottomNav />
          </AuthProvider>
        </ToastProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}
