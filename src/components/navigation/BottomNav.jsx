import { Link, useLocation } from "react-router";
import Box from "@mui/material/Box";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import AlbumRoundedIcon from "@mui/icons-material/AlbumRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import { useAuth } from "../../hooks/useAuth.js";

export default function BottomNav() {
  const location = useLocation();
  const { user } = useAuth();
  // only shown when logged in (not on /auth and /signup)
  if (!user) return null;
  // every page except Add and Profile belongs to the Home tab
  // (e.g. /collection, /wantlist, /crates/..., /new-crate)
  const tab = ["/add", "/profile"].includes(location.pathname)
    ? location.pathname
    : "/";

  return (
    // Full-width fixed wrapper with the "mui-fixed" class: while a menu or dialog is open,
    // MUI hides the page scrollbar and adds the same width as padding-right here,
    // so the centred nav inside stays in place instead of jumping sideways.
    <Box
      className="mui-fixed"
      sx={{ position: "fixed", bottom: 0, left: 0, right: 0 }}
    >
      <BottomNavigation value={tab} showLabels>
        <BottomNavigationAction
          label="Home"
          value="/"
          icon={<AlbumRoundedIcon sx={{ color: "#ff9700" }} />}
          sx={{ "&.Mui-selected": { color: "#ff9700" } }}
          component={Link}
          to="/"
        />
        <BottomNavigationAction
          label="Add"
          value="/add"
          icon={<AddRoundedIcon sx={{ color: "#20d968" }} />}
          sx={{ "&.Mui-selected": { color: "#20d968" } }}
          component={Link}
          to="/add"
        />
        <BottomNavigationAction
          label="Profile"
          value="/profile"
          icon={<PersonRoundedIcon sx={{ color: "#08aeea" }} />}
          sx={{ "&.Mui-selected": { color: "#08aeea" } }}
          component={Link}
          to="/profile"
        />
      </BottomNavigation>
    </Box>
  );
}
