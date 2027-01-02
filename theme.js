// The app is client-only, so mode-watcher's own script runs only once it boots. Apply the
// stored theme and mode now (its keys and rules), so the first paint is already right.
// A file, not inline in app.html: the CSP allows no inline script SvelteKit didn't hash (T-214).
try {
	const h = document.documentElement;
	const t = localStorage.getItem('mode-watcher-theme');
	const m = localStorage.getItem('mode-watcher-mode') || 'system';
	if (t) h.dataset.theme = t;
	if (m === 'dark' || (m === 'system' && matchMedia('(prefers-color-scheme: dark)').matches)) h.classList.add('dark');
} catch {}
