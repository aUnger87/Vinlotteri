const $=id=>document.getElementById(id);
const defaults={"names":["Alexander","Emil","Joacim","Maria","Julia","Camilla","Jan-Olov","Marcus"],"wines":[["Château Bouscassé 2020","Madiran, Frankrike","I Madiran i sydvästra Frankrike ger tannat vinet dess fasta struktur. Svarta vinbär och plommon följs av kakao och ceder från fatlagringen. De tydliga tanninerna kommer till sin rätt med en långkokt högrevsgryta.","🥘 Högrevsgryta · 🥩 Grillad entrecôte · 🍖 Lammstek"]],"repeat":true,"history":[]};
let state;try{state=JSON.parse(localStorage.getItem('implema-vin-event-2026-12'))}catch{}if(!state||!Array.isArray(state.names)||!Array.isArray(state.wines))state=structuredClone(defaults);
if(state.repeat===false){for(const result of (state.history||[]))state.names.push(result.person);state.repeat=true;save();}
let busy=false,person=null,angles=[0,0];const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function save(){try{localStorage.setItem('implema-vin-event-2026-12',JSON.stringify(state))}catch{$('status').textContent='Webbläsaren kan inte spara. Håll denna flik öppen.'}}

// A soft wooden ratchet and a short toast, synthesised locally on first interaction.
const raffleAudio = (() => {
  const AudioEngine = window.AudioContext || window.webkitAudioContext;
  const silent = {turn(){}, settle(){}, toast(){}};
  if (!AudioEngine) return silent;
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
  return {
    turn(previous, angle, type) {
      // One tooth every 15 degrees. Drop missed ticks on slow displays.
      if (Math.floor(previous/15)===Math.floor(angle/15)) return;
      play(t=>{
        if (t-lastHit<0.028) return;
        const strength = Math.min(1,(t-lastHit)*5);
        wood(t,(type?485:425)*(0.96+Math.random()*0.08),0.075+0.065*strength);
        lastHit=t;
      });
    },
    settle() { play(t=>wood(t,335,0.15)); },
    toast() {
      play(t=>{
        wood(t,285,0.13);
        [523.25,659.25,783.99].forEach((hz,i)=>{
          const at=t+0.09+i*0.145;
          note(hz,at,1.42,0.115,0.012);
          note(hz*2.012,at,0.65,0.024,0.009);
          note(hz*0.5,at,1.05,0.065,0.024);
        });
      });
    }
  };
})();

function randomIndex(n){if(!Number.isInteger(n)||n<1)throw Error('Tom lista');const limit=Math.floor(4294967296/n)*n;let v;do{v=crypto.getRandomValues(new Uint32Array(1))[0]}while(v>=limit);return v%n}
function draw(id,items,rotation,type){const c=$(id),ctx=c.getContext('2d'),n=items.length;ctx.clearRect(0,0,900,900);if(!n)return;ctx.save();ctx.translate(450,450);ctx.rotate(rotation*Math.PI/180);let colors=type?['#460049','#773255','#a85977','#de98a7','#704465','#392b52']:['#004449','#246466','#43887c','#7db5a2','#b5f2ca','#38645d'];for(let i=0;i<n;i++){let start=i*2*Math.PI/n-Math.PI/2;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,438,start,start+2*Math.PI/n);ctx.closePath();ctx.fillStyle=colors[i%colors.length];ctx.fill();ctx.strokeStyle='#ffffff22';ctx.lineWidth=2;ctx.stroke();ctx.save();ctx.rotate(n===1?0:start+Math.PI/n);ctx.textAlign='right';ctx.fillStyle=colors[i%colors.length]==='#b5f2ca'?'#004449':'#fff';ctx.font=`700 ${n>30?22:n>16?28:36}px "DM Sans",sans-serif`;ctx.shadowColor=type?"#ffc5ce":"#b5f2ca";ctx.shadowBlur=6;let label=items[i];const text=label.length>21?label.slice(0,19)+'…':label;ctx.lineWidth=3;ctx.strokeStyle='#102821aa';if(n===1){ctx.textAlign='center';ctx.strokeText(label,0,-205,650);ctx.fillText(label,0,-205,650)}else{ctx.strokeText(text,405,12,270);ctx.fillText(text,405,12,270)}ctx.restore()}ctx.restore()}
function render(){draw('people',state.names,angles[0],0);draw('wines',state.wines.map(w=>w[0]),angles[1],1);$('peopleCount').textContent=state.names.length+' deltagare';$('wineCount').textContent=state.wines.length+' flaskor';$('spinPeople').disabled=busy||person!==null||!state.names.length||!state.wines.length;$('spinWine').disabled=busy||person===null||!state.wines.length;$('settings').disabled=busy||person!==null;$('step1').classList.toggle('active',person===null);$('step2').classList.toggle('active',person!==null);$('results').replaceChildren();if(!state.history.length){let p=document.createElement('p');p.textContent='Den första historien börjar med ett snurr.';$('results').append(p)}for(const r of state.history.slice().reverse()){let div=document.createElement('div');div.className='result';let strong=document.createElement('strong');strong.textContent=r.person;div.append(strong,document.createTextNode(r.wine));$('results').append(div)}}
async function spin(type){if(busy)return;const items=type?state.wines:state.names;if(!items.length||(type&&person===null)||(!type&&person!==null))return;busy=true;render();const i=randomIndex(items.length),start=angles[type],target=(360-(i+.5)*360/items.length)%360,end=start+360*(7+randomIndex(4))+((target-start%360+360)%360),duration=reduced?10:8500+randomIndex(3501),brake=3.1+randomIndex(1001)/1000;const t=performance.now();await new Promise(resolve=>{function tick(now){let p=Math.min(1,(now-t)/duration);const previous=angles[type];angles[type]=start+(end-start)*(1-Math.pow(1-p,brake));if(!reduced)raffleAudio.turn(previous,angles[type],type);draw(type?'wines':'people',type?items.map(w=>w[0]):items,angles[type],type);if(p<1)requestAnimationFrame(tick);else resolve()}requestAnimationFrame(tick)});busy=false;if(!type){raffleAudio.settle();person={name:items[i],index:i};$('personLabel').classList.add('winner-glow');$('personLabel').textContent=person.name+' står på tur!';$('status').textContent='Nu återstår det viktigaste: vilket vin blir det?';render();$('spinWine').focus()}else{const wine=state.wines.splice(i,1)[0];$('wineLabel').textContent=wine[0];$('wineLabel').classList.add('winner-glow');state.history.push({person:person.name,wine:wine[0]});save();$('winner').textContent='SKÅL, '+person.name.toLocaleUpperCase('sv-SE')+'!';$('wineName').textContent=wine[0];$('origin').textContent=wine[1];$('description').textContent=wine[2];$('pairing').textContent=wine[3];$('map').href='https://www.openstreetmap.org/search?query='+encodeURIComponent(wine[1]);$('meters').replaceChildren();['Fyllighet','Friskhet','Strävhet'].forEach((label,j)=>{let d=document.createElement('div');d.className='meter';let g=document.createElement('div');g.className='gauge';g.style.setProperty('--angle',[120,150,80][j]+'deg');d.append(g,document.createTextNode(label));$('meters').append(d)});enhanceWine(wine);$('reveal').showModal();raffleAudio.toast();if(!reduced)for(let k=0;k<65;k++){let c=document.createElement('i');c.className='confetti';c.style.left=Math.random()*100+'%';c.style.background=['#B5F2CA','#E61978','#FFC5CE','#99E6F6'][k%4];c.style.animationDelay=Math.random()*.7+'s';$('reveal').append(c);setTimeout(()=>c.remove(),4000)}render()}}
function next(){if($('reveal').open)$('reveal').close();person=null;angles=[0,0];$('personLabel').classList.remove('winner-glow');$('wineLabel').classList.remove('winner-glow');$('personLabel').textContent='Nästa vinnare?';$('wineLabel').textContent='En flaska att upptäcka.';$('status').textContent=!state.wines.length?'Alla flaskor har hittat hem. Skål för kvällens vinnare!':!state.names.length?'Alla deltagare har vunnit. Starta en ny omgång för resterande flaskor.':'Alla deltagare har lika stor chans vid varje dragning.';render()}
$('spinPeople').onclick=()=>spin(0);$('spinWine').onclick=()=>spin(1);$('next').onclick=next;$('closeReveal').onclick=next;$('reveal').addEventListener('cancel',e=>{e.preventDefault();next()});$('settings').onclick=()=>{$('namesInput').value=state.names.join('\n');$('winesInput').value=state.wines.map(w=>w.join(' | ')).join('\n');$('editor').showModal()};$('closeEditor').onclick=()=>$('editor').close();$('save').onclick=()=>{let names=$('namesInput').value.split('\n').map(s=>s.trim()).filter(Boolean),wines=$('winesInput').value.split('\n').filter(s=>s.trim()).map(s=>{let a=s.split('|').map(v=>v.trim());return[a[0],a[1]||'Distrikt ej angivet',a[2]||'Beskrivning kommer snart.',a[3]||'Matchning kommer snart.']});if(!names.length||!wines.length||names.length>60||wines.length>60){$('error').textContent='Ange 1–60 deltagare och 1–60 flaskor.';return}state={names,wines,repeat:true,history:[]};save();$('editor').close();next()};$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('status').textContent='Helskärm stöds inte i denna webbläsare.'}};render();
