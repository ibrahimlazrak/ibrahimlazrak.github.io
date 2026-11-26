(function(){
  var T={
    games:["Gameplay and AI Programmer.","Unreal Engine 5 and Unity. I build combat, enemy AI, and systems where timing and animation decide whether a fight feels fair."],
    xr:["XR, simulation and applied AI engineer.","VR training for medicine and industry, validated with doctors and deployed on real headsets, plus AI that learns from how people play."],
    software:["Software engineer, industrial systems.","ERP and traceability software for manufacturers, with optimization, reporting, and mobile apps, plus full-stack freelance work."]
  };
  var box=document.getElementById('cells'),ph=document.getElementById('ph'),N=23,cells=[],fr=0,still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  for(var i=0;i<N;i++){var c=document.createElement('i');c.className=i<6?'s':i<9?'a':'';box.appendChild(c);cells.push(c);}
  function show(n){cells.forEach(function(c,i){c.classList.toggle('on',i===n);});ph.textContent='Frame '+(n+1)+' of '+N+', '+(n<6?'startup':n<9?'active':'recovery');}
  show(6);if(!still)setInterval(function(){fr=(fr+1)%N;show(fr);},110);
  var cv=document.getElementById('vr'),cx=cv.getContext('2d'),L=[],Nd=[],BL=[],BN=[],tt=0.5;
  function add(a,b){L.push([a,b]);}
  function sc(v,k){return[v[0]*k,v[1]*k,v[2]*k];}
  function ad(a,b){return[a[0]+b[0],a[1]+b[1],a[2]+b[2]];}
  function nm(v){var l=Math.sqrt(v[0]*v[0]+v[1]*v[1]+v[2]*v[2]);return sc(v,1/l);}
  function cr(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
  function ringP(c,U,V,n){var o=[];for(var i=0;i<=n;i++){var t=i/n*6.2832;o.push(ad(c,ad(sc(U,Math.cos(t)),sc(V,Math.sin(t)))));}return o;}
  function poly(P){for(var i=1;i<P.length;i++)add(P[i-1],P[i]);}
  function link(A,B,st){for(var i=0;i<A.length-1;i+=st){add(A[i],B[i]);Nd.push(A[i],B[i]);}}
  function rr(z,w,h,r){var o=[],cs=[[w/2-r,h/2-r],[-w/2+r,h/2-r],[-w/2+r,-h/2+r],[w/2-r,-h/2+r]];cs.forEach(function(c,k){for(var j=0;j<=6;j++){var a=k*1.5708+j/6*1.5708;o.push([c[0]+r*Math.cos(a),c[1]+r*Math.sin(a),z]);}});o.push(o[0]);return o;}
  var hf=rr(1.15,2.7,1.4,0.42),hm=rr(0.65,2.5,1.3,0.4),hb=rr(0.1,2.25,1.15,0.36);
  poly(hf);poly(hm);poly(hb);link(hf,hm,3);link(hm,hb,3);
  [-0.62,0.62].forEach(function(x){poly(ringP([x,0,1.17],[0.44,0,0],[0,0.44,0],24));poly(ringP([x,0,1.17],[0.26,0,0],[0,0.26,0],18));Nd.push([x,0,1.17]);});
  poly(ringP([0,0.12,-0.3],[1.25,0,0],[0,0,1.55],40));poly(ringP([0,0.1,-0.25],[0,0,1.5],[0,0.95,0],32));
  [-1,1].forEach(function(sx){
    var a=nm([sx*0.22,1,-0.28]),U=nm(cr(a,[0,0,1])),V=cr(a,U),base=[sx*2.9,-2.0,0.5],R=[];
    for(var k=0;k<6;k++){var q=k/5,r=0.14+0.07*Math.sin(q*3.14)+0.05*q;R.push(ringP(ad(base,sc(a,q*1.5)),sc(U,r),sc(V,r),12));poly(R[k]);}
    for(k=0;k<5;k++)link(R[k],R[k+1],3);
    var ct=ad(base,sc(a,1.5)),H=ringP(ct,sc(U,0.62),ad(sc(V,0.62*Math.cos(0.5)),sc(a,0.62*Math.sin(0.5))),32);
    poly(H);for(k=0;k<H.length-1;k+=8)Nd.push(H[k]);
    poly(ringP(ad(ct,sc(a,0.12)),sc(U,0.1),sc(V,0.1),10));
  });
  var q=(1+Math.sqrt(5))/2,IV=[[-1,q,0],[1,q,0],[-1,-q,0],[1,-q,0],[0,-1,q],[0,1,q],[0,-1,-q],[0,1,-q],[q,0,-1],[q,0,1],[-q,0,-1],[-q,0,1]].map(function(v){return sc(v,1.7);});
  var IF=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]],seen={};
  IF.forEach(function(f){for(var i=0;i<3;i++){var x=f[i],y=f[(i+1)%3],k=x<y?x+'-'+y:y+'-'+x;if(!seen[k]){seen[k]=1;BL.push([IV[x],IV[y]]);}}});
  BN=IV;
  function drawVR(){
    var d=window.devicePixelRatio||1,w=cv.clientWidth*d,h=cv.clientHeight*d;if(!w)return;
    if(cv.width!==Math.round(w)){cv.width=w;cv.height=h;}
    cx.clearRect(0,0,w,h);
    var s=w/8.4,ca=Math.cos(tt),sa=Math.sin(tt),cb=Math.cos(0.25),sb=Math.sin(0.25),cs=getComputedStyle(document.body),acc=cs.getPropertyValue('--acc').trim(),ink=cs.getPropertyValue('--ink').trim();
    function P(v){var x=v[0]*ca+v[2]*sa,z=-v[0]*sa+v[2]*ca,y=v[1]*cb-z*sb;z=v[1]*sb+z*cb;var k=9/(9+z*0.5);return[w/2+x*s*k,h/2-y*s*k,z];}
    cx.lineCap='round';cx.strokeStyle=acc;cx.lineWidth=Math.max(1,w/420);
    BL.forEach(function(l){var a=P(l[0]),b=P(l[1]);cx.globalAlpha=0.12+0.1*((a[2]+b[2])/2+3)/6;cx.beginPath();cx.moveTo(a[0],a[1]);cx.lineTo(b[0],b[1]);cx.stroke();});
    cx.fillStyle=acc;cx.globalAlpha=0.35;BN.forEach(function(v){var a=P(v);cx.beginPath();cx.arc(a[0],a[1],w/150,0,6.283);cx.fill();});
    cx.lineWidth=Math.max(1.5,w/240);
    L.forEach(function(l){var a=P(l[0]),b=P(l[1]);cx.globalAlpha=Math.max(0.3,Math.min(1,0.7+(a[2]+b[2])/9));cx.beginPath();cx.moveTo(a[0],a[1]);cx.lineTo(b[0],b[1]);cx.stroke();});
    cx.fillStyle=ink;cx.globalAlpha=0.9;Nd.forEach(function(v){var a=P(v);cx.beginPath();cx.arc(a[0],a[1],w/190,0,6.283);cx.fill();});
  }
  (function loop(){if(!still)tt+=0.011;drawVR();requestAnimationFrame(loop);})();
  setTimeout(function(){document.body.classList.add('ready');},0);
  function set(v){
    if(!T[v])v='games';
    if(still||v===document.body.getAttribute('data-view')||!document.body.classList.contains('ready')){apply(v);return;}
    document.body.classList.add('fade');
    setTimeout(function(){apply(v);document.body.classList.remove('fade');},180);
  }
  function apply(v){
    if(!T[v])v='games';
    document.body.setAttribute('data-view',v);
    try{localStorage.setItem('view',v);}catch(e){} // remembered so project pages use the same colors
    document.getElementById('role').textContent=T[v][0];
    document.getElementById('pitch').textContent=T[v][1];
    document.querySelectorAll('.tabs button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v===v);});
  }
  document.querySelectorAll('.tabs button').forEach(function(b){b.addEventListener('click',function(){location.hash=b.dataset.v;set(b.dataset.v);});});
  window.addEventListener('hashchange',function(){set(location.hash.slice(1));});
  set(location.hash.slice(1));
})();
