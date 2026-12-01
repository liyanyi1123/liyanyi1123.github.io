import { readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const profile = JSON.parse(await readFile(new URL('content/profile.json', root), 'utf8'));
const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const text = value => `<span class="lang-zh" lang="zh-CN">${escape(value.zh)}</span><span class="lang-en" lang="en">${escape(value.en)}</span>`;
const pair = (zh, en) => text({zh,en});
const icon = name => `<svg class="icon" aria-hidden="true" width="20" height="20"><use href="#icon-${name}"></use></svg>`;
const heading = (number, zh, en, id) => `<div class="section-heading"><span class="section-number">${number}</span><h2 id="${id}-title">${pair(zh,en)}</h2></div>`;
const details = (items, label = {zh:'工作细节',en:'More about the work'}) => `<details class="entry-details"><summary>${text(label)}<span class="detail-icon">${icon('plus')}</span></summary><ul>${items.map(item=>`<li>${text(item)}</li>`).join('')}</ul></details>`;

const education = profile.education.map(entry => `<article class="education-entry"><p class="entry-date">${escape(entry.date)}</p><h3>${text(entry.school)}</h3><p class="degree">${text(entry.degree)}</p><p class="muted">${text(entry.faculty)}</p>${entry.courses ? details([{zh:`主修课程：${entry.courses.zh}`,en:`Coursework: ${entry.courses.en}`},{zh:`荣誉奖项：${entry.awards.zh}`,en:`Awards: ${entry.awards.en}`}],{zh:'课程与荣誉',en:'Coursework & awards'}) : ''}</article>`).join('');
const experience = profile.experience.map((entry,index) => `<article class="experience-entry"><div class="entry-identity"><p class="entry-date">${escape(entry.date)}</p><h3>${text(entry.company)}</h3><p class="entry-role">${text(entry.role)}</p><p class="entry-team">${text(entry.team)}</p></div><div class="entry-body"><p class="entry-summary">${text(entry.summary)}</p><dl class="highlights">${entry.highlights.map(item=>`<div><dt>${text(item.label)}</dt><dd>${escape(item.value)}</dd></div>`).join('')}</dl>${details(entry.details)}</div></article>`).join('');
const demos = [
  {id:'yi-inherit',zh:'彝族',en:'Yi',title:'Inherit'},
  {id:'dai-blessings-in-clear-water',zh:'傣族',en:'Dai',title:'Blessings in Clear Water'},
  {id:'zang-snowland-tibetan-elegance',zh:'藏族',en:'Zang',title:'Snowland Tibetan Elegance'}
];
const demoGallery = `<div class="project-media"><video id="culture-video" controls playsinline preload="none" width="1878" height="1080" poster="/demos/culturalweaver/yi-inherit.jpg" aria-label="CultureWeave project demo"><source src="/demos/culturalweaver/yi-inherit.mp4" type="video/mp4"><a href="/demos/culturalweaver/yi-inherit.mp4">${pair('打开视频','Open video')}</a></video><div class="demo-options" role="group" aria-label="视频选择 / Video selection">${demos.map((demo,index)=>`<button type="button" data-demo="${demo.id}" aria-pressed="${index===0}" aria-controls="culture-video">${pair(demo.zh,demo.en)}<span class="demo-name">${demo.title}</span></button>`).join('')}</div></div>`;
const projects = profile.projects.map((entry,index) => `<article class="project-entry"><div class="project-topline"><span class="project-number">0${index+1}</span><p class="entry-date">${escape(entry.date)}</p></div><div class="project-layout"><div class="project-copy"><p class="entry-team">${text(entry.role)}</p><h3>${text(entry.name)}</h3><p class="project-subtitle">${text(entry.subtitle)}</p><p class="entry-summary">${text(entry.summary)}</p>${details(entry.details,{zh:'项目细节',en:'Project details'})}<ul class="tech-list" aria-label="技术 / Technologies">${entry.stack.map(item=>`<li>${escape(item)}</li>`).join('')}</ul>${entry.url?`<a class="text-link" href="${escape(entry.url)}" target="_blank" rel="noopener noreferrer">${pair('查看 GitHub','View on GitHub')}${icon('arrow-up-right')}</a>`:''}</div>${index===0?demoGallery:`<div class="project-results"><p class="results-title">${pair('从识别，到实时响应。','From detection to real-time response.')}</p><dl><div><dt>${pair('推理延迟','Inference latency')}</dt><dd>18 <span>ms</span></dd></div><div><dt>${pair('极端场景召回率','Recall in extreme scenarios')}</dt><dd>&gt;93.8<span>%</span></dd></div><div><dt>${pair('模型体积减少','Reduction in model size')}</dt><dd>37<span>%</span></dd></div></dl></div>`}</div></article>`).join('');
const publications = profile.publications.map(entry=>`<li><div><h4>${text(entry.title)}</h4><p>${text(entry.authorship)}<span class="separator" aria-hidden="true">/</span>${escape(entry.venue)}</p></div><span class="publication-status">${text(entry.status)}</span></li>`).join('');

const html = `<!doctype html>
<html lang="zh-CN" data-language="zh">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light">
  <title>李彦毅 · Li Yanyi</title>
  <meta name="description" content="李彦毅的个人网站：教育背景、AI 产品与数据产品实习、项目和联系方式。Li Yanyi's education, experience and projects.">
  <link rel="canonical" href="https://liyanyi1123.github.io/">
  <link rel="icon" type="image/svg+xml" href="/liyanyi-mark.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="李彦毅 · Li Yanyi">
  <meta property="og:description" content="AI 产品 · 数据产品 · 生成式 AI / AI products, data products and generative AI.">
  <meta property="og:url" content="https://liyanyi1123.github.io/">
  <meta property="og:image" content="https://liyanyi1123.github.io/assets/hero-girl.webp">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="preload" href="/assets/hero-girl.webp" as="image" fetchpriority="high">
  <link rel="preload" href="/_astro/inter-latin-400-normal.C38fXH4l.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/site.css">
  <script>try{const language=localStorage.getItem('language')==='en'?'en':'zh';document.documentElement.dataset.language=language;document.documentElement.lang=language==='en'?'en':'zh-CN';}catch{}</script>
  <script src="/assets/site.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#main">${pair('跳转到正文','Skip to content')}</a>
  <svg class="icon-library" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>
    <symbol id="icon-arrow-up-right" viewBox="0 0 24 24"><path d="M7 7h10v10M7 17 17 7"/></symbol>
    <symbol id="icon-arrow-down" viewBox="0 0 24 24"><path d="M12 5v14m-7-7 7 7 7-7"/></symbol>
    <symbol id="icon-arrow-up" viewBox="0 0 24 24"><path d="M12 19V5m-7 7 7-7 7 7"/></symbol>
    <symbol id="icon-plus" viewBox="0 0 24 24"><path d="M5 12h14M12 5v14"/></symbol>
    <symbol id="icon-copy" viewBox="0 0 24 24"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></symbol>
    <symbol id="icon-menu" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></symbol>
  </defs></svg>
  <header class="site-header shell" id="top">
    <a class="wordmark" href="#top" aria-label="李彦毅 · Li Yanyi">LI<br>YANYI<span class="wordmark-dot" aria-hidden="true">.</span></a>
    <div class="header-controls"><nav id="site-nav" aria-label="主导航 / Main navigation">
      <a href="#education">${pair('教育','Education')}</a><a href="#experience">${pair('实习','Experience')}</a><a href="#projects">${pair('项目','Projects')}</a><a href="#contact">${pair('联系','Contact')}</a>
    </nav><div class="language-switch" role="group" aria-label="语言 / Language"><button type="button" data-language="zh" aria-pressed="true" lang="zh-CN">中</button><span aria-hidden="true">/</span><button type="button" data-language="en" aria-pressed="false" lang="en">EN</button></div><button class="icon-button menu-toggle" type="button" aria-label="菜单 / Menu" aria-controls="site-nav" aria-expanded="false" title="菜单 / Menu">${icon('menu')}</button></div>
  </header>
  <main id="main">
    <section class="hero shell" aria-labelledby="page-title">
      <img class="hero-art" src="/assets/hero-girl.webp" width="1090" height="1096" alt="闭眼托腮的手绘女孩 / A hand-drawn girl resting her face in her hands" fetchpriority="high">
      <p class="hero-rail" lang="en">YOU SHOULD ALWAYS<br>BE BRAVE.</p>
      <div class="hero-copy"><h1 id="page-title">${text(profile.name)}</h1><p class="hero-signature lang-zh" lang="en">Li Yanyi</p><p class="hero-signature lang-en" lang="zh-CN">李彦毅</p><p class="hero-role">${text(profile.role)}</p><p class="hero-intro">${text(profile.intro)}</p><a class="hero-link" href="#education">${pair('认识一下','A little about me')}${icon('arrow-down')}</a></div>
      <a class="hero-scroll" href="#education" aria-label="浏览简历 / Explore the resume" title="浏览简历 / Explore the resume">${icon('arrow-down')}</a>
    </section>
    <section id="education" class="resume-section shell" aria-labelledby="education-title">${heading('01','教育背景','Education','education')}<div class="education-grid">${education}</div></section>
    <section id="experience" class="experience-section" aria-labelledby="experience-title"><div class="shell resume-section">${heading('02','实习经历','Experience','experience')}<div class="experience-list">${experience}</div></div></section>
    <section id="projects" class="resume-section shell" aria-labelledby="projects-title">${heading('03','项目经历','Projects','projects')}<div class="project-list">${projects}</div><div class="publications"><h3>${pair('学术成果','Publications')}</h3><ul>${publications}</ul></div></section>
    <section id="contact" class="contact-section" aria-labelledby="contact-title"><div class="shell"><div class="contact-heading"><span class="section-number">04</span><h2 id="contact-title">${pair('保持联系。','Let’s talk.')}</h2></div><div class="contact-layout"><p class="contact-note">${pair('关于产品、技术，或一个新的想法。','About products, technology, or a new idea.')}<br>${pair('欢迎联系我。','I’d love to hear from you.')}</p><div class="contact-links"><a class="contact-email" href="mailto:${profile.email}">${profile.email}${icon('arrow-up-right')}</a><div class="phone-row"><span>${pair('手机号 / 微信','Phone / WeChat')}</span><a href="tel:+86${profile.phone}">${profile.phone}</a><button class="icon-button copy-phone" type="button" data-copy="${profile.phone}" aria-label="复制手机号和微信号 / Copy phone and WeChat number" title="复制 / Copy">${icon('copy')}</button></div><p class="copy-status" role="status" aria-live="polite"></p></div></div><footer class="footer"><p>&copy; 2026 李彦毅 · Li Yanyi</p><a class="back-to-top" href="#top">${pair('回到顶部','Back to top')}${icon('arrow-up')}</a></footer></div></section>
  </main>
</body>
</html>`;
await writeFile(new URL('index.html', root), html);
console.log('Built index.html from content/profile.json.');
