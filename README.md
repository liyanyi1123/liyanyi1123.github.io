# 李彦毅 · Li Yanyi

- 个人主页：https://liyanyi1123.github.io/

GitHub Pages 从 main 分支根目录发布静态网站。主页支持完整中英文切换并记忆选择。
整站按六张插画参考图排布：自我介绍、教育背景、实习经历、CultureWeave、
高速公路检测和联系方式。完整简历、学术成果与视频在七个阅读层中展示。

Research 和 Career 不再作为独立分类；旧路径 `/research/` 和 `/career/`
仅保留跳转到主页的兼容页面，不列入站点地图。

简历内容维护在 `content/profile.json`，中英文成对保存。
页面模板位于 `scripts/build.mjs`，样式与交互位于 `assets/site.css` 和 `assets/site.js`。
修改内容或模板后运行 `npm run build` 生成 `index.html`，无需安装依赖。
六屏插画位于 `assets/art/`，由用户提供的参考图在本地去除旧文字后生成。
所有新文案和交互使用 HTML 实现，不依赖生图 API。
版式约定与验证要点见 `docs/design-reference.md`。
网站不包含 API Key，访问者的浏览器不会调用生图服务。

本地预览：`python3 -m http.server 4321 --bind 127.0.0.1`。
发布时保留 `.nojekyll`，确保 `_astro` 资源可用。

本站基于 MIT 授权的 [Astro Nano](https://github.com/markhorn-dev/astro-nano)。原始授权见 LICENSE。
