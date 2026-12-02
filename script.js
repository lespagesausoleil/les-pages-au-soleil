const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('.main-nav');

if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }));
}

const articleSearch = document.querySelector('#article-search');
if (articleSearch) {
  const cards = [...document.querySelectorAll('.article-card')];
  const emptyState = document.querySelector('#no-results');
  const normalize = (value = '') => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  articleSearch.addEventListener('input', () => {
    const query = normalize(articleSearch.value.trim());
    let visible = 0;
    cards.forEach((card) => {
      const matches = !query || normalize(card.textContent).includes(query);
      card.hidden = !matches;
      if (matches) visible += 1;
    });
    if (emptyState) emptyState.hidden = visible !== 0;
  });
}

const searchOpen = document.querySelector('.search-open');
const searchOverlay = document.querySelector('#search-overlay');
const searchClose = document.querySelector('.search-close');
const siteSearch = document.querySelector('#site-search');
const searchResults = document.querySelector('#search-results');

const SEARCH_ITEMS = [
  { title: "L’Art de ralentir chez soi", type: 'Boutique', url: 'ebook.html' },
  { title: 'Carnet de lecture', type: 'Boutique', url: 'produit-carnet-de-lecture.html' },
  { title: 'Marque-pages imprimables', type: 'Boutique', url: 'produit-marque-pages-imprimables.html' },
  { title: 'Créer un coin lecture cocooning', type: 'Article', url: 'articles/coin-lecture-cocooning.html' },
  { title: 'Choisir un fauteuil agréable pour lire', type: 'Article', url: 'articles/fauteuils-lecture.html' },
  { title: 'Les lampes qui rendent une pièce chaleureuse', type: 'Article', url: 'articles/lampes-chaleureuses.html' },
  { title: 'Décorer une bibliothèque sans la surcharger', type: 'Article', url: 'articles/decorer-bibliotheque.html' },
  { title: 'Le rituel du dimanche', type: 'Article', url: 'articles/rituel-dimanche.html' },
  { title: 'Idées cadeaux pour les amoureux des livres', type: 'Article', url: 'articles/cadeaux-lecteurs.html' },
  { title: '15 romans pour les soirées d’automne', type: 'Article', url: 'articles/romans-automne.html' },
  { title: 'Choisir un plaid cocooning', type: 'Article', url: 'articles/plaids-cocooning.html' },
  { title: 'Une journée slow living à la maison', type: 'Article', url: 'articles/journee-slow-living.html' }
];

function searchBase() {
  return window.location.pathname.includes('/articles/') ? '../' : '';
}

function renderSearch(query = '') {
  if (!searchResults) return;
  const normalized = query.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const items = SEARCH_ITEMS.filter((item) => item.title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().includes(normalized)).slice(0, 8);
  searchResults.innerHTML = items.length
    ? items.map((item) => `<a href="${searchBase()}${item.url}"><small>${item.type}</small><strong>${item.title}</strong></a>`).join('')
    : '<p>Aucun résultat.</p>';
}

function closeSearch() {
  if (!searchOverlay) return;
  searchOverlay.hidden = true;
  document.body.style.overflow = '';
}

if (searchOpen && searchOverlay) {
  searchOpen.addEventListener('click', () => {
    searchOverlay.hidden = false;
    document.body.style.overflow = 'hidden';
    renderSearch('');
    setTimeout(() => siteSearch?.focus(), 0);
  });
  searchClose?.addEventListener('click', closeSearch);
  searchOverlay.addEventListener('click', (event) => {
    if (event.target === searchOverlay) closeSearch();
  });
  siteSearch?.addEventListener('input', () => renderSearch(siteSearch.value));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeSearch();
  });
}
