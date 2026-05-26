/// <reference types="vitest/config" />

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Configuración de Vite para ejecutar la aplicación React
// y las pruebas automatizadas con Vitest.
export default defineConfig({
  plugins: [react()],

  test: {
    // jsdom simula un navegador para poder probar componentes React.
    environment: "jsdom",

    // Este archivo se ejecuta antes de los tests para cargar
    // las utilidades comunes de Testing Library.
    setupFiles: "./src/setupTests.ts",
  },
});
