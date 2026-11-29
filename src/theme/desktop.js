import { createTheme } from "@mui/material/styles";
import theme from "./index.js";

export default createTheme(theme, {
  components: {
    MuiContainer: {
      defaultProps: { maxWidth: "md" },
    },
  },
});
