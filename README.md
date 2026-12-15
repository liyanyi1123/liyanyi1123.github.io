# 李彦毅 · Li Yanyi

- 个人主页：https://yanyili.space/

GitHub Pages 从 main 分支根目录发布静态网站。主页支持完整中英文切换并记忆选择。
整站沿用六张插画参考图的风格，展示自我介绍、教育背景、实习经历、CultureWeave、
技能与爱好和联系方式。四段实习分别占主页内一个整屏，附公司 logo 和前后导航。
完整经历、项目文字与学术成果在六个阅读层中展示；作品集主屏直接展示三段可切换的视频。
顶部导航连接关于我、教育背景、工作经历、作品集、技能与爱好、联系我六个模块，
并提供中文简历 PDF 下载；窄屏通过菜单展开导航。
主页按十屏上下滑动切换，支持滚轮、触屏滑动、顶部导航和翻页按钮；电脑端按钮在右下角，手机端位于每页内容末尾。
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
学校 logo 位于各教育条目名称上方。联系页的低调更新日期来自 `content/profile.json` 的 `updatedAt` 字段。
图片与图标来源及处理方式见 `docs/asset-sources.md`。
技能与爱好卡片维护在 `content/cards.json`，包含六张技能卡和四张爱好卡。
抽卡区沿用整站的手绘插画、黑色大字和纸白背景；当前卡牌与两层细线纸牌组成牌堆。
原高速公路检测项目已从网页内容中删除，其花束插画复用在抽卡区。
卡片支持随机抽取、前后翻页、点击或键盘翻面；每轮随机抽取不会重复。
照片、视频和封面位于 `assets/cards/`；多模态生成使用已有 CultureWeave 项目画面。
JSON 中的 `image` 指定图片或视频封面，`video` 指定可选视频，`imageAlt` 保存双语描述，
`imageFit: "contain"` 保留完整画面，`imageSource` 为外部配图显示来源链接。
可见视频默认静音循环播放，悬浮或键盘聚焦时显示播放和声音按钮，触屏端一直显示。
翻面、换卡、离开页面或打开阅读层时暂停并静音；减少动态效果模式下需手动播放。
每次构建为样式与脚本生成内容版本号，避免旧缓存与新页面混用。
卡片样式位于 `assets/cards.css`，下载文件位于 `assets/resume/liyanyi-resume.pdf`。
实习与项目内容已按 2026 年 12 月的最新简历同步，中英文同时维护。作品集包含 CultureWeave
及 CLIP–ViT 数字作品查重与溯源两个项目，各有概览和完整详情；项目指标保留评测集与基线口径。
下载简历链接带有文件内容版本号，以避免更新后仍下载到缓存的旧版本。
所有新文案和交互使用 HTML 实现，不依赖生图 API。
版式约定与验证要点见 `docs/design-reference.md`。
网站不包含 API Key，访问者的浏览器不会调用生图服务。

本地预览：`python3 -m http.server 4321 --bind 127.0.0.1`。
发布时保留 `.nojekyll`，确保 `_astro` 资源可用。

本站基于 MIT 授权的 [Astro Nano](https://github.com/markhorn-dev/astro-nano)。原始授权见 LICENSE。
