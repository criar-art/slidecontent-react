import { resolve } from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import cssInjectedByJsPlugin from "vite-plugin-css-injected-by-js";

// React is provided by the app (peerDependency): bundling `react/jsx-runtime`
// would tie the output to the React version used at build time.
const isExternal = (id: string) => /^react(-dom)?($|\/)/.test(id);

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [cssInjectedByJsPlugin(), react()],
  // public/ holds the demo images, not package files
  publicDir: false,
  build: {
    lib: {
      entry: resolve(import.meta.dirname, "src/main-module.tsx"),
      name: "SlideContentReact",
      // the proper extensions will be added
      fileName: "slidecontent-react",
    },
    rollupOptions: {
      external: isExternal,
      output: {
        exports: "named",
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
          "react/jsx-runtime": "ReactJSXRuntime",
        },
      },
    },
  },
});
