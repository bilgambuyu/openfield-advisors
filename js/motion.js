/* Motion. Everything stays visible if this file is missing, if the visitor prefers reduced
   motion, or if MOTION is set to false in content.js. Each effect plays once. Timings: site.css */
(() => {
const calm = matchMedia('(prefers-reduced-motion: reduce)');
if (!MOTION || calm.matches || !('IntersectionObserver' in window)) return;
const app = document.getElementById('app');

/* What moves, and how. Groups arrive one after another. */
const ONE = [['.head, .stack, .prose, .two > h2, .facts > *', 'rise'], ['.photo, .jar, .srow .ph, .bigart', 'unveil']];
const GROUP = [['.trio > *', 'rise', 110], ['.check > *', 'tile', 70], ['.ways > *', 'rise', 130], ['.steps li', 'rise', 160], ['.sect li', 'rise', 35],
 ['.quotes figure', 'rise', 110], ['.logos li', 'fade', 60], ['.posts > *', 'rise', 120], ['.work a', 'rise', 70], ['.pgrid a', 'rise', 70], ['.needs label', 'rise', 40], ['.ticks li', 'rise', 60]];

const done = e => { e.classList.remove('m', 'in'); e.style.removeProperty('--d'); };
const play = e => { if (!e.classList.contains('m') || e.classList.contains('in')) return; e.classList.add('in'); io.unobserve(e); setTimeout(() => done(e), 1500 + (parseFloat(e.style.getPropertyValue('--d')) || 0)); };
const io = new IntersectionObserver(list => list.forEach(x => { if (x.isIntersecting) play(x.target); }), { rootMargin: '100000px 0px -9% 0px' });
const set = (e, how, delay = 0) => { if (e.dataset.m || e.parentElement.closest('[data-m=rise]')) return; e.dataset.m = how; e.classList.add('m'); e.style.setProperty('--d', delay + 'ms'); io.observe(e); };

function words(h) { // split the page title so its words rise in turn
 let n = 0; h.innerHTML = h.textContent.trim().split(/\s+/).map(w => `<span class="w" style="--d:${n++ * 45}ms">${w.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span>`).join(' ');
}
function prepare() {
 app.querySelectorAll('.hero h1, .ih h1').forEach(words);
 ONE.forEach(([s, how]) => app.querySelectorAll(s).forEach(e => set(e, how)));
 GROUP.forEach(([s, how, gap]) => { const seen = new Map(); app.querySelectorAll(s).forEach(e => { const i = seen.get(e.parentNode) || 0; seen.set(e.parentNode, i + 1); set(e, how, Math.min(i, 8) * gap); }); });
}
/* Pages and filtered lists are swapped in by site.js, so prepare each new one before it is painted */
new MutationObserver(list => {
 if (list.some(r => r.target === app)) return prepare();
 list.forEach(r => { if (r.target.id === 'workGrid') [...r.addedNodes].forEach((e, i) => { if (e.nodeType === 1) { e.dataset.m = 'rise'; e.animate([{ opacity: 0, translate: '0 16px' }, { opacity: 1, translate: '0 0' }], { duration: 420, delay: i * 45, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' }); } }); });
}).observe(app, { childList: true, subtree: true });
document.documentElement.classList.add('moving'); prepare();

const all = () => document.querySelectorAll('.m').forEach(e => { io.unobserve(e); done(e); });
addEventListener('beforeprint', all);
calm.addEventListener('change', () => { if (calm.matches) { all(); document.documentElement.classList.remove('moving'); } });
const top = document.getElementById('top'); const lift = () => top.classList.toggle('lifted', scrollY > 8); addEventListener('scroll', lift, { passive: true }); lift();
})();
