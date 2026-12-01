# 李彦毅 · Li Yanyi

- 个人主页：https://liyanyi1123.github.io/

GitHub Pages 从 main 分支根目录发布静态网站。主页支持完整中英文切换并记忆选择。
整站沿用六张插画参考图的风格，展示自我介绍、教育背景、实习经历、CultureWeave、
技能与爱好和联系方式。四段实习分别占主页内一个整屏，附公司 logo 和前后导航。
完整经历、学术成果与视频在六个阅读层中展示。
顶部导航连接关于我、教育背景、工作经历、作品集、技能与爱好、联系我六个模块，
并提供中文简历 PDF 下载；窄屏通过菜单展开导航。
主页按九屏上下滑动切换，支持滚轮、触屏滑动、顶部导航和翻页按钮；电脑端按钮在右下角，手机端位于每页内容末尾。
长页面可先滚动读完正文，再切换下一屏；系统启用减少动态效果时跳过滑动动画。
翻屏使用约 0.8 秒的缓入缓出和轻微内容滑入，连续导航可即时转向新的目标页面。
页面切换样式位于 `assets/pages.css`，正文及辅助说明字号统一比原版本增加 2px。

Research 和 Career 不再作为独立分类；旧路径 `/research/` 和 `/career/`
仅保留跳转到主页的兼容页面，不列入站点地图。

简历内容维护在 `content/profile.json`，中英文成对保存。
页面模板位于 `scripts/build.mjs`，样式与交互位于 `assets/site.css` 和 `assets/site.js`。
修改内容或模板后运行 `npm run build` 生成 `index.html`，无需安装依赖。
插画位于 `assets/art/`，由用户提供的参考图在本地去除旧文字后生成。
`*-hd-1600.webp` 和 `*-hd-3200.webp` 是本地超分辨率增强版本，浏览器通过
`srcset` 选择合适尺寸。实习使用独立的人像裁切图，原始图片继续保留。
实习布局与联系方式样式位于 `assets/experience.css`，公司 logo 位于 `assets/brands/`。
Instagram 账号维护在 `content/profile.json` 的 `instagram` 字段。
图片与图标来源及处理方式见 `docs/asset-sources.md`。
技能与爱好卡片维护在 `content/cards.json`，包含六张技能卡和三张爱好卡。
抽卡区沿用整站的手绘插画、黑色大字和纸白背景；当前卡牌与两层细线纸牌组成牌堆。
原高速公路检测项目已从网页内容中删除，其花束插画复用在抽卡区。
卡片支持随机抽取、前后翻页、点击或键盘翻面；每轮随机抽取不会重复。
爱好图片暂用 `assets/cards/image-placeholder.svg`，替换 JSON 中的 `image`
和中英文 `imageAlt` 后重新构建即可。图片下方的占位说明位于页面模板中。
卡片样式位于 `assets/cards.css`，下载文件位于 `assets/resume/liyanyi-resume.pdf`。
所有新文案和交互使用 HTML 实现，不依赖生图 API。
版式约定与验证要点见 `docs/design-reference.md`。
网站不包含 API Key，访问者的浏览器不会调用生图服务。

本地预览：`python3 -m http.server 4321 --bind 127.0.0.1`。
发布时保留 `.nojekyll`，确保 `_astro` 资源可用。

本站基于 MIT 授权的 [Astro Nano](https://github.com/markhorn-dev/astro-nano)。原始授权见 LICENSE。
