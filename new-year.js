(() => {
  const canvas=document.getElementById('snow');
  const ctx=canvas.getContext('2d');
  let flakes=[],raf=0;
  const dpr=Math.min(window.devicePixelRatio||1,2);
  function resize(){
    const w=window.innerWidth,h=window.innerHeight;
    canvas.width=w*dpr;canvas.height=h*dpr;canvas.style.width=w+'px';canvas.style.height=h+'px';
    ctx.setTransform(dpr,0,0,dpr,0,0);
    flakes=Array.from({length:Math.min(115,Math.floor(w/4))},()=>({x:Math.random()*w,y:Math.random()*h,r:2+Math.random()*4,v:.45+Math.random()*1.1,drift:(Math.random()-.5)*.65,alpha:.42+Math.random()*.48}));
  }
  function draw(){
    const w=window.innerWidth,h=window.innerHeight;ctx.clearRect(0,0,w,h);
    for(const f of flakes){
      ctx.beginPath();ctx.fillStyle='rgba(255,248,253,'+f.alpha+')';ctx.shadowColor='rgba(255,225,243,.8)';ctx.shadowBlur=5;ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fill();
      f.y+=f.v;f.x+=f.drift+Math.sin(f.y*.008)*.25;
      if(f.y>h+8){f.y=-8;f.x=Math.random()*w}if(f.x<-8)f.x=w+8;if(f.x>w+8)f.x=-8;
    }
    raf=requestAnimationFrame(draw);
  }
  resize();draw();window.addEventListener('resize',resize);
  const audio=document.getElementById('snowman');
  async function startMusic(){
    try{await audio.play();return true}catch(error){return false}
  }
  // Try immediately when the New Year page opens; browsers may restrict autoplay.
  startMusic();
  document.getElementById('openLetter').addEventListener('click',()=>{
    const wrap=document.getElementById('letterWrap');
    wrap.hidden=false;
    startMusic();
    wrap.scrollIntoView({behavior:'smooth',block:'start'});
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0}else if(!raf)draw()});
})();