// Fit each complete view to the available browser viewport, without clipping.
const screenShell=document.createElement('div');screenShell.className='screen-shell';
const screenContent=document.createElement('div');screenContent.className='screen-content';
screenContent.append(document.querySelector('header'),document.querySelector('main'));screenShell.append(screenContent);document.body.prepend(screenShell);
for(const dialog of document.querySelectorAll('dialog')){const content=document.createElement('div');content.className='dialog-fit';while(dialog.firstChild)content.append(dialog.firstChild);dialog.append(content)}
let fitFrame=0;
function scheduleFit(){cancelAnimationFrame(fitFrame);fitFrame=requestAnimationFrame(fitViews)}
function fitElement(el,width,height){el.style.zoom='1';el.style.width=Math.max(width,900)+'px';const naturalHeight=el.scrollHeight;const scale=Math.min(1,width/el.offsetWidth,height/naturalHeight);el.style.zoom=String(scale);}
function fitViews(){const width=document.documentElement.clientWidth,height=window.visualViewport?.height||innerHeight;fitElement(screenContent,width,height);for(const dialog of document.querySelectorAll('dialog[open]')){const inner=dialog.querySelector('.dialog-fit');if(dialog.id==='reveal'){
  inner.style.zoom='1';
  inner.style.minHeight=Math.min(1080,Math.max(1020,1500*height/width*.98))+'px';
  inner.style.width=Math.max(1500,Math.min(1880,1020*width/height))+'px';
  const scale=Math.min(width*.87/inner.offsetWidth,height*.85/inner.scrollHeight);
  inner.style.zoom=String(scale);
 }else fitElement(inner,Math.min(width-24,dialog.id==='standings'?1540:1260),height-24);dialog.style.width=inner.getBoundingClientRect().width+'px';dialog.style.height=inner.getBoundingClientRect().height+'px';}}
window.addEventListener('resize',scheduleFit);window.visualViewport?.addEventListener('resize',scheduleFit);document.addEventListener('fullscreenchange',scheduleFit);document.fonts.ready.then(scheduleFit);document.addEventListener('load',scheduleFit,true);
const observer=new MutationObserver(scheduleFit);observer.observe(screenContent,{childList:true,subtree:true,characterData:true});for(const dialog of document.querySelectorAll('dialog')){observer.observe(dialog,{attributes:true,attributeFilter:['open'],childList:true,subtree:true,characterData:true})}
scheduleFit();
