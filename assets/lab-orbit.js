/* Depth-projected particle shell, light trails and clickable 3D logo planes. */
(() => {
  'use strict';
  const stage=document.querySelector('.q-stage');
  const get=selector=>stage.querySelector(selector);
  const cards=[...stage.querySelectorAll('.q-tool')], dots=[...stage.querySelectorAll('.q-dot')];
  const labels=cards.map(card=>card.querySelector('strong').textContent);
  const pause=get('#q-pause'), caption=get('.q-current'), media=matchMedia('(prefers-reduced-motion: reduce)');
  const canvas=get('canvas'), ctx=canvas.getContext('2d');
  let index=0, elapsed=0, time=0, last=0, raf=0, visible=true, paused=media.matches, hover=false, focused=false;
  let light=document.documentElement.dataset.theme==='light';
  const pi=Math.PI, tau=pi*2;
  const size=()=>{
    const ratio=Math.min(1.75,window.devicePixelRatio||1);
    canvas.width=Math.min(1900,Math.round(canvas.clientWidth*ratio));
    canvas.height=Math.round(canvas.width*2/3);
    if(ctx) ctx.setTransform(canvas.width/1000,0,0,canvas.height/667,0,0);
    paint();
  };
  // Each x, y, z is measured against the stage width. Slot 2 travels behind the globe.
  const slots=[[0,-25.8,4,-7,3],[-30.5,-12.9,-3,20,10],[-19,-3,-74,68,0],[-30,4.2,3,15,-6],[30,4.2,3,-15,6],[30.5,-12.9,-3,-20,-10]];
  const frame=([x,y,z,ry,rz],opacity=1)=>({
    transform:'translate(-50%,-50%) translate3d('+x+'cqw,'+y+'cqw,'+z+'cqw) rotateY('+ry+'deg) rotateZ('+rz+'deg)',opacity
  });
  function select(target){
    index=(target+cards.length)%cards.length;
    elapsed=0;
    cards.forEach((card,i)=>{
      const next=(i-index+cards.length)%cards.length;
      const from=+card.dataset.slot;
      if(from!==next){
        card.getAnimations().forEach(a=>a.cancel());
        if(!media.matches && card.animate){
          const path=[frame(slots[from],from===2?0:1)];
          if((from===3 && next===4)||(from===4 && next===3)) path.push(frame([0,15,13,0,0]));
          else if(Math.abs(slots[from][0]-slots[next][0])>40 || Math.abs(from-next)===3) path.push(frame([0,-8,-84,80,-12],0));
          else if((from===5&&next===0)||(from===0&&next===5)) path.push(frame([17,-22,2,-12,-3]));
          else if((from===1&&next===0)||(from===0&&next===1)) path.push(frame([-17,-22,2,12,4]));
          path.push(frame(slots[next],next===2?0:1));
          card.animate(path,{duration:940,easing:'cubic-bezier(.43,0,.19,1)'});
        }
        card.dataset.slot=String(next);
        card.inert=next===2;
      }
      dots[i].setAttribute('aria-pressed',String(i===index));
    });
    caption.textContent=labels[index];
  }
  function point(x,y,r,c,opacity=1){
    ctx.globalAlpha=opacity;ctx.beginPath();ctx.fillStyle=c;ctx.arc(x,y,r,0,tau);ctx.fill();
  }
  function flare(x,y,r,c){
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,'#ffffff');g.addColorStop(.11,c);g.addColorStop(1,c+'00');
    point(x,y,r,g);point(x,y,r*.117,'white');
  }
  function track(rx,ry,tilt,speed,color,offset){
    const s=Math.sin(tilt),c=Math.cos(tilt);
    function at(a){
      const u=rx*Math.cos(a),v=ry*Math.sin(a);
      return [500+c*u-s*v,286+s*u+c*v];
    }
    const start=time*speed+offset;
    ctx.save();
    ctx.strokeStyle=color;ctx.lineWidth=1.2;ctx.globalAlpha=light?.63:.55;
    ctx.beginPath();ctx.ellipse(500,286,rx,ry,tilt,0,tau);ctx.stroke();
    for(let i=0;i<3;i++){
      const angle=start+i*tau/3;
      const [x,y]=at(angle);
      if(Math.hypot(x-500,y-295)<176) continue;
      const [ex,ey]=at(angle-Math.sign(speed)*.33);
      const streak=ctx.createLinearGradient(x,y,ex,ey);
      streak.addColorStop(0,'#fff');streak.addColorStop(.3,color);streak.addColorStop(1,color+'00');
      ctx.globalAlpha=1;ctx.strokeStyle=streak;ctx.lineWidth=2;
      ctx.beginPath();ctx.ellipse(500,286,rx,ry,tilt,angle-Math.sign(speed)*.33,angle,speed<0);ctx.stroke();
      flare(x,y,i===0?22:13,color);
    }
    ctx.restore();
  }
  function paint(){
    if(!ctx)return;
    ctx.clearRect(0,0,1000,667);
    const blue=light?'#099abc':'#06ecff', gold=light?'#e49a29':'#ffbb49';
    track(451,198,-.13,.31,blue,.75);
    track(430,177,.24,-.42,gold,2.32);
    track(364,210,-.51,.23,blue,1.2);
    const R=light?185:178;
    for(let i=0;i<460;i++){
      const v=1-2*(i+.5)/460, radial=Math.sqrt(1-v*v),a=i*2.39996+time*.225;
      const x=Math.cos(a)*radial,z=Math.sin(a)*radial;
      if(z<0 || z>.78)continue;
      const px=500+R*x,py=295+R*v*.96;
      const alpha=(.8-z)*(.54+.4*Math.sin(i+time*1.6));
      point(px,py,1.45,i%15?'#a1ffff':'#ffcc67',alpha);
      if(i%23===0) flare(px,py,5,'#19efff');
    }
    for(let i=0;i<4;i++){
      const a=time*.63+i*pi/2;
      flare(500+327*Math.cos(a),543+43*Math.sin(a),i%2?16:20,i%2?gold:'#00faff');
    }
    ctx.globalAlpha=1;
  }
  function loop(now){
    raf=0;
    if(!visible || paused || document.hidden) return;
    if(now-last>=32) {
      const delta=Math.min(now-last,80);last=now;
      time+=delta/1000;
      if(!hover&&!focused&&!document.querySelector('dialog[open]')){
        elapsed+=delta;
        if(elapsed>=3200)select(index+1);
      }
      paint();
    }
    raf=requestAnimationFrame(loop);
  }
  function sync(){
    pause.classList.toggle('stopped',paused);
    pause.setAttribute('aria-label',paused?'Play animation':'Pause animation');
    pause.title=pause.getAttribute('aria-label');
    if(raf)cancelAnimationFrame(raf);
    if(paused) cards.forEach(card=>card.getAnimations().forEach(anim=>anim.finish()));
    else if(visible&&!document.hidden){last=performance.now();raf=requestAnimationFrame(loop);}
  }
  pause.addEventListener('click',()=>{paused=!paused;elapsed=0;sync()});
  get('#q-prev').addEventListener('click',()=>select(index-1));
  get('#q-next').addEventListener('click',()=>select(index+1));
  dots.forEach((dot,i)=>dot.addEventListener('click',()=>select(i)));
  stage.addEventListener('keydown',e=>{
    if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
    e.preventDefault();select(index+(e.key==='ArrowRight'?1:-1));dots[index].focus({preventScroll:true});
  });
  stage.addEventListener('pointerenter',e=>{hover=e.pointerType==='mouse'});
  stage.addEventListener('pointerleave',()=>{hover=false;elapsed=0});
  stage.addEventListener('focusin',e=>{focused=e.target.matches(':focus-visible')});
  stage.addEventListener('focusout',()=>{focused=false;elapsed=0});
  let pointer=null, swiped=0;
  stage.addEventListener('pointerdown',e=>{pointer={x:e.clientX,y:e.clientY}});
  stage.addEventListener('pointercancel',()=>pointer=null);
  stage.addEventListener('pointerup',e=>{
    if(!pointer)return;
    const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;pointer=null;
    if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)*1.5){swiped=performance.now();select(index+(dx<0?1:-1))}
  });
  stage.addEventListener('click',e=>{if(swiped&&performance.now()-swiped<300){e.preventDefault();e.stopPropagation();}},true);
  media.addEventListener('change',e=>{paused=e.matches;sync()});
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()}).observe(stage);
  new ResizeObserver(size).observe(stage);
  document.addEventListener('visibilitychange',sync);
  window.addEventListener('lab-theme-change',()=>{light=document.documentElement.dataset.theme==='light';paint()});
  size();sync();
})();
