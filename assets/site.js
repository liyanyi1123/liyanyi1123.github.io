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
  const pageScreens = [...document.querySelectorAll('.page-screen')];
  const previousPage = document.querySelector('.previous-page');
  const nextPage = document.querySelector('.next-page');
  const pagePosition = document.querySelector('[data-page-position]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let currentPage = 0;
  let pageDestination = null;
  let slideFrame = 0;
  let arrivalAnimation = null;
  let navigationFrame = false;
  function updateNavigation() {
    navigationFrame = false;
    const boundary = document.querySelector('.site-tools').getBoundingClientRect().bottom + 80;
    let active = navSections[0];
    navSections.forEach(section => {
      const start = section.closest('.page-screen') || section;
      if (start.getBoundingClientRect().top <= boundary) active = section;
    });
    pageScreens.forEach((screen, index) => {
      if (screen.getBoundingClientRect().top <= boundary) currentPage = index;
    });
    // The final section may be too short to reach the header's scroll boundary.
    if (window.scrollY + window.innerHeight >= root.scrollHeight - 2) active = navSections.at(-1);
    navLinks.forEach(link => {
      if (link.hash === `#${active.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    pagePosition.textContent = String(currentPage + 1).padStart(2, '0');
    previousPage.disabled = currentPage === 0;
    nextPage.disabled = currentPage === pageScreens.length - 1;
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

  function screenForHash(hash) {
    const target = document.getElementById(hash.slice(1));
    return target?.closest('.page-screen') || target?.querySelector('.page-screen');
  }
  function pageTop(screen) {
    const headerSpace = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
    return Math.max(0, Math.min(root.scrollHeight - innerHeight,
      screen.getBoundingClientRect().top + window.scrollY - headerSpace));
  }
  function clearPageAnimation() {
    cancelAnimationFrame(slideFrame);
    slideFrame = 0;
    arrivalAnimation?.cancel();
    arrivalAnimation = null;
    pageDestination?.classList.remove('page-arriving');
  }
  function finishPageSlide() {
    const screen = pageDestination;
    clearPageAnimation();
    if (screen) window.scrollTo({ top: pageTop(screen), behavior: 'instant' });
    pageDestination = null;
    root.classList.remove('is-page-sliding');
    scheduleNavigation();
  }
  function goToScreen(screen, hash, pushHistory = true, instant = false) {
    if (!screen) return;
    closeMenu();
    clearPageAnimation();
    pageDestination = screen;
    if (pushHistory && window.location.hash !== hash) history.pushState(null, '', hash);
    const startY = window.scrollY;
    const distance = pageTop(screen) - startY;
    if (instant || reducedMotion.matches || Math.abs(distance) < 2) {
      finishPageSlide();
      return;
    }
    // Keep native snapping from overriding intermediate animation frames.
    root.classList.add('is-page-sliding');
    const duration = Math.min(1000, 600 + Math.sqrt(Math.abs(distance) / innerHeight) * 220);
    screen.classList.add('page-arriving');
    arrivalAnimation = screen.firstElementChild.animate([
      { transform: `translate3d(0, ${Math.sign(distance) * 24}px, 0)`, opacity: .88 },
      { transform: 'translate3d(0, 0, 0)', opacity: 1 }
    ], { duration: 480, delay: duration - 480, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' });
    let startedAt;
    function slide(now) {
      startedAt ??= now;
      const progress = Math.min(1, (now - startedAt) / duration);
      // Zero velocity and acceleration at each end keep the landing gentle.
      const eased = progress * progress * progress * (progress * (progress * 6 - 15) + 10);
      window.scrollTo({ top: startY + distance * eased, behavior: 'instant' });
      if (progress < 1) slideFrame = requestAnimationFrame(slide);
      else finishPageSlide();
    }
    slideFrame = requestAnimationFrame(slide);
  }
  window.addEventListener('resize', () => { if (pageDestination) finishPageSlide(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && pageDestination) finishPageSlide(); });
  reducedMotion.addEventListener('change', () => { if (reducedMotion.matches && pageDestination) finishPageSlide(); });
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    if (link.hasAttribute('data-close') || link.classList.contains('skip-link')) return;
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const screen = screenForHash(link.hash);
      if (!screen) return;
      event.preventDefault();
      goToScreen(screen, link.hash);
    });
  });
  function stepPage(direction) {
    const index = pageDestination ? pageScreens.indexOf(pageDestination) : currentPage;
    const screen = pageScreens[index + direction];
    if (screen) goToScreen(screen, `#${screen.dataset.page}`);
  }
  previousPage.addEventListener('click', () => stepPage(-1));
  nextPage.addEventListener('click', () => stepPage(1));
  document.querySelectorAll('[data-page-target]').forEach(button => button.addEventListener('click', () => {
    const screen = pageScreens.find(item => item.dataset.page === button.dataset.pageTarget);
    goToScreen(screen, `#${button.dataset.pageTarget}`);
  }));

  let lastWheelAt = 0;
  let wheelDistance = 0;
  let wheelUsed = false;
  let readingGesture = false;
  window.addEventListener('wheel', event => {
    if (event.ctrlKey || event.defaultPrevented || document.body.classList.contains('dialog-open') ||
        menu.contains(event.target) || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
    const now = performance.now();
    if (now - lastWheelAt > 180) {
      wheelDistance = 0;
      wheelUsed = false;
      readingGesture = false;
    }
    lastWheelAt = now;
    const direction = Math.sign(event.deltaY);
    const bounds = pageScreens[currentPage].getBoundingClientRect();
    const remaining = direction > 0 ? bounds.bottom - innerHeight : 88 - bounds.top;
    const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1);
    if (pageDestination || wheelUsed) {
      event.preventDefault();
      return;
    }
    // Long screens remain readable before the next gesture turns the page.
    if (remaining > 2) {
      readingGesture = true;
      if (Math.abs(delta) > remaining) {
        event.preventDefault();
        window.scrollBy({ top: direction * remaining, behavior: 'instant' });
      }
      return;
    }
    const target = pageScreens[currentPage + direction];
    if (!target) return;
    event.preventDefault();
    if (readingGesture) return;
    wheelDistance += delta;
    if (Math.abs(wheelDistance) < 40) return;
    wheelUsed = true;
    const hash = `#${target.dataset.page}`;
    history.replaceState(null, '', hash);
    goToScreen(target, hash, false);
  }, { passive: false });

  let touchStart = null;
  window.addEventListener('touchstart', event => {
    if (event.touches.length !== 1 || document.body.classList.contains('dialog-open') || menu.contains(event.target)) {
      touchStart = null;
      return;
    }
    const bounds = pageScreens[currentPage].getBoundingClientRect();
    touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY, index: currentPage,
      atTop: bounds.top >= 86, atBottom: bounds.bottom <= innerHeight + 2 };
  }, { passive: true });
  window.addEventListener('touchend', event => {
    if (!touchStart || !event.changedTouches.length) return;
    const start = touchStart;
    touchStart = null;
    const delta = start.y - event.changedTouches[0].clientY;
    const horizontal = start.x - event.changedTouches[0].clientX;
    if (Math.abs(delta) < 50 || Math.abs(delta) <= Math.abs(horizontal)) return;
    const direction = Math.sign(delta);
    if (direction > 0 ? !start.atBottom : !start.atTop) return;
    const target = pageScreens[start.index + direction];
    if (!target) return;
    const hash = `#${target.dataset.page}`;
    history.replaceState(null, '', hash);
    goToScreen(target, hash, false);
  }, { passive: true });
  window.addEventListener('touchcancel', () => { touchStart = null; }, { passive: true });
  window.addEventListener('popstate', () => {
    const hash = window.location.hash || '#introduction';
    goToScreen(screenForHash(hash), hash, false, true);
  });
  window.addEventListener('load', () => {
    if (window.location.hash) goToScreen(screenForHash(window.location.hash), window.location.hash, false, true);
  }, { once: true });

  const cards = [...document.querySelectorAll('.profile-card')];
  const position = document.querySelector('[data-card-position]');
  const discovered = document.querySelector('[data-discovered]');
  const cardStatus = document.querySelector('.card-status');
  let currentCard = 0;
  let drawPile = [];
  const seenCards = new Set([0]);
  const cardVideos = [...document.querySelectorAll('.card-media video')];
  const visibleVideos = new Set();
  const pausedVideos = new WeakSet();
  const manuallyPlayedVideos = new WeakSet();

  function updateVideoControls(video) {
    const media = video.closest('.card-media');
    media.dataset.paused = String(video.paused);
    media.dataset.muted = String(video.muted);
    const english = root.dataset.language === 'en';
    const playLabel = video.paused ? (english ? 'Play video' : '播放视频') : (english ? 'Pause video' : '暂停视频');
    const soundLabel = video.muted ? (english ? 'Turn sound on' : '开启声音') : (english ? 'Mute video' : '关闭声音');
    for (const [selector, label] of [['.video-play', playLabel], ['.video-sound', soundLabel]]) {
      const button = media.querySelector(selector);
      button.setAttribute('aria-label', label);
      button.title = label;
    }
    media.querySelector('.video-sound').setAttribute('aria-pressed', String(!video.muted));
  }
  function playCardVideo(video) {
    if (!video.getAttribute('src')) video.src = video.dataset.src;
    video.play().catch(() => updateVideoControls(video));
  }
  function syncCardVideos() {
    for (const video of cardVideos) {
      const card = video.closest('.profile-card');
      const active = !document.hidden && !dialogs.some(dialog => dialog.open)
        && !card.hidden && card.dataset.flipped !== 'true' && visibleVideos.has(video);
      if (!active) {
        video.pause();
        video.muted = true;
      } else if (!pausedVideos.has(video) && (!reducedMotion.matches || manuallyPlayedVideos.has(video))) {
        playCardVideo(video);
      } else video.pause();
      updateVideoControls(video);
    }
  }
  const mediaObserver = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting, intersectionRatio }) => {
      if (isIntersecting && intersectionRatio >= .15) visibleVideos.add(target);
      else visibleVideos.delete(target);
    });
    syncCardVideos();
  }, { threshold: [0, .15] });
  cardVideos.forEach(video => {
    const media = video.closest('.card-media');
    video.muted = true;
    for (const event of ['play', 'pause', 'volumechange', 'error']) video.addEventListener(event, () => updateVideoControls(video));
    media.querySelector('.video-play').addEventListener('click', () => {
      if (video.paused) {
        pausedVideos.delete(video);
        manuallyPlayedVideos.add(video);
        playCardVideo(video);
      } else {
        pausedVideos.add(video);
        video.pause();
      }
    });
    media.querySelector('.video-sound').addEventListener('click', () => {
      video.muted = !video.muted;
      if (!video.muted) {
        pausedVideos.delete(video);
        manuallyPlayedVideos.add(video);
        playCardVideo(video);
      }
      updateVideoControls(video);
    });
    updateVideoControls(video);
    mediaObserver.observe(video);
  });
  document.addEventListener('visibilitychange', syncCardVideos);
  window.addEventListener('pageshow', syncCardVideos);
  window.addEventListener('pagehide', () => cardVideos.forEach(video => { video.pause(); video.muted = true; }));
  reducedMotion.addEventListener('change', syncCardVideos);
  const dialogObserver = new MutationObserver(syncCardVideos);
  dialogs.forEach(dialog => dialogObserver.observe(dialog, { attributes: true, attributeFilter: ['open'] }));

  function updateCardStatus() {
    const card = cards[currentCard];
    const title = card.querySelector(`.card-front .card-name .lang-${root.dataset.language}`).textContent;
    const flipped = card.dataset.flipped === 'true';
    card.setAttribute('aria-label', title);
    cardStatus.textContent = root.dataset.language === 'en'
      ? `Card ${currentCard + 1} of ${cards.length}: ${title}. ${flipped ? 'Back' : 'Front'}.`
      : `第 ${currentCard + 1} 张，共 ${cards.length} 张：${title}。${flipped ? '背面' : '正面'}。`;
  }
  function setFlipped(card, flipped) {
    const moveFocus = card.contains(document.activeElement);
    card.dataset.flipped = String(flipped);
    card.querySelectorAll('.card-flip').forEach(button => button.setAttribute('aria-pressed', String(flipped)));
    card.querySelector('.card-front').setAttribute('aria-hidden', String(flipped));
    card.querySelector('.card-back').setAttribute('aria-hidden', String(!flipped));
    card.querySelector('.card-front').inert = flipped;
    card.querySelector('.card-back').inert = !flipped;
    if (flipped) card.setAttribute('aria-describedby', card.querySelector('.card-back-content').id);
    else card.removeAttribute('aria-describedby');
    if (moveFocus) card.querySelector(`${flipped ? '.card-back' : '.card-front'} .card-flip`).focus({ preventScroll: true });
    syncCardVideos();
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
  cards.forEach(card => card.addEventListener('click', event => {
    if (event.target.closest('a, video, .media-control')) return;
    setFlipped(card, card.dataset.flipped !== 'true');
    updateCardStatus();
  }));
  languageButtons.forEach(button => button.addEventListener('click', () => {
    updateCardStatus();
    cardVideos.forEach(updateVideoControls);
  }));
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
  // Stop inline project playback whenever its screen is no longer being viewed.
  let projectVisible = false;
  const stopInactiveProject = () => {
    if (!projectVisible || document.hidden || dialogs.some(dialog => dialog.open)) {
      video.pause();
      video.muted = true;
    }
  };
  new IntersectionObserver(entries => {
    projectVisible = entries[0].isIntersecting && entries[0].intersectionRatio >= .15;
    stopInactiveProject();
  }, { threshold: [0, .15] }).observe(video);
  document.addEventListener('visibilitychange', stopInactiveProject);
  window.addEventListener('pagehide', () => { video.pause(); video.muted = true; });
  const projectDialogObserver = new MutationObserver(stopInactiveProject);
  dialogs.forEach(dialog => projectDialogObserver.observe(dialog, { attributes: true, attributeFilter: ['open'] }));
  const demoButtons = [...document.querySelectorAll('[data-demo]')];
  demoButtons.forEach(button => button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    video.pause();
    video.muted = true;
    const base = `/demos/culturalweaver/${button.dataset.demo}`;
    video.poster = `${base}.jpg`;
    video.querySelector('source').src = `${base}.mp4`;
    video.querySelector('a').href = `${base}.mp4`;
    video.load();
    demoButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    video.play().catch(() => {});
  }));
})();
