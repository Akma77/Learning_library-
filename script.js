const tabs = document.querySelectorAll('#categoryTabs .tab');
const searchInput = document.getElementById('searchInput');
const levelSelect = document.getElementById('levelSelect');
const formatSelect = document.getElementById('formatSelect');
const resourceGrid = document.getElementById('resourceGrid');
const emptyState = document.getElementById('emptyState');
const scrollBtn = document.getElementById('scrollToResources');

let state = {
  category: 'all',
  search: '',
  level: 'all',
  format: 'all'
};

function applyFilters() {
  const query = state.search.toLowerCase().trim();

  const filtered = resources.filter((item) => {
    const matchCategory = state.category === 'all' || item.category === state.category;
    const matchLevel = state.level === 'all' || item.level === state.level;
    const matchFormat = state.format === 'all' || item.format === state.format;

    const inText =
      item.title.toLowerCase().includes(query) ||
      item.tags.some((tag) => tag.toLowerCase().includes(query)) ||
      item.note.toLowerCase().includes(query);

    return matchCategory && matchLevel && matchFormat && (query ? inText : true);
  });

  renderResources(filtered);
}

function renderResources(list) {
  resourceGrid.innerHTML = '';

  if (!list.length) {
    emptyState.style.display = 'block';
    return;
  }

  emptyState.style.display = 'none';

  list.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'resource-card';

    card.innerHTML = `
      <div class="resource-card__top">
        <div>
          <p class="eyebrow">${item.format}</p>
          <h3>${item.title}</h3>
        </div>
        <span class="pill pill--${item.category}">${item.category === 'frontend' ? 'FE' : 'BE'}</span>
      </div>
      <p class="muted">${item.note}</p>
      <div class="meta">
        <span>${item.level}</span>
        <span>•</span>
        <span>${item.duration}</span>
      </div>
      <div class="tags">${item.tags.map((tag) => `<span>${tag}</span>`).join('')}</div>
      <div class="card-actions">
        <a class="ghost" href="${item.url}" target="_blank" rel="noopener noreferrer">Открыть</a>
        <span class="muted">${item.id}</span>
      </div>
    `;

    resourceGrid.appendChild(card);
  });
}

// Event wiring
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    state.category = tab.dataset.category;
    applyFilters();
  });
});

searchInput.addEventListener('input', (e) => {
  state.search = e.target.value;
  applyFilters();
});

levelSelect.addEventListener('change', (e) => {
  state.level = e.target.value;
  applyFilters();
});

formatSelect.addEventListener('change', (e) => {
  state.format = e.target.value;
  applyFilters();
});

scrollBtn.addEventListener('click', () => {
  document.getElementById('resources').scrollIntoView({ behavior: 'smooth' });
});

renderResources(resources);

