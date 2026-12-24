// Keep both views in one video so the frames stay synchronized.
const comparison = document.querySelector('.comparison-media');
const clip = comparison.querySelector('video');
const playButton = comparison.querySelector('button');
const narrow = window.matchMedia('(max-width: 640px)');

function arrangeComparison() {
  const stacked = narrow.matches;
  const source = stacked ? 'images/halos-safe-stacked' : 'images/halos-safe';
  comparison.classList.toggle('stacked', stacked);
  clip.setAttribute('aria-label', stacked
    ? 'Fleet footage above the simulated cut-in'
    : 'Fleet footage and simulated cut-in, side by side');
  clip.poster = source + '.jpg';
  clip.src = source + '.mp4';
  clip.controls = false;
  playButton.hidden = false;
}

playButton.addEventListener('click', () => {
  playButton.hidden = true;
  clip.controls = true;
  clip.focus();
  clip.play().catch(() => { clip.controls = true; });
});
clip.addEventListener('ended', arrangeComparison);
narrow.addEventListener('change', arrangeComparison);
arrangeComparison();
