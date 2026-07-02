(function () {
  const docs = [
    {
      id: 'overview',
      title: 'Overview',
      content: `
        <div class="docs-card">
          <h3>Why Zim Icons exists</h3>
          <p>Zim Icons is an open-source icon library for Zimbabwean brands, public services, culture, tourism, transport, and technology. It is designed to feel native to the Zimbabwean digital ecosystem while remaining scalable for Africa-wide expansion.</p>
        </div>
        <div class="docs-card">
          <h3>What you get</h3>
          <ul>
            <li>Optimized SVG assets for design systems and web apps</li>
            <li>Framework-ready packages for React, React Native, Expo, Flutter, and the web</li>
            <li>Clear contribution and licensing guidelines for maintainers</li>
          </ul>
        </div>
      `
    },
    {
      id: 'installation',
      title: 'Installation',
      content: `
        <div class="docs-card">
          <h3>Install the React package</h3>
          <code class="docs-code">npm install @zim-icons/react</code>
        </div>
        <div class="docs-card">
          <h3>Use an icon</h3>
          <code class="docs-code">import { Ecocash } from '@zim-icons/react';</code>
        </div>
      `
    },
    {
      id: 'usage',
      title: 'Usage',
      content: `
        <div class="docs-card">
          <h3>React example</h3>
          <code class="docs-code">&lt;Ecocash size={32} color="#0f172a" /&gt;</code>
        </div>
        <div class="docs-card">
          <h3>SVG download</h3>
          <p>Every icon is available as a standalone SVG file for direct download and embedding.</p>
        </div>
      `
    },
    {
      id: 'contributing',
      title: 'Contributing',
      content: `
        <div class="docs-card">
          <h3>How to contribute</h3>
          <ul>
            <li>Add or improve SVG assets in the icons folder</li>
            <li>Update the manifest with new metadata</li>
            <li>Run the validation and generation scripts before opening a PR</li>
          </ul>
        </div>
      `
    },
    {
      id: 'licensing',
      title: 'Licensing',
      content: `
        <div class="docs-card">
          <h3>License model</h3>
          <p>Code is MIT licensed. SVG assets and brand marks may be subject to separate trademark and usage policies, and trademarked marks remain the property of their owners.</p>
        </div>
      `
    },
    {
      id: 'roadmap',
      title: 'Roadmap',
      content: `
        <div class="docs-card">
          <h3>Planned milestones</h3>
          <ul>
            <li>Expand the catalog into a richer Zimbabwe-first asset set</li>
            <li>Add polished Figma and PNG exports</li>
            <li>Launch robust package documentation for all supported frameworks</li>
          </ul>
        </div>
      `
    }
  ];

  function renderDocs(container) {
    const sections = docs.map((doc) => `<a href="#${doc.id}" data-doc="${doc.id}">${doc.title}</a>`).join('');
    container.innerHTML = `
      <div class="docs-shell">
        <div class="docs-grid">
          <aside class="docs-sidebar">
            <h3>Documentation</h3>
            <p>Everything you need to understand, use, and contribute to Zim Icons.</p>
            <nav class="docs-nav">${sections}</nav>
          </aside>
          <main class="docs-content" id="docsContent"></main>
        </div>
      </div>
    `;

    const contentRoot = container.querySelector('#docsContent');
    function renderDoc(id) {
      const selected = docs.find((doc) => doc.id === id) || docs[0];
      contentRoot.innerHTML = `<h2>${selected.title}</h2>${selected.content}`;
      container.querySelectorAll('[data-doc]').forEach((link) => {
        link.classList.toggle('active', link.dataset.doc === selected.id);
      });
    }

    container.querySelector('.docs-nav').addEventListener('click', (event) => {
      const link = event.target.closest('[data-doc]');
      if (!link) return;
      renderDoc(link.dataset.doc);
    });

    renderDoc(docs[0].id);
  }

  window.ZimDocsSection = { render: renderDocs };
})();
