(function () {
  const heroRoot = document.getElementById('hero-root');
  const browserRoot = document.getElementById('browser-root');
  const docsRoot = document.getElementById('docs-root');

  if (heroRoot && window.ZimHeroSection) {
    window.ZimHeroSection.render(heroRoot, window.zimIconsCatalog);
  }

  if (browserRoot && window.ZimIconBrowser) {
    window.ZimIconBrowser.render(browserRoot, window.zimIconsCatalog, window.zimIconCategories);
  }

  if (docsRoot && window.ZimDocsSection) {
    window.ZimDocsSection.render(docsRoot);
  }
})();
