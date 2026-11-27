import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: "animation", test: /node_modules\/(gsap|framer-motion|motion-dom|motion-utils)\// },
          ],
        },
      },
    },
  },
});
