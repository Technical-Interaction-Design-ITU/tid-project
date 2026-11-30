import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Fade from "@mui/material/Fade";
import useMediaQuery from "@mui/material/useMediaQuery";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import BackButton from "./BackButton.jsx";

// Fixed top bar with the page title, and a back arrow on sub pages (back).
// Built like BottomNav: a full-width fixed wrapper with the "mui-fixed" class, so the bar
// doesn't jump sideways when MUI hides the scrollbar for a menu or dialog.
// The bar inside is centred and as wide as the page (set in the theme, MuiAppBar).
export default function TopBar({ title, back = false }) {
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  return (
    <>
      <Box
        className="mui-fixed"
        sx={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: "appBar" }}
      >
        <AppBar position="static" component="header">
          <Toolbar sx={{ gap: 1 }}>
            {/* back arrow + title fade in on each page; key={title} restarts the fade when it changes */}
            <Fade
              key={title}
              in
              appear
              timeout={reduceMotion ? 0 : 200}
              easing="ease-in-out"
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, minWidth: 0 }}>
                {back && <BackButton />}
                <Typography variant="h3" component="h1" noWrap>
                  {title}
                </Typography>
              </Box>
            </Fade>
            {/* logo, centred in the bar no matter how long the title is */}
            <Box
              component="img"
              src={`${import.meta.env.BASE_URL}assets/img/crates-icon.svg`}
              alt="Crates"
              sx={{
                position: "absolute",
                left: "50%",
                transform: "translateX(-50%)",
                height: 32,
              }}
            />
          </Toolbar>
        </AppBar>
      </Box>
      {/* Takes the bar's place in the page, so the content doesn't hide behind it. */}
      <Toolbar />
    </>
  );
}
