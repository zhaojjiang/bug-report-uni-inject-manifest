import { defineConfig } from "vite";
import uni from "@dcloudio/vite-plugin-uni";
import vitePluginUniInjectManifest from "./plugins/vite-plugin-uni-inject-manifest";
import vite2 from "./plugins/vite2";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vitePluginUniInjectManifest({
      appId: "inj-appid",
      plugins: [{
        name: "inj-plugin-name",
        version: "inj-version",
        appId: "inj-plugin-appid",
      }],
    }),
    vite2(),
    uni(),
  ],
});
