import { createTheme, responsiveFontSizes, useTheme } from "@mui/material";
import { createMakeStyles } from "tss-react";

let theme = createTheme({
  palette: {
    primary: {
      main: "#FCCB30",
      contrastText: "#fff",
    },
    secondary: {
      main: "#0EC9E3",
    },
  },
  typography: {
    fontFamily: "Kojiro",
  },
});

theme = responsiveFontSizes(theme);

export const { makeStyles } = createMakeStyles({
  useTheme: useTheme as () => typeof theme,
});

export default theme;
