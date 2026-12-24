# sushantveer.github.io

Personal academic website in plain static HTML/CSS.

## Editing

- Main page: `index.html`
- Shared styles: `styles.css`
- Category-link and print enhancements: `publications.js`
- Assets: `images/`, `publications/papers/`

The page is static and needs no build step. Publication categories use native
`details`/`summary` disclosures, collapsed by default and usable without JavaScript.
A small script opens categories from sidebar links and URL fragments, and expands
all categories for printing before restoring their previous state. Publication
entries retain separate titles, authors, and venue information. Keep the section totals in sync when adding papers.
`publications.html` preserves the old URL by redirecting to `index.html#publications`.

## Local preview

Run:

```bash
make serve
```

Then open `http://localhost:8000`.

## Legacy files

Older `*.jemdoc` and `jemdoc.css` files are kept as historical references and are no longer the primary source for the live pages.

## Selected publications

The six rows in `#selected-publications` are curated separately from the full
archive at `#publications`. Each uses a silent video and a still frame from
the same example in `images/selected/`. The clips are cropped or scaled to
16:9. The preview control and reduced-motion behavior live in `publications.js`.

Preview sources, in display order:

- Halos Scenario Transfer and Halos Safety Reasoner use the simulated cut-in
  and the front camera view from Figures 1 and 4 of the [NVIDIA technical blog](https://developer.nvidia.com/blog/how-to-evaluate-autonomous-vehicle-behavior-and-safety-performance-with-nvidia-halos-safe/).
- [Driving risks](https://han20192019.github.io/world-models-driving-risk/) uses the first example in the recorded scenes video.
- [CrashTransfer](https://kensukenk.github.io/CrashTransfer/) uses the generated view from CI005.
- [DangerWorld](https://zsh2000.github.io/dangerworld/) uses the rear-end collision example.
- [StressDream](https://stressdream.github.io/) uses the block-stacking example from the manipulation experiments.

## Publication verification

See [the September 6, 2026 audit](PUBLICATION_AUDIT.md) for the entry-by-entry
source checks, corrections, and remaining presentation-verification limits.
Prefer arXiv hyperlinks for conference papers. Pin an arXiv version when needed
to distinguish the conference paper from a later journal extension. Verify
conference event years separately from proceedings publication years.

## Earlier publication review — September 4, 2026

Google Scholar's [profile](https://scholar.google.com/citations?user=1FiIlQsAAAAJ&hl=en)
returned HTTP 429, so a complete Scholar reconciliation could not be performed.
The additions below were verified against the authors' arXiv records:

- [Coverage Aware Active Evaluation for Failure Discovery with Paired Systems](https://arxiv.org/abs/2608.13719), August 2026.
- [X4Val: Learning Neural Surrogates for Variance-Reduced Policy Evaluation](https://arxiv.org/abs/2606.05159), June 2026.
- [StressDream: Steering Video World Models for Robust Policy Evaluation and Improvement](https://arxiv.org/abs/2606.00267), submitted May 2026.

These are listed as preprints; no conference acceptance was inferred. The
[arXiv author search](https://arxiv.org/search/cs?query=Veer%2C+S&searchtype=author)
was also reviewed for recent missing entries. Existing preprints were retained
where no published venue was verified. Added the missing
[PAC-Bayes paper link](https://arxiv.org/abs/2312.04658), removed the repeated
“Sim2Val” suffix from its title, and sorted preprints newest first. Existing
patent status descriptions were carried forward and were not reverified.

## NVIDIA logo

`images/nvidia-logo.png` is the logo used on the official ASPIRE group website,
[downloaded from NVIDIA Research](https://research.nvidia.com/labs/avg/images/logo_hu2fe6632db44d28c9b9d53edd3914c1d6_112452_0x70_resize_lanczos_3.png).
