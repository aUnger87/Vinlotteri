const $=id=>document.getElementById(id);
const defaults={"names":["Alexander","Emil","Joacim","Maria","Julia","Camilla","Marcus","Erik","Laila","Johanna","Hanna","Jonathan","Eva","Jan-Olov","Andreas"],"wines":[["Château Bouscassé 2020","Madiran, Frankrike","I Madiran i sydvästra Frankrike ger tannat vinet dess fasta struktur. Svarta vinbär och plommon följs av kakao och ceder från fatlagringen. De tydliga tanninerna kommer till sin rätt med en långkokt högrevsgryta.","🥘 Högrevsgryta · 🥩 Grillad entrecôte · 🍖 Lammstek"],["Chablis 2025","Chablis, Bourgogne, Frankrike","Grönt äpple och päron möter en tydlig ton av citron. Den friska syran och det mineraliska avslutet gör vinet särskilt fint till nykokta räkor.","🦐 Räkor · 🐟 Fisk · 🥗 Sallad"],["Montefalco Rosso 2023","Montefalco, Umbrien, Italien","Mörka körsbär och plommon får sällskap av kakao och en lätt ton av kaffe från faten. Den fasta strävheten gör sig särskilt bra till en bit grillat lamm.","🍖 Lamm · 🥩 Grillad entrecôte"],["Le Marigny 2025","Vouvray, Loiredalen, Frankrike","Här visar chenin blanc upp både mogen frukt och livlig syra. Gula plommon och nektarin följs av en lätt kryddighet och en ton av grillad citron.","🍗 Grillad kyckling · 🐟 Fisk · 🥕 Rostade rotfrukter"],["Langlois Brut Réserve","Crémant de Loire, Loiredalen, Frankrike","Små bubblor lyfter fram grönt äpple och krusbär. En mjuk honungston rundar av frukten innan grapefrukten tar över i avslutet.","🥂 Aperitif · 🦪 Ostron · 🐟 Fisk"],["Te Kairanga 2025","Martinborough, Nya Zeeland","I Martinborough på Nordöns sydspets får pinot noir mogna i ett svalt och torrt klimat. Hallon och jordgubbar möter en lätt kryddighet av muskot och en mjuk ton av nougat. Prova gärna till en pizza med lamm och rosmarin.","🍗 Kyckling · 🍕 Lammpizza"],["Kleine Zalze 2023","Stellenbosch, Sydafrika","I Stellenbosch svalkar vindarna från False Bay vinrankorna på bergssluttningarna. I glaset möter mörka vinbär och korinter en rostad fatton. Kaffe, mörk choklad och en aning vanilj dröjer sig kvar.","🥩 Grillad entrecôte · 🍖 Lammstek"],["Camino de Navaherreros 2025","Vinos de Madrid, Spanien","På sluttningarna väster om Madrid växer garnacha på 500 till 830 meters höjd. Skogshallon och jordgubbar ger vinet en saftig smak. I avslutet kommer en frisk ton av blodapelsin och örter.","🍕 Pizza · 🍖 Lamm · 🫒 Tapas"],["Paul Durdilly 2025","Beaujolais, Frankrike","I Le Bois-d’Oingt i södra Beaujolais växer gamay på 40 till 80 år gamla vinstockar. Vinet är mjukt och saftigt med smak av skogshallon och blåbär. En lätt doft av viol dröjer sig kvar.","🐟 Fisk · 🍗 Kyckling · 🥗 Vegetariskt"],["Xavier Vignon 2024","Vacqueyras, Rhônedalen, Frankrike","Vid foten av Dentelles de Montmirail i södra Rhônedalen ligger Vacqueyras. Här får grenache sällskap av syrah och mourvèdre i ett vin med saftiga björnbär och hallon. I avslutet dröjer sig en ton av lakrits och peppar kvar.","🍖 Lammstek · 🥘 Högrevsgryta"],["Les Bressades 2023","Trakten kring Nîmes, Frankrike","På 1970-talet planterade Roger Marès de vinrankor som i dag ger druvorna till sonen Cyrils vin. Doften av lavendel möter mörka bär och svarta vinbär. En lätt fatton och kryddig syrah rundar av med peppar och lakrits.","🥩 Grillad entrecôte · 🍖 Lammracks"],["Bread & Butter 2024","Kalifornien, USA","I den här kaliforniska pinot noiren möter jordgubbar och skogshallon tydliga toner av ekfat. Kaffe och choklad följs av en lätt kryddighet från nejlika. Prova gärna vinet lätt svalt till smörstekt lax.","🐟 Smörstekt lax · 🍗 Ugnskyckling"],["La Spinetta 2025","Langhe, Piemonte, Italien","Druvorna kommer från vingården Starderi i Neive, bland Piemontes kullar. Körsbär och hallon möter en lätt kryddighet av kanel och pomerans. Den tydliga strävheten gör vinet till ett fint sällskap till långkokt högrev.","🥘 Högrevsgryta · 🍖 Lammstek"],["Ser Lapo 2023","Chianti Classico, Toscana, Italien","Körsbär och plommon möter kakao, salvia och en ton av ceder. Den friska syran och de fasta tanninerna passar fint till en långkokt köttgryta.","🥩 Nötstek · 🍲 Köttgryta · 🍖 Lamm"],["Mother’s Milk Shiraz","Barossa, South Australia, Australien","I den testade årgången 2024 samsas björnbär och plommon med lakrits, rosmarin och en mjuk ton av vanilj. Prova till grillat lamm eller en saftig hamburgare.","🍔 Hamburgare · 🍖 Lamm · 🥩 Grillad biff"]],"repeat":true,"history":[]};
let state;try{state=JSON.parse(localStorage.getItem('implema-vin-event-2026-12'))}catch{}if(!state||!Array.isArray(state.names)||!Array.isArray(state.wines))state=structuredClone(defaults);
// Keep prior results and local edits when the event list grows.
if (!state.slots && state.wines.length + state.history.length === 1 &&
    (state.wines[0]?.[0] || state.history[0]?.wine) === defaults.wines[0][0]) {
  state.wines.push(...structuredClone(defaults.wines.slice(1)));
}
if (state.slots?.[3]==='Le Marigny') {
  for (const result of state.history||[]) if(result.wine==='Le Marigny') result.wine='Le Marigny 2025';
}
if (state.slots) {
  for (const [i,previous] of state.slots.entries()) {
    const index=state.wines.findIndex(w=>w[0]===previous);
    if(index>=0 && defaults.wines[i] && defaults.wines[i][0]!==previous)
      state.wines[index]=structuredClone(defaults.wines[i]);
  }
}
// A demo draw does not award its real replacement.
const samples=['','Villa Aurora','Maison Lune','Costa Clara','Rosé des Amis','Weingut Morgen','Terra Notte','Sol de Andes'];
for (const [i,sample] of samples.entries()) {
  const wine=defaults.wines[i];
  if(sample && wine && state.history.some(r=>r.wine===sample) &&
     !state.history.some(r=>r.wine===wine[0]) && !state.wines.some(w=>w[0]===wine[0]) &&
     state.wines.length<60) state.wines.push(structuredClone(wine));
}
// Append new bottles once, without returning previously awarded wines.
for (const wine of defaults.wines.slice(state.slots?.length ?? 8)) {
  if (state.wines.length < 60 && !state.wines.some(w=>w[0]===wine[0]) &&
      !state.history.some(r=>r.wine===wine[0])) state.wines.push(structuredClone(wine));
}
state.slots=defaults.wines.map(w=>w[0]);
if(state.repeat===false){for(const result of (state.history||[]))state.names.push(result.person);state.repeat=true;save();}
if (state.rosterUpdated!==6) {
  const additions=[['Erik','Laila'],['Johanna'],['Hanna','Jonathan'],[],['Eva'],['Jan-Olov','Andreas']];
  for (const name of additions.slice(Number(state.rosterUpdated||0)).flat()) {
    if (!state.names.some(n=>n.trim().toLowerCase()===name.toLowerCase())) state.names.push(name);
  }
  state.rosterUpdated=6;
  save();
}
let busy=false,person=null,angles=[0,0];const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function save(){try{localStorage.setItem('implema-vin-event-2026-12',JSON.stringify(state))}catch{$('status').textContent='Webbläsaren kan inte spara. Håll denna flik öppen.'}}

// A soft wooden ratchet and a short toast, synthesised locally on first interaction.
// H1 and V3 use the same synthesis and levels as the audition clips.
function makeSounds() {
 const R=32000,tau=2*Math.PI;
 let x,seed=765;
function rand(){seed=seed*16807%2147483647;return seed/2147483647-.5}
function layer(at,len,f){
 let start=Math.round(at*R);
 for(let i=0;i<len*R&&start+i<x.length;i++)x[start+i]+=f(i/R);
}
function tone(at,hz,vol,attack,decay,bend=0){
 layer(at,decay*8,t=>vol*(1-Math.exp(-t/attack))*Math.exp(-t/decay)*Math.sin(tau*hz*(t+bend*.028*(1-Math.exp(-t/.028)))));
}
function hush(at,len,vol,cut){
 let v=0,w=0,k=1-Math.exp(-tau*cut/R);
 layer(at,len,t=>{v+=k*(rand()-v);w+=k*(v-w);return w*vol*Math.sin(Math.PI*t/len)**1.4});
}

 function samples(gain) {
   return Float32Array.from(x,(v,i)=>Math.tanh(v*gain*Math.min(1,(x.length-i)/(.2*R))));
 }
 const taps=Array.from({length:10},()=>{
   x=new Float64Array(6400);
   const at=0,pitch=1+rand()*.1,g=1+rand()*.13;
   
     tone(at,205*pitch,.061*g,.003,.021,.23);tone(at,343*pitch,.019*g,.004,.014,.1);hush(at,.036,.047*g,730);
   
   return samples(1.45);
 });
 x=new Float64Array(R*5);
 seed=1380822422;
 function key(at,hz,v,d){
   tone(at,hz,v,.009,d);tone(at,hz*2.002,v*.25,.005,d*.48);tone(at,hz*3.007,v*.062,.008,d*.28);
 }
 function pad(at,hz,v,d){for(let detune of [.997,1.003])tone(at,hz*detune,v*.6,.095,d)}

 tone(.07,103,.18,.006,.099,.96);hush(.06,.17,.22,840);for(let i=0;i<34;i++)tone(.15+i*.023,340+390*(rand()+.5),.024,.005,.028,.2);
   [196,246.94,293.66,369.99,493.88].forEach((f,i)=>key(.2+i*.096,f,.115,.22));
   [146.83,220,293.66,369.99,440,587.33].forEach((f,i)=>{key(.84+i*.015,f,.076,.57);pad(.83,f,.044,.66)});
 for(let i=x.length-1;i>=0;i--)for(let [delay,amp] of [[.073,.115],[.133,.08],[.219,.053],[.324,.036]])if(i>=delay*R)x[i]+=x[i-Math.round(delay*R)]*amp;
 return {taps,toast:samples(.50)};
}

const raffleAudio = (() => {
  const AudioEngine = window.AudioContext || window.webkitAudioContext;
  const silent = {turn(){}, settle(){}, toast(){}};
  if (!AudioEngine) return silent;
  const clips = makeSounds();
  let taps, toastClip, effects, tapIndex=0;
  const button = document.createElement('button');
  button.id = 'soundToggle';
  button.type = 'button';
  $('settings').before(button);
  let enabled = true, ctx, bus, noise, lastHit = -1;
  try { enabled = localStorage.getItem('implema-sound') !== 'off'; } catch {}
  function label() {
    button.textContent = enabled ? 'Ljud på' : 'Ljud av';
    button.setAttribute('aria-pressed', String(enabled));
    button.title = enabled ? 'Stäng av ljudet' : 'Slå på ljudet';
  }
  label();
  function start() {
    if (!ctx) {
      ctx = new AudioEngine();
      const buffer = data => {
        const clip=ctx.createBuffer(1,data.length,32000);
        clip.copyToChannel(data,0);
        return clip;
      };
      taps=clips.taps.map(buffer);
      toastClip=buffer(clips.toast);
      effects=ctx.createGain();
      effects.connect(ctx.destination);
      bus = ctx.createGain();
      bus.gain.value = 0.62;
      const warmth = ctx.createBiquadFilter();
      warmth.type = 'lowpass';
      warmth.frequency.value = 2550;
      warmth.Q.value = 0.35;
      bus.connect(warmth).connect(ctx.destination);
      noise = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 0.085), ctx.sampleRate);
      const samples = noise.getChannelData(0);
      for (let i=0; i<samples.length; i++) samples[i] = Math.random()*2-1;
    }
    if (ctx.state === 'suspended') ctx.resume().catch(()=>{});
  }
  function envelope(source, when, attack, length, volume) {
    const env = ctx.createGain();
    env.gain.setValueAtTime(0, when);
    env.gain.linearRampToValueAtTime(volume, when+attack);
    env.gain.exponentialRampToValueAtTime(0.00001, when+length);
    source.connect(env).connect(bus);
  }
  function note(hz, when, length, volume, attack=0.004, end=hz) {
    const osc = ctx.createOscillator();
    osc.frequency.setValueAtTime(hz,when);
    osc.frequency.exponentialRampToValueAtTime(end,when+length);
    envelope(osc,when,attack,length,volume);
    osc.start(when);
    osc.stop(when+length+0.01);
  }
  function wood(when, pitch, volume) {
    const tap = ctx.createBufferSource();
    tap.buffer = noise;
    const body = ctx.createBiquadFilter();
    body.type = 'bandpass';
    body.frequency.value = pitch*2.7;
    body.Q.value = 1.15;
    tap.connect(body);
    envelope(body,when,0.0015,0.049,volume*1.35);
    tap.start(when);
    note(pitch,when,0.068,volume,0.002,pitch*0.73);
    note(pitch*1.63,when+0.003,0.045,volume*0.35);
  }
  document.addEventListener('click', event => {
    const control = event.target.closest('button');
    if (!control || control.disabled) return;
    if (control === button) {
      enabled = !enabled;
      label();
      try { localStorage.setItem('implema-sound', enabled?'on':'off'); } catch {}
      if (effects) effects.gain.setTargetAtTime(enabled?1:0,ctx.currentTime,0.008);
      if (bus) bus.gain.setTargetAtTime(enabled?0.62:0,ctx.currentTime,0.008);
    }
    if (!enabled) return;
    try {
      start();
      wood(ctx.currentTime,310,0.14);
    } catch { enabled=false; label(); }
  },true);
  function play(effect) {
    if (!enabled || !bus || document.hidden) return;
    try { effect(ctx.currentTime); } catch { /* Audio must never interrupt a draw. */ }
  }
  function sound(clip, t, level) {
    const source=ctx.createBufferSource(), gain=ctx.createGain();
    source.buffer=clip;
    gain.gain.value=level;
    source.connect(gain).connect(effects);
    source.start(t);
  }
  return {
    turn(previous,angle) {
      // Six soft clicks per revolution, spaced farther apart as the wheel slows.
      if (Math.floor(previous/60)===Math.floor(angle/60)) return;
      play(t=>{
        if(t-lastHit<0.042) return;
        sound(taps[tapIndex++%taps.length],t,0.82+Math.min(0.36,(t-lastHit)*0.8));
        lastHit=t;
      });
    },
    settle(){play(t=>sound(taps[tapIndex++%taps.length],t,0.9));},
    toast(){play(t=>sound(toastClip,t,1));}
  };
})();

function randomIndex(n){if(!Number.isInteger(n)||n<1)throw Error('Tom lista');const limit=Math.floor(4294967296/n)*n;let v;do{v=crypto.getRandomValues(new Uint32Array(1))[0]}while(v>=limit);return v%n}
const wineFlags=new Map();
for(const [country,code] of Object.entries({Frankrike:'fr',Italien:'it',Spanien:'es',USA:'us','Nya Zeeland':'nz',Sydafrika:'za',Australien:'au'})){
 const image=new Image();
 image.onload=()=>{
   wineFlags.set(country,image);
   if(!busy)draw('wines',state.wines.map(w=>w[0]),angles[1],1);
 };
 image.src='assets/flags/'+code+'.svg';
}
function drawFlag(ctx,flag,n){
 const width=n===1?80:Math.min(50,720/n);
 ctx.save();
 ctx.translate(n===1?0:310,n===1?-290:32);
 ctx.shadowColor='#21001e80';ctx.shadowBlur=5;
 ctx.beginPath();ctx.roundRect(-width/2,-width*.375,width,width*.75,4);
 ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.stroke();ctx.clip();
 ctx.shadowBlur=0;ctx.drawImage(flag,-width/2,-width*.375,width,width*.75);
 ctx.restore();
}
function draw(id,items,rotation,type){const c=$(id),ctx=c.getContext('2d'),n=items.length;ctx.clearRect(0,0,900,900);if(!n)return;ctx.save();ctx.translate(450,450);ctx.rotate(rotation*Math.PI/180);let colors=type?['#460049','#773255','#a85977','#de98a7','#704465','#392b52']:['#004449','#246466','#43887c','#7db5a2','#b5f2ca','#38645d'];for(let i=0;i<n;i++){let start=i*2*Math.PI/n-Math.PI/2;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,438,start,start+2*Math.PI/n);ctx.closePath();ctx.fillStyle=colors[i%colors.length];ctx.fill();ctx.strokeStyle='#ffffff22';ctx.lineWidth=2;ctx.stroke();ctx.save();ctx.rotate(n===1?0:start+Math.PI/n);ctx.textAlign='right';ctx.fillStyle=colors[i%colors.length]==='#b5f2ca'?'#004449':'#fff';ctx.font=`700 ${n>30?22:n>16?28:36}px "DM Sans",sans-serif`;ctx.shadowColor=type?"#ffc5ce":"#b5f2ca";ctx.shadowBlur=6;let label=type?(wineProfiles[items[i]]?.wheel||items[i]):items[i];const text=label.length>21?label.slice(0,19)+'…':label;ctx.lineWidth=3;ctx.strokeStyle='#102821aa';const flag=type&&wineFlags.get(state.wines[i]?.[1]?.split(',').pop().trim());
if(flag)drawFlag(ctx,flag,n);
const baseline=flag?0:12;
if(n===1){ctx.textAlign='center';ctx.strokeText(label,0,-205,650);ctx.fillText(label,0,-205,650)}else{ctx.strokeText(text,405,baseline,270);ctx.fillText(text,405,baseline,270)}ctx.restore()}ctx.restore()}
function render(){draw('people',state.names,angles[0],0);draw('wines',state.wines.map(w=>w[0]),angles[1],1);$('peopleCount').textContent=state.names.length+' deltagare';$('wineCount').textContent=state.wines.length+' flaskor';$('spinPeople').disabled=busy||person!==null||!state.names.length||!state.wines.length;$('spinWine').disabled=busy||person===null||!state.wines.length;$('resetDraw').disabled=busy;$('settings').disabled=busy||person!==null;$('step1').classList.toggle('active',person===null);$('step2').classList.toggle('active',person!==null);$('results').replaceChildren();if(!state.history.length){let p=document.createElement('p');p.textContent='Den första historien börjar med ett snurr.';$('results').append(p)}for(const r of state.history.slice().reverse()){let div=document.createElement('div');div.className='result';let strong=document.createElement('strong');strong.textContent=r.person;div.append(strong,document.createTextNode(r.wine));$('results').append(div)}}
async function spin(type){if(busy)return;const items=type?state.wines:state.names;if(!items.length||(type&&person===null)||(!type&&person!==null))return;busy=true;render();const i=randomIndex(items.length),start=angles[type],target=(360-(i+.5)*360/items.length)%360,end=start+360*(7+randomIndex(4))+((target-start%360+360)%360),duration=reduced?10:8500+randomIndex(3501),brake=3.1+randomIndex(1001)/1000;const t=performance.now();await new Promise(resolve=>{function tick(now){let p=Math.min(1,(now-t)/duration);const previous=angles[type];angles[type]=start+(end-start)*(1-Math.pow(1-p,brake));if(!reduced)raffleAudio.turn(previous,angles[type],type);draw(type?'wines':'people',type?items.map(w=>w[0]):items,angles[type],type);if(p<1)requestAnimationFrame(tick);else resolve()}requestAnimationFrame(tick)});busy=false;if(!type){raffleAudio.settle();person={name:items[i],index:i};$('personLabel').classList.add('winner-glow');$('personLabel').textContent=person.name+' står på tur!';$('status').textContent='Nu återstår det viktigaste: vilket vin blir det?';render();$('spinWine').focus()}else{const wine=state.wines.splice(i,1)[0];$('wineLabel').textContent=wineProfiles[wine[0]]?.wheel||wine[0];$('wineLabel').classList.add('winner-glow');state.history.push({person:person.name,wine:wine[0]});save();$('winner').textContent='SKÅL, '+person.name.toLocaleUpperCase('sv-SE')+'!';$('wineName').textContent=wine[0];$('origin').textContent=wine[1];$('description').textContent=wine[2];$('pairing').textContent=wine[3];$('map').href='https://www.openstreetmap.org/search?query='+encodeURIComponent(wine[1]);$('meters').replaceChildren();['Fyllighet','Friskhet','Strävhet'].forEach((label,j)=>{let d=document.createElement('div');d.className='meter';let g=document.createElement('div');g.className='gauge';g.style.setProperty('--angle',[120,150,80][j]+'deg');d.append(g,document.createTextNode(label));$('meters').append(d)});enhanceWine(wine);$('reveal').showModal();raffleAudio.toast();if(!reduced)for(let k=0;k<65;k++){let c=document.createElement('i');c.className='confetti';c.style.left=Math.random()*100+'%';c.style.background=['#B5F2CA','#E61978','#FFC5CE','#99E6F6'][k%4];c.style.animationDelay=Math.random()*.7+'s';$('reveal').append(c);setTimeout(()=>c.remove(),4000)}render()}}
function next(){if($('reveal').open)$('reveal').close();person=null;angles=[0,0];$('personLabel').classList.remove('winner-glow');$('wineLabel').classList.remove('winner-glow');$('personLabel').textContent='Nästa vinnare?';$('wineLabel').textContent='En flaska att upptäcka.';$('status').textContent=!state.wines.length?'Alla flaskor har hittat hem. Skål för kvällens vinnare!':!state.names.length?'Alla deltagare har vunnit. Starta en ny omgång för resterande flaskor.':'Alla deltagare har lika stor chans vid varje dragning.';render()}
$('spinPeople').onclick=()=>spin(0);$('spinWine').onclick=()=>spin(1);$('next').onclick=next;$('closeReveal').onclick=next;$('reveal').addEventListener('cancel',e=>{e.preventDefault();next()});const formatWines=list=>list.map(w=>w.join(' | ')).join('\n');
const drawInfo=document.createElement('p');
$('winesInput').closest('label').before(drawInfo);
const resetDraw=document.createElement('button');
resetDraw.id='resetDraw';
resetDraw.type='button';
resetDraw.title='Återställ lotteriet';
resetDraw.setAttribute('aria-label',resetDraw.title);
resetDraw.textContent='↺';
resetDraw.style.cssText='background:transparent;border-color:transparent;padding:4px 8px;color:#ded6e6;font-size:20px;white-space:nowrap';
const resetLabel=document.createElement('span');
resetLabel.textContent=' Återställ lotteriet';
resetLabel.style.fontSize='14px';
resetDraw.append(resetLabel);
const compactHeader=matchMedia('(max-width: 960px)');
function sizeReset(){resetLabel.hidden=compactHeader.matches}
sizeReset();
compactHeader.addEventListener('change',sizeReset);
$('settings').before(resetDraw);
resetDraw.onclick=()=>{
  if(busy||!confirm('Återställ lotteriet? Alla resultat och eventuella egna vinändringar rensas. Alla '+defaults.wines.length+' viner läggs tillbaka på hjulet. Deltagarna behålls.'))return;
  state.wines=structuredClone(defaults.wines);
  state.history=[];
  state.slots=defaults.wines.map(w=>w[0]);
  save();
  next();
};
$('settings').onclick=()=>{
  $('namesInput').value=state.names.join('\n');
  $('winesInput').value=formatWines(state.wines);
  const won=state.history.map(r=>r.wine);
  drawInfo.textContent=state.wines.length+' kvar på hjulet.'+(won.length?' Redan utdelade i denna webbläsare: '+won.join(', ')+'.':'');

  $('editor').showModal()
};$('closeEditor').onclick=()=>$('editor').close();$('save').onclick=()=>{let names=$('namesInput').value.split('\n').map(s=>s.trim()).filter(Boolean),wines=$('winesInput').value.split('\n').filter(s=>s.trim()).map(s=>{let a=s.split('|').map(v=>v.trim());return[a[0],a[1]||'Distrikt ej angivet',a[2]||'Beskrivning kommer snart.',a[3]||'Matchning kommer snart.']});if(!names.length||!wines.length||names.length>60||wines.length>60){$('error').textContent='Ange 1–60 deltagare och 1–60 flaskor.';return}state={names,wines,rosterUpdated:6,repeat:true,history:[],slots:defaults.wines.map(w=>w[0])};save();$('editor').close();next()};$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('status').textContent='Helskärm stöds inte i denna webbläsare.'}};render();
