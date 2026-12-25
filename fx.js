'use strict';
// Kesan visual sahaja. Tiada data habit disimpan atau diubah di sini.
const FX=(()=>{
  const COLORS=['#F2F2EE','#F6CB2D','#2E9E57','#2F6FD6','#D7263D','#1B1B1F'],H=390,BY=166,N=41,M=20,T=10,TAU=Math.PI*2;
  const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cv,x,ov,o,W=0,dpr=1,bg=null,bgFrom=null,main=[],tails=[],color=0,from=0,sweep=1,tight=0,embers=[],sparks=[],rings=[],texts=[],visible=true,raf=0,last=0,acc=0,time=0,frame=0;
  // Langit untuk setiap tali: putih, kuning, hijau, biru, merah, hitam.
  const SKY=[
    {sky:['#0D101B','#2B1220','#4A1523'],sun:['#FF5563','#E12A40','#7C1428'],halo:'255,59,78',land:['#35141F','#1F111B','#111019'],mist:'150,40,60',cloud:'43,18,32',dust:['#FFC9CC','#FF6A76']},
    {sky:['#14101A','#43230F','#8F5316'],sun:['#FFE9A6','#FFBE3B','#B8600F'],halo:'255,186,70',land:['#4D2C14','#2B1A11','#15110F'],mist:'220,140,50',cloud:'74,38,14',dust:['#FFF0C2','#FFC24D']},
    {sky:['#06110E','#0C2D21','#1D5A3D'],sun:['#F1F9CF','#BFE58E','#3F8A55'],halo:'150,230,140',land:['#123B2A','#0B251C','#0A1614'],mist:'90,190,130',cloud:'12,45,33',dust:['#F3FFC4','#B8F06A'],pines:1},
    {sky:['#060916','#101F4C','#264690'],sun:['#FBFDFF','#CFDDF6','#8FA9D9'],halo:'140,180,255',land:['#182C61','#101B3D','#0B1122'],mist:'110,150,230',cloud:'16,31,76',dust:['#FFFFFF','#A9C6FF'],stars:1,moon:1},
    {sky:['#17080F','#561020','#B0332A'],sun:['#FFF6E2','#FFD09A','#EE7C4B'],halo:'255,140,90',land:['#5A1420','#2E0E18','#140C13'],mist:'255,110,70',cloud:'110,24,32',dust:['#FFE3B8','#FF8A4A']},
    {sky:['#04050A','#0E1019','#2B2E3D'],sun:['#030407','#030407','#030407'],halo:'225,232,255',land:['#1D202C','#12141D','#0B0D14'],mist:'150,160,190',cloud:'0,0,0',dust:['#FFFFFF','#B9C2D6'],stars:1,eclipse:1}
  ];
  const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
  const shade=(c,k)=>`rgb(${c.map(v=>Math.max(0,Math.min(255,Math.round(k>1?v+(255-v)*(k-1):v*k)))).join(',')})`;
  const RGB=COLORS.map(rgb);

  function paintSky(id){
    const S=SKY[id],out=document.createElement('canvas');out.width=W*dpr;out.height=H*dpr;
    const g=out.getContext('2d');g.scale(dpr,dpr);
    let q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,S.sky[0]);q.addColorStop(.45,S.sky[1]);q.addColorStop(.72,S.sky[2]);q.addColorStop(1,'#0B0F17');
    g.fillStyle=q;g.fillRect(0,0,W,H);
    if(S.stars)for(let i=0;i<70;i++){const u=Math.sin(i*127.1)*43758.5,v=Math.sin(i*311.7)*24634.6;g.fillStyle=`rgba(255,255,255,${.25+(i%5)*.14})`;g.beginPath();g.arc((u-Math.floor(u))*W,(v-Math.floor(v))*230,.5+(i%3)*.45,0,TAU);g.fill()}
    const cx=W/2,cy=192,R=Math.min(92,W*.24);
    q=g.createRadialGradient(cx,cy,R*.8,cx,cy,R*2.5);q.addColorStop(0,`rgba(${S.halo},${S.eclipse?.75:.34})`);if(S.eclipse)q.addColorStop(.2,`rgba(${S.halo},.24)`);q.addColorStop(1,`rgba(${S.halo},0)`);g.fillStyle=q;g.fillRect(0,0,W,H);
    q=g.createLinearGradient(0,cy-R,0,cy+R);S.sun.forEach((c,i)=>q.addColorStop(i/2,c));
    g.fillStyle=q;g.beginPath();g.arc(cx,cy,R,0,TAU);g.fill();
    if(S.eclipse){g.strokeStyle='rgba(255,255,255,.92)';g.lineWidth=2.5;g.stroke()}
    if(S.moon){g.fillStyle='rgba(110,138,190,.3)';for(const[a,b,r]of[[-.42,-.3,.17],[.3,-.48,.11],[.48,.05,.2],[-.1,-.62,.08],[-.6,.18,.1]]){g.beginPath();g.arc(cx+a*R,cy+b*R,r*R,0,TAU);g.fill()}}
    // jalur awan nipis merentas matahari
    g.fillStyle=`rgba(${S.cloud},.5)`;if(!S.eclipse&&!S.moon)
    for(const[dx,dy,w,h]of[[-40,-46,150,5],[46,-30,120,4],[-20,44,190,6],[34,60,130,5]]){g.beginPath();g.ellipse(cx+dx,cy+dy,w/2,h/2,0,0,TAU);g.fill()}
    const ridge=(base,amp,s,seed)=>px=>base-amp*(.55*Math.sin(px*s+seed)+.3*Math.sin(px*s*2.3+seed*2.1)+.15*Math.sin(px*s*5.1+seed*3.7));
    const layers=[[ridge(262,30,.013,1.2),S.land[0]],[ridge(290,24,.017,4.4),S.land[1]],[ridge(322,18,.021,2.6),S.land[2]]];
    layers.forEach(([f,c],k)=>{
      g.fillStyle=c;g.beginPath();g.moveTo(0,H);for(let p=0;p<=W+4;p+=4)g.lineTo(p,f(p));g.lineTo(W+4,H);g.fill();
      if(S.pines)for(let p=-6+k*7,i=0;p<W+10;p+=12+k*5+(i*7%5),i++){const t=14+k*8+(i*13%11),b=f(p)+6,w=5+k*2.4;for(let j=0;j<3;j++){g.beginPath();g.moveTo(p,b-t+j*t*.24);g.lineTo(p-w*(.5+j*.25),b-t*.42+j*t*.24);g.lineTo(p+w*(.5+j*.25),b-t*.42+j*t*.24);g.fill()}}
      if(k===1){ // dojang berbumbung lengkung di atas rabung
        const hx=W*.17,hy=f(hx)+5;g.beginPath();
        g.moveTo(hx-40,hy-25);g.quadraticCurveTo(hx-22,hy-25,hx-14,hy-41);g.lineTo(hx+14,hy-41);g.quadraticCurveTo(hx+22,hy-25,hx+40,hy-25);g.quadraticCurveTo(hx+30,hy-17,hx,hy-18);g.quadraticCurveTo(hx-30,hy-17,hx-40,hy-25);g.fill();
        for(const p of[-24,-9,6,20])g.fillRect(hx+p,hy-20,4,24);g.fillRect(hx-32,hy-3,64,9);
      }
      q=g.createLinearGradient(0,230+k*30,0,320+k*30);q.addColorStop(0,`rgba(${S.mist},0)`);q.addColorStop(1,`rgba(${S.mist},${.16-k*.04})`);g.fillStyle=q;g.fillRect(0,230+k*30,W,90);
    });
    q=g.createLinearGradient(0,H-110,0,H);q.addColorStop(0,'rgba(11,15,23,0)');q.addColorStop(1,'#0B0F17');g.fillStyle=q;g.fillRect(0,H-110,W,110);
    return out;
  }
  const node=(px,py)=>({x:px,y:py,ox:px,oy:py});
  function build(){
    main=[];tails=[[],[]];
    for(let i=0;i<N;i++){const k=i/(N-1);main.push(node(-14+k*(W+28),BY-18+Math.sin(k*Math.PI)*24))}
    for(const s of[0,1])for(let i=0;i<T;i++)tails[s].push(node(W/2+(s?1:-1)*i*5,BY+6+i*10));
    embers=Array.from({length:Math.min(46,26+W/40|0)},()=>ember(true));
    for(let i=0;i<160;i++)step(1/60);
  }
  const ember=any=>({x:Math.random()*W,y:any?Math.random()*H:H-60,v:7+Math.random()*16,s:.6+Math.random()*1.5,p:Math.random()*TAU,a:.25+Math.random()*.5});
  function link(a,b,len,wa,wb){
    const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,f=(d-len)/d/(wa+wb||1);
    a.x+=dx*f*wa;a.y+=dy*f*wa;b.x-=dx*f*wb;b.y-=dy*f*wb;
  }
  function move(p,ax,ay,dt,damp){const vx=(p.x-p.ox)*damp,vy=(p.y-p.oy)*damp;p.ox=p.x;p.oy=p.y;p.x+=vx+ax*dt*dt;p.y+=vy+ay*dt*dt}
  function step(dt){
    time+=dt;
    const seg=(W+28)*1.007/(N-1);
    main.forEach((p,i)=>{if(i&&i<N-1)move(p,0,620+230*Math.sin(time*1.7-i*.42)+120*Math.sin(time*2.9+i*.23),dt,.985)});
    tails.forEach((t,s)=>t.forEach((p,i)=>{if(i)move(p,(s?1:-1)*(640-i*34)+170*Math.sin(time*1.35+i*.33+s*1.1),900,dt,.982)}));
    for(let k=0;k<14;k++){
      for(let i=0;i<N-1;i++)link(main[i],main[i+1],seg,i?i===M?.25:1:0,i+1<N-1?i+1===M?.25:1:0);
      for(const t of tails){t[0].x=main[M].x;t[0].y=main[M].y+4;for(let i=0;i<T-1;i++)link(t[i],t[i+1],10.5,i?1:0,1)}
    }
    if(sweep<1)sweep=Math.min(1,sweep+dt/1.5);
    tight*=.93;
    for(const e of embers){e.y-=e.v*dt;e.x+=Math.sin(time*.7+e.p)*9*dt;if(e.y<-6)Object.assign(e,ember(false))}
  }
  const tint=k=>k<=sweep*1.05?color:from;
  // Haluskan titik supaya lipatan kain nampak licin, bukan berpetak.
  function smooth(p,m){
    const out=[],n=p.length;
    for(let i=0;i<n-1;i++){const a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(n-1,i+2)];
      for(let j=0;j<m;j++){const t=j/m,t2=t*t,t3=t2*t,f=k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t2+(3*b[k]-a[k]-3*c[k]+d[k])*t3);out.push({x:f('x'),y:f('y')})}}
    out.push(p[n-1]);return out;
  }
  function ribbon(raw,half,off,cAt,cut){
    const m=5,pts=smooth(raw,m),n=pts.length,L=[],R=[];
    for(let i=0;i<n;i++){
      const a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)],d=Math.hypot(b.x-a.x,b.y-a.y)||1,w=half(i/m),nx=-(b.y-a.y)/d*w,ny=(b.x-a.x)/d*w;
      L.push([pts[i].x+nx,pts[i].y+ny]);R.push([pts[i].x-nx,pts[i].y-ny]);
    }
    if(cut){const a=pts[n-2],b=pts[n-1];L[n-1][0]+=(b.x-a.x)*2.6;L[n-1][1]+=(b.y-a.y)*2.6}
    for(let i=0;i<n-1;i++){
      const u=i/m,ci=cAt(u),slope=(pts[i+1].y-pts[i].y)*m/12,k=.88+.1*Math.sin(u*.5-time*1.4+off)+.05*Math.sin(u*1.13+time*.8+off)-slope*.12;
      x.fillStyle=x.strokeStyle=shade(RGB[ci],ci===5?k*1.25:k);x.lineWidth=.8;
      x.beginPath();x.moveTo(...L[i]);x.lineTo(...L[i+1]);x.lineTo(...R[i+1]);x.lineTo(...R[i]);x.closePath();x.fill();x.stroke();
    }
    const line=(k,c,w)=>{x.strokeStyle=c;x.lineWidth=w;x.beginPath();for(let i=0;i<n;i++){const px=L[i][0]*(1-k)+R[i][0]*k,py=L[i][1]*(1-k)+R[i][1]*k;i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()};
    const dark=color===5;
    for(const k of[.16,.39,.61,.84])line(k,dark?'rgba(255,255,255,.12)':'rgba(20,10,20,.13)',.9);
    line(cut?0:1,dark?'rgba(255,170,175,.6)':'rgba(255,255,255,.5)',1.2);line(cut?1:0,dark?'rgba(255,170,175,.3)':'rgba(0,0,0,.35)',1.2);
  }
  function draw(){
    x.setTransform(dpr,0,0,dpr,0,0);if(sweep<1&&bgFrom){x.drawImage(bgFrom,0,0,W,H);x.globalAlpha=sweep}
    x.drawImage(bg,0,0,W,H);x.globalAlpha=1;const dust=SKY[color].dust;
    for(const e of embers){x.globalAlpha=e.a*Math.min(1,(H-50-e.y)/70);x.fillStyle=e.s>1.6?dust[0]:dust[1];x.beginPath();x.arc(e.x,e.y,e.s,0,TAU);x.fill()}
    x.globalAlpha=1;
    x.save();x.shadowColor='rgba(5,4,10,.6)';x.shadowBlur=14*dpr;x.shadowOffsetY=9*dpr;x.lineJoin='round';x.strokeStyle='rgba(12,8,14,.9)';
    x.lineWidth=26;x.beginPath();main.forEach((p,i)=>i?x.lineTo(p.x,p.y):x.moveTo(p.x,p.y));x.stroke();
    x.lineWidth=20;for(const t of tails){x.beginPath();t.forEach((p,i)=>i?x.lineTo(p.x,p.y):x.moveTo(p.x,p.y));x.stroke()}
    x.restore();
    tails.forEach((t,s)=>ribbon(t,i=>11+i*.35,s*2+1,()=>tint(.02),true));
    ribbon(main,()=>15,0,i=>tint(Math.abs(i-M)/M));
    const k=main[M],a=main[M-1],b=main[M+1],c=RGB[tint(0)],s=1-tight*.16;
    x.save();x.translate(k.x,k.y+2);x.rotate(Math.atan2(b.y-a.y,b.x-a.x));x.scale(s,2-s);
    const g=x.createLinearGradient(0,-21,0,23);g.addColorStop(0,shade(c,color===5?1.22:1.12));g.addColorStop(.55,shade(c,.94));g.addColorStop(1,shade(c,.62));
    x.fillStyle=g;x.strokeStyle=color===5?'rgba(255,170,175,.6)':'rgba(0,0,0,.45)';x.lineWidth=1.2;
    x.beginPath();x.moveTo(-23,-17);x.quadraticCurveTo(0,-25,23,-16);x.quadraticCurveTo(27,2,19,19);x.quadraticCurveTo(0,25,-19,19);x.quadraticCurveTo(-27,2,-23,-17);x.fill();x.stroke();
    x.strokeStyle=color===5?'rgba(255,255,255,.2)':'rgba(0,0,0,.2)';for(const d of[-8,0,8]){x.beginPath();x.moveTo(-20,d-2);x.quadraticCurveTo(0,d-8,20,d);x.stroke()}
    x.restore();
  }
  // lapisan percikan di atas semua benda
  function sizeOverlay(){ov.width=innerWidth*dpr;ov.height=innerHeight*dpr}
  function showOverlay(){sizeOverlay();try{if(ov.matches(':popover-open'))ov.hidePopover();ov.showPopover()}catch(e){ov.style.display='block'}}
  function hideOverlay(){try{ov.hidePopover()}catch(e){ov.style.display='none'}}
  function knot(){const r=cv.getBoundingClientRect(),k=main[M];return{x:r.left+k.x,y:r.top+k.y}}
  function burst(px,py,n,pow,cols){for(let i=0;i<n;i++){const a=Math.random()*TAU,v=pow*(.25+Math.random()*.75);sparks.push({x:px,y:py,vx:Math.cos(a)*v,vy:Math.sin(a)*v-pow*.18,t:0,l:.5+Math.random()*.7,s:1+Math.random()*1.8,c:cols[i%cols.length]})}}
  function drawOverlay(dt){
    o.setTransform(dpr,0,0,dpr,0,0);o.clearRect(0,0,innerWidth,innerHeight);o.lineCap='round';
    for(const p of sparks){
      p.t+=dt;if(p.t<0)continue;const px=p.x,py=p.y;
      if(p.to){
        const k=Math.min(1,p.t/p.l),e=k*k*(3-2*k),u=1-e,t=knot();p.x=u*u*p.sx+2*u*e*p.mx+e*e*t.x;p.y=u*u*p.sy+2*u*e*p.my+e*e*t.y;
      }else{p.vx*=1-1.9*dt;p.vy=p.vy*(1-1.4*dt)+430*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}
      o.globalAlpha=p.to?.95:Math.max(0,1-p.t/p.l);o.strokeStyle=p.c;o.lineWidth=p.s;o.beginPath();o.moveTo(px-(p.x-px)*.8,py-(p.y-py)*.8);o.lineTo(p.x,p.y);o.stroke();
    }
    for(const r of rings){r.t+=dt;if(r.t<0)continue;const k=Math.min(1,r.t/r.l),t=r.k?knot():r;o.globalAlpha=(1-k)*.85;o.strokeStyle=r.c;o.lineWidth=5*(1-k)+.6;o.beginPath();o.arc(t.x,t.y,r.r*(1-(1-k)**3),0,TAU);o.stroke()}
    for(const p of texts){p.t+=dt;if(p.t<0)continue;const k=Math.min(1,p.t/p.l),t=knot();o.globalAlpha=Math.min(1,k*8,(1-k)*3);o.font='700 26px ui-monospace,"Roboto Mono",Menlo,monospace';o.textAlign='center';o.lineWidth=5;o.strokeStyle='#0B0F17';o.fillStyle='#fff';o.strokeText(p.s,t.x,t.y-44-k*46);o.fillText(p.s,t.x,t.y-44-k*46)}
    o.globalAlpha=1;sparks=sparks.filter(p=>p.t<p.l);rings=rings.filter(p=>p.t<p.l);texts=texts.filter(p=>p.t<p.l);
    if(!busy())hideOverlay();
  }
  const busy=()=>sparks.length+rings.length+texts.length>0;
  function kick(vy,vx=0){main.forEach((p,i)=>{if(i&&i<N-1){const f=Math.exp(-(((i-M)/9)**2));p.oy-=vy*f;p.ox-=vx*f}});for(const t of tails)t.forEach((p,i)=>{p.oy-=vy*.35;p.ox-=(t===tails[0]?-1:1)*Math.abs(vy)*i*.05})}
  function loop(now){
    raf=0;const dt=Math.min(.05,(now-last)/1000||.016);last=now;
    if(visible){acc+=dt;let n=0;while(acc>=1/60&&n++<4){step(1/60);acc-=1/60}if(n>4)acc=0;if(n)draw()}
    if(busy())drawOverlay(dt);
    run();
  }
  function run(){if(!raf&&!document.hidden&&!calm()&&(visible||busy()))raf=requestAnimationFrame(loop)}
  function resize(){
    const w=cv.clientWidth,d=Math.min(2,devicePixelRatio||1);if(!w||w===W&&d===dpr)return;
    W=w;dpr=d;cv.width=W*dpr;cv.height=H*dpr;bg=paintSky(color);bgFrom=null;build();draw();
  }
  const vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
  return{
    init(a,b){
      cv=a;x=cv.getContext('2d');ov=b;o=ov.getContext('2d');resize();
      addEventListener('resize',()=>{resize();if(busy())sizeOverlay();run()});
      new IntersectionObserver(e=>{visible=e[0].isIntersecting;last=performance.now();run()}).observe(cv);
      document.addEventListener('visibilitychange',()=>{last=performance.now();run()});
      let px=null;const at=e=>{const r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
      const drag=e=>{const p=at(e);if(px)for(const q of[...main.slice(1,-1),...tails[0].slice(1),...tails[1].slice(1)]){const f=Math.exp(-((q.x-p.x)**2+(q.y-p.y)**2)/1800)*.3;q.ox-=Math.max(-22,Math.min(22,p.x-px.x))*f;q.oy-=Math.max(-22,Math.min(22,p.y-px.y))*f}px=p};
      cv.addEventListener('pointerdown',e=>{px=at(e);const p=px;for(const q of[...main.slice(1,-1),...tails[0].slice(1),...tails[1].slice(1)])q.oy-=5*Math.exp(-((q.x-p.x)**2+(q.y-p.y)**2)/2200)});
      cv.addEventListener('pointermove',drag);for(const n of['pointerup','pointercancel','pointerleave'])cv.addEventListener(n,()=>px=null);
      let sy=scrollY;addEventListener('scroll',()=>{const d=Math.max(-14,Math.min(14,scrollY-sy));sy=scrollY;for(const t of tails)t.forEach((p,i)=>{p.oy+=d*.03*i})},{passive:true});
      run();
    },
    belt(i){if(i===color&&sweep===1)return;color=from=i;sweep=1;if(W){bg=paintSky(i);draw()}},
    tick(p,hue='#FF3B4E'){
      if(calm())return;showOverlay();const t=knot();vib(12);
      burst(p.x,p.y,16,230,[hue,'#FFFFFF']);
      for(let i=0;i<20;i++)sparks.push({to:1,x:p.x,y:p.y,sx:p.x,sy:p.y,mx:(p.x+t.x)/2+(Math.random()-.5)*230,my:(p.y+t.y)/2+(Math.random()-.5)*110,t:-i*.012,l:.62,s:1.4+Math.random()*1.6,c:i%3?hue:'#FFFFFF'});
      rings.push({x:p.x,y:p.y,t:0,l:.45,r:62,c:hue});setTimeout(()=>{kick(-1.6);tight=.7;run()},640);run();
    },
    complete(label='+1'){
      if(calm())return;
      setTimeout(()=>{showOverlay();const t=knot();vib([20,40,45]);kick(-3.2);tight=1.5;burst(t.x,t.y,95,520,['#FF3B4E','#FFFFFF','#FF8A96']);
        rings.push({k:1,t:0,l:.8,r:210,c:'#FF3B4E'},{k:1,t:-.12,l:.9,r:290,c:'#FFD5D8'});texts.push({s:label,t:-.05,l:1.6});run()},680);
    },
    dye(i,done){
      if(calm()){color=from=i;sweep=1;if(W){bg=paintSky(i);draw()}done();return}
      setTimeout(()=>{showOverlay();const t=knot();from=color;color=i;sweep=0;bgFrom=bg;bg=paintSky(i);vib([30,50,30,50,90]);kick(-3.6);tight=2;const c=i===5?'#C9CEDA':COLORS[i];
        burst(t.x,t.y,150,640,[c,'#FFFFFF',c,'#FF3B4E']);rings.push({k:1,t:0,l:1,r:260,c},{k:1,t:-.2,l:1.1,r:360,c:'#FFFFFF'});run();setTimeout(done,1750)},900);
    },
    party(){if(calm())return;showOverlay();burst(innerWidth/2,innerHeight*.42,120,620,[color===5?'#C9CEDA':COLORS[color],'#FFFFFF','#FF3B4E']);run()}
  };
})();
