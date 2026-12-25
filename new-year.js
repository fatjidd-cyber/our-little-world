(() => {
  const canvas=document.getElementById('snow');
  const ctx=canvas.getContext('2d');
  let flakes=[];
  let width=0,height=0,raf=0;
  function resize(){width=canvas.width=window.innerWidth*devicePixelRatio;height=canvas.height=window.innerHeight*devicePixelRatio;canvas.style.width=window.innerWidth+'px';canvas.style.height=window.innerHeight+'px';ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);flakes=Array.from({length:Math.min(125,Math.floor(window.innerWidth/5))},()=>({x:Math.random()*window.innerWidth,y:Math.random()*window.innerHeight,r:1+Math.random()*2.5,s:.5+Math.random()*1.3,d:Math.random()*1.2,o:.35+Math.random()*.55}))}
  function draw(){ctx.clearRect(0,0,window.innerWidth,window.innerHeight);for(const f of flakes){ctx.beginPath();ctx.fillStyle='rgba(255,255,255,'+f.o+')';ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fill();f.y+=f.s;f.x+=Math.sin(f.y*.008+f.d)*.35;if(f.y>window.innerHeight+5){f.y=-5;f.x=Math.random()*window.innerWidth}}raf=requestAnimationFrame(draw)}
  resize();draw();window.addEventListener('resize',resize);
  const audio=document.getElementById('snowman'),button=document.getElementById('musicToggle'),label=document.getElementById('musicLabel');
  async function play(){try{await audio.play();button.classList.add('playing');label.textContent='Пауза';button.setAttribute('aria-label','Поставить музыку на паузу')}catch(e){label.textContent='Нажми, чтобы включить';button.classList.remove('playing')}}
  button.addEventListener('click',()=>{if(audio.paused)play();else{audio.pause();button.classList.remove('playing');label.textContent='Продолжить песню'}});
  audio.addEventListener('play',()=>{button.classList.add('playing');label.textContent='Пауза'});
  audio.addEventListener('pause',()=>{button.classList.remove('playing');label.textContent='Продолжить песню'});
  document.getElementById('openLetter').addEventListener('click',()=>{const wrap=document.getElementById('letterWrap');wrap.hidden=false;wrap.scrollIntoView({behavior:'smooth',block:'start'})});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(raf);else draw()});
  play();
})();