// Plays every round type of a Magic Words build in jsdom. usage: npm i jsdom, then node child-l/tools/play-live.js $PWD/child-l/live/magic-words (N=60 for a quick run)
const {JSDOM,VirtualConsole}=require('jsdom');const path=require('path');
const dir=process.argv[2];const errs=[],spoken=[];const vc=new VirtualConsole();
for(const k of ['error','warn','jsdomError'])vc.on(k,(...a)=>{const s=a.map(x=>x&&x.message||String(x)).join(' ');if(!/googleapis|getContext|Could not load link/.test(s))errs.push(k+': '+s)});
const seed=JSON.parse(process.env.SEED||'{}');
function open(){return JSDOM.fromFile(path.join(dir,'index.html'),{url:'http://localhost/x/'.replace('http://localhost/x/','file://'+dir+'/index.html'),resources:'usable',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){
 const st=Object.assign({},seed);Object.defineProperty(w,'localStorage',{value:{getItem:k=>k in st?st[k]:null,setItem:(k,v)=>{st[k]=String(v)},_s:st}});
 w.matchMedia=()=>({matches:true});w.speechSynthesis={getVoices:()=>[],cancel(){},speak(u){spoken.push(u.t)}};w.SpeechSynthesisUtterance=function(t){this.t=t};
 w.Audio=function(){this.play=()=>{setTimeout(()=>this.onended&&this.onended(),1);return Promise.resolve()};this.pause=()=>{}};
 const so=w.setTimeout.bind(w);w.setTimeout=(f,ms,...a)=>so(f,Math.min(ms||0,ms>50?6:1),...a);
}})}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const d=await open();const w=d.window,doc=w.document;await new Promise(r=>w.addEventListener('load',r));await wait(50);
 const T=w.Toybox,ls=()=>w.localStorage._s;
 console.log('version',T.version,'| candies shown',doc.querySelector('[data-total]').textContent,'| modes',doc.querySelectorAll('.tb-mode').length);
 const pairs=T.packs.all().filter(p=>p.type==='minimal-pairs');const words=new Set(pairs.flatMap(p=>p.items.flat()));
 console.log('pairs',pairs.map(p=>p.id+':'+p.items.length).join(' '),'words',words.size,'no picture:',[...words].filter(x=>!T.pictures.has(x)));
 console.log('missing lines:',pairs.flatMap(p=>p.items.flat().filter(x=>!p.mixups[x]||!p.phrases[x]||p.phrases[x].length!==2)));
 const letters=new Set(T.packs.all().filter(p=>p.type==='read-chains').flatMap(p=>p.items.flat().flatMap(x=>x.split('.'))));console.log('read tiles',[...letters].join(' '));
 const q=s=>doc.querySelector(s),click=e=>e.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
 const seen={};const party=async()=>{if(!q('.tb-party').hidden){click(q('[data-act=tell]'));if(q('.tb-joke-a').hidden)errs.push('joke');click(q('[data-act=again]'));await wait(12);return true}};
 const lab={};pairs.forEach(p=>p.items.forEach(it=>it.forEach((x,i)=>{(lab[x]=lab[x]||new Set()).add(p.id+':'+p.sounds[i].kid)})));
 const N=+process.env.N||600;let parties=0;
 const rows={};
 for(const g of ['listen-tap','treat-sort','say-it','read-it']){
  const S='[data-screen="'+g+'"] ';click(q('[data-go="'+g+'"]'));await wait(12);const hit=new Set(),bow=[];const before=+JSON.parse(ls()['toybox:magic-words:total']||0);let done=0;
  for(let n=0;n<N;n++){
   if(await party())parties++;
   if(g==='listen-tap'){const last=()=>doc.querySelectorAll(S+'.tb-card');const cs=[...last()];if(n%3===0){click(cs[0]);await wait(1);if(!q(S+'.tb-right'))click(cs[1])}else{click(cs[1]);await wait(1);if(!q(S+'.tb-right'))click(cs[0])}
     if(!q(S+'.tb-right')){errs.push('listen stuck');break}cs.forEach(c=>hit.add(c.getAttribute('aria-label')))}
   if(g==='treat-sort'){const word=q(S+'.tb-treat .tb-word').textContent;hit.add(word);const bs=[...doc.querySelectorAll(S+'.tb-bowl')];bow.push(bs.map(b=>b.getAttribute('aria-label')).join('/'));
     if(bs.some(b=>!b.querySelector('svg')))errs.push('bowl without mascot');
     const names=bs.map(b=>b.getAttribute('aria-label').replace(' bowl',''));const ok=[...lab[word]].map(x=>x.split(':')[1]);const right=names.findIndex(nm=>ok.includes(nm));if(right<0){errs.push('no right bowl '+word+names);break}
     if(n%4===0){click(bs[1-right]);await wait(1);const b=q(S+'.tb-bubble').textContent;if(!b.includes('starts with '+names[right]))errs.push('hint '+b)}
     click(bs[right]);await wait(1);if(!q(S+'.tb-treat').classList.contains('tb-gone')){errs.push('sort stuck '+word);break}}
   if(g==='say-it'){if(n===200)click(q(S+'[data-step=phrase]'));if(n===400)click(q(S+'[data-step=sentence]'));
     const bs=[...doc.querySelectorAll(S+'.tb-jbtn[data-i]')],ws=bs.map(b=>b.lastElementChild.textContent);const tw=q(S+'.tb-target .tb-tw');const t=(tw?tw.textContent:q(S+'.tb-target .tb-word').textContent).toLowerCase();if(n>=200&&!tw)errs.push('no highlight '+t);
     const i=ws.indexOf(t);if(i<0){errs.push('say target '+t+' '+ws);break}hit.add(t);
     if(n%3===0){click(bs[1-i]);await wait(1);if(q(S+'.tb-target .tb-word').textContent!==ws[1-i]||q(S+'.tb-cue').hidden)errs.push('mixup '+t);if(!/\?.+/.test(q(S+'.tb-bubble').textContent))errs.push('no silly line '+t);await wait(12)}
     click(doc.querySelectorAll(S+'.tb-jbtn[data-i]')[i]);await wait(1);if(!q(S+'.tb-target').classList.contains('tb-right')){errs.push('say stuck '+t);break}}
   if(g==='read-it'){const ts=[...doc.querySelectorAll(S+'.tb-tile')];ts.forEach(click);hit.add(ts.map(x=>x.textContent).join(''));click(q(S+'[data-act='+(n%4?'ok':'help')+']'));if(q(S+'.tb-reveal').hidden)errs.push('read reveal')}
   done++;await wait(16);
  }
  rows[g]=hit;const want=g==='read-it'?null:[...words].filter(x=>!hit.has(x));
  console.log(g,'rounds',done,'different words',hit.size,want?'never came up: '+(want.join(',')||'none'):[...hit].join(' '),'candies +'+(+JSON.parse(ls()['toybox:magic-words:total'])-before));
  if(bow.length){let runs=[],c=1;for(let i=1;i<bow.length;i++){if(bow[i]===bow[i-1])c++;else{runs.push(c);c=1}}console.log('  bowl sets',[...new Set(bow)].join(' | '),'run lengths',[...new Set(runs)].join(','))}
  click(q('[data-nav=home]'));await wait(5);
 }
 // switches: turn one new pair off, make sure it stays off
 const cb=q('#pair-r-w-initial-0');cb.checked=false;cb.dispatchEvent(new w.Event('change',{bubbles:true}));const en=JSON.parse(ls()['toybox:magic-words:enabled']);console.log('ring/wing off saved:',en['r-w-initial'][0]===false,'| fb kept',JSON.stringify(en['fb-initial']));
 console.log('jars filled',parties,'| spoken lines',spoken.length,'| undefined in speech',spoken.filter(s=>/undefined|\{|null/.test(s)).length);
 console.log('voice stand-ins:',[...new Set(spoken.filter(s=>/reed|ewes/i.test(s)))].slice(0,12));console.log('left as is:',[...new Set(spoken.filter(s=>/\b(read|use)\b/i.test(s)))]);
 console.log(errs.length?'FAIL '+[...new Set(errs)].slice(0,15).join('\n'):'PASS');process.exit(errs.length?1:0)
})().catch(e=>{console.log('CRASH',e);process.exit(2)});
