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
  const list = [p.image, ...(p.media || window.BIS_MEDIA[p.id] || [])];
  const box = 'flex:0 0 100%;width:100%;aspect-ratio:1/1;scroll-snap-align:start;border:0;';
  const item = src => {
    const yt = src.match(/(?:youtu\.be\/|[?&]v=|shorts\/)([\w-]{11})/);
    if (yt) return `<iframe style="${box}" src="https://www.youtube.com/embed/${yt[1]}" allowfullscreen></iframe>`;
    if (/\.(mp4|webm)$/i.test(src)) return `<video style="${box}object-fit:contain;background:#000" src="${src}" controls playsinline preload="metadata"></video>`;
    return `<img style="${box}" src="${src}" alt="${p.name}" loading="lazy">`;
  };
  return `<div style="display:flex;overflow-x:auto;scroll-snap-type:x mandatory">${list.map(item).join('')}</div>`
    + (list.length > 1 ? `<div style="text-align:center;font-size:12px;padding:6px">← Swipe · ${list.length} →</div>` : '');
};
