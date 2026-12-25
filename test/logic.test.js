const NT=require('../logic.js'),A=require('assert'),D0='2026-12-26',a=NT.addDays;
const run=(n,skip=()=>false,t=n-1)=>{const l={};for(let i=0;i<n;i++)if(!skip(i))l[a(D0,i)]=1;return NT.status(l,a(D0,t))};
A.equal(run(0).belt,0);A.equal(run(6).count,6);
A.equal(run(7).phase,'grading');A.equal(run(7).start,null);
A.equal(run(13).belt,0);A.equal(run(14).belt,1);
A.equal(run(134).belt,4);A.equal(run(135).belt,5);           // 135 hari
const g=ds=>{const l={};for(let i=0;i<7;i++)l[a(D0,i)]=1;ds.forEach(i=>l[a(D0,i)]=1);return l};
let l=g([7,8,9,10,11]);A.equal(NT.status(l,a(D0,13)).belt,0);A.equal(NT.status(l,a(D0,14)).belt,1); // 5/7
l=g([7,8,9,10]);let r=NT.status(l,a(D0,14));A.equal(r.belt,0);A.equal(r.failed,true);A.equal(r.start,null); // gagal
r=NT.status(l,a(D0,60));A.equal(r.belt,0);A.equal(r.phase,'grading');                                  // lama tinggal
l=g([7,8,9,10,20,21,22,23,24,25,26]);A.equal(NT.status(l,a(D0,26)).belt,1);                         // ulang lulus
l=g([7,8,9,10,11,12,13]);A.equal(NT.status(l,a(D0,13)).belt,1);delete l[a(D0,13)];A.equal(NT.status(l,a(D0,13)).belt,0); // batal
A.equal(run(20,i=>i%2==1).count,3);                           // hari tak berturut
A.equal(NT.addDays('2027-01-01',-1),'2026-12-31');A.equal(NT.addDays('2028-02-28',1),'2028-02-29');
for(const b of['x','{}','null','{"v":1,"habits":[{"id":"a","name":"","log":{}}]}','{"v":1,"habits":[{"id":"a","name":"x","log":{"2026-02-31":1}}]}'])A.throws(()=>NT.parse(b));
console.log('logik lulus');
