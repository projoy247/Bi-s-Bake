// Product-er extra chobi / video. Udahoron (shurur // chara likhun):
//   p1: ['assets/more/p1-2.jpg', 'assets/more/p1-video.mp4'],
//   p2: ['https://youtu.be/VIDEO_ID'],
// Product ID:
//   p1 = Pound & Tea-time Cake (Pound & Tea-time Cakes)
//   p2 = Vanilla Floral Cake (Vanilla Cakes)
//   p3 = Special Chocolate Cake (Chocolate Cakes)
//   p4 = Chocolate Cake (Chocolate Cakes)
//   p5 = Chocolate Art Cake (Chocolate Cakes)
//   p6 = Chocolate Cake Slice (Chocolate Cakes)
//   p7 = Holud Cake (Customized Cakes)
//   p8 = Vanilla Plain Cake (Vanilla Cakes)
//   p9 = Chocolate Plain Cake (Chocolate Cakes)
//   p10 = Coffee Plain Cake (Other Cakes)
//   p11 = Vanilla Fruit Cake (Vanilla Cakes)
//   p12 = Pandan Tub Cake (Pandan Tub Cakes)
//   p13 = Pookie Bento Cake (Bento Cakes)
//   p14 = Fondant Cake (Fondant & Custom Cakes)
//   p15 = Dream Cake (Dream Cakes)
//   p16 = Pandan Tub Cake (Pandan Tub Cakes)
window.BIS_MEDIA = {

};

window.bisGallery = p => {
  const list = [...new Set([p.image, ...(p.media || window.BIS_MEDIA[p.id] || [])])];
  const yt = src => src.match(/(?:youtu\.be\/|[?&]v=|shorts\/)([\w-]{11})/);
  const slide = src => yt(src) ? `<iframe src="https://www.youtube.com/embed/${yt(src)[1]}" allowfullscreen loading="lazy"></iframe>`
    : /\.(mp4|webm)$/i.test(src) ? `<video src="${src}" controls playsinline preload="metadata"></video>`
    : `<img src="${src}" alt="${p.name}" loading="lazy">`;
  const tile = (src, i) => `<button type="button" data-i="${i}">${
    yt(src) ? `<img src="https://i.ytimg.com/vi/${yt(src)[1]}/hqdefault.jpg" alt="Video" loading="lazy">`
    : /\.(mp4|webm)$/i.test(src) ? `<video src="${src}#t=0.1" muted preload="metadata"></video>`
    : `<img src="${src}" alt="" loading="lazy">`}</button>`;
  const many = list.length > 1;
  return `<div class="bis-g"><div class="bis-frame"><div class="bis-track">${list.map(slide).join('')}</div>${many
    ? `<button type="button" class="bis-nav prev" aria-label="Previous">‹</button><button type="button" class="bis-nav next" aria-label="Next">›</button><span class="bis-count">1/${list.length}</span>` : ''}</div>${many
    ? `<div class="bis-grid">${list.map(tile).join('')}</div>` : ''}</div>`;
};

(() => {
  const css = document.createElement('style');
  css.textContent = `
  .products:has(.bis-g){display:flex;flex-direction:column;align-items:center;gap:40px}
  .products .product:has(.bis-g){width:100%;max-width:760px;transform:none}
  .bis-frame{position:relative;background:#f7eee5}
  .bis-track{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;scroll-behavior:smooth}.bis-track::-webkit-scrollbar{display:none}
  .bis-track>*{flex:0 0 100%;width:100%;aspect-ratio:1/1;object-fit:contain;border:0;scroll-snap-align:start}
  .bis-count{position:absolute;right:12px;bottom:12px;background:#000a;color:#fff;border-radius:20px;padding:5px 12px;font:13px Arial,sans-serif;pointer-events:none}
  .bis-nav{position:absolute;top:45%;width:40px;height:40px;border:0;border-radius:50%;background:#fffd;color:#60351f;font-size:26px;cursor:pointer}.bis-nav.prev{left:10px}.bis-nav.next{right:10px}
  .bis-grid{display:grid;grid-template-columns:repeat(3,1fr);grid-auto-flow:dense;gap:6px;padding:6px}
  .bis-grid button{border:0;padding:0;aspect-ratio:1/1;overflow:hidden;border-radius:8px;cursor:pointer;background:#f7eee5}
  .bis-grid button:nth-child(6n+1){grid-column:span 2;grid-row:span 2}
  .bis-grid img,.bis-grid video{width:100%;height:100%;object-fit:cover;display:block}`;
  document.head.append(css);
  const go = (g, i) => { const t = g.querySelector('.bis-track'); t.scrollTo({left: i * t.clientWidth}); };
  document.addEventListener('click', e => {
    const g = e.target.closest('.bis-g'); if (!g) return;
    const t = g.querySelector('.bis-track'), n = t.children.length, now = Math.round(t.scrollLeft / t.clientWidth);
    if (e.target.closest('.bis-nav')) go(g, (now + (e.target.closest('.next') ? 1 : -1) + n) % n);
    const tile = e.target.closest('[data-i]');
    if (tile) { go(g, +tile.dataset.i); g.scrollIntoView({behavior: 'smooth'}); }
  });
  document.addEventListener('scroll', e => {
    const t = e.target; if (!t.classList || !t.classList.contains('bis-track')) return;
    const i = Math.round(t.scrollLeft / t.clientWidth), count = t.parentNode.querySelector('.bis-count');
    if (count) count.textContent = `${i + 1}/${t.children.length}`;
    [...t.children].forEach((el, k) => { if (k !== i && el.pause) el.pause(); });
  }, true);
  addEventListener('load', () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const seen = new IntersectionObserver(list => list.filter(x => x.isIntersecting).forEach((x, i) => {
      x.target.animate([{opacity: 0, transform: 'translateY(40px) scale(.9)'}, {opacity: 1, transform: 'none'}],
        {duration: 600, delay: i * 80, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards'});
      seen.unobserve(x.target);
    }));
    document.querySelectorAll('.bis-grid button').forEach(b => seen.observe(b));
  });
})();
