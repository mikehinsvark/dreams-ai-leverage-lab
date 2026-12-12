"""Run against the generated static build, including SSR hydration and standalone routes."""
from pathlib import Path
import json, os, re, requests
from playwright.sync_api import sync_playwright
BASE=os.environ.get('LAB_BASE','http://127.0.0.1:4173').rstrip('/')
OUT=Path('/home/ubuntu/analysis/lab-theme-qa'); OUT.mkdir(parents=True,exist_ok=True)
ROUTES=['/','/whileyousleep/']+['/topics/'+x+'/' for x in ['prospecting','followup','automation','content','tools','b2b','curriculum','leadership']]+['/curriculum/','/faq/','/tool-stack/','/savemyseat/','/bundle/','/genies/','/agenda/','/ai-era/']
if os.environ.get('LAB_SHARED_ONLY'): ROUTES=ROUTES[:10]
CONTRAST=r'''() => {
 const c=document.createElement('canvas'); c.width=c.height=1; const ctx=c.getContext('2d');
 const rgb=s=>{ctx.clearRect(0,0,1,1);ctx.fillStyle=s;ctx.fillRect(0,0,1,1);return [...ctx.getImageData(0,0,1,1).data];};
 const lum=a=>a.slice(0,3).map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((s,x,i)=>s+x*[.2126,.7152,.0722][i],0);
 return [...document.querySelectorAll('p,span,a,button,h1,h2,h3,h4,small,strong')].filter(e=>e.childNodes.length&&[...e.childNodes].some(x=>x.nodeType===3&&x.textContent.trim())&&!e.closest('[data-theme-island],.lab-hero,.sr-only,[aria-hidden="true"]')&&e.getClientRects().length&&getComputedStyle(e).display!=='none').map(e=>{
 const s=getComputedStyle(e);let bg=[246,249,254,255],chain=[];for(let n=e;n;n=n.parentElement)chain.unshift(n);
 for(let n of chain){const v=rgb(getComputedStyle(n).backgroundColor),a=v[3]/255;bg=bg.map((x,i)=>i<3?x*(1-a)+v[i]*a:255);}
 const fg=rgb(s.color),a=fg[3]/255,f=fg.map((x,i)=>i<3?x*a+bg[i]*(1-a):255);const l1=lum(f),l2=lum(bg),ratio=(Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05);
 const large=parseFloat(s.fontSize)>=24||(parseFloat(s.fontSize)>=18.66&&parseInt(s.fontWeight)>=700);
 return {text:e.textContent.trim().slice(0,65),color:s.color,ratio:+ratio.toFixed(2),required:large?3:4.5,cls:e.className};
 }).filter(x=>x.ratio<x.required).sort((a,b)=>a.ratio-b.ratio).slice(0,25);
}'''
results=[]
with sync_playwright() as p:
 browser=p.chromium.launch(headless=True)
 for width,height in [(1280,900),(390,844)]:
  ctx=browser.new_context(viewport={'width':width,'height':height},reduced_motion='reduce')
  page=ctx.new_page();page.goto(BASE); errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.on('console',lambda m:errors.append(m.text) if m.type=='error' and 'Permissions policy' not in m.text else None)
  for route in ROUTES:
   for mode in ['dark','light']:
    errors.clear()
    page.evaluate("mode => {try{localStorage.setItem('aileveragelab:theme',mode)}catch(e){}}",mode)
    response=page.goto(BASE+route,wait_until='domcontentloaded');page.wait_for_timeout(650)
    actual=page.evaluate('document.documentElement.dataset.theme')
    toggle=page.locator('.lab-theme-toggle').first
    row={'route':route,'width':width,'mode':mode,'http':response.status,'theme':actual,'overflow':page.evaluate('document.documentElement.scrollWidth-innerWidth'),'toggle_count':page.locator('.lab-theme-toggle').count(),'errors':list(errors)}
    if route in ('/','/whileyousleep/') or route.startswith('/topics/'):
     if actual!=mode or row['overflow']>1 or not row['toggle_count']:row['failure']=True
    if route=='/':
     row['bundle_href']=page.locator('footer a',has_text='AI Genie Bundle').get_attribute('href')
     row['footer_order']=page.locator('footer nav a').all_text_contents()
     page.screenshot(path=str(OUT/f'home-{mode}-{width}.png'))
     if mode=='light':row['contrast_flags']=page.evaluate(CONTRAST)
     if width==1280:
      for anchor in ['about','master','curriculum','tools','register']:
       page.locator('#'+anchor).scroll_into_view_if_needed();page.wait_for_timeout(400);page.screenshot(path=str(OUT/f'home-{anchor}-{mode}.png'))
      page.locator('footer').scroll_into_view_if_needed();page.screenshot(path=str(OUT/f'home-footer-{mode}.png'))
     page.evaluate('scrollTo(0,0)');toggle.focus();page.keyboard.press('Enter');page.wait_for_timeout(100)
     row['keyboard_toggled']=page.evaluate('document.documentElement.dataset.theme')!=mode
     # Test saved preference without the forced init script in a separate fresh tab.
     saved=ctx.new_page();saved.goto(BASE+'/topics/prospecting/');saved.wait_for_timeout(200)
     row['cross_route_preference']=saved.evaluate('document.documentElement.dataset.theme');saved.close()
    if route in ('/whileyousleep/','/topics/prospecting/','/savemyseat/','/bundle/','/genies/','/agenda/','/ai-era/'):
     page.screenshot(path=str(OUT/(route.strip('/').replace('/','-')+f'-{mode}-{width}.png')))
    results.append(row)
    print(route,width,mode,'HTTP',row['http'],'theme',actual,'overflow',row['overflow'],'controls',row['toggle_count'],'errors',len(errors),flush=True)
  ctx.close()
 browser.close()
for path in ['/pdfs/DBR-AI-Starter-Guide.pdf','/pdfs/DBR-AI-Accelerator-Week1-Deck.pdf','/lab-theme.js','/lab-theme.css','/lab-palette.css']:
 r=requests.get(BASE+path);print('asset',path,r.status_code,len(r.content))
(OUT/'audit.json').write_text(json.dumps(results,indent=2)+'\n')
print('Failures:',len([r for r in results if r.get('failure')]))
