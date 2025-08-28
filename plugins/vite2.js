import path from "node:path";
// 下面这两个是幽灵依赖，不建议这么用
import { parse as jsoncParse } from "jsonc-parser";
import { createColors } from "picocolors";

const picocolors = createColors(true);

/**
 * @returns {import('vite').Plugin}
 */
export default function vite2(options = {}) {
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
        console.log("after inject:", code);
      }

      return { code, map: null };
    },
  };
}
