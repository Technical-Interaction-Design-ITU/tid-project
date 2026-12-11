// Default props and style overrides for MUI components (buttons, fields, cards, nav).
// Applies to every instance in the app. Page-specific layout does NOT belong here.

// Shared look of <ListCard> (Card variants "defaultLists" and "crate").
// The title sits at the top, the optional <RecordCount> at the bottom.
// size: height of the card; countPosition: "bottom-left" or "bottom-right"
const COUNT_ALIGN = { "bottom-left": "flex-start", "bottom-right": "flex-end" };
const listCard = (theme, size, countPosition) => ({
  "& .MuiCardActionArea-root": {
    ...size,
    padding: theme.spacing(2),
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    justifyContent: "space-between",
  },
  "& .RecordCount": { alignSelf: COUNT_ALIGN[countPosition] },
  // right padding keeps long titles clear of the ⋮ button
  "&:has(.OptionsMenu) .ListCard-title": { paddingRight: theme.spacing(5) },
});

export default {
  // Global styles for our own small components that have no MUI component to override.
  MuiCssBaseline: {
    styleOverrides: (theme) => ({
      // <RecordCount>: record icon with the number next to it.
      ".RecordCount": {
        display: "inline-flex",
        alignItems: "center",
        gap: theme.spacing(0.5),
        color: theme.palette.text.secondary,
        "& svg": { fontSize: 20 },
      },
      // full-screen dialog pages (e.g. Add record): padded column, close button top-left
      ".DialogPage": {
        paddingBlock: theme.spacing(3),
        "& > .MuiIconButton-root": { alignSelf: "flex-start" },
      },
      // <RecordCover>: square album cover, or the placeholder disc when there is none.
      ".RecordCover": {
        width: 88,
        height: 88,
        flexShrink: 0,
        objectFit: "cover",
        borderRadius: theme.shape.borderRadius / 2,
      },
      ".RecordCover-placeholder": {
        display: "grid",
        placeItems: "center",
        backgroundColor: theme.palette.background.default,
        color: theme.palette.text.secondary,
      },
      // <RecordList>: records stacked in a plain list, spinner centred while loading.
      ".RecordList": {
        listStyle: "none",
        margin: 0,
        padding: 0,
        display: "flex",
        flexDirection: "column",
        gap: theme.spacing(1.5),
      },
      ".RecordList-loading": {
        display: "flex",
        justifyContent: "center",
        paddingBlock: theme.spacing(4),
      },
    }),
  },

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
      flexDirection: "column",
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
          // 44px tall (the touch minimum), so two stacked fit a record card's 88px cover
          height: 44,
          gap: 0,
          width: 76,
          paddingInline: 4,
          paddingBlock: 2,
          fontSize: "0.75rem",
          "& svg": { fontSize: 20 },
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
        position: "relative", // anchors the ⋮ button (.OptionsMenu)
        border: `1px solid ${theme.palette.divider}`,
        // <OptionsMenu>: the ⋮ button in the top-right corner. Set here, not globally:
        // MUI's button styles (position: relative) load later and would win over a global rule.
        "& .OptionsMenu": { position: "absolute", top: 4, right: 4 },
      }),
    },
    variants: [
      // <ListCard variant="defaultLists">: big card for "My collection" / "Want list",
      // side by side, each taking half the row.
      {
        props: { variant: "defaultLists" },
        style: ({ theme }) => ({
          flex: 1,
          ...listCard(theme, { height: 120 }, "bottom-right"),
        }),
      },
      // <ListCard variant="crate">: one crate in the crate list.
      {
        props: { variant: "crate" },
        style: ({ theme }) => listCard(theme, { minHeight: 88 }, "bottom-left"),
      },
      // <RecordCard>: one record row, cover on the left, title and artist next to it.
      {
        props: { variant: "record" },
        style: ({ theme }) => ({
          display: "flex",
          alignItems: "center",
          gap: theme.spacing(2),
          padding: theme.spacing(1.5),
          // title and artist
          "& .RecordCard-text": { minWidth: 0, flex: 1 },
          // action buttons with the ⋮ menu right next to them (no gap)
          "& .RecordCard-actions": {
            display: "flex",
            alignItems: "center",
            flexShrink: 0,
          },
          // the ⋮ menu sits in the actions row, not in the card's corner
          "& .OptionsMenu": { position: "static" },
        }),
      },
    ],
  },

  // Menu items (e.g. the ⋮ menu): at least 44px tall (touch targets).
  // MUI drops the min height to "auto" from the sm breakpoint, so set it there too.
  MuiMenuItem: {
    styleOverrides: {
      root: ({ theme }) => ({
        flexDirection: "column",
        minHeight: 44,
        // destructive items in the ⋮ menu (OptionsMenu color "danger"): bright red text and icon
        "&.OptionsMenu-danger": { color: theme.palette.danger.main },
        [theme.breakpoints.up("sm")]: { minHeight: 44 },
      }),
    },
  },

  // App width: one narrow, centred column on every screen size.
  MuiContainer: {
    defaultProps: { maxWidth: "sm" },
  },

  // Top bar: same look as the bottom navigation, as wide as the page.
  MuiAppBar: {
    defaultProps: { elevation: 0, color: "inherit" },
    styleOverrides: {
      root: ({ theme }) => ({
        maxWidth: theme.breakpoints.values.sm,
        marginInline: "auto",
        backgroundColor: theme.palette.background.paper,
        borderBottom: `1px solid ${theme.palette.divider}`,
      }),
    },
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
        color: theme.palette.text.primary, // #ffffff labels (icons set their own colour in BottomNav.jsx)
        // rounded box, a little inset from the top and bottom edge of the bar
        borderRadius: theme.shape.borderRadius,
        marginBlock: theme.spacing(0.5),
        // same hover as the crate cards (CardActionArea): faint white overlay, off on touch screens
        transition: theme.transitions.create(
          ["color", "padding-top", "background-color"],
          {
            duration: theme.transitions.duration.short,
          },
        ),
        "&:hover": {
          backgroundColor: theme.palette.action.hover,
          "@media (hover: none)": { backgroundColor: "transparent" },
        },
        // selected tab keeps the box (listed after hover so a tap on phones can't clear it)
        "&.Mui-selected": {
          color: theme.palette.primary.main,
          backgroundColor: theme.palette.action.selected, // 16% white, a bit lighter than hover (8%)
        },
      }),
      label: { fontWeight: 600 },
    },
  },

  // An error under the dialog's content gets some room above it.
  MuiDialogContent: {
    styleOverrides: {
      root: ({ theme }) => ({
        "& > * + .MuiAlert-root": { marginTop: theme.spacing(2) },
      }),
    },
  },
};
