'use strict';
// Tali dikira semula daripada rekod harian, jadi batal tanda sentiasa betul.
const NT=(()=>{
  const BELTS=['Putih','Kuning','Hijau','Biru','Merah','Hitam'],NEED=[7,14,21,28,30],PASS=5,WINDOW=7;
  const p=n=>String(n).padStart(2,'0');
  const day=d=>d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate());
  const addDays=(s,n)=>new Date(Date.parse(s+'T00:00:00Z')+n*864e5).toISOString().slice(0,10);
  const valid=s=>/^\d{4}-\d\d-\d\d$/.test(s)&&!isNaN(Date.parse(s+'T00:00:00Z'))&&addDays(s,0)===s;
  function status(log,today){
    const days=Object.keys(log).filter(d=>log[d]&&d<=today).sort(),total=days.length;
    let belt=0,i=0,failed=false;
    while(belt<5){
      const left=days.length-i;
      if(left<NEED[belt])return{belt,phase:'train',count:left,need:NEED[belt],total};
      i+=NEED[belt];failed=false;
      for(;;){
        if(i>=days.length)return{belt,phase:'grading',count:0,start:null,failed,total};
        // Ujian bermula pada tanda siap pertama selepas latihan cukup.
        const start=days[i],end=addDays(start,WINDOW-1);let count=0;
        while(i<days.length&&days[i]<=end){count++;i++}
        const over=today>end||(today===end&&!!log[end]);
        if(!over)return{belt,phase:'grading',count,start,failed,total};
        if(count>=PASS){belt++;break}
        failed=true;
      }
    }
    return{belt:5,phase:'black',count:0,total};
  }
  function parse(text){
    const o=JSON.parse(text);
    if(!o||o.v!==1||!Array.isArray(o.habits)||o.habits.length>1000)throw Error('format');
    const ids=new Set();let active=0;
    const habits=o.habits.map(h=>{
      if(!h||typeof h.id!=='string'||ids.has(h.id)||typeof h.name!=='string'||!h.name.trim()||!h.log||typeof h.log!=='object'||Array.isArray(h.log))throw Error('habit');
      ids.add(h.id);const log={};
      for(const d of Object.keys(h.log)){if(!valid(d))throw Error('tarikh');if(h.log[d])log[d]=1}
      if(!h.archived&&++active>3)throw Error('aktif');
      return{id:h.id,name:h.name.slice(0,60),log,archived:!!h.archived,seen:Number.isInteger(h.seen)&&h.seen>=0&&h.seen<=5?h.seen:0};
    });
    return{v:1,habits,backupAt:typeof o.backupAt==='string'&&valid(o.backupAt)?o.backupAt:null};
  }
  return{BELTS,NEED,day,addDays,status,parse};
})();
if(typeof module!=='undefined')module.exports=NT;
