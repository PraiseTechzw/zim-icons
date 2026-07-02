(function () {
  function renderHero(container, icons) {
    const previewIcons = icons.slice(0, 6);
    container.innerHTML = `
      <section class="hero">
        <div>
          <div class="eyebrow">● Open-source • Zimbabwe-first • production-ready</div>
          <h1>Beautiful icons for Zimbabwe's digital future.</h1>
          <p>A modern icon ecosystem for mobile money, banks, telecoms, culture, tourism, government, education, transport, and technology — built for React, React Native, Flutter, and the web.</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#discover">Explore icons</a>
            <a class="btn btn-secondary" href="../README.md">View roadmap</a>
          </div>
        </div>

        <div class="hero-panel">
          <div class="stats">
            <div class="stat-card">
              <strong>89+</strong>
              <span>starter icons</span>
            </div>
            <div class="stat-card">
              <strong>12+</strong>
              <span>categories</span>
            </div>
            <div class="stat-card">
              <strong>4</strong>
              <span>framework targets</span>
            </div>
          </div>
          <div class="grid">
            ${previewIcons.map((icon) => `
              <article class="icon-card">
                <div class="icon-preview">
                  <img src="../icons/svg/${icon.file}" alt="${icon.name}" />
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  window.ZimHeroSection = { render: renderHero };
})();
