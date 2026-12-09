/* Noetics website script: navigation, reveals, the contact form and the hero's grid of parts. */
(function(){
  const nav=document.getElementById('nav');
  if(nav){
    const onScroll=()=>nav.classList.toggle('scrolled',scrollY>12);
    addEventListener('scroll',onScroll,{passive:true});onScroll();
    const t=nav.querySelector('.nav-toggle');
    if(t){
      const set=o=>{nav.classList.toggle('open',o);t.setAttribute('aria-expanded',o?'true':'false')};
      t.addEventListener('click',()=>set(!nav.classList.contains('open')));
      nav.querySelectorAll('#mnav a').forEach(a=>a.addEventListener('click',()=>set(false)));
      addEventListener('resize',()=>{if(innerWidth>900)set(false)});
    }
  }

  // sections rise into place once, as they come into view
  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:0.12});
    document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
  }else{document.querySelectorAll('.reveal').forEach(el=>el.classList.add('in'))}

  // contact form: opens the visitor's email app with the message filled in; nothing is sent from this site
  const cf=document.getElementById('contactForm');
  if(cf)cf.addEventListener('submit',e=>{
    e.preventDefault();const f=e.target;
    const subject=encodeURIComponent('Noetics enquiry: '+f.role.value+(f.org.value?' · '+f.org.value:''));
    const body=encodeURIComponent('Name: '+f.name.value+'\nOrganisation: '+f.org.value+'\nEmail: '+f.email.value+'\nReaching out as: '+f.role.value+'\n\n'+f.msg.value);
    location.href='mailto:abhay@noeticstechnologies.com?subject='+subject+'&body='+body;
  });

  // custom dropdown on the contact form
  const cs=document.getElementById('roleSelect');
  if(cs){
    const btn=cs.querySelector('.cselect-btn'),val=cs.querySelector('.cselect-val'),hidden=cs.querySelector('input[type=hidden]');
    const close=()=>{cs.classList.remove('open');btn.setAttribute('aria-expanded','false')};
    btn.addEventListener('click',e=>{e.stopPropagation();const o=cs.classList.toggle('open');btn.setAttribute('aria-expanded',o?'true':'false')});
    cs.querySelectorAll('li').forEach(li=>li.addEventListener('click',()=>{
      cs.querySelectorAll('li').forEach(o=>o.classList.remove('sel'));li.classList.add('sel');
      val.textContent=li.dataset.value;hidden.value=li.dataset.value;close();
    }));
    document.addEventListener('click',e=>{if(!cs.contains(e.target))close()});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
  }

  // hero: a grid of parts where only a few light up for each task
  const g=document.querySelector('.parts .grid');
  if(g){
    const cells=[...g.children];
    const pick=n=>{const s=new Set();while(s.size<n)s.add(Math.floor(Math.random()*cells.length));return[...s]};
    const light=()=>{
      cells.forEach(c=>c.classList.remove('on','half'));
      pick(5).forEach((i,k)=>cells[i].classList.add(k<3?'on':'half'));
    };
    light();
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      let timer=setInterval(light,2600);
      document.addEventListener('visibilitychange',()=>{clearInterval(timer);if(!document.hidden)timer=setInterval(light,2600)});
    }
  }
})();
