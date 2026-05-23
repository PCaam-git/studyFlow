import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter> {/* permite la navegación entre páginas sin recargar la página completa */}
      <App />
    </BrowserRouter>
  </StrictMode>,
);
