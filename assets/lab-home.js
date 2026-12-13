(() => {
  'use strict';
  const one=(s,from=document)=>from.querySelector(s);
  const all=(s,from=document)=>[...from.querySelectorAll(s)];
  const nav=one('#q-nav'), burger=one('#q-menu'), search=one('#q-search'), preview=one('#q-preview');
  function toggle(b,on){
    b.setAttribute('aria-expanded',String(on));
    const panel=document.getElementById(b.getAttribute('aria-controls'));
    if(b===burger) panel.classList.toggle('open',on); else panel.hidden=!on;
  }
  const menus=all('.q-drop>button,#q-menu');
  for(const b of menus) b.addEventListener('click',()=>toggle(b,b.getAttribute('aria-expanded')!=='true'));
  function dismiss(e){
    for(const b of menus){
      if(e.target===b||b.contains(e.target))continue;
      const panel=document.getElementById(b.getAttribute('aria-controls'));
      if(panel.contains(e.target) && (e.type==='focusin'||!e.target.closest('a')))continue;
      toggle(b,false);
    }
  }
  document.addEventListener('click',dismiss);
  document.addEventListener('focusin',dismiss);
  document.addEventListener('keydown',e=>{
    if(e.key!=='Escape')return;
    const open=menus.find(b=>b.getAttribute('aria-expanded')==='true');
    if(open){toggle(open,false);open.focus()}
  });
  const rows=all('.lab-week-card>button');
  rows.forEach(b=>b.addEventListener('click',()=>toggle(b,b.getAttribute('aria-expanded')!=='true')));
  function reveal(hash){
    const row=rows.find(b=>'#'+b.id===hash);
    if(row)toggle(row,true);
  }
  reveal(location.hash);
  window.addEventListener('hashchange',()=>reveal(location.hash));
  for(const modal of [search,preview]){
    one('.q-modal-top button',modal).onclick=()=>modal.close();
    modal.onclick=e=>{
      if(e.target.closest('a')){reveal(e.target.closest('a').hash);modal.close()}
      if(e.target!==modal)return;
      const rect=modal.getBoundingClientRect();
      if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)modal.close();
    }
  }
  const items=[];
  for(const a of all('.q-topics a,#q-nav>a,.q-dock a,.q-seat,footer a')){
    const label=a.textContent.trim()||one('img',a)?.alt;
    if(!label||items.some(i=>i.href===a.href))continue;
    items.push({label,href:a.href,keywords:a.getAttribute('aria-label')||''});
  }
  const sections=all('#hero,.q-reading>section,footer');
  for(const s of sections.slice(1,-1)){
    const h=one('h2',s);
    if(h)items.push({label:h.textContent,href:'#'+s.id,keywords:s.id});
  }
  function title(row){return one('.font-bold',row).textContent}
  rows.forEach((row,i)=>items.push({label:'Week '+(i+1)+' · '+title(row),href:'#'+row.id,keywords:row.parentNode.textContent}));
  items.push({label:'Week 1 Deck',href:'/pdfs/DBR-AI-Accelerator-Week1-Deck.pdf',keywords:'pdf presentation'});
  const input=one('input',search),results=one('#q-results');
  function filter(){
    results.replaceChildren();
    const terms=input.value.toLowerCase().trim().split(/\s+/);
    for(const {label,href,keywords} of items){
      if(!terms.every(term=>(label+' '+keywords).toLowerCase().includes(term)))continue;
      const a=document.createElement('a');a.textContent=label;a.href=href;results.append(a);
    }
    if(!results.childElementCount)results.textContent='No results. Try a tool name or week number.';
    results.scrollTop=0;
  }
  one('#q-find').onclick=()=>{input.value='';filter();search.showModal();input.focus()};
  input.oninput=filter;
  input.onkeydown=e=>{if(e.key==='Enter')results.firstElementChild?.click()};
  all('.q-tool').forEach(card=>card.addEventListener('click',()=>{
    const num=+card.dataset.week, row=rows[num-1],name=one('strong',card).textContent;
    one('h2',preview).textContent=name;
    one('img',preview).src=one('.q-glyph',card).style.backgroundImage.split('"')[1];
    one('small',preview).textContent='Week '+num+' · '+(name==='Grok'||name==='Gemini'?'Related workflow':'Course preview');
    one('h3',preview).textContent=title(row);
    one('p',preview).textContent=one('p',row.nextElementSibling).textContent;
    const link=one('a',preview);
    link.textContent='Explore Week '+num+' →';link.href='#week-'+num;
    preview.showModal();
  }));
  const rail=one('.q-rail'),film=one('.q-film');
  let current=0;
  function scrollUI(){
    const limit=innerHeight*.35;
    current=sections.reduce((v,s,i)=>s.getBoundingClientRect().top<=limit?i:v,0);
    const below=sections[0].getBoundingClientRect().bottom<innerHeight*.45;
    rail.hidden=!below;
    film.hidden=!below || sections.at(-2).getBoundingClientRect().top<innerHeight;
    one('span',rail).style.setProperty('--progress',(100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+'%');
  }
  all('button',rail).forEach((b,i)=>b.onclick=()=>sections[Math.min(sections.length-1,Math.max(0,current+(i?1:-1)))].scrollIntoView());
  addEventListener('scroll',scrollUI,{passive:true});addEventListener('resize',scrollUI);scrollUI();
})();
