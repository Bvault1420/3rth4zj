const BOOKING_URL = 'https://www.fyndery.de/somayogaundtherapie/';

function currentPath() {
  return window.location.pathname.replace(/\/$/, '') || '/';
}

function isActive(href) {
  const path = currentPath();
  const clean = href.replace(/\/$/, '') || '/';
  if (clean === '/') return path === '/' || path === '/index.html';
  return path === clean || path.startsWith(`${clean}/`);
}

function navLink(href, label, extraClass = '') {
  const active = isActive(href) ? ' is-active' : '';
  return `<a class="nav-link${active} ${extraClass}" href="${href}">${label}</a>`;
}

function renderHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;

  header.innerHTML = `
    <div class="header-inner">
      <a class="logo" href="/" aria-label="Soma Yoga und Therapie – Startseite">
        <img src="/images/logo.png" alt="Soma Yoga und Therapie Logo" width="64" height="64" />
        <span>
          <strong>Soma Yoga &amp; Therapie</strong>
        </span>
      </a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="Menü öffnen">
        <span></span><span></span><span></span>
      </button>
      <nav id="primary-nav" class="primary-nav" aria-label="Hauptnavigation">
        ${navLink('/', 'Home')}
        <div class="nav-item has-dropdown">
          <button type="button" class="nav-link dropdown-trigger" aria-expanded="false">SOMA Yoga &amp; Services</button>
          <div class="dropdown">
            ${navLink('/angebote/', 'Alle Angebote')}
            ${navLink('/yoga-kurs/', 'Yoga Kurs Freiburg')}
            ${navLink('/eltern-kind-yoga/', 'Yogatherapie für Eltern &amp; Kind')}
            ${navLink('/yogatherapie/', 'Yogatherapie &amp; Körpertherapie')}
            ${navLink('/psychotherapie/', 'Psychotherapie')}
          </div>
        </div>
        <div class="nav-item has-dropdown">
          <button type="button" class="nav-link dropdown-trigger" aria-expanded="false">Soma Yoga &amp; Therapie Freiburg</button>
          <div class="dropdown">
            ${navLink('/ueber-mich/', 'Über mich')}
            ${navLink('/galerie/', 'Galerie')}
          </div>
        </div>
        <div class="nav-item has-dropdown">
          <button type="button" class="nav-link dropdown-trigger" aria-expanded="false">Kontakt</button>
          <div class="dropdown">
            ${navLink('/kontakt/', 'Kontakt')}
            ${navLink('/newsletter/', 'Newsletter')}
          </div>
        </div>
        <a class="nav-link nav-cta" href="${BOOKING_URL}" target="_blank" rel="noopener noreferrer">Termin buchen</a>
        ${navLink('/blog/', 'Blog')}
      </nav>
    </div>
  `;

  const toggle = header.querySelector('.nav-toggle');
  const nav = header.querySelector('#primary-nav');
  toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
  });

  header.querySelectorAll('.dropdown-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.nav-item');
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      header.querySelectorAll('.nav-item.is-open').forEach((el) => {
        if (el !== item) {
          el.classList.remove('is-open');
          el.querySelector('.dropdown-trigger')?.setAttribute('aria-expanded', 'false');
        }
      });
      item.classList.toggle('is-open', !expanded);
      btn.setAttribute('aria-expanded', String(!expanded));
    });
  });
}

function renderFooter() {
  const footer = document.getElementById('site-footer');
  if (!footer) return;

  footer.innerHTML = `
    <section class="info-band">
      <div class="container info-grid">
        <div>
          <h3>Praxis Location</h3>
          <p>Rosastr. 9<br />79098 Freiburg im Breisgau</p>
        </div>
        <div>
          <h3>Öffnungszeiten</h3>
          <p>Mittwoch 14:30 – 19:30<br />Donnerstag 10:30 – 18:30</p>
        </div>
        <div>
          <h3>Kontakt</h3>
          <p>Melde dich gerne unter:<br />
          Nutze den Button „Kontakt“<br />
          <a href="mailto:soma.yogaundtherapie@gmail.com">soma.yogaundtherapie@gmail.com</a></p>
        </div>
        <div class="info-cta">
          <a class="btn btn-navy" href="${BOOKING_URL}" target="_blank" rel="noopener noreferrer">Termin buchen</a>
        </div>
      </div>
    </section>
    <div class="footer-bottom">
      <div class="container footer-row">
        <p>All Rights Reserved · ${new Date().getFullYear()} © Soma Yoga &amp; Therapie</p>
        <div class="footer-links">
          <a href="https://www.linkedin.com/in/julia-simonelli-599540301/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://www.instagram.com/soma.yogaundtherapie/" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="/datenschutz/">Datenschutz</a>
          <a href="/impressum/">Impressum</a>
        </div>
      </div>
    </div>
  `;
}

function enhanceForms() {
  document.querySelectorAll('form[data-demo-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const note = form.querySelector('.form-note') || document.createElement('p');
      note.className = 'form-note success';
      note.textContent =
        'Vielen Dank! Deine Nachricht wurde vorbereitet. Bitte sende sie zusätzlich per E-Mail an soma.yogaundtherapie@gmail.com – das Kontaktformular ist lokal als Demo aktiv.';
      if (!form.contains(note)) form.appendChild(note);
      form.reset();
    });
  });
}

function initCookieBanner() {
  if (localStorage.getItem('soma-cookie-ok')) return;
  const banner = document.createElement('div');
  banner.className = 'cookie-banner';
  banner.innerHTML = `
    <p>Diese Website speichert lokal nur deine Cookie-Zustimmung. Es werden keine Tracking-Cookies gesetzt.</p>
    <button type="button" class="btn btn-orange btn-sm">Verstanden</button>
  `;
  document.body.appendChild(banner);
  banner.querySelector('button')?.addEventListener('click', () => {
    localStorage.setItem('soma-cookie-ok', '1');
    banner.remove();
  });
}

function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  items.forEach((el) => io.observe(el));
}

function initCarousels() {
  document.querySelectorAll('[data-carousel]').forEach((root) => {
    const track = root.querySelector('.carousel-track');
    const cards = [...track.children];
    if (cards.length <= 3) return;

    let index = 0;
    const dots = document.createElement('div');
    dots.className = 'carousel-dots';
    const pages = Math.ceil(cards.length / 3);

    const render = () => {
      cards.forEach((card, i) => {
        const pageStart = index * 3;
        card.hidden = i < pageStart || i >= pageStart + 3;
      });
      dots.querySelectorAll('button').forEach((btn, i) => {
        btn.classList.toggle('is-active', i === index);
      });
    };

    for (let i = 0; i < pages; i += 1) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('aria-label', `Seite ${i + 1}`);
      btn.addEventListener('click', () => {
        index = i;
        render();
      });
      dots.appendChild(btn);
    }

    const prev = document.createElement('button');
    prev.className = 'carousel-nav prev';
    prev.type = 'button';
    prev.setAttribute('aria-label', 'Zurück');
    prev.innerHTML = '‹';
    prev.addEventListener('click', () => {
      index = (index - 1 + pages) % pages;
      render();
    });

    const next = document.createElement('button');
    next.className = 'carousel-nav next';
    next.type = 'button';
    next.setAttribute('aria-label', 'Weiter');
    next.innerHTML = '›';
    next.addEventListener('click', () => {
      index = (index + 1) % pages;
      render();
    });

    root.append(prev, next, dots);
    render();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  renderFooter();
  enhanceForms();
  initCookieBanner();
  initReveal();
  initCarousels();
});
