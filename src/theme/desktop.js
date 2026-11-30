import { createTheme } from "@mui/material/styles";
import theme from "./index.js";

export default createTheme(theme, {
  components: {
    MuiContainer: {
      defaultProps: { maxWidth: "md" },
    },

    // On desktop the top bar spans the full width, like the bottom nav. Its content lines up with
    // the page content: pad by the space beside the `md` Container; the Toolbar's own 24px gutter
    // then matches the Container's gutter.
    MuiAppBar: {
      styleOverrides: {
        root: ({ theme }) => ({
          maxWidth: "none",
          paddingInline: `max(0px, calc((100% - ${theme.breakpoints.values.md}px) / 2))`,
          // replaces the root style from components.js, so repeat these
          backgroundColor: theme.palette.background.paper,
          borderBottom: `1px solid ${theme.palette.divider}`,
        }),
      },
    },

    // On desktop the bottom nav spans the full width, items spread out.
    // Replaces the root style from components.js, so it repeats the colours.
    MuiBottomNavigation: {
      styleOverrides: {
        root: ({ theme }) => ({
          height: 64,
          justifyContent: "space-between",
          // Home and Profile line up with the page content: the content sits in an `md` Container
          // (max 600px, centred, 24px gutters), so pad by the same amount; the bar itself stays full width.
          paddingInline: `max(${theme.spacing(3)}, calc((100% - ${theme.breakpoints.values.md}px) / 2 + ${theme.spacing(3)}))`,
          backgroundColor: theme.palette.background.paper,
          borderTop: `1px solid ${theme.palette.divider}`,
          // items keep MUI's mobile size (max 168px wide, rounded hover box), space-between spreads them out
        }),
      },
    },
  },
});
