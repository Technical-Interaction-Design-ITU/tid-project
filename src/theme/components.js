// Default props and style overrides for MUI components (buttons, fields, cards, nav).
// Applies to every instance in the app. Page-specific layout does NOT belong here.
export default {
  // No ripple, and a clear outline when you tab to something (not colour-only).
  MuiButtonBase: {
    defaultProps: { disableRipple: true },
    styleOverrides: {
      root: ({ theme }) => ({
        "&.Mui-focusVisible": {
          outline: `3px solid ${theme.palette.text.primary}`,
          outlineOffset: 2,
        },
      }),
    },
  },

  // Buttons: filled by default, at least 44px tall (touch targets).
  MuiButton: {
    defaultProps: { variant: "contained", disableElevation: true },
    styleOverrides: {
      root: { minHeight: 44, minWidth: 44, paddingInline: 20 },
    },
    variants: [
      // <PrimaryButton> (contained + large): the main action on a screen.
      {
        props: { variant: "contained", size: "large" },
        style: {
          minHeight: 52,
          fontWeight: 700,
        },
      },
      // <LabeledIconButton> (variant="labeledIcon"): icon with a short label underneath.
      // Uses MUI's per-colour CSS variables, so color="secondary" / "error" just work.
      {
        props: { variant: "labeledIcon" },
        style: {
          flexShrink: 0,
          flexDirection: "column",
          gap: 2,
          width: 76,
          paddingInline: 4,
          paddingBlock: 4,
          fontSize: "0.75rem",
          lineHeight: 1.2,
          textTransform: "none",
          color: "var(--variant-textColor)",
          backgroundColor: "var(--variant-textBg)",
        },
      },
      // <Button variant="dashed">: an "add something" slot with a dashed outline.
      {
        props: { variant: "dashed" },
        style: ({ theme }) => ({
          minHeight: 64,
          color: theme.palette.text.primary,
          border: `2px dashed ${theme.palette.text.secondary}`,
          "&:hover": { borderColor: theme.palette.text.primary },
        }),
      },
    ],
  },
  MuiIconButton: {
    styleOverrides: { root: { minHeight: 44, minWidth: 44 } },
  },

  // Menu items: same 44px touch target as buttons. Icons take the item's colour,
  // so a red "Delete" item gets a red icon without extra styling.
  MuiMenuItem: {
    styleOverrides: { root: { minHeight: 44 } },
  },
  MuiListItemIcon: {
    styleOverrides: { root: { color: "inherit" } },
  },

  // Text fields: full width, always a visible label, readable border.
  MuiTextField: {
    defaultProps: { variant: "outlined", fullWidth: true },
  },
  MuiOutlinedInput: {
    styleOverrides: {
      root: ({ theme }) => ({
        backgroundColor: theme.palette.background.paper,
        "& .MuiOutlinedInput-notchedOutline": {
          borderColor: theme.palette.text.secondary,
        },
        "&:hover .MuiOutlinedInput-notchedOutline": {
          borderColor: theme.palette.text.primary,
        },
      }),
    },
  },

  // Surfaces: no lighter "elevation" overlay in dark mode, thin outline instead.
  MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
  MuiCard: {
    styleOverrides: {
      root: ({ theme }) => ({
        border: `1px solid ${theme.palette.divider}`,
      }),
    },
  },

  // App width: one narrow, centred column on every screen size.
  MuiContainer: {
    defaultProps: { maxWidth: "sm" },
  },

  // Bottom navigation
  MuiBottomNavigation: {
    styleOverrides: {
      root: ({ theme }) => ({
        height: 64, // when changing changing, also update in top of the toast.jsx
        // Same width as the page container (the `sm` breakpoint), centred.
        maxWidth: theme.breakpoints.values.sm,
        marginInline: "auto",
        backgroundColor: theme.palette.background.paper,
        borderTop: `1px solid ${theme.palette.divider}`,
      }),
    },
  },
  MuiBottomNavigationAction: {
    styleOverrides: {
      root: ({ theme }) => ({
        minWidth: 64,
        color: theme.palette.text.secondary,
        "&.Mui-selected": { color: theme.palette.primary.main },
      }),
      label: { fontWeight: 600 },
    },
  },

};
