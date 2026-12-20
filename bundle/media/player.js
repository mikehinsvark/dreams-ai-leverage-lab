(() => {
  const link = document.getElementById('bundle-watch');
  const dialog = document.getElementById('bundle-cinema');
  if (!link || !dialog || typeof dialog.showModal !== 'function') return;
  const video = dialog.querySelector('video');
  const message = dialog.querySelector('p');
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    dialog.showModal();
    if (!video.hasAttribute('src') || video.error) {
      message.hidden = true;
      video.poster = '/bundle/media/film-cover.jpg';
      video.src = link.href;
    }
    if (video.ended) video.currentTime = 0;
    video.play().catch(() => { if (video.error) message.hidden = false; });
  });
  video.addEventListener('error', () => { message.hidden = false; });
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    video.pause();
    link.focus({preventScroll:true});
  });
})();
