import { createTheme } from "@mui/material/styles";
import theme from "./index.js";

export default createTheme(theme, {
  components: {
    MuiContainer: {
      defaultProps: { maxWidth: "md" },
    },

    // On desktop the bottom nav spans the full width, items spread out.
    // Replaces the root style from components.js, so it repeats the colours.
    MuiBottomNavigation: {
      styleOverrides: {
        root: ({ theme }) => ({
          height: 64,
          justifyContent: "space-between",
          // Home and Profile line up with the page content: the content sits in an `md` Container
          // (max 900px, centred, 24px gutters), so pad by the same amount; the bar itself stays full width.
          paddingInline: `max(${theme.spacing(3)}, calc((100% - ${theme.breakpoints.values.md}px) / 2 + ${theme.spacing(3)}))`,
          backgroundColor: theme.palette.background.paper,
          borderTop: `1px solid ${theme.palette.divider}`,
          // items only as wide as their content (no side padding, so their edges are flush),
          // so space-between can spread them out
          "& .MuiBottomNavigationAction-root": {
            flex: "0 0 auto",
            paddingInline: 0,
            minWidth: 44,
          },
        }),
      },
    },
  },
});
