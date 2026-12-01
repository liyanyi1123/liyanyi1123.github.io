(() => {
  const root = document.documentElement;
  const languageButtons = [...document.querySelectorAll('button[data-language]')];
  const menu = document.querySelector('#site-nav');
  const menuButton = document.querySelector('.menu-toggle');
  const copyStatus = document.querySelector('.copy-status');
  const dialogs = [...document.querySelectorAll('.reading-dialog')];

  function setLanguage(language) {
    const value = language === 'en' ? 'en' : 'zh';
    root.dataset.language = value;
    root.lang = value === 'en' ? 'en' : 'zh-CN';
    languageButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === value)));
    copyStatus.textContent = '';
    try { localStorage.setItem('language', value); } catch {}
  }
  languageButtons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.language)));
  setLanguage(root.dataset.language);

  function closeMenu() {
    menu.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
  }
  menuButton.addEventListener('click', () => {
    const open = menu.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('is-open')) {
      closeMenu();
      menuButton.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
  });

  document.querySelectorAll('[data-dialog]').forEach(button => button.addEventListener('click', () => {
    closeMenu();
    const dialog = document.getElementById(button.dataset.dialog);
    document.body.classList.add('dialog-open');
    dialog.showModal();
  }));
  dialogs.forEach(dialog => {
    dialog.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', event => {
      event.preventDefault();
      dialog.close();
    }));
    dialog.addEventListener('close', () => {
      document.body.classList.remove('dialog-open');
      dialog.querySelectorAll('video').forEach(video => video.pause());
    });
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
  });

  document.querySelector('.copy-phone').addEventListener('click', async event => {
    const value = event.currentTarget.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      copyStatus.textContent = root.dataset.language === 'en' ? 'Phone / WeChat number copied.' : '手机号 / 微信号已复制。';
    } catch {
      copyStatus.textContent = root.dataset.language === 'en' ? `Please copy: ${value}` : `请复制：${value}`;
    }
  });

  const video = document.querySelector('#culture-video');
  const demoButtons = [...document.querySelectorAll('[data-demo]')];
  demoButtons.forEach(button => button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    video.pause();
    const base = `/demos/culturalweaver/${button.dataset.demo}`;
    video.poster = `${base}.jpg`;
    video.querySelector('source').src = `${base}.mp4`;
    video.querySelector('a').href = `${base}.mp4`;
    video.load();
    demoButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  }));
})();
