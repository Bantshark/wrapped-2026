{
const $=s=>document.querySelector(s),main=$('main');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Seconds each card stays before the next one. 0 waits for a tap.
const STAY={start:0,first:8,minutes:8,days:10,topics:10,race:10,card:8,setup:10,loop:11,built:8,taste:8,models:10,clock:10,type:8,summary:14,create:0};
const from=[];let sum=0;for(const k of ids){from.push(sum);sum+=D[k]}
const stopAt=i=>i==ids.length-1?tl.duration():from[i]+D[ids[i]]-.02;
let at=0,held=false,spent=0,last=0;
$('#bars').innerHTML=ids.map(()=>'<i></i>').join('');
const bars=()=>[...$('#bars').children].forEach((b,i)=>b.style.setProperty('--p',i<at?1:i>at?0:STAY[ids[i]]?Math.min(1,spent/STAY[ids[i]]):1));
const fit=()=>{const w=main.clientWidth,h=main.clientHeight,s=w/1080,up=Math.max(0,h/s-1920);main.style.setProperty('--s',s);main.style.setProperty('--up',up+'px');main.style.setProperty('--hy',(up*.4+198)*s+'px')};
new ResizeObserver(fit).observe(main);fit();
const run=()=>{if(!held&&!calm&&tl.time()<stopAt(at))tl.play();else tl.pause()};
tl.eventCallback('onUpdate',()=>{if(tl.time()>=stopAt(at)&&!tl.paused())tl.pause(stopAt(at))});
function go(i,quiet){
  i=Math.max(0,Math.min(ids.length-1,i));const on=i==at+1;at=i;spent=0;
  // Forward: play the wall change from the last card. Any other jump: start just after it.
  tl.pause(calm?stopAt(i):from[i]+(i&&!on?.5:0));
  ids.forEach((k,j)=>$('#'+k).inert=j!=i);
  main.style.setProperty('--ink',$('#'+ids[i]).style.getPropertyValue('--i'));
  $('#prev').disabled=!i;$('#next').disabled=i==ids.length-1;$('#prev').style.visibility=i?'':'hidden';$('#next').style.visibility=i<ids.length-1?'':'hidden';
  if(!quiet)try{history.replaceState(null,'','#'+ids[i])}catch{}
  bars();run();
}
const pause=v=>{held=v;main.classList.toggle('held',v);$('#hold').setAttribute('aria-label',v?'Play':'Pause');run()};
const step=d=>{if(held)pause(false);go(at+d)};
$('#prev').onclick=()=>step(-1);$('#next').onclick=$('#go').onclick=()=>step(1);$('#hold').onclick=()=>pause(!held);$('#more').onclick=()=>step(1);
let down=0,was=false;
main.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;down=performance.now();was=held;held=true;run()});
const lift=e=>{
  if(!down)return;const long=performance.now()-down>260;down=0;held=was;run();
  if(e.type!='pointerup'||long)return;
  const r=main.getBoundingClientRect(),x=(e.clientX-r.left)/r.width;if(x<0||x>1)return;step(x<.3?-1:1);
};
addEventListener('pointerup',lift);addEventListener('pointercancel',lift);
addEventListener('keydown',e=>{if($('#paper').open)return;if(e.key=='ArrowRight')step(1);else if(e.key=='ArrowLeft')step(-1);else if(e.key==' '&&!e.target.closest('button')){e.preventDefault();pause(!held)}});
const tick=now=>{const dt=Math.min(.1,(now-last)/1000);last=now;const len=STAY[ids[at]];
  if(!document.hidden&&!held&&len){spent+=dt;if(spent>=len)go(at+1);else bars()}requestAnimationFrame(tick)};
// The saved picture is the last card, rendered ahead of time.
let saver=null,web=!self.claude?.use;const jpg=()=>new Blob([Uint8Array.from(atob(SHARE),c=>c.charCodeAt(0))],{type:'image/jpeg'});
if(self.claude?.use){$('#save').hidden=true;claude.use('downloads').then(d=>{saver=d;$('#save').hidden=!d}).catch(()=>{})}
$('#save').onclick=async()=>{try{
  if(saver)await saver.save({filename:'2026-wrapped.jpg',data:jpg()});
  else{const a=document.createElement('a');a.href=URL.createObjectURL(jpg());a.download='2026-wrapped.jpg';a.click()}
  $('#note').textContent='Saved.';
}catch{$('#note').textContent='Not saved. Try again.'}};
// Make yours: copy the prompt, or show it when the browser won't allow copying. The kit is a plain file on a normal site.
const say=m=>{$('#note2').textContent=m};
const show=()=>{pause(true);$('#text').value=PROMPT;$('#paper').showModal();$('#text').select()};
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(PROMPT);say('Copied. Paste it into Claude with your export.')}catch{show()}};
$('#shut').onclick=()=>$('#paper').close();$('#paper').addEventListener('close',()=>pause(false));
const link=u=>{const a=document.createElement('a');a.href=u;a.download='wrapped-kit.zip';document.body.append(a);a.click();a.remove()};
$('#kit').onclick=async()=>{
  if(web)return link('wrapped-kit.zip');
  try{
    if(!self.KIT)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='kit.js';s.onload=ok;s.onerror=no;document.head.append(s)});
    if(!saver)throw 0;
    await saver.save({filename:'wrapped-kit.zip',data:new Blob([Uint8Array.from(atob(KIT),c=>c.charCodeAt(0))])});say('Saved. Attach it to Claude with your export.');
  }catch{say('Not saved. The prompt works without it.')}
};
const hash=()=>Math.max(0,ids.findIndex(k=>'#'+k==location.hash));
addEventListener('hashchange',()=>hash()!=at&&go(hash(),true));
document.fonts.ready.then(()=>{at=-9;go(hash(),true);if(!calm)requestAnimationFrame(n=>{last=n;tick(n)})});
}