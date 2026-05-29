import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// React Compiler is enabled via babel plugin inside @vitejs/plugin-react
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [
          "babel-plugin-react-compiler", // React Compiler — auto-memoizes your components
        ],
      },
    }),
  ],
});
