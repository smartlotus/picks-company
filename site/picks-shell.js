(() => {
  if (window.__picksShellMounted) return;
  window.__picksShellMounted = true;

  const links = [
    { href: '/', label: 'Picks', meta: 'Company room' },
    { href: '/products/pickup/', label: 'Pickup', meta: 'Memory' },
    { href: '/products/pickplan/', label: 'Pickplan', meta: 'Intent' },
    { href: '/products/pickbank/', label: 'PickBank', meta: 'Ledger' },
  ];

  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const shell = document.createElement('div');
  shell.className = 'picks-shell';
  shell.innerHTML = `
    <nav class="picks-shell__menu" id="picks-shell-menu" aria-label="Picks 产品星座" hidden>
      <p class="picks-shell__eyebrow">PICKS CONSTELLATION</p>
      ${links
        .map((link) => {
          const normalized = link.href.replace(/\/+$/, '') || '/';
          const current = path === normalized || (normalized !== '/' && path.startsWith(normalized));
          return `<a href="${link.href}" ${current ? 'aria-current="page"' : ''}>
            <span class="picks-shell__name">${link.label}</span>
            <span class="picks-shell__meta">${link.meta}</span>
          </a>`;
        })
        .join('')}
    </nav>
    <button class="picks-shell__orb" type="button" aria-expanded="false" aria-controls="picks-shell-menu" aria-label="打开 Picks 产品导航">
      <span aria-hidden="true">P</span>
    </button>
  `;

  const style = document.createElement('style');
  style.textContent = `
    .picks-shell {
      position: fixed;
      z-index: 2147483000;
      right: calc(18px + env(safe-area-inset-right, 0px));
      bottom: calc(18px + env(safe-area-inset-bottom, 0px));
      color: #e6ebf2;
      font-family: "Avenir Next", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
      color-scheme: dark;
    }
    .picks-shell__orb {
      position: relative;
      display: grid;
      place-items: center;
      width: 48px;
      height: 48px;
      border: 1px solid rgba(230,235,242,.24);
      border-radius: 50%;
      background:
        radial-gradient(circle at 30% 18%, rgba(255,255,255,.18), transparent 34%),
        rgba(5,7,13,.76);
      box-shadow: 0 16px 44px rgba(0,0,0,.46), 0 0 0 1px rgba(255,196,122,.06);
      backdrop-filter: blur(16px) saturate(1.2);
      -webkit-backdrop-filter: blur(16px) saturate(1.2);
      color: #e6ebf2;
      cursor: pointer;
      transition: transform 180ms cubic-bezier(.16,1,.3,1), border-color 180ms ease, box-shadow 220ms ease;
    }
    .picks-shell__orb span {
      font-size: 1.05rem;
      font-weight: 650;
      letter-spacing: .02em;
      transform: translateY(-1px);
    }
    .picks-shell__orb::after {
      content: "";
      position: absolute;
      right: 4px;
      top: 5px;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #ffc47a;
      box-shadow: 0 0 14px rgba(255,196,122,.54);
    }
    .picks-shell__orb:hover,
    .picks-shell__orb:focus-visible,
    .picks-shell.is-open .picks-shell__orb {
      transform: translateY(-2px);
      border-color: rgba(255,196,122,.52);
      box-shadow: 0 20px 54px rgba(0,0,0,.54), 0 0 28px rgba(255,196,122,.16);
    }
    .picks-shell__orb:active {
      transform: scale(.96);
    }
    .picks-shell__menu {
      position: absolute;
      right: 0;
      bottom: 60px;
      width: min(248px, calc(100vw - 36px));
      overflow: hidden;
      border: 1px solid rgba(230,235,242,.16);
      border-radius: 22px;
      background:
        linear-gradient(145deg, rgba(255,255,255,.095), rgba(255,255,255,.025)),
        rgba(5,7,13,.84);
      box-shadow: 0 24px 70px rgba(0,0,0,.56);
      backdrop-filter: blur(20px) saturate(1.2);
      -webkit-backdrop-filter: blur(20px) saturate(1.2);
      opacity: 0;
      transform: translateY(10px) scale(.96);
      transform-origin: right bottom;
      pointer-events: none;
      transition: opacity 190ms ease, transform 230ms cubic-bezier(.16,1,.3,1);
    }
    .picks-shell.is-open .picks-shell__menu {
      opacity: 1;
      transform: translateY(0) scale(1);
      pointer-events: auto;
    }
    .picks-shell__eyebrow {
      margin: 0;
      padding: 14px 16px 10px;
      border-bottom: 1px solid rgba(230,235,242,.1);
      color: rgba(169,180,194,.84);
      font-family: "Avenir Next", monospace;
      font-size: .64rem;
      letter-spacing: .16em;
    }
    .picks-shell__menu a {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 8px;
      align-items: baseline;
      min-height: 48px;
      padding: 12px 16px;
      color: #e6ebf2;
      text-decoration: none;
      transition: background 150ms ease, color 150ms ease;
    }
    .picks-shell__menu a + a {
      border-top: 1px solid rgba(230,235,242,.07);
    }
    .picks-shell__menu a:hover,
    .picks-shell__menu a:focus-visible {
      background: rgba(255,196,122,.09);
      outline: none;
    }
    .picks-shell__menu a[aria-current="page"] .picks-shell__name::before {
      content: "";
      display: inline-block;
      width: 6px;
      height: 6px;
      margin-right: 8px;
      border-radius: 50%;
      background: #ffc47a;
      box-shadow: 0 0 12px rgba(255,196,122,.52);
      vertical-align: 2px;
    }
    .picks-shell__name {
      font-weight: 650;
      letter-spacing: .04em;
    }
    .picks-shell__meta {
      color: rgba(169,180,194,.82);
      font-size: .7rem;
      letter-spacing: .1em;
      text-transform: uppercase;
    }
    @media (prefers-reduced-motion: reduce) {
      .picks-shell__orb,
      .picks-shell__menu {
        transition-duration: 1ms;
      }
    }
  `;

  document.head.appendChild(style);
  document.body.appendChild(shell);

  const button = shell.querySelector('.picks-shell__orb');
  const menu = shell.querySelector('.picks-shell__menu');
  let closeTimer = 0;

  function openMenu() {
    window.clearTimeout(closeTimer);
    menu.hidden = false;
    shell.classList.add('is-open');
    button.setAttribute('aria-expanded', 'true');
    button.setAttribute('aria-label', '关闭 Picks 产品导航');
  }

  function closeMenu() {
    shell.classList.remove('is-open');
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', '打开 Picks 产品导航');
    closeTimer = window.setTimeout(() => {
      if (!shell.classList.contains('is-open')) menu.hidden = true;
    }, 210);
  }

  function toggleMenu() {
    if (shell.classList.contains('is-open')) closeMenu();
    else openMenu();
  }

  button.addEventListener('click', toggleMenu);
  document.addEventListener('keydown', (event) => {
    const tagName = document.activeElement?.tagName?.toLowerCase();
    const typing = tagName === 'input' || tagName === 'textarea' || document.activeElement?.isContentEditable;
    if (event.key === 'Escape' && shell.classList.contains('is-open')) {
      closeMenu();
      button.focus();
    } else if (!typing && !event.metaKey && !event.ctrlKey && !event.altKey && event.key.toLowerCase() === 'p') {
      toggleMenu();
    }
  });
  document.addEventListener('pointerdown', (event) => {
    if (!shell.contains(event.target) && shell.classList.contains('is-open')) closeMenu();
  });
})();
