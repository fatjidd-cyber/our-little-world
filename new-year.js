(() => {
  const canvas = document.getElementById('snow');
  const ctx = canvas.getContext('2d');
  const player = document.getElementById('snowmanPlayer');
  const button = document.getElementById('openLetter');
  let flakes = [];
  let raf = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    flakes = Array.from({ length: Math.min(115, Math.floor(w / 4)) }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: 2 + Math.random() * 4, v: .45 + Math.random() * 1.1,
      drift: (Math.random() - .5) * .65, alpha: .42 + Math.random() * .48
    }));
  }

  function draw() {
    const w = window.innerWidth, h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);
    for (const flake of flakes) {
      ctx.beginPath();
      ctx.fillStyle = 'rgba(255,248,253,' + flake.alpha + ')';
      ctx.shadowColor = 'rgba(255,225,243,.8)';
      ctx.shadowBlur = 5;
      ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
      ctx.fill();
      flake.y += flake.v;
      flake.x += flake.drift + Math.sin(flake.y * .008) * .25;
      if (flake.y > h + 8) { flake.y = -8; flake.x = Math.random() * w; }
      if (flake.x < -8) flake.x = w + 8;
      if (flake.x > w + 8) flake.x = -8;
    }
    raf = requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener('resize', resize);

  if (new URLSearchParams(window.location.search).get('play') === '1') {
    player.src = 'https://www.youtube-nocookie.com/embed/J_QGZspO4gg?autoplay=1&mute=0&playsinline=1&controls=1&loop=1&playlist=J_QGZspO4gg';
  }

  button.addEventListener('click', () => {
    if (!player.src) {
      player.src = 'https://www.youtube-nocookie.com/embed/J_QGZspO4gg?autoplay=1&mute=0&playsinline=1&controls=1&loop=1&playlist=J_QGZspO4gg';
    }
    const wrap = document.getElementById('letterWrap');
    wrap.hidden = false;
    wrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { cancelAnimationFrame(raf); raf = 0; }
    else if (!raf) draw();
  });
})();