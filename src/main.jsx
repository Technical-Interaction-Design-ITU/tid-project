import "@fontsource/figtree/400.css";
import "@fontsource/figtree/500.css";
import "@fontsource/figtree/600.css";
import "@fontsource/archivo/800.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import CssBaseline from "@mui/material/CssBaseline";
import theme from "./theme/index.js";
import desktopTheme from "./theme/desktop.js";
import "./index.css";
import App from "./App.jsx";

function Root() {
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"), { noSsr: true });
  return (
    <ThemeProvider theme={isDesktop ? desktopTheme : theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
