// templates/dashboard/ds-base.js — loads the ServeFirst design system
(() => {
  const base = '_ds/servefirst-design-system-v2-bf8a1046-f156-4ba4-a060-680606f30d0a';
  for (const p of ['styles.css']) {
    const l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = base + '/' + p;
    document.head.appendChild(l);
  }
  const s = document.createElement('script');
  s.src = base + '/_ds_bundle.js';
  s.onerror = () => {};
  document.head.appendChild(s);
})();
