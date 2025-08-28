import path from "node:path";
// 下面这两个是幽灵依赖，不建议这么用
import { parse as jsoncParse } from "jsonc-parser";
import { createColors } from "picocolors";

const picocolors = createColors(true);

/**
 * @returns {import('vite').Plugin}
 */
export default function vitePluginUniInjectManifest(options = {}) {
  const vitePluginName = "vite:uni-inject-manifest";

  let config;
  let manifestPath;

  console.log(
    "[plugin] inject manifest:",
    picocolors.cyan(JSON.stringify(options, null, 2)),
  );

  return {
    name: vitePluginName,
    configResolved(resolvedConfig) {
      config = resolvedConfig;
      manifestPath = path.resolve(config.root, "src/manifest-json-js");
    },
    enforce: "pre",
    transform(code, id) {
      const idPath = path.resolve(id);

      if (idPath === manifestPath) {
        const json = jsoncParse(code);

        if (!json["mp-weixin"]["plugins"]) {
          json["mp-weixin"]["plugins"] = {};
        }

        json["mp-weixin"].appid = options.appId;
        options.plugins.forEach((plugin) => {
          if (!json["mp-weixin"]["plugins"][plugin.name]) {
            json["mp-weixin"]["plugins"][plugin.name] = {};
          }
          json["mp-weixin"]["plugins"][plugin.name]["provider"] = plugin.appId;
          json["mp-weixin"]["plugins"][plugin.name]["version"] = plugin.version;
        });

        code = JSON.stringify(json, null, 2);

        console.log(code);
      }

      return { code, map: null };
    },
  };
}
