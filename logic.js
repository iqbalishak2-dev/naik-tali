'use strict';
// Tali dikira semula daripada rekod harian, jadi batal tanda sentiasa betul.
const NT=(()=>{
  const BELTS=['Putih','Kuning','Hijau','Biru','Merah','Hitam'],NEED=[7,14,21,28,30],PASS=5,WINDOW=7;
  const p=n=>String(n).padStart(2,'0');
  const day=d=>d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate());
  const addDays=(s,n)=>new Date(Date.parse(s+'T00:00:00Z')+n*864e5).toISOString().slice(0,10);
  const valid=s=>/^\d{4}-\d\d-\d\d$/.test(s)&&!isNaN(Date.parse(s+'T00:00:00Z'))&&addDays(s,0)===s;
  // Sasaran disimpan bersama tarikh mula, jadi ubah sasaran tidak mengubah grading yang lepas.
  function goalAt(goals,d){
    let n=goals&&goals.length?goals[0].n:7;
    for(const g of goals||[])if(g.from<=d)n=g.n;
    return n;
  }
  function setGoal(goals,n,today){
    if(goalAt(goals,today)===n)return goals;
    return[...goals.filter(g=>g.from<today),{from:today,n}];
  }
  const passFor=n=>Math.min(n,PASS);
  function weekStart(d){return addDays(d,-((new Date(d+'T00:00:00Z').getUTCDay()+6)%7))}
  function weekCount(log,today){let c=0;for(let d=weekStart(today);d<=today;d=addDays(d,1))if(log[d])c++;return c}
  // log[d] = hari itu cukup. parts[d] = petak yang sudah ditekan (bit 0 = petak pertama).
  const bits=m=>{let c=0;for(;m;m>>=1)c+=m&1;return c};
  const slots=(h,d)=>h.log[d]?(1<<h.times)-1:h.parts[d]||0;
  function toggleSlot(h,d,i){
    const m=slots(h,d)^(1<<i);
    if(m)h.parts[d]=m;else delete h.parts[d];
    if(bits(m)===h.times)h.log[d]=1;else delete h.log[d];
  }
  // Hari yang sudah siap kekal siap walaupun bilangan sehari diubah.
  function setTimes(h,n,today){
    if(h.times===n)return;
    h.times=n;
    if(h.log[today]){delete h.parts[today];return}
    const c=Math.min(bits(h.parts[today]||0),n);
    if(c)h.parts[today]=(1<<c)-1;
    if(c===n)h.log[today]=1;
  }
  // Satu tali untuk semua habit: kira "hari lengkap".
  // spans = tempoh habit aktif, jadi tambah atau arkib habit tidak mengubah hari yang lepas.
  const inSpan=(h,d)=>h.spans.some(s=>s.from<=d&&(!s.to||d<s.to));
  function dayInfo(habits,d){
    const daily=habits.filter(h=>goalAt(h.goals,d)===7&&(inSpan(h,d)||h.log[d]));
    const pool=daily.length?daily:habits.filter(h=>inSpan(h,d)||h.log[d]);
    const n=pool.length,done=pool.filter(h=>h.log[d]).length;
    const need=!n?0:!daily.length?1:n>=3?n-1:n;
    return{n,done,need,ok:n>0&&done>=need};
  }
  function days(habits){
    const out={};
    for(const h of habits)for(const d of Object.keys(h.log))if(!(d in out)&&dayInfo(habits,d).ok)out[d]=1;
    return out;
  }
  // Jika hari ini sudah lengkap, habit baru mula dikira esok.
  const startDay=(habits,today)=>dayInfo(habits,today).ok?addDays(today,1):today;
  function archive(h,today){
    h.archived=true;
    h.spans=h.spans.map(s=>s.to?s:{from:s.from,to:today}).filter(s=>s.from<s.to);
  }
  function restore(h,habits,today){const from=startDay(habits,today);h.archived=false;h.spans.push({from,to:null})}
  function backupDue(state,today){
    if(state.snooze&&state.snooze>=today)return false;
    if(state.backupAt)return state.habits.some(h=>Object.keys(h.log).some(d=>d>=state.backupAt))&&addDays(state.backupAt,7)<=today;
    return new Set(state.habits.flatMap(h=>Object.keys(h.log))).size>=3;
  }
  // Tarikh paling awal naik tali jika siap setiap hari mulai hari ini.
  function eta(log,today,goals){
    const l={...log},now=status(log,today,goals);
    if(now.phase==='black'||goalAt(goals,today)!==7)return null;
    for(let d=today,i=0;i<90;i++,d=addDays(d,1)){l[d]=1;if(status(l,d,goals).belt>now.belt)return d}
    return null;
  }
  function status(log,today,goals){
    const days=Object.keys(log).filter(d=>log[d]&&d<=today).sort(),total=days.length;
    let belt=0,i=0,failed=false;const ups=[];
    while(belt<5){
      const left=days.length-i;
      if(left<NEED[belt])return{belt,phase:'train',count:left,need:NEED[belt],total,ups};
      i+=NEED[belt];failed=false;
      for(;;){
        if(i>=days.length)return{belt,phase:'grading',count:0,start:null,failed,total,ups,pass:passFor(goalAt(goals,today))};
        // Ujian bermula pada tanda siap pertama selepas latihan cukup.
        const start=days[i],end=addDays(start,WINDOW-1),pass=passFor(goalAt(goals,start));let count=0;
        while(i<days.length&&days[i]<=end){count++;i++}
        const over=today>end||(today===end&&!!log[end]);
        if(!over)return{belt,phase:'grading',count,start,failed,total,ups,pass};
        if(count>=pass){belt++;ups.push(end);break}
        failed=true;
      }
    }
    return{belt:5,phase:'black',count:0,total,ups};
  }
  function parse(text){
    const o=JSON.parse(text);
    if(!o||o.v!==1||!Array.isArray(o.habits)||o.habits.length>1000)throw Error('format');
    const ids=new Set();let active=0;
    const habits=o.habits.map((h,at)=>{
      if(!h||typeof h.id!=='string'||ids.has(h.id)||typeof h.name!=='string'||!h.name.trim()||!h.log||typeof h.log!=='object'||Array.isArray(h.log))throw Error('habit');
      ids.add(h.id);const log={};
      for(const d of Object.keys(h.log)){if(!valid(d))throw Error('tarikh');if(h.log[d])log[d]=1}
      if(!h.archived&&++active>6)throw Error('aktif');
      const goals=h.goals===undefined?[{from:'2000-01-01',n:7}]:h.goals;
      if(!Array.isArray(goals)||!goals.length||goals.some((g,k)=>!g||!valid(g.from)||!Number.isInteger(g.n)||g.n<1||g.n>7||(k&&g.from<=goals[k-1].from)))throw Error('sasaran');
      const notes={};
      if(h.notes!==undefined){
        if(!h.notes||typeof h.notes!=='object'||Array.isArray(h.notes))throw Error('nota');
        for(const d of Object.keys(h.notes)){
          if(!valid(d)||typeof h.notes[d]!=='string')throw Error('nota');
          if(h.notes[d].trim())notes[d]=h.notes[d].slice(0,200);
        }
      }
      const times=h.times===undefined?1:h.times,parts={};
      if(!Number.isInteger(times)||times<1||times>5)throw Error('kali');
      if(h.parts!==undefined){
        if(!h.parts||typeof h.parts!=='object'||Array.isArray(h.parts))throw Error('petak');
        for(const d of Object.keys(h.parts)){
          if(!valid(d)||!Number.isInteger(h.parts[d])||h.parts[d]<1||h.parts[d]>31)throw Error('petak');
          parts[d]=h.parts[d];
        }
      }
      let spans=h.spans;
      if(spans===undefined){
        const ds=Object.keys(log).sort();
        spans=h.archived?(ds.length?[{from:ds[0],to:addDays(ds[ds.length-1],1)}]:[]):[{from:ds[0]||day(new Date()),to:null}];
      }
      if(!Array.isArray(spans)||spans.some(s=>!s||!valid(s.from)||(s.to!==null&&!valid(s.to))))throw Error('tempoh');
      const color=h.color===undefined?at%8:h.color;
      if(!Number.isInteger(color)||color<0||color>7)throw Error('warna');
      return{color,spans:spans.map(s=>({from:s.from,to:s.to})),times,parts,notes,goals:goals.map(g=>({from:g.from,n:g.n})),id:h.id,name:h.name.slice(0,60),log,archived:!!h.archived};
    });
    return{v:1,habits,seen:Number.isInteger(o.seen)&&o.seen>=0&&o.seen<=5?o.seen:null,backupAt:typeof o.backupAt==='string'&&valid(o.backupAt)?o.backupAt:null,
      snooze:typeof o.snooze==='string'&&valid(o.snooze)?o.snooze:null,owner:typeof o.owner==='string'?o.owner.slice(0,40):''};
  }
  return{BELTS,NEED,day,addDays,goalAt,setGoal,weekStart,weekCount,dayInfo,days,startDay,archive,restore,bits,slots,toggleSlot,setTimes,backupDue,eta,status,parse};
})();
if(typeof module!=='undefined')module.exports=NT;
