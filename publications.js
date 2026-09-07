// Native disclosures work without JavaScript; enhance category links and printing.
(() => {
  const categories = [...document.querySelectorAll('details.publication-section')];

  function revealCategory(hash) {
    let id;
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      return;
    }
    const target = document.getElementById(id);
    const category = target?.closest('details.publication-section');
    if (category) category.open = true;
    return category ? target : null;
  }

  document.querySelectorAll('.section-index a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => revealCategory(link.hash));
  });

  function revealHash() {
    const target = revealCategory(window.location.hash);
    if (target) target.scrollIntoView({ block: 'start' });
  }
  window.addEventListener('hashchange', revealHash);
  revealHash();

  let beforePrint;
  window.addEventListener('beforeprint', () => {
    if (beforePrint) return;
    beforePrint = categories.map(category => category.open);
    categories.forEach(category => { category.open = true; });
  });
  window.addEventListener('afterprint', () => {
    if (!beforePrint) return;
    categories.forEach((category, index) => { category.open = beforePrint[index]; });
    beforePrint = undefined;
  });
})();
