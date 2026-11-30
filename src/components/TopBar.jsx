import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import BackButton from "./BackButton.jsx";

// Fixed top bar with the page title, and a back arrow on sub pages (back).
// Built like BottomNav: a full-width fixed wrapper with the "mui-fixed" class, so the bar
// doesn't jump sideways when MUI hides the scrollbar for a menu or dialog.
// The bar inside is centred and as wide as the page (set in the theme, MuiAppBar).
export default function TopBar({ title, back = false }) {
  return (
    <>
      <Box
        className="mui-fixed"
        sx={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: "appBar" }}
      >
        <AppBar position="static" component="header">
          <Toolbar sx={{ gap: 1 }}>
            {back && <BackButton />}
            <Typography variant="h3" component="h1" noWrap>
              {title}
            </Typography>
          </Toolbar>
        </AppBar>
      </Box>
      {/* Takes the bar's place in the page, so the content doesn't hide behind it. */}
      <Toolbar />
    </>
  );
}
