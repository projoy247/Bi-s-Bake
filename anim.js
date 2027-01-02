// Bi's Bake animations
(() => {
  const css = document.createElement('style');
  css.textContent = `
  .category-card.has-img{position:relative;display:block;padding:0;aspect-ratio:4/5;overflow:hidden;border:0;border-radius:14px;text-align:left;counter-increment:cat}
  .category-card.has-img>img{width:100%;height:100%;object-fit:cover;transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}
  .category-card.has-img:hover>img{transform:scale(1.12)}
  .category-card.has-img::after{content:'0' counter(cat);position:absolute;top:10px;right:14px;color:#fff;font:italic 20px Georgia;text-shadow:0 1px 6px #000}
  .category-card.has-img div{position:absolute;inset:auto 0 0;padding:48px 14px 14px;background:linear-gradient(transparent,#2a140be6);color:#fff}
  .category-card.has-img h3{margin:0;font-weight:400;font-size:22px}
  .category-grid{counter-reset:cat}
  .band{overflow:hidden;white-space:nowrap;background:#60351f;color:#fff3e8;padding:14px 0;margin-top:34px;font:italic 20px Georgia}
  .band div,.strip div{display:inline-flex;width:max-content}
  .strip{overflow:hidden;padding:10px 0 40px}.strip img{width:260px;height:320px;object-fit:cover;border-radius:14px;margin-right:16px}
  .product,.category-card{transition:translate .5s,box-shadow .5s}.product:hover,.category-card:hover{translate:0 -8px;box-shadow:0 20px 40px #60351f33}
  .btn{transition:translate .3s,box-shadow .3s}.btn:hover{translate:0 -3px;box-shadow:0 10px 20px #60351f40}
  @media(prefers-reduced-motion:no-preference){
    .band div{animation:slide 22s linear infinite}.strip div{animation:slide 45s linear infinite}
    .strip:hover div{animation-play-state:paused}
    .cover{animation:zoom 14s ease-in-out infinite alternate}.cover-wrap{overflow:hidden}
  }
  @keyframes slide{to{transform:translateX(-50%)}}@keyframes zoom{to{transform:scale(1.08)}}`;
  document.head.append(css);

  const home = document.getElementById('homeCategories');
  if (home && window.getBisBakeData) {
    const d = window.getBisBakeData();
    home.querySelectorAll('.category-card').forEach((card, i) => {
      const p = d.products.find(p => p.category === d.categories[i]);
      if (!p) return;
      card.classList.add('has-img');
      card.innerHTML = `<img src="${p.image}" alt=""><div><h3>${d.categories[i]}</h3>Explore →</div>`;
    });
    const words = "<span>&nbsp;Bi's Bake ✦ Old Dhaka ✦ Custom cakes ✦ Made to order ✦</span>";
    document.querySelector('.hero')?.insertAdjacentHTML('afterend', `<div class="band"><div>${words.repeat(8)}</div></div>`);
    const pics = d.products.slice(0, 12).map(p => `<img src="${p.image}" alt="${p.name}">`).join('');
    if (pics) document.getElementById('products').insertAdjacentHTML('afterend', `<div class="strip"><div>${pics.repeat(4)}</div></div>`);
  }

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ease = 'cubic-bezier(.16,1,.3,1)';
  const rise = (el, delay = 0) => el.animate(
    [{opacity: 0, translate: '0 70px'}, {opacity: 1, translate: '0 0'}],
    {duration: 1200, delay, easing: ease, fill: 'backwards'});
  document.querySelectorAll('.cover-wrap,.intro>*').forEach((el, i) => rise(el, i * 180));
  const seen = new IntersectionObserver(list => list.filter(e => e.isIntersecting).forEach((e, i) => {
    const el = e.target;
    rise(el, i * 130);
    (el.tagName === 'IMG' ? [el] : el.querySelectorAll(':scope>img')).forEach(img => img.animate(
      [{clipPath: 'inset(100% 0 0 0)', scale: 1.25}, {clipPath: 'inset(0)', scale: 1}],
      {duration: 1500, delay: i * 130, easing: ease, fill: 'backwards'}));
    seen.unobserve(el);
  }));
  document.querySelectorAll('.section-head,.product,.category-card,.about>*,.footer,main img:not(.cover):not(.strip img):not(.bis-g img):not(.category-card img):not(.product img)')
    .forEach(el => seen.observe(el));
})();
