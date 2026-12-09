/* Noetics website script: navigation, reveals, contact form, background networks. */
(function(){

  const nav=document.getElementById('nav');
  addEventListener('scroll',()=>{nav.classList.toggle('scrolled',scrollY>20)});

  // mobile menu
  (function(){
    const t=document.querySelector('.nav-toggle');if(!t)return;
    function set(o){nav.classList.toggle('open',o);t.setAttribute('aria-expanded',o?'true':'false')}
    t.addEventListener('click',()=>set(!nav.classList.contains('open')));
    document.querySelectorAll('#mnav a').forEach(a=>a.addEventListener('click',()=>set(false)));
    addEventListener('resize',()=>{if(innerWidth>860)set(false)});
  })();

  const io=new IntersectionObserver((es)=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:0.14});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // contact form: opens the visitor's email app with the message filled in; nothing is sent from this site
  const cf=document.getElementById('contactForm');
  if(cf)cf.addEventListener('submit',function(e){
    e.preventDefault();const f=e.target;
    const subject=encodeURIComponent('Noetics enquiry: '+f.role.value+(f.org.value?' · '+f.org.value:''));
    const body=encodeURIComponent('Name: '+f.name.value+'\nOrganization: '+f.org.value+'\nEmail: '+f.email.value+'\nReaching out as: '+f.role.value+'\n\n'+f.msg.value);
    window.location.href='mailto:abhay@noeticstechnologies.com?subject='+subject+'&body='+body;
  });

  // custom dropdown
  (function(){
    const cs=document.getElementById('roleSelect');if(!cs)return;
    const btn=cs.querySelector('.cselect-btn'),val=cs.querySelector('.cselect-val'),list=cs.querySelector('.cselect-list'),hidden=cs.querySelector('input[type=hidden]');
    function close(){cs.classList.remove('open');btn.setAttribute('aria-expanded','false')}
    btn.addEventListener('click',e=>{e.stopPropagation();const open=cs.classList.toggle('open');btn.setAttribute('aria-expanded',open?'true':'false')});
    list.querySelectorAll('li').forEach(li=>li.addEventListener('click',()=>{
      list.querySelectorAll('li').forEach(o=>o.classList.remove('sel'));li.classList.add('sel');
      val.textContent=li.dataset.value;hidden.value=li.dataset.value;close();
    }));
    document.addEventListener('click',e=>{if(!cs.contains(e.target))close()});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
  })();

  (function(){
    const c=document.getElementById('net');if(!c)return;const x=c.getContext('2d');
    let w,h,nodes,raf;const N=window.innerWidth<700?22:42;
    function size(){const r=c.getBoundingClientRect();c.width=r.width*devicePixelRatio;c.height=r.height*devicePixelRatio;
      x.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);w=r.width;h=r.height;nodes=[];
      for(let i=0;i<N;i++){const a=(i*97.13)%1,b=(i*57.31)%1;nodes.push({x:a*w,y:b*h,vx:(((i*13)%7)-3)*0.018,vy:(((i*31)%7)-3)*0.018,r:((i*7)%3===0)?2.1:1.3})}}
    function draw(){x.clearRect(0,0,w,h);
      for(const n of nodes){n.x+=n.vx;n.y+=n.vy;if(n.x<0||n.x>w)n.vx*=-1;if(n.y<0||n.y>h)n.vy*=-1}
      for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){const a=nodes[i],b=nodes[j],dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy);
        if(d<140){x.strokeStyle='rgba(233,169,60,'+(0.10*(1-d/140))+')';x.lineWidth=1;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}
      for(const n of nodes){x.beginPath();x.arc(n.x,n.y,n.r,0,7);x.fillStyle='rgba(233,169,60,0.55)';x.fill()}
      raf=requestAnimationFrame(draw)}
    size();draw();addEventListener('resize',()=>{cancelAnimationFrame(raf);size();draw()})
  })();

  // site-wide neural field (~5%) with occasional firing signals
  (function(){
    const c=document.getElementById('brain');if(!c)return;const x=c.getContext('2d');
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w,h,nodes,pulses,raf,nextFire=0,EDGE=0.22,NODE=0.40;const D=250,heroEl=document.getElementById('top');
    const N=()=>innerWidth<700?26:54;
    function size(){c.width=innerWidth*devicePixelRatio;c.height=innerHeight*devicePixelRatio;
      x.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);w=innerWidth;h=innerHeight;
      nodes=[];const n=N();for(let i=0;i<n;i++){nodes.push({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*0.1,vy:(Math.random()-.5)*0.1,glow:0})}pulses=[]}
    function edges(){for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){const a=nodes[i],b=nodes[j],dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy);
      if(d<D){x.strokeStyle='rgba(233,169,60,'+(EDGE*(1-d/D))+')';x.lineWidth=1;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}}
    function dots(){for(const nd of nodes){const g=Math.max(0,nd.glow);x.beginPath();x.arc(nd.x,nd.y,1.6+g*1.8,0,7);x.fillStyle='rgba(233,169,60,'+(NODE+g*0.5)+')';x.fill()}}
    function spawn(){const a=Math.floor(Math.random()*nodes.length);let best=-1,bd=D;
      for(let j=0;j<nodes.length;j++){if(j===a)continue;const dx=nodes[a].x-nodes[j].x,dy=nodes[a].y-nodes[j].y,d=Math.hypot(dx,dy);if(d<bd){bd=d;best=j}}
      if(best>=0)pulses.push({a,b:best,t:0,sp:0.012+Math.random()*0.01})}
    function frame(ts){raf=requestAnimationFrame(frame);if(document.hidden)return;
      const hb=heroEl?heroEl.offsetHeight:600,inHero=scrollY<hb-100;EDGE=inHero?0.20:0.10;NODE=inHero?0.36:0.25;
      x.clearRect(0,0,w,h);
      for(const nd of nodes){nd.x+=nd.vx;nd.y+=nd.vy;if(nd.x<0||nd.x>w)nd.vx*=-1;if(nd.y<0||nd.y>h)nd.vy*=-1;if(nd.glow>0)nd.glow-=0.018}
      edges();dots();
      if(ts>nextFire){spawn();nextFire=ts+1700+Math.random()*2300}
      for(let i=pulses.length-1;i>=0;i--){const p=pulses[i];p.t+=p.sp;const a=nodes[p.a],b=nodes[p.b];const px=a.x+(b.x-a.x)*p.t,py=a.y+(b.y-a.y)*p.t;
        x.beginPath();x.arc(px,py,4.5,0,7);x.fillStyle='rgba(233,169,60,0.10)';x.fill();
        x.beginPath();x.arc(px,py,2,0,7);x.fillStyle='rgba(242,199,129,0.7)';x.fill();
        if(p.t>=1){nodes[p.b].glow=1;pulses.splice(i,1)}}}
    size();
    if(reduce){x.clearRect(0,0,w,h);edges();dots()}
    else{raf=requestAnimationFrame(frame)}
    addEventListener('resize',()=>{cancelAnimationFrame(raf);size();if(reduce){x.clearRect(0,0,w,h);edges();dots()}else{raf=requestAnimationFrame(frame)}})
  })();

})();
