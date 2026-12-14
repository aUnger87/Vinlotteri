// Fit each complete view to the available browser viewport, without clipping.
const screenShell=document.createElement('div');screenShell.className='screen-shell';
const screenContent=document.createElement('div');screenContent.className='screen-content';
screenContent.append(document.querySelector('header'),document.querySelector('main'));screenShell.append(screenContent);document.body.prepend(screenShell);
for(const dialog of document.querySelectorAll('dialog')){const content=document.createElement('div');content.className='dialog-fit';while(dialog.firstChild)content.append(dialog.firstChild);dialog.append(content)}
let fitFrame=0;
function scheduleFit(){cancelAnimationFrame(fitFrame);fitFrame=requestAnimationFrame(fitViews)}
function fitElement(el,width,height){el.style.zoom='1';el.style.width=Math.max(width,900)+'px';const naturalHeight=el.scrollHeight;const scale=Math.min(1,width/el.offsetWidth,height/naturalHeight);el.style.zoom=String(scale);}
function fitViews(){const width=document.documentElement.clientWidth,height=window.visualViewport?.height||innerHeight;fitElement(screenContent,width,height);for(const dialog of document.querySelectorAll('dialog[open]')){const inner=dialog.querySelector('.dialog-fit');fitElement(inner,Math.min(width-24,1260),height-24);dialog.style.width=inner.getBoundingClientRect().width+'px';dialog.style.height=inner.getBoundingClientRect().height+'px';}}
window.addEventListener('resize',scheduleFit);window.visualViewport?.addEventListener('resize',scheduleFit);document.addEventListener('fullscreenchange',scheduleFit);document.fonts.ready.then(scheduleFit);document.addEventListener('load',scheduleFit,true);
const observer=new MutationObserver(scheduleFit);observer.observe(screenContent,{childList:true,subtree:true,characterData:true});for(const dialog of document.querySelectorAll('dialog')){observer.observe(dialog,{attributes:true,attributeFilter:['open'],childList:true,subtree:true,characterData:true})}
// Keep a long winner history readable by paging it rather than shrinking the screen indefinitely.
const historyControls=document.createElement('div');historyControls.className='history-controls';const previous=document.createElement('button'),nextPage=document.createElement('button'),pageLabel=document.createElement('span');previous.textContent='Föregående';nextPage.textContent='Nästa';historyControls.append(previous,pageLabel,nextPage);document.querySelector('.history').append(historyControls);let page=0;
function showHistory(){const cards=[...document.querySelectorAll('#results .result')],pages=Math.ceil(cards.length/3);page=Math.max(0,Math.min(page,pages-1));cards.forEach((card,i)=>card.hidden=Math.floor(i/3)!==page);historyControls.hidden=pages<=1;previous.disabled=page===0;nextPage.disabled=page>=pages-1;pageLabel.textContent=(page+1)+' / '+pages;scheduleFit()}
previous.onclick=()=>{page--;showHistory()};nextPage.onclick=()=>{page++;showHistory()};new MutationObserver(()=>{page=0;showHistory()}).observe(document.getElementById('results'),{childList:true});showHistory();scheduleFit();

