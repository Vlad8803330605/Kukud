/* ═══════════════════════════════════════════════════════════
   KUKU PARK CAFÉ — script.js
   ═══════════════════════════════════════════════════════════ */

/* ──────────────────────────────────────────────────────────
   CONSTANTS
─────────────────────────────────────────────────────────── */
const WA_NUMBER = '7XXXXXXXXXX'; // ← Замените на реальный номер WhatsApp

/* ──────────────────────────────────────────────────────────
   MENU DATA
   Замените названия, описания и цены на реальные из Instagram
─────────────────────────────────────────────────────────── */
const MENU_ITEMS = [
  {
    id: 1,
    cat: 'breakfast',
    name: 'Завтрак «Доброе утро»',
    desc: 'Яичница с беконом, тост, свежие овощи и стакан апельсинового сока. Добавьте описание из Instagram.',
    price: '—',
    badge: 'hit',
    img: 'https://loremflickr.com/400/280/breakfast,eggs,morning?lock=501'
  },
  {
    id: 2,
    cat: 'breakfast',
    name: 'Блинчики с мёдом',
    desc: 'Тонкие блинчики с натуральным мёдом, сметаной и свежими ягодами. Добавьте описание из Instagram.',
    price: '—',
    badge: null,
    img: 'https://loremflickr.com/400/280/pancakes,honey,breakfast?lock=502'
  },
  {
    id: 3,
    cat: 'main',
    name: 'Фирменное блюдо KUKU',
    desc: 'Добавьте название и описание фирменного блюда из Instagram или меню кафе.',
    price: '—',
    badge: 'hit',
    img: 'https://loremflickr.com/400/280/food,main,dinner?lock=503'
  },
  {
    id: 4,
    cat: 'main',
    name: 'Домашняя паста',
    desc: 'Паста из домашнего теста с фирменным соусом. Добавьте описание из Instagram.',
    price: '—',
    badge: 'new',
    img: 'https://loremflickr.com/400/280/pasta,food,italian?lock=504'
  },
  {
    id: 5,
    cat: 'main',
    name: 'Основное блюдо',
    desc: 'Добавьте название и описание из Instagram или меню кафе.',
    price: '—',
    badge: null,
    img: 'https://loremflickr.com/400/280/food,meal,plate?lock=505'
  },
  {
    id: 6,
    cat: 'dessert',
    name: 'Торт «Домашний»',
    desc: 'Многослойный торт по семейному рецепту. Добавьте описание из Instagram или меню.',
    price: '—',
    badge: 'hit',
    img: 'https://loremflickr.com/400/280/cake,homemade,dessert?lock=506'
  },
  {
    id: 7,
    cat: 'dessert',
    name: 'Десерт дня',
    desc: 'Добавьте название и описание десерта из Instagram или меню кафе.',
    price: '—',
    badge: 'new',
    img: 'https://loremflickr.com/400/280/dessert,sweet,chocolate?lock=507'
  },
  {
    id: 8,
    cat: 'drinks',
    name: 'Кофе фирменный',
    desc: 'Фирменный купаж. Добавьте описание из Instagram или меню кафе.',
    price: '—',
    badge: 'hit',
    img: 'https://loremflickr.com/400/280/coffee,latte,espresso?lock=508'
  },
  {
    id: 9,
    cat: 'drinks',
    name: 'Свежевыжатый сок',
    desc: 'Апельсиновый, яблочный или морковный. Добавьте описание из Instagram.',
    price: '—',
    badge: null,
    img: 'https://loremflickr.com/400/280/juice,fresh,drink?lock=509'
  },
  {
    id: 10,
    cat: 'kids',
    name: 'Детское блюдо',
    desc: 'Вкусные и полезные блюда для малышей. Добавьте описание из Instagram или меню кафе.',
    price: '—',
    badge: 'kids',
    img: 'https://loremflickr.com/400/280/kids,food,colorful?lock=510'
  },
  {
    id: 11,
    cat: 'kids',
    name: 'Детский завтрак',
    desc: 'Каша на молоке, омлет, тост с маслом и мёдом. Добавьте описание из Instagram.',
    price: '—',
    badge: 'kids',
    img: 'https://loremflickr.com/400/280/breakfast,kids,healthy?lock=511'
  },
];

/* ──────────────────────────────────────────────────────────
   STATE
─────────────────────────────────────────────────────────── */
let currentCat  = 'all';
let searchQuery = '';
let searchTimer = null;

/* ──────────────────────────────────────────────────────────
   CATEGORY LABELS
─────────────────────────────────────────────────────────── */
const CAT_LABELS = {
  breakfast: 'Завтрак',
  main:      'Основное',
  dessert:   'Десерт',
  drinks:    'Напитки',
  kids:      'Детское',
};

/* ──────────────────────────────────────────────────────────
   BADGE HTML
─────────────────────────────────────────────────────────── */
function badgeHtml(badge) {
  if (!badge) return '';
  const map = { hit: ['badge-hit','Хит'], new: ['badge-new','Новинка'], kids: ['badge-kids','Детям'], promo: ['badge-promo','Акция'] };
  const [cls, label] = map[badge] || ['', badge];
  return `<span class="card-badge ${cls}">${label}</span>`;
}

/* ──────────────────────────────────────────────────────────
   RENDER MENU
─────────────────────────────────────────────────────────── */
function renderMenu(cat, query) {
  const grid = document.getElementById('menu-grid');
  if (!grid) return;

  const items = MENU_ITEMS.filter(item => {
    const catOk = cat === 'all' || item.cat === cat;
    const q     = query.trim().toLowerCase();
    const qOk   = !q
      || item.name.toLowerCase().includes(q)
      || item.desc.toLowerCase().includes(q);
    return catOk && qOk;
  });

  if (items.length === 0) {
    grid.innerHTML = '<div class="menu-empty">🍽 Ничего не найдено. Попробуйте другой запрос.</div>';
    return;
  }

  grid.innerHTML = items.map(item => {
    const price = item.price !== '—'
      ? item.price + ' ₽'
      : '<span class="ph">цена</span>';

    return `
      <div class="menu-card" onclick="openModal(${item.id})" role="button" tabindex="0"
           onkeydown="if(event.key==='Enter')openModal(${item.id})">
        <div class="menu-card-img-wrap">
          <div class="img-wrap">
            ${badgeHtml(item.badge)}
            <img
              src="${item.img}"
              alt="${item.name} — KUKU Park Café"
              loading="lazy"
              onload="this.closest('.img-wrap').classList.add('loaded')"
              onerror="imgFallback(this,'${item.name}')"
            />
          </div>
        </div>
        <div class="menu-card-body">
          <div class="menu-card-cat">${CAT_LABELS[item.cat] || item.cat}</div>
          <div class="menu-card-name">${item.name}</div>
          <div class="menu-card-desc">${item.desc}</div>
          <div class="menu-card-footer">
            <span class="menu-card-price">${price}</span>
            <button class="menu-card-btn">Подробнее</button>
          </div>
        </div>
      </div>`;
  }).join('');
}

/* ──────────────────────────────────────────────────────────
   FILTER MENU (category buttons)
─────────────────────────────────────────────────────────── */
function filterMenu(cat) {
  currentCat = cat;
  document.querySelectorAll('.menu-cat').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.cat === cat);
  });
  renderMenu(currentCat, searchQuery);
}

/* ──────────────────────────────────────────────────────────
   SEARCH
─────────────────────────────────────────────────────────── */
function searchMenu(val) {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    searchQuery = val;
    renderMenu(currentCat, searchQuery);
  }, 280);
}

function clearSearch() {
  const input = document.getElementById('msearch');
  if (input) input.value = '';
  searchQuery = '';
  renderMenu(currentCat, '');
}

/* ──────────────────────────────────────────────────────────
   MODAL
─────────────────────────────────────────────────────────── */
function openModal(id) {
  const item = MENU_ITEMS.find(i => i.id === id);
  if (!item) return;

  const overlay = document.getElementById('modal-overlay');
  const img     = document.getElementById('m-img');
  const imgWrap = document.getElementById('m-img-wrap');

  // reset skeleton
  imgWrap.classList.remove('loaded');

  img.src = item.img;
  img.alt = item.name + ' — KUKU Park Café';
  document.getElementById('m-cat').textContent   = CAT_LABELS[item.cat] || item.cat;
  document.getElementById('m-name').textContent  = item.name;
  document.getElementById('m-desc').textContent  = item.desc;
  document.getElementById('m-price').textContent = item.price !== '—' ? item.price + ' ₽' : 'Цена по запросу';

  const waText = encodeURIComponent(`Хочу заказать: ${item.name}`);
  document.getElementById('m-wa').href = `https://wa.me/${WA_NUMBER}?text=${waText}`;

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

/* ──────────────────────────────────────────────────────────
   BOOKING FORM → WhatsApp
─────────────────────────────────────────────────────────── */
function submitBooking(e) {
  e.preventDefault();

  const name    = document.getElementById('f-name').value.trim();
  const phone   = document.getElementById('f-phone').value.trim();
  const date    = document.getElementById('f-date').value;
  const time    = document.getElementById('f-time').value;
  const guests  = document.getElementById('f-guests').value;
  const comment = document.getElementById('f-comment').value.trim();

  if (!name || !phone) {
    showToast('⚠️ Пожалуйста, заполните имя и телефон', true);
    return;
  }

  const msg = [
    '🍽 Бронирование — KUKU Park Café',
    '',
    `👤 Имя: ${name}`,
    `📞 Телефон: ${phone}`,
    `📅 Дата: ${date    || 'не указана'}`,
    `⏰ Время: ${time    || 'не указано'}`,
    `👥 Гостей: ${guests}`,
    `💬 Комментарий: ${comment || 'нет'}`,
  ].join('\n');

  showToast('✅ Открываем WhatsApp с данными брони!');

  setTimeout(() => {
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
  }, 500);
}

/* ──────────────────────────────────────────────────────────
   TOAST
─────────────────────────────────────────────────────────── */
let toastTimer = null;

function showToast(msg, isError) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  clearTimeout(toastTimer);
  toast.textContent = msg;
  toast.className   = 'show' + (isError ? ' toast-err' : '');

  toastTimer = setTimeout(() => {
    toast.className = '';
  }, 3500);
}

/* ──────────────────────────────────────────────────────────
   IMAGE FALLBACK  (loremflickr → picsum → CSS placeholder)
─────────────────────────────────────────────────────────── */
const _imgAttempts = new WeakMap();

function imgFallback(img, label) {
  const n = (_imgAttempts.get(img) || 0) + 1;
  _imgAttempts.set(img, n);

  if (n === 1) {
    // second attempt — picsum with a deterministic seed
    img.src = `https://picsum.photos/seed/${encodeURIComponent(label)}/400/280`;
    return;
  }

  // final fallback — CSS gradient tile
  img.onerror = null;
  img.style.display = 'none';

  const tile = document.createElement('div');
  tile.style.cssText = [
    'width:100%',
    'height:100%',
    'min-height:180px',
    'display:flex',
    'flex-direction:column',
    'align-items:center',
    'justify-content:center',
    'gap:8px',
    'background:linear-gradient(135deg,#f5efe4,#e8d5b7)',
    'color:#8a6a48',
    'font-family:Nunito,sans-serif',
  ].join(';');
  tile.innerHTML = `
    <span style="font-size:2.2rem">🍽</span>
    <span style="font-size:.76rem;font-weight:600;letter-spacing:.05em;opacity:.75">Фото скоро будет</span>
  `;

  img.parentNode.insertBefore(tile, img);
}

/* ──────────────────────────────────────────────────────────
   NAVBAR — hamburger
─────────────────────────────────────────────────────────── */
function initHamburger() {
  const btn   = document.getElementById('hamburger');
  const links = document.getElementById('nav-links');
  if (!btn || !links) return;

  btn.addEventListener('click', () => {
    const open = links.classList.toggle('mobile-open');
    btn.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
  });

  // close when a link is clicked
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('mobile-open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ──────────────────────────────────────────────────────────
   SCROLL EFFECTS
─────────────────────────────────────────────────────────── */
function initScroll() {
  const progress = document.getElementById('scroll-progress');
  const navbar   = document.getElementById('navbar');
  const backTop  = document.getElementById('back-top');

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const total    = document.body.scrollHeight - window.innerHeight;

    // progress bar
    if (progress) progress.style.width = (scrolled / total * 100) + '%';

    // navbar shadow
    if (navbar) navbar.classList.toggle('scrolled', scrolled > 30);

    // back-to-top
    if (backTop) backTop.classList.toggle('visible', scrolled > 400);
  }, { passive: true });
}

/* ──────────────────────────────────────────────────────────
   REVEAL ON SCROLL (IntersectionObserver)
─────────────────────────────────────────────────────────── */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target); // fire once
      }
    });
  }, { threshold: 0.10 });

  els.forEach(el => obs.observe(el));
}

/* ──────────────────────────────────────────────────────────
   MODAL — event listeners
─────────────────────────────────────────────────────────── */
function initModal() {
  const overlay = document.getElementById('modal-overlay');
  const closeBtn = document.getElementById('modal-close');

  if (overlay) {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) closeModal();
    });
  }
  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
}

/* ──────────────────────────────────────────────────────────
   MENU — category buttons
─────────────────────────────────────────────────────────── */
function initMenuCats() {
  document.querySelectorAll('.menu-cat').forEach(btn => {
    btn.addEventListener('click', () => filterMenu(btn.dataset.cat));
  });
}

/* ──────────────────────────────────────────────────────────
   BOOKING — set today as minimum date
─────────────────────────────────────────────────────────── */
function initBookingDate() {
  const input = document.getElementById('f-date');
  if (!input) return;
  const today = new Date().toISOString().split('T')[0];
  input.min   = today;
  input.value = today;
}

/* ──────────────────────────────────────────────────────────
   SKELETON — mark loaded images that are already cached
─────────────────────────────────────────────────────────── */
function initSkeletons() {
  document.querySelectorAll('.img-wrap img').forEach(img => {
    if (img.complete && img.naturalWidth > 0) {
      img.closest('.img-wrap')?.classList.add('loaded');
    }
  });
}

/* ──────────────────────────────────────────────────────────
   SMOOTH ANCHOR SCROLL (extra guard for old browsers)
─────────────────────────────────────────────────────────── */
function initSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/* ──────────────────────────────────────────────────────────
   INIT — run everything when DOM is ready
─────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  renderMenu('all', '');
  initMenuCats();
  initHamburger();
  initScroll();
  initReveal();
  initModal();
  initBookingDate();
  initSkeletons();
  initSmoothAnchors();
});