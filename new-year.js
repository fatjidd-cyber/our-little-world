(() => {
  const canvas=document.getElementById('snow');
  const ctx=canvas.getContext('2d');
  let flakes=[],raf=0;
  const dpr=Math.min(window.devicePixelRatio||1,2);
  function resize(){
    const w=window.innerWidth,h=window.innerHeight;
    canvas.width=w*dpr;canvas.height=h*dpr;canvas.style.width=w+'px';canvas.style.height=h+'px';
    ctx.setTransform(dpr,0,0,dpr,0,0);
    flakes=Array.from({length:Math.min(95,Math.floor(w/5))},()=>({x:Math.random()*w,y:Math.random()*h,r:7+Math.random()*10,v:.45+Math.random()*1.05,drift:(Math.random()-.5)*.65,alpha:.45+Math.random()*.5,spin:(Math.random()-.5)*.012,angle:Math.random()*6.28}));
  }
  function drawFlake(f){
    ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.angle);ctx.strokeStyle='rgba(255,255,255,'+f.alpha+')';ctx.lineWidth=1.15;ctx.lineCap='round';
    for(let i=0;i<6;i++){ctx.rotate(Math.PI/3);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,f.r);ctx.moveTo(0,f.r*.62);ctx.lineTo(-f.r*.2,f.r*.43);ctx.moveTo(0,f.r*.62);ctx.lineTo(f.r*.2,f.r*.43);ctx.stroke()}
    ctx.restore();
  }
  function draw(){
    const w=window.innerWidth,h=window.innerHeight;ctx.clearRect(0,0,w,h);
    for(const f of flakes){drawFlake(f);f.y+=f.v;f.x+=f.drift+Math.sin(f.y*.008)*.25;f.angle+=f.spin;if(f.y>h+24){f.y=-20;f.x=Math.random()*w}if(f.x<-20)f.x=w+20;if(f.x>w+20)f.x=-20}
    raf=requestAnimationFrame(draw);
  }
  resize();draw();window.addEventListener('resize',resize);
  const audio=document.getElementById('snowman'),button=document.getElementById('musicToggle'),label=document.getElementById('musicLabel');
  async function play(){
    try{await audio.play();button.classList.add('playing');label.textContent='Пауза';button.setAttribute('aria-label','Поставить музыку на паузу')}
    catch(e){label.textContent='Нажми, чтобы включить'}
  }
  button.addEventListener('click',()=>{if(audio.paused)play();else audio.pause()});
  audio.addEventListener('play',()=>{button.classList.add('playing');label.textContent='Пауза'});
  audio.addEventListener('pause',()=>{button.classList.remove('playing');label.textContent='Продолжить песню'});
  document.getElementById('openLetter').addEventListener('click',()=>{const wrap=document.getElementById('letterWrap');wrap.hidden=false;wrap.scrollIntoView({behavior:'smooth',block:'start'})});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(raf);else if(!raf)draw()});
  play();
})();