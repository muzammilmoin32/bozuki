import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import { ThemeProvider } from "@mui/material";
import theme from "./utils/theme.ts";
import WalletContextProvider from "./provider/WalletProvider.tsx";

export const muiCache = createCache({
  key: "mui",
  prepend: true,
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <CacheProvider value={muiCache}>
    <ThemeProvider theme={theme}>
      <WalletContextProvider>
        <App />
      </WalletContextProvider>
    </ThemeProvider>
  </CacheProvider>
);
