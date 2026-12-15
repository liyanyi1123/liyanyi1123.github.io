import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const root = new URL('../', import.meta.url);
const siteUrl = 'https://yanyili.space';
// Keep each page release paired with its styles and behavior in browser caches.
const assetUrls = Object.fromEntries(await Promise.all(
  ['site.css', 'cards.css', 'experience.css', 'pages.css', 'site.js'].map(async name => {
    const content = await readFile(new URL(`assets/${name}`, root));
    const version = createHash('sha256').update(content).digest('hex').slice(0, 12);
    return [name, `/assets/${name}?v=${version}`];
  })
));
const profile = JSON.parse(await readFile(new URL('content/profile.json', root), 'utf8'));
const cards = JSON.parse(await readFile(new URL('content/cards.json', root), 'utf8'));
const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const text = value => `<span class="lang-zh" lang="zh-CN">${escape(value.zh)}</span><span class="lang-en" lang="en">${escape(value.en)}</span>`;
const pair = (zh, en) => text({ zh, en });
const icon = name => `<svg class="icon" aria-hidden="true" width="20" height="20"><use href="#icon-${name}"></use></svg>`;
const pageIds = ['introduction', 'education', ...profile.experience.map(entry => `experience-${entry.id}`), ...profile.projects.map(entry => entry.id), 'skills', 'contact'];
const resumeVersion = createHash('sha256').update(await readFile(new URL('assets/resume/liyanyi-resume.pdf', root))).digest('hex').slice(0, 12);
const pageFooter = id => {
  const index = pageIds.indexOf(id);
  return `<nav class="page-footer" aria-label="页面切换 / Page navigation"><button class="icon-button previous-screen" type="button" data-page-target="${pageIds[Math.max(0, index - 1)]}" aria-label="上一屏 / Previous page" title="上一屏 / Previous page" ${index === 0 ? 'disabled' : ''}>${icon('arrow-down')}</button><span class="page-progress"><span>${String(index + 1).padStart(2, '0')}</span><span>/</span><span>${String(pageIds.length).padStart(2, '0')}</span></span><button class="icon-button next-screen" type="button" data-page-target="${pageIds[Math.min(pageIds.length - 1, index + 1)]}" aria-label="下一屏 / Next page" title="下一屏 / Next page" ${index === pageIds.length - 1 ? 'disabled' : ''}>${icon('arrow-down')}</button></nav>`;
};
const languageSwitch = () => `<div class="language-switch" role="group" aria-label="语言 / Language"><button type="button" data-language="zh" aria-pressed="true">中</button><span aria-hidden="true">/</span><button type="button" data-language="en" aria-pressed="false">EN</button></div>`;
const openReading = (id, zh = '展开阅读', en = 'Read more', symbol = 'arrow-up-right') => `<button class="reading-link" type="button" data-dialog="${id}" aria-haspopup="dialog">${pair(zh, en)}${icon(symbol)}</button>`;
const artSizes = '(max-width: 760px) 930px, (max-width: 1600px) 100vw, 1600px';
const artSet = name => `/assets/art/${name}-hd-1600.webp 1600w, /assets/art/${name}-hd-3200.webp 3200w`;
const art = (name, alt, eager = false) => `<img class="spread-art" src="/assets/art/${name}-hd-1600.webp" srcset="${artSet(name)}" sizes="${artSizes}" width="1600" height="898" alt="${escape(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
const bullets = values => `<ul class="reading-bullets">${values.map(value => `<li>${text(value)}</li>`).join('')}</ul>`;
const metrics = (items, className) => `<dl class="${className}">${items.map(item => `<div><dt>${text(item.label)}</dt><dd>${escape(item.value)}</dd></div>`).join('')}</dl>`;
const dialog = (id, title, artName, body) => `<dialog class="reading-dialog${artName ? '' : ' reading-dialog-text'}" id="${id}" aria-labelledby="${id}-title"><header class="reading-toolbar"><a href="#introduction" class="reading-brand" data-close>LI YANYI.</a><div class="reading-tools">${languageSwitch()}<button class="icon-button close-dialog" type="button" data-close aria-label="关闭 / Close" title="关闭 / Close">${icon('x')}</button></div></header><div class="reading-layout">${artName ? `<aside class="reading-aside"><h2 id="${id}-title">${text(title)}</h2><img src="/assets/art/${artName}-hd-1600.webp" alt="" width="730" height="410" loading="lazy"></aside>` : `<h2 class="visually-hidden" id="${id}-title">${text(title)}</h2>`}<div class="reading-content">${body}</div></div></dialog>`;

const educationBody = profile.education.map(entry => `<article class="reading-entry"><p class="date">${entry.date}</p><h3>${text(entry.school)}</h3><p class="reading-role">${text(entry.degree)}</p><p>${text(entry.faculty)}</p>${entry.courses ? `<h4>${pair('主修课程','Coursework')}</h4><p>${text(entry.courses)}</p><h4>${pair('荣誉奖项','Awards')}</h4><p>${text(entry.awards)}</p>` : ''}</article>`).join('');
const experienceDialogs = profile.experience.map((entry, index) => dialog(`experience-${index}`, entry.company, null, `<p class="date">${entry.date}</p><h3>${text(entry.role)}</h3><p class="reading-role">${text(entry.team)}</p><p>${text(entry.summary)}</p><dl class="reading-metrics">${entry.highlights.map(item => `<div><dt>${text(item.label)}</dt><dd>${escape(item.value)}</dd></div>`).join('')}</dl>${bullets(entry.details)}`)).join('');
const demos = [
  { id: 'yi-inherit', zh: '彝族', en: 'Yi' },
  { id: 'dai-blessings-in-clear-water', zh: '傣族', en: 'Dai' },
  { id: 'zang-snowland-tibetan-elegance', zh: '藏族', en: 'Zang' }
];
const demoGallery = `<div class="demo-gallery"><video id="culture-video" controls muted playsinline preload="none" poster="/demos/culturalweaver/yi-inherit.jpg" width="1878" height="1080" aria-label="CultureWeave project demo"><source src="/demos/culturalweaver/yi-inherit.mp4" type="video/mp4"><a href="/demos/culturalweaver/yi-inherit.mp4">${pair('打开视频','Open video')}</a></video><div class="demo-options" role="group" aria-label="视频选择 / Video selection">${demos.map((demo,index) => `<button type="button" data-demo="${demo.id}" aria-pressed="${index === 0}" aria-controls="culture-video">${pair(demo.zh,demo.en)}</button>`).join('')}</div></div>`;
const publications = `<section class="reading-publications"><h3>${pair('学术成果','Publications')}</h3>${profile.publications.map(entry => `<article><h4>${text(entry.title)}</h4><p>${text(entry.authorship)} / ${entry.venue} / ${text(entry.status)}</p></article>`).join('')}</section>`;
const projectDialogs = profile.projects.map((entry,index) => dialog(`project-${index}`, entry.name, null, `<p class="date">${entry.date}</p><h3>${text(entry.name)}</h3><p class="reading-role">${text(entry.subtitle)} · ${text(entry.role)}</p><p>${text(entry.summary)}</p>${metrics(entry.highlights, 'reading-metrics')}${bullets(entry.details)}<p class="technology-list">${entry.stack.map(escape).join(' / ')}</p>${entry.url ? `<a class="reading-link" href="${entry.url}" target="_blank" rel="noopener noreferrer">${pair('查看 GitHub','View on GitHub')}${icon('arrow-up-right')}</a>` : ''}${entry.showPublications ? publications : ''}`)).join('');
const artwork = profile.projects.find(entry => entry.id === 'artwork-similarity');
const experiencePages = profile.experience.map((entry, index) => {
  const illustration = entry.illustration;
  const previous = index ? `experience-${profile.experience[index - 1].id}` : 'education';
  const next = index < profile.experience.length - 1 ? `experience-${profile.experience[index + 1].id}` : 'portfolio';
  return `<div class="page-screen" data-page="experience-${entry.id}"><section class="experience-page" id="experience-${entry.id}" aria-labelledby="experience-${entry.id}-title">
    <div class="experience-visual" aria-hidden="true"><img class="spread-art" src="/assets/art/${escape(illustration.name)}-800.webp" srcset="/assets/art/${escape(illustration.name)}-800.webp 800w, /assets/art/${escape(illustration.name)}-1600.webp 1600w" sizes="(max-width: 760px) max(100vw, 440px), max(720px, calc(100svh - 88px))" width="${illustration.width}" height="${illustration.height}" alt="" loading="lazy" decoding="async"><span class="experience-page-number">${String(index + 1).padStart(2, '0')}</span><p class="experience-page-label">${pair('工作经历','EXPERIENCE')}</p></div>
    <article class="experience-copy">
      <div class="company-heading"><img class="company-logo" src="${escape(entry.logo)}" width="52" height="52" alt="" loading="lazy"><div class="company-line"><h2 id="experience-${entry.id}-title">${text(entry.company)}</h2><span class="company-separator" aria-hidden="true">-</span><p class="experience-team">${text(entry.team)}</p></div></div>
      <div class="experience-meta"><span>${text(entry.role)}</span><span class="date">${entry.date}</span></div>
      <p class="experience-summary">${text(entry.summary)}</p>
      <dl class="experience-metrics">${entry.highlights.map(item => `<div><dt>${text(item.label)}</dt><dd>${escape(item.value)}</dd></div>`).join('')}</dl>
      ${openReading(`experience-${index}`, '完整经历', 'Full experience')}
      <nav class="experience-pagination" aria-label="实习经历翻页 / Internship pages"><a class="icon-button previous-experience" href="#${previous}" aria-label="上一页 / Previous page" title="上一页 / Previous page">${icon('arrow-down')}</a><span>${String(index + 1).padStart(2, '0')} <span aria-hidden="true">/</span> ${String(profile.experience.length).padStart(2, '0')}</span><a class="icon-button next-experience" href="#${next}" aria-label="下一页 / Next page" title="下一页 / Next page">${icon('arrow-down')}</a></nav>
    </article>
  </section>${pageFooter(`experience-${entry.id}`)}</div>`;
}).join('');
const educationTiles = profile.education.map((entry,index) => `<article class="school school-${index}"><img class="school-logo" src="${escape(entry.logo)}" alt="" width="100" height="64" loading="lazy"><h3>${text(entry.school)}</h3><p class="date">${entry.date}</p><p>${text(entry.degree)}</p>${index === 1 ? openReading('education-reading', '课程与荣誉', 'Coursework & awards') : ''}</article>`).join('');
const navItems = [
  ['introduction','关于我','About'],['education','教育背景','Education'],['experience','工作经历','Experience'],
  ['portfolio','作品集','Portfolio'],['skills','技能与爱好','Skills & Life'],['contact','联系我','Contact']
];
const cardCount = kind => cards.filter(card => card.kind === kind).length;
const cardMedia = card => `<div class="card-media ${card.imageFit === 'contain' ? 'media-contain' : ''}">
  ${card.video ? `<video id="video-${escape(card.id)}" data-src="${escape(card.video)}" poster="${escape(card.image)}" muted loop playsinline preload="none" aria-label="${escape(card.imageAlt.zh)} / ${escape(card.imageAlt.en)}"></video><div class="card-video-controls"><button class="media-control video-play" type="button" aria-controls="video-${escape(card.id)}" aria-label="播放视频" title="播放视频">${icon('media-play')}${icon('pause')}</button><button class="media-control video-sound" type="button" aria-controls="video-${escape(card.id)}" aria-pressed="false" aria-label="开启声音" title="开启声音">${icon('volume-x')}${icon('volume-2')}</button></div>` : `<img src="${escape(card.image)}" alt="${escape(card.imageAlt.zh)} / ${escape(card.imageAlt.en)}" width="800" height="520" loading="lazy" decoding="async">`}
${card.imageSource ? `<a class="card-media-credit" href="${escape(card.imageSource)}" target="_blank" rel="noopener noreferrer">${pair('配图','Photo')} · Unsplash</a>` : ''}
</div>`;
const profileCards = cards.map((card,index) => `<div class="profile-card ${card.kind}-card" data-card="${escape(card.id)}" data-flipped="false" role="group" aria-label="${escape(card.title.zh)} / ${escape(card.title.en)}" ${index ? 'hidden' : ''}>
  <div class="card-inner">
    <div class="card-face card-front" aria-hidden="false">
      <span class="card-topline"><span>${escape(card.eyebrow)}</span><span>${card.kind === 'skill' ? pair('技能','SKILL') : pair('爱好','LIFE')}</span></span>
      ${cardMedia(card)}
      <span class="card-summary"><span class="card-kicker">${pair('我的档案','PERSONAL FILE')}</span><span class="card-name">${text(card.title)}</span><span class="card-subtitle">${text(card.subtitle)}</span></span>
      <span class="card-bottomline"><span>${String(index+1).padStart(2,'0')} / ${String(cards.length).padStart(2,'0')}</span><button class="card-flip" type="button" aria-pressed="false">${pair('翻面','Flip')}${icon('arrow-up-right')}</button></span>
    </div>
    <div class="card-face card-back" aria-hidden="true" inert>
      <span class="card-topline"><span>${escape(card.eyebrow)}</span><span>${String(index+1).padStart(2,'0')}</span></span>
      <span class="card-back-content" id="card-${escape(card.id)}-details"><span class="card-name">${text(card.title)}</span><span class="card-description">${text(card.description)}</span><span class="card-evidence">${text(card.evidence)}</span></span>
      <span class="card-bottomline"><span>LI YANYI</span><button class="card-flip" type="button" aria-pressed="false">${pair('返回正面','Front')}${icon('arrow-up-right')}</button></span>
    </div>
  </div>
</div>`).join('');
const skillsSection = `<div class="page-screen" data-page="skills"><section class="skills-section" id="skills" data-nav-section aria-labelledby="skills-title">
  <header class="skills-heading"><p class="section-index">05 / LI YANYI</p><h2 id="skills-title">${pair('技能与爱好','SKILLS & LIFE')}</h2><p>${pair('把想法做成产品，也为生活保留好奇。','Build products. Stay curious about life.')}</p></header>
  <div class="skills-illustration" aria-hidden="true"><img src="/assets/art/highway-hd-1600.webp" srcset="${artSet('highway')}" sizes="(max-width: 760px) 680px, (max-width: 1600px) 58vw, 928px" width="1600" height="886" alt="" loading="lazy" decoding="async"></div>
  <div class="card-table">
    <div class="drawn-column"><div class="profile-cards" id="profile-cards">${profileCards}</div><div class="card-pagination"><button class="icon-button previous-card" type="button" aria-label="上一张 / Previous card" title="上一张 / Previous card">${icon('arrow-down')}</button><button class="draw-card" type="button" data-draw aria-controls="profile-cards">${pair('抽一张','Draw a card')}${icon('arrow-up-right')}</button><button class="icon-button next-card" type="button" aria-label="下一张 / Next card" title="下一张 / Next card">${icon('arrow-down')}</button></div><div class="deck-footer"><output class="card-position"><span data-card-position>01</span><span class="page-divider" aria-hidden="true">/</span><span>${String(cards.length).padStart(2,'0')}</span></output><p class="deck-discovered">${pair('已探索','Explored')} <span data-discovered>1</span> / ${cards.length}</p></div></div>
  </div><p class="deck-count">${pair(`${cardCount('skill')} 张技能 · ${cardCount('hobby')} 张爱好`,`${cardCount('skill')} skills · ${cardCount('hobby')} interests`)}</p><p class="visually-hidden card-status" role="status" aria-live="polite" aria-atomic="true"></p>
</section>${pageFooter('skills')}</div>`;

const html = `<!doctype html>
<html lang="zh-CN" data-language="zh">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light">
  <title>李彦毅 · Li Yanyi</title>
  <meta name="description" content="李彦毅的个人网站：理工科背景、四段 AI 与数据产品实习经历、CultureWeave 和数字作品查重与溯源项目。Li Yanyi's illustrated portfolio and bilingual resume.">
  <link rel="canonical" href="${siteUrl}/">
  <link rel="icon" type="image/svg+xml" href="/liyanyi-mark.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="李彦毅 · Li Yanyi">
  <meta property="og:description" content="保持好奇，把想法变成产品。Stay curious. Turn ideas into products.">
  <meta property="og:url" content="${siteUrl}/">
  <meta property="og:image" content="${siteUrl}/assets/art/introduction.webp">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="preload" href="/assets/art/introduction-hd-1600.webp" imagesrcset="${artSet('introduction')}" imagesizes="${artSizes}" as="image" fetchpriority="high">
  <link rel="stylesheet" href="${assetUrls['site.css']}">
  <link rel="stylesheet" href="${assetUrls['cards.css']}">
  <link rel="stylesheet" href="${assetUrls['experience.css']}">
  <link rel="stylesheet" href="${assetUrls['pages.css']}">
  <script>try{const language=localStorage.getItem('language')==='en'?'en':'zh';document.documentElement.dataset.language=language;document.documentElement.lang=language==='en'?'en':'zh-CN';}catch{}</script>
  <script src="${assetUrls['site.js']}" defer></script>
</head>
<body>
  <a class="skip-link" href="#main">${pair('跳转到正文','Skip to content')}</a>
  <svg class="icon-library" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>
    <symbol id="icon-arrow-up-right" viewBox="0 0 24 24"><path d="M7 7h10v10M7 17 17 7"/></symbol>
    <symbol id="icon-arrow-down" viewBox="0 0 24 24"><path d="M12 5v14m-7-7 7 7 7-7"/></symbol>
    <symbol id="icon-x" viewBox="0 0 24 24"><path d="m18 6-12 12M6 6l12 12"/></symbol>
    <symbol id="icon-copy" viewBox="0 0 24 24"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></symbol>
    <symbol id="icon-menu" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></symbol>
    <symbol id="icon-play" viewBox="0 0 24 24"><path d="m9 5 12 7-12 7V5Z"/></symbol>
    <symbol id="icon-media-play" viewBox="0 0 24 24"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></symbol>
    <symbol id="icon-pause" viewBox="0 0 24 24"><rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/></symbol>
    <symbol id="icon-volume-x" viewBox="0 0 24 24"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="m22 9-6 6m0-6 6 6"/></symbol>
    <symbol id="icon-volume-2" viewBox="0 0 24 24"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6m3.364-9.364a9 9 0 0 1 0 12.728"/></symbol>
  </defs></svg>
  <header class="site-tools"><a class="site-brand" href="#introduction" aria-label="李彦毅 · Li Yanyi"><span class="brand-mark" aria-hidden="true">Y</span><span>LI YANYI</span></a><nav id="site-nav" aria-label="主导航 / Main navigation">${navItems.map(([id,zh,en],index) => `<a class="nav-link" href="#${id}" ${index === 0 ? 'aria-current="location"' : ''}>${pair(zh,en)}</a>`).join('')}</nav><div class="header-actions">${languageSwitch()}<a class="resume-download" href="/assets/resume/liyanyi-resume.pdf?v=${resumeVersion}" download="Li-Yanyi-Resume.pdf" aria-label="下载中文简历 PDF / Download resume in Chinese" title="下载中文简历 PDF / Download resume in Chinese"><span>${pair('下载简历','Resume')}</span>${icon('arrow-down')}</a><button class="icon-button menu-toggle" type="button" aria-label="目录 / Menu" aria-controls="site-nav" aria-expanded="false" title="目录 / Menu">${icon('menu')}</button></div></header>
  <main id="main">
    <div class="page-screen" data-page="introduction">
    <section class="spread introduction" id="introduction" data-nav-section aria-labelledby="introduction-title">
      ${art('introduction','闭眼托腮的手绘女孩 / A hand-drawn girl resting her face in her hands',true)}
      <a class="cover-wordmark" href="#introduction" aria-label="李彦毅 · Li Yanyi">LI YANYI</a>
      <p class="cover-rail" lang="en">ALWAYS STAY CURIOUS<br>KEEP CREATING</p>
      <div class="cover-title"><h1 id="introduction-title">${pair('李彦毅','YANYI')}</h1><p>${pair('保持好奇 · 创造价值','STAY CURIOUS')}</p></div>
      <p class="cover-role">${text(profile.role)}</p>
      <div class="cover-note"><p>${text(profile.intro)}</p><a class="reading-link" href="#education">${pair('认识一下','Meet Li Yanyi')}${icon('arrow-down')}</a></div>
    </section>
    ${pageFooter('introduction')}</div>
    <div class="page-screen" data-page="education">
    <section class="spread education" id="education" data-nav-section aria-labelledby="education-title">
      ${art('education','红发女孩与两个人物小插画 / A red-haired girl and two small illustrated figures')}
      <h2 class="education-title vertical-title" id="education-title">${pair('教育背景','EDUCATION')}</h2>
      ${educationTiles}
      <div class="education-note"><h3>${pair('学无止境','LEARN')}</h3><p>${pair('从通信到AI，关注技术如何走进真实场景。让每一次学习，成为下一次创造的起点。','From telecommunications to AI, exploring how technology works in the real world, and turning each new lesson into something to build.')}</p></div>
    </section>
    ${pageFooter('education')}</div>
    <div id="experience" data-nav-section>${experiencePages}</div>
    <div id="portfolio" data-nav-section>
    <div class="page-screen" data-page="cultureweave">
    <section class="spread cultureweave" id="cultureweave" aria-labelledby="cultureweave-title">
      ${art('cultureweave','蓝黄雨伞下的手绘女孩 / A hand-drawn girl beneath a blue and yellow umbrella')}
      <div class="culture-copy"><h2 id="cultureweave-title" lang="en">CultureWeave</h2><h3>${pair('文化叙事 · 可控生成','Cultural stories · Guided creation')}</h3><p class="project-credit">${pair('ACM VINCI’26 · 第一作者 · 已发表', "ACM VINCI '26 · First author · Published")}</p>${demoGallery}${metrics(profile.projects[0].highlights, 'project-metrics')}${openReading('project-0','项目详情','Project details')}</div>
    </section>
    ${pageFooter('cultureweave')}</div>
    <div class="page-screen" data-page="${artwork.id}">
    <section class="artwork-project" id="${artwork.id}" aria-labelledby="artwork-title">
      <div class="artwork-visual" aria-hidden="true"><img src="/assets/art/experience-portrait-hd-1600.webp" width="1600" height="1581" alt="" loading="lazy" decoding="async"><span class="artwork-number">02</span></div>
      <article class="artwork-copy">
        <p class="project-eyebrow">CLIP–ViT / ${artwork.date}</p>
        <h2 id="artwork-title">${text(artwork.name)}</h2>
        <h3>${text(artwork.subtitle)}</h3>
        <p class="project-credit">${text(artwork.role)}</p>
        <p class="project-summary">${text(artwork.summary)}</p>
        ${metrics(artwork.highlights, 'project-metrics')}
        <p class="project-method">${pair('PyTorch · 双模型特征提取 · 联合阈值判定', 'PyTorch · Dual-model features · Joint thresholds')}</p>
        <div class="project-actions">${openReading('project-1','项目详情','Project details')}<a class="reading-link" href="${artwork.url}" target="_blank" rel="noopener noreferrer">${pair('查看 GitHub','View on GitHub')}${icon('arrow-up-right')}</a></div>
      </article>
    </section>
    ${pageFooter(artwork.id)}</div>
    </div>
    ${skillsSection}
    <div class="page-screen" data-page="contact">
    <section class="spread contact" id="contact" data-nav-section aria-labelledby="contact-title">
      ${art('contact','抱着猫的短发女孩 / A short-haired girl holding a cat')}
      <header class="contact-heading"><h2 class="contact-title" id="contact-title">${pair('保持联系','LET’S TALK')}</h2><p class="contact-intro">${pair('关于产品、技术，或一个新的想法。','About products, technology, or a new idea.')}</p></header>
      <div class="contact-info">
        <div class="contact-channels">
          <a class="contact-channel" href="mailto:${profile.email}"><img src="/assets/icons/mail.svg" width="22" height="22" alt=""><span><span class="contact-label">Email</span><span class="contact-value">${profile.email}</span></span></a>
          <div class="contact-channel"><img src="/assets/icons/wechat.svg" width="22" height="22" alt=""><span><span class="contact-label">${pair('微信 / 手机','WeChat / Phone')}</span><span class="contact-phone-value"><a class="contact-value" href="tel:+86${profile.phone}">${profile.phone}</a><button class="icon-button copy-phone" type="button" data-copy="${profile.phone}" aria-label="复制手机号和微信号 / Copy phone and WeChat number" title="复制 / Copy">${icon('copy')}</button></span></span></div>
          <a class="contact-channel" href="https://www.instagram.com/${escape(profile.instagram)}/" target="_blank" rel="noopener noreferrer"><img src="/assets/icons/instagram.svg" width="22" height="22" alt=""><span><span class="contact-label">Instagram</span><span class="contact-value">@${escape(profile.instagram)}</span></span></a>
        </div><p class="copy-status" role="status" aria-live="polite"></p>
      </div>
      <p class="contact-rail" lang="en">LET’S KEEP IN TOUCH</p>
      <p class="contact-wordmark"><span lang="en">${escape(profile.name.en.toUpperCase())}</span><span class="contact-name-zh" lang="zh-CN">${escape(profile.name.zh)}</span></p>
      <div class="closing"><p>${pair('期待与你相识','GO STRAIGHT')}</p><strong>${pair('谢谢','THANKS')}</strong></div>
      <p class="site-updated">${pair('最后更新','Last updated')} <time datetime="${escape(profile.updatedAt)}">${profile.updatedAt.split('-').map(Number).join('.')}</time></p>
    </section>
    ${pageFooter('contact')}</div>
  </main>
  <nav class="page-switcher" aria-label="页面切换 / Page navigation"><button class="icon-button previous-page" type="button" aria-label="上一屏 / Previous page" title="上一屏 / Previous page" disabled>${icon('arrow-down')}</button><output class="page-progress" aria-live="polite" aria-atomic="true"><span data-page-position>01</span><span aria-hidden="true">/</span><span>${String(pageIds.length).padStart(2, '0')}</span></output><button class="icon-button next-page" type="button" aria-label="下一屏 / Next page" title="下一屏 / Next page">${icon('arrow-down')}</button></nav>
  ${dialog('education-reading', {zh:'教育背景',en:'Education'}, 'education', educationBody)}
  ${experienceDialogs}
  ${projectDialogs}
</body>
</html>`;
await writeFile(new URL('index.html', root), html);
console.log(`Built ${pageIds.length} screens, ${profile.experience.length} internship pages, ${profile.projects.length} projects, ${cards.length} illustrated profile cards and ${1 + profile.experience.length + profile.projects.length} bilingual reading dialogs.`);
