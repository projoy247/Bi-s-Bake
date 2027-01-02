// Bi's Bake animations
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const css = document.createElement('style');
  css.textContent = `
  .brand img{transition:transform .5s}.brand:hover img{transform:rotate(-8deg) scale(1.08)}
  .links a{position:relative}.links a::after{content:'';position:absolute;left:0;bottom:-5px;width:100%;height:2px;background:currentColor;transform:scaleX(0);transition:transform .3s}.links a:hover::after{transform:scaleX(1)}
  .btn,.admin-toggle{transition:transform .2s,box-shadow .2s}.btn:hover{transform:translateY(-2px);box-shadow:0 8px 18px #60351f33}.btn:active{transform:scale(.96)}
  .product,.category-card{transition:transform .3s,box-shadow .3s}.product:hover,.category-card:hover{transform:translateY(-6px);box-shadow:0 16px 32px #60351f26}
  .product img,.cover{transition:transform .6s}.product img:hover{transform:scale(1.05)}
  .cover-wrap{overflow:hidden}.cover-wrap:hover .cover{transform:scale(1.025)}`;
  document.head.append(css);
  const rise = (el, delay = 0) => el.animate(
    [{opacity: 0, translate: '0 28px'}, {opacity: 1, translate: '0 0'}],
    {duration: 700, delay, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards'});
  document.querySelectorAll('.cover-wrap,.intro>*,h1').forEach((el, i) => rise(el, i * 120));
  const seen = new IntersectionObserver(list => list.filter(e => e.isIntersecting).forEach((e, i) => {
    rise(e.target, i * 90); seen.unobserve(e.target);
  }), {threshold: .1});
  document.querySelectorAll('.section-head,.product,.category-card,.about>*,.footer').forEach(el => seen.observe(el));
}
