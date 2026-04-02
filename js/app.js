
let allEvents = [];
let filteredEvents = [];

/* =============================================
   INIT
   ============================================= */
document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  loadEvents();
  bindSearch();
  bindCategoryFilter();
});

/* =============================================
   NAVBAR — scroll shadow effect
   ============================================= */
function initNavbarScroll() {
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });
}

/* =============================================
   LOAD EVENTS
   ============================================= */
async function loadEvents() {
  showLoading(true);

  try {
    // Uses Ticketmaster API with graceful fallback (see events.js)
    allEvents = await fetchEventsFromAPI('Islamabad', 6);
  } catch (_) {
    allEvents = getDummyEvents();
  }

  filteredEvents = [...allEvents];
  showLoading(false);
  renderEvents(filteredEvents);
}

/* =============================================
   RENDER CARDS
   ============================================= */
function renderEvents(events) {
  const grid = document.getElementById('eventsGrid');
  const noResults = document.getElementById('noResults');

  grid.innerHTML = '';

  if (!events.length) {
    noResults.classList.remove('d-none');
    return;
  }

  noResults.classList.add('d-none');

  events.forEach((ev, idx) => {
    const col = document.createElement('div');
    col.className = 'col-md-6 col-lg-4';
    col.style.animationDelay = `${idx * 0.08}s`;
    col.innerHTML = buildCardHTML(ev);
    grid.appendChild(col);
  });
}

/* ---- Build Card HTML ---- */
function buildCardHTML(ev) {
  const categoryLabel = capitalize(ev.category || 'Event');
  const badgeClass    = `badge-${(ev.category || 'event').toLowerCase()}`;
  const imgSrc        = ev.image || 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80';

  return `
    <div class="event-card h-100">
      <div class="card-img-wrap">
        <img src="${escHtml(imgSrc)}"
             alt="${escHtml(ev.name)}"
             loading="lazy"
             onerror="this.src='https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80'" />
        <span class="card-category-badge ${escHtml(badgeClass)}">${escHtml(categoryLabel)}</span>
      </div>
      <div class="card-body-custom">
        <h3 class="card-event-title">${escHtml(ev.name)}</h3>
        <div class="card-meta">
          <span class="meta-item">
            <i class="bi bi-calendar3"></i>
            ${escHtml(ev.date)}
          </span>
          <span class="meta-item">
            <i class="bi bi-clock"></i>
            ${escHtml(ev.time)}
          </span>
          <span class="meta-item">
            <i class="bi bi-geo-alt"></i>
            ${escHtml(ev.location)}
          </span>
        </div>
        <p class="card-description">${escHtml(ev.description)}</p>
        <button
          class="btn btn-register"
          onclick="openRegisterModal(${escHtml(JSON.stringify({ id: ev.id, name: ev.name, date: ev.date, time: ev.time, location: ev.location }))})"
        >
          <i class="bi bi-ticket-perforated"></i> Register Now
        </button>
      </div>
    </div>
  `;
}

/* =============================================
   SEARCH
   ============================================= */
function bindSearch() {
  const input = document.getElementById('searchInput');
  const clear  = document.getElementById('clearSearch');

  input.addEventListener('input', () => {
    const q = input.value.trim();
    clear.style.display = q ? 'inline-flex' : 'none';
    applyFilters();
  });

  clear.addEventListener('click', () => {
    input.value = '';
    clear.style.display = 'none';
    applyFilters();
  });
}

/* =============================================
   CATEGORY FILTER
   ============================================= */
function bindCategoryFilter() {
  document.getElementById('categoryFilter').addEventListener('change', applyFilters);
}

/* =============================================
   APPLY FILTERS (search + category combined)
   ============================================= */
function applyFilters() {
  const query    = document.getElementById('searchInput').value.toLowerCase().trim();
  const category = document.getElementById('categoryFilter').value;

  filteredEvents = allEvents.filter(ev => {
    const matchSearch   = !query ||
      ev.name.toLowerCase().includes(query) ||
      ev.location.toLowerCase().includes(query) ||
      (ev.description || '').toLowerCase().includes(query);

    const matchCategory = category === 'all' ||
      (ev.category || '').toLowerCase().includes(category);

    return matchSearch && matchCategory;
  });

  renderEvents(filteredEvents);
}

/* Reset from "no results" button */
function resetSearch() {
  document.getElementById('searchInput').value = '';
  document.getElementById('categoryFilter').value = 'all';
  document.getElementById('clearSearch').style.display = 'none';
  filteredEvents = [...allEvents];
  renderEvents(filteredEvents);
}

/* =============================================
   REGISTER MODAL
   ============================================= */
function openRegisterModal(eventObj) {
  const ev = typeof eventObj === 'string' ? JSON.parse(eventObj) : eventObj;

  document.getElementById('modalEventName').textContent = ev.name;
  document.getElementById('modalEventMeta').textContent =
    `${ev.date} · ${ev.time} · ${ev.location}`;

  const modal = new bootstrap.Modal(document.getElementById('registerModal'));
  modal.show();
}

function confirmRegister() {
  const modalEl = document.getElementById('registerModal');
  const modal   = bootstrap.Modal.getInstance(modalEl);
  const evName  = document.getElementById('modalEventName').textContent;

  modal.hide();

  document.getElementById('toastMessage').innerHTML =
    `<strong>You're in!</strong> Registered for <em>${escHtml(evName)}</em> 🎉`;

  const toastEl = document.getElementById('successToast');
  new bootstrap.Toast(toastEl, { delay: 4000 }).show();
}

/* =============================================
   LOADING STATE
   ============================================= */
function showLoading(show) {
  document.getElementById('loadingSpinner').classList.toggle('d-none', !show);
  document.getElementById('eventsGrid').classList.toggle('d-none', show);
}

/* =============================================
   UTILS
   ============================================= */
function escHtml(str) {
  if (typeof str !== 'string') return String(str ?? '');
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function capitalize(str) {
  return str ? str.charAt(0).toUpperCase() + str.slice(1) : '';
}
