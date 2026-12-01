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

  const navLinks = [...menu.querySelectorAll('a')];
  const navSections = [...document.querySelectorAll('[data-nav-section]')];
  let navigationFrame = false;
  function updateNavigation() {
    navigationFrame = false;
    const boundary = document.querySelector('.site-tools').getBoundingClientRect().bottom + 80;
    let active = navSections[0];
    navSections.forEach(section => {
      if (section.getBoundingClientRect().top <= boundary) active = section;
    });
    // The final section may be too short to reach the header's scroll boundary.
    if (window.scrollY + window.innerHeight >= root.scrollHeight - 2) active = navSections.at(-1);
    navLinks.forEach(link => {
      if (link.hash === `#${active.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  function scheduleNavigation() {
    if (navigationFrame) return;
    navigationFrame = true;
    requestAnimationFrame(updateNavigation);
  }
  window.addEventListener('scroll', scheduleNavigation, { passive: true });
  window.addEventListener('resize', scheduleNavigation);
  window.addEventListener('pageshow', scheduleNavigation);
  scheduleNavigation();

  const cards = [...document.querySelectorAll('.profile-card')];
  const position = document.querySelector('[data-card-position]');
  const discovered = document.querySelector('[data-discovered]');
  const cardStatus = document.querySelector('.card-status');
  let currentCard = 0;
  let drawPile = [];
  const seenCards = new Set([0]);

  function updateCardStatus() {
    const card = cards[currentCard];
    const title = card.querySelector(`.card-front .card-name .lang-${root.dataset.language}`).textContent;
    const flipped = card.getAttribute('aria-pressed') === 'true';
    card.setAttribute('aria-label', root.dataset.language === 'en'
      ? `${title}. ${flipped ? 'Return to front' : 'Flip card'}`
      : `${title}。${flipped ? '返回正面' : '翻面'}`);
    cardStatus.textContent = root.dataset.language === 'en'
      ? `Card ${currentCard + 1} of ${cards.length}: ${title}. ${flipped ? 'Back' : 'Front'}.`
      : `第 ${currentCard + 1} 张，共 ${cards.length} 张：${title}。${flipped ? '背面' : '正面'}。`;
  }
  function setFlipped(card, flipped) {
    card.setAttribute('aria-pressed', String(flipped));
    card.querySelector('.card-front').setAttribute('aria-hidden', String(flipped));
    card.querySelector('.card-back').setAttribute('aria-hidden', String(!flipped));
    if (flipped) card.setAttribute('aria-describedby', card.querySelector('.card-back-content').id);
    else card.removeAttribute('aria-describedby');
  }
  function showCard(index) {
    cards[currentCard].hidden = true;
    setFlipped(cards[currentCard], false);
    currentCard = (index + cards.length) % cards.length;
    cards[currentCard].hidden = false;
    setFlipped(cards[currentCard], false);
    seenCards.add(currentCard);
    drawPile = drawPile.filter(value => value !== currentCard);
    position.textContent = String(currentCard + 1).padStart(2, '0');
    discovered.textContent = seenCards.size;
    updateCardStatus();
  }
  function drawCard() {
    if (!drawPile.length) {
      // Draw without replacement until every remaining card has been seen.
      drawPile = cards.map((_, index) => index).filter(index => index !== currentCard);
      for (let index = drawPile.length - 1; index > 0; index--) {
        const other = Math.floor(Math.random() * (index + 1));
        [drawPile[index], drawPile[other]] = [drawPile[other], drawPile[index]];
      }
    }
    showCard(drawPile.pop());
  }
  document.querySelectorAll('[data-draw]').forEach(button => button.addEventListener('click', drawCard));
  document.querySelector('.previous-card').addEventListener('click', () => showCard(currentCard - 1));
  document.querySelector('.next-card').addEventListener('click', () => showCard(currentCard + 1));
  cards.forEach(card => card.addEventListener('click', () => {
    setFlipped(card, card.getAttribute('aria-pressed') !== 'true');
    updateCardStatus();
  }));
  languageButtons.forEach(button => button.addEventListener('click', updateCardStatus));
  updateCardStatus();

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
