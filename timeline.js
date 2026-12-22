
const D={'start': 3, 'first': 4.2, 'minutes': 4, 'days': 4.4, 'topics': 4.4, 'race': 4.8, 'card': 3.6, 'setup': 4.4, 'loop': 4.6, 'built': 3.4, 'taste': 4, 'models': 4.2, 'clock': 4.6, 'type': 3.4, 'summary': 5.2, 'create': 5}, tl=gsap.timeline({paused:true,defaults:{ease:"expo.out"}});
const q=(s,x)=>gsap.utils.toArray("#"+s+" "+x), has=(s,x)=>q(s,x).length>0;
gsap.set(".scene",{autoAlpha:0});
let t=0; const ids=Object.keys(D);
ids.forEach((id,k)=>{
  const d=D[id], end=t+d, last=k==ids.length-1;
  tl.set("#"+id,{autoAlpha:1},t);
  if(k){ // the new wall opens upward and the floor downward from the shared horizon
    tl.fromTo(q(id,".wall"),{scaleY:0},{scaleY:1,duration:.5,ease:"power3.inOut"},t);
    tl.fromTo(q(id,".flr"),{scaleY:0},{scaleY:1,duration:.5,ease:"power3.inOut"},t);
    tl.set("#"+ids[k-1],{autoAlpha:0},t+.46);
    tl.fromTo(q(id,".meta"),{autoAlpha:0},{autoAlpha:1,duration:.25,ease:"none"},t+.5);
  }
  const a=t+(k?.5:.15);
  if(has(id,"h2")) tl.fromTo(q(id,"h2"),{y:70,autoAlpha:0},{y:0,autoAlpha:1,duration:.7},a);
  if(has(id,".n")) tl.fromTo(q(id,".n"),{y:900},{y:0,duration:1.05},a+.08);
  if(id=="days") tl.fromTo(q(id,".tiles i"),{autoAlpha:0},{autoAlpha:1,duration:.3,ease:"none",stagger:{amount:1}},a+.1);
  if(id=="race"){
    tl.fromTo(q(id,".col"),{scaleY:0},{scaleY:1,duration:.9,stagger:.16},a+.15);
    tl.fromTo(q(id,"em"),{y:40,autoAlpha:0},{y:0,autoAlpha:1,duration:.45,stagger:.16},a+.5);
    tl.fromTo(gsap.utils.toArray("#"+id+" > small"),{autoAlpha:0},{autoAlpha:1,duration:.4,stagger:.1,ease:"none"},a+.2);
  }
  if(id=="setup") tl.fromTo(q(id,".band"),{xPercent:-101},{xPercent:0,duration:.8,stagger:.12},a+.1);
  if(id=="clock"){
    tl.fromTo(q(id,".hr"),{scaleY:0},{scaleY:1,duration:.7,stagger:.035},a+.1);
    tl.fromTo(q(id,".ax"),{autoAlpha:0},{autoAlpha:1,duration:.4,ease:"none"},a+.3);
  }
  // the object drops, lands, settles; its shadow lands with it, then drifts like late light
  const o=q(id,".o"), land=a+(id=="race"?1.75:.85);
  if(id=="type"||id=="summary") tl.fromTo(o,{y:id=="type"?1300:680},{y:0,duration:1.1},a+.35);
  else{
    tl.fromTo(o,{y:-1750},{y:0,duration:.42,ease:"power2.in"},land-.42);
    tl.to(o,{y:-16,duration:.09,ease:"power2.out"},land).to(o,{y:0,duration:.12,ease:"power2.in"},land+.09);
    const s=q(id,".shw");
    if(s.length){tl.fromTo(s,{autoAlpha:0,scaleX:.8},{autoAlpha:1,scaleX:1,duration:.22,ease:"power2.out"},land-.12);tl.to(s,{scaleX:1.05,duration:Math.max(.4,end-land-.3),ease:"none"},land+.12)}
  }
  const c=[...gsap.utils.toArray("#"+id+" > p"),...q(id,".list b"),...q(id,".stats > b"),...q(id,".three > b"),...q(id,".sum > div")];
  if(c.length) tl.fromTo(c,{y:36,autoAlpha:0},{y:0,autoAlpha:1,duration:.6,stagger:.1},id=="type"||id=="days"?a+.3:land+.12);
  t=end;
});

tl.fromTo("#go",{y:36,autoAlpha:0},{y:0,autoAlpha:1,duration:.6},1.35);
tl.fromTo("#summary .acts",{y:36,autoAlpha:0},{y:0,autoAlpha:1,duration:.6},t-D.create-D.summary+2.4);
tl.fromTo("#create .acts",{y:36,autoAlpha:0},{y:0,autoAlpha:1,duration:.6},t-D.create+1.7);
