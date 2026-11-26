(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

  function mulberry32(seed) {
    return function random() {
      let t = (seed += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ---------- reveal ---------- */
  const revealItems = Array.from(document.querySelectorAll('[data-reveal]'));
  if (revealItems.length) {
    if (reducedMotion.matches) {
      revealItems.forEach((el) => el.classList.add('is-visible'));
    } else {
      revealItems.forEach((el, index) => {
        el.style.setProperty('--reveal-delay', `${(index % 4) * 72}ms`);
      });
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
      );
      revealItems.forEach((el) => revealObserver.observe(el));
    }
  }

  /* ---------- pointer drift for floating instruments ---------- */
  const pointerState = { targetX: 0, targetY: 0, x: 0, y: 0, active: false };
  const floatingObjects = Array.from(document.querySelectorAll('.product-object'));

  window.addEventListener(
    'pointermove',
    (event) => {
      pointerState.active = true;
      pointerState.targetX = (event.clientX / Math.max(1, window.innerWidth) - 0.5) * 22;
      pointerState.targetY = (event.clientY / Math.max(1, window.innerHeight) - 0.5) * 16;
    },
    { passive: true }
  );

  function settlePointer(time) {
    if (!pointerState.active && !reducedMotion.matches) {
      pointerState.targetX = Math.sin(time * 0.00021) * 5;
      pointerState.targetY = Math.cos(time * 0.00017) * 3.6;
    }
    pointerState.x += (pointerState.targetX - pointerState.x) * 0.07;
    pointerState.y += (pointerState.targetY - pointerState.y) * 0.07;
    floatingObjects.forEach((object) => {
      object.style.setProperty('--parallax-x', `${pointerState.x.toFixed(2)}px`);
      object.style.setProperty('--parallax-y', `${pointerState.y.toFixed(2)}px`);
    });
  }

  /* ---------- the tide field: layered swell lines + foam drift ---------- */
  const canvas = document.getElementById('tide-field');
  const ctx = canvas?.getContext('2d', { alpha: false });
  let width = 0;
  let height = 0;
  let foam = [];
  let rafId = 0;
  let lastFrame = 0;
  const random = mulberry32(20261125);

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    paintAbyss();

    const count = reducedMotion.matches ? 0 : Math.round(clamp(width / 1440, 0.55, 1) * 90);
    foam = Array.from({ length: count }, () => spawnFoam(true));
  }

  function paintAbyss() {
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, '#060C14');
    gradient.addColorStop(0.55, '#050B12');
    gradient.addColorStop(1, '#03070D');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
  }

  function spawnFoam(anywhere = false) {
    return {
      x: random() * width,
      y: anywhere ? random() * height : height + 12,
      z: 0.3 + random() * 0.7,
      phase: random() * Math.PI * 2,
      drift: 0.14 + random() * 0.3,
      tint: random(),
    };
  }

  /* One swell line: layered long-period sine, like a swell running under the page. */
  function swellY(lane, x, time, scrollShift) {
    const nx = x / Math.max(1, width);
    const t = time * lane.speed;
    return (
      height * lane.y +
      scrollShift * lane.scroll +
      Math.sin(nx * lane.freq + t + lane.phase) * lane.amp +
      Math.sin(nx * lane.freq * 2.35 - t * 0.62 + lane.phase * 2.1) * lane.amp * 0.38 +
      Math.cos(nx * lane.freq * 0.55 + t * 0.4) * lane.amp * 0.5
    );
  }

  const lanes = [
    { y: 0.3, amp: 26, freq: 2.1, speed: 0.00011, phase: 0.4, scroll: 0.05, alpha: 0.1, widthLine: 0.7, tint: '210,228,238' },
    { y: 0.52, amp: 34, freq: 1.6, speed: 0.00008, phase: 2.2, scroll: 0.11, alpha: 0.15, widthLine: 0.9, tint: '127,227,210' },
    { y: 0.7, amp: 30, freq: 2.6, speed: 0.00013, phase: 4.6, scroll: 0.17, alpha: 0.12, widthLine: 0.8, tint: '190,214,228' },
    { y: 0.86, amp: 24, freq: 1.3, speed: 0.00006, phase: 1.1, scroll: 0.24, alpha: 0.09, widthLine: 0.7, tint: '150,180,200' },
  ];

  function drawSwell(time, scrollShift) {
    lanes.forEach((lane) => {
      ctx.beginPath();
      const step = Math.max(18, width / 72);
      for (let x = -step; x <= width + step; x += step) {
        const y = swellY(lane, x, time, scrollShift);
        if (x <= 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(${lane.tint},${lane.alpha})`;
      ctx.lineWidth = lane.widthLine;
      ctx.stroke();
    });
  }

  function drawFoam(time, dt, scrollShift) {
    foam.forEach((p) => {
      /* foam rides the nearest swell lane, drifting slowly right */
      const lane = lanes[Math.floor(p.phase * 10) % lanes.length];
      p.x += p.drift * dt * 0.028 * (0.5 + p.z);
      if (p.x > width + 16) {
        Object.assign(p, spawnFoam());
        p.x = -14;
        return;
      }
      const y = swellY(lane, p.x, time, scrollShift) + Math.sin(time * 0.001 + p.phase) * 3 + p.z * 8;
      const alpha = p.tint > 0.9 ? 0.34 : 0.1 + p.z * 0.16;
      const tint = p.tint > 0.9 ? '127,227,210' : '214,230,238';
      ctx.beginPath();
      ctx.arc(p.x, y, p.z > 0.82 ? 1.3 : 0.8, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${tint},${alpha})`;
      ctx.fill();
    });
  }

  function frame(time) {
    if (!canvas || !ctx || reducedMotion.matches || document.hidden) {
      rafId = 0;
      return;
    }
    const dt = Math.min(48, time - (lastFrame || time));
    lastFrame = time;
    settlePointer(time);

    const scrollShift = -clamp(window.scrollY / Math.max(1, height * 4), 0, 1) * height * 0.3;

    ctx.fillStyle = 'rgba(4,9,15,0.16)';
    ctx.fillRect(0, 0, width, height);
    drawSwell(time, scrollShift);
    drawFoam(time, dt, scrollShift);
    rafId = window.requestAnimationFrame(frame);
  }

  function startField() {
    if (!canvas || !ctx || reducedMotion.matches || rafId) return;
    lastFrame = 0;
    rafId = window.requestAnimationFrame(frame);
  }

  function paintStaticTide() {
    /* one composed static frame for reduced motion / first paint */
    if (!canvas || !ctx) return;
    paintAbyss();
    drawSwell(4200, 0);
  }

  if (canvas && ctx) {
    resizeCanvas();
    window.addEventListener('resize', () => {
      resizeCanvas();
      if (reducedMotion.matches) paintStaticTide();
    }, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) startField();
    });
    reducedMotion.addEventListener?.('change', () => {
      resizeCanvas();
      if (reducedMotion.matches) paintStaticTide();
      else startField();
    });
    if (reducedMotion.matches) paintStaticTide();
    else startField();
  }

  /* ---------- sideways work rail ---------- */
  const railSection = document.querySelector('.work-section');
  const railTrack = document.querySelector('.rail-track');
  const railProgress = document.querySelector('.rail-progress-fill');
  const railPanels = Array.from(document.querySelectorAll('[data-product-panel]'));
  const railPrev = document.querySelector('[data-rail-prev]');
  const railNext = document.querySelector('[data-rail-next]');
  const railMediaQuery = window.matchMedia('(max-width: 760px), (max-height: 620px)');
  let railTicking = false;

  function railMetrics() {
    if (!railSection || !railTrack) return { enabled: false, progress: 0, maxX: 0, scrollable: 1, top: 0 };
    const enabled = !railMediaQuery.matches;
    const maxX = Math.max(0, railTrack.scrollWidth - window.innerWidth);
    const scrollable = Math.max(1, railSection.offsetHeight - window.innerHeight);
    const top = railSection.getBoundingClientRect().top + window.scrollY;
    const progress = enabled ? clamp((window.scrollY - top) / scrollable) : 0;
    return { enabled, progress, maxX, scrollable, top };
  }

  function updateRail() {
    railTicking = false;
    if (!railSection || !railTrack) return;
    const metrics = railMetrics();
    if (!metrics.enabled) {
      railTrack.style.transform = '';
      railProgress?.style.setProperty('transform', 'scaleX(1)');
      railPanels.forEach((panel) => panel.setAttribute('data-current', ''));
      return;
    }
    const x = metrics.progress * metrics.maxX;
    railTrack.style.transform = `translate3d(${-x}px, 0, 0)`;
    railProgress?.style.setProperty('transform', `scaleX(${metrics.progress})`);

    const current = Math.round(metrics.progress * Math.max(0, railPanels.length - 1));
    railPanels.forEach((panel, index) => {
      panel.toggleAttribute('data-current', index === current);
    });
    if (railPrev) railPrev.disabled = current <= 0;
    if (railNext) railNext.disabled = current >= railPanels.length - 1;
  }

  function requestRailUpdate() {
    if (railTicking) return;
    railTicking = true;
    window.requestAnimationFrame(updateRail);
  }

  function scrollToPanel(index) {
    if (!railSection) return;
    const metrics = railMetrics();
    const denominator = Math.max(1, railPanels.length - 1);
    const targetProgress = clamp(index / denominator);
    const top = metrics.top + targetProgress * metrics.scrollable + 2;
    window.scrollTo({ top, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  }

  if (railSection && railTrack) {
    updateRail();
    window.addEventListener('scroll', requestRailUpdate, { passive: true });
    window.addEventListener('resize', requestRailUpdate, { passive: true });
    railMediaQuery.addEventListener?.('change', requestRailUpdate);
    railPrev?.addEventListener('click', () => {
      const current = railPanels.findIndex((panel) => panel.hasAttribute('data-current'));
      scrollToPanel(Math.max(0, (current < 0 ? 0 : current) - 1));
    });
    railNext?.addEventListener('click', () => {
      const current = railPanels.findIndex((panel) => panel.hasAttribute('data-current'));
      scrollToPanel(Math.min(railPanels.length - 1, (current < 0 ? 0 : current) + 1));
    });
  }

  /* ---------- product films wake on inspection ---------- */
  const videoCanPlay = !reducedMotion.matches && !railMediaQuery.matches;
  document.querySelectorAll('[data-hover-video]').forEach((video) => {
    const shell = video.closest('.panel-media');
    if (!shell) return;
    const play = () => {
      if (!videoCanPlay) return;
      const attempt = video.play();
      if (attempt && typeof attempt.catch === 'function') attempt.catch(() => {});
    };
    const pause = () => video.pause();
    shell.addEventListener('pointerenter', play);
    shell.addEventListener('pointerleave', pause);
    shell.addEventListener('focusin', play);
    shell.addEventListener('focusout', pause);
  });

  /* ---------- header deepening ---------- */
  const header = document.querySelector('.site-header');
  function updateHeader() {
    header?.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
})();
