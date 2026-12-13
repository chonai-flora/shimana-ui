import "@fontsource-variable/noto-sans-jp/wght.css";
import "./shimana-ui/theme/themes.css";
import "./shimana-ui/theme/global.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";

const root = document.getElementById("root");
if (!root) throw new Error("#rootがない");

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
