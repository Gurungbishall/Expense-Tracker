import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.js";
import { Toaster } from "./components/ui/sonner.js";

const rootElement = document.getElementById("root");
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <App />
      <Toaster richColors position="top-right" />
    </StrictMode>
  );
}
