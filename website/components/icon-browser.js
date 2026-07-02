(function () {
  function renderBrowser(container, icons, categories) {
    let activeCategory = 'all';
    let query = '';

    function renderFilters() {
      const filterBar = container.querySelector('#filters');
      filterBar.innerHTML = categories.map((category) => `
        <button class="chip ${category === activeCategory ? 'active' : ''}" data-category="${category}">${category === 'all' ? 'All' : category}</button>
      `).join('');
    }

    function renderIcons() {
      const grid = container.querySelector('#iconGrid');
      const visible = icons.filter((icon) => {
        const matchesCategory = activeCategory === 'all' || icon.category === activeCategory;
        const matchesQuery = !query || icon.name.toLowerCase().includes(query) || icon.category.toLowerCase().includes(query);
        return matchesCategory && matchesQuery;
      });

      grid.innerHTML = visible.map((icon) => `
        <article class="icon-card">
          <div class="icon-preview">
            <img src="../icons/svg/${icon.file}" alt="${icon.name}" />
          </div>
          <div class="icon-title">${icon.name}</div>
          <div class="icon-meta">${icon.category}</div>
        </article>
      `).join('');
    }

    container.innerHTML = `
      <div class="toolbar">
        <div class="searchbar">
          <span>🔎</span>
          <input id="searchInput" type="text" placeholder="Search icons, brands, categories..." />
        </div>
        <div class="muted">Built for contributors and teams</div>
      </div>
      <div class="filters" id="filters"></div>
      <div class="grid" id="iconGrid"></div>
    `;

    renderFilters();
    renderIcons();

    container.querySelector('#filters').addEventListener('click', (event) => {
      const button = event.target.closest('[data-category]');
      if (!button) return;
      activeCategory = button.dataset.category;
      renderFilters();
      renderIcons();
    });

    container.querySelector('#searchInput').addEventListener('input', (event) => {
      query = event.target.value.trim().toLowerCase();
      renderIcons();
    });
  }

  window.ZimIconBrowser = { render: renderBrowser };
})();
