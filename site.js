{
  // click a collage picture to see it bigger; click again (or press esc) to close
  const lb = document.getElementById('lb');
  const big = lb && lb.querySelector('img');
  const close = () => { lb.hidden = true; };
  document.addEventListener('click', e => {
    const it = e.target.closest('.it');
    if (it && lb) { big.src = it.src; big.alt = it.alt; lb.hidden = false; return; }
    if (lb && !lb.hidden && e.target.closest('#lb')) close();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && lb) close(); });
}
// on the real site, swap the link card for the spotify player; artifact previews block outside players
(function(){var a=document.getElementById('sp');if(!a)return;var h=location.hostname;
if(/(^|\.)jimenasegura\.com$|vercel\.app$|^localhost$|^127\./.test(h)){var f=document.createElement('iframe');
f.title='spotify';f.height='80';f.loading='lazy';f.allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
f.src='https://open.spotify.com/embed/track/'+a.dataset.track+'?utm_source=generator';a.replaceWith(f);}})();
