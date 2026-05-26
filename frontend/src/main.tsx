import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from './auth/AuthContext.tsx'
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter> {/* permite la navegación entre páginas sin recargar la página completa */}
      <AuthProvider> {/* proporciona el contexto de autenticación a toda la aplicación */}
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
