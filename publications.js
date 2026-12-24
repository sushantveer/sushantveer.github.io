// Only animate previews while their rows are visible.
(() => {
  const toggle = document.querySelector('.selected-actions button');
  if (!toggle || !('IntersectionObserver' in window)) return;

  const visible = new Set();
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let playing = !reducedMotion.matches;

  function syncPlayback() {
    toggle.textContent = playing ? 'Pause previews' : 'Play previews';
    toggle.classList.toggle('playing', playing);
    for (const video of visible) {
      if (playing) video.play().catch(() => {}); // Keep the poster if autoplay is blocked.
      else video.pause();
    }
  }

  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) visible.add(target);
      else {
        visible.delete(target);
        target.pause();
      }
    }
    syncPlayback();
  });
  document.querySelectorAll('.selected-list video').forEach(video => observer.observe(video));
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    playing = !playing;
    syncPlayback();
  });
  reducedMotion.addEventListener('change', () => {
    playing = !reducedMotion.matches;
    syncPlayback();
  });
  syncPlayback();
})();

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
