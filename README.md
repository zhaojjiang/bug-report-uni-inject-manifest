vite.config 中 vitePluginUniInjectManifest 插件注入了 mp-weixin.appId 和 plugins

vitePluginUniInjectManifest 插件对 manifest-json-js 的修改可以流转到 vite2 插件中

npm run build 之后，dist/build/mp-weixin/project.config.json 中有注入的 appId

但是 app.json 中没有注入的 plugins
