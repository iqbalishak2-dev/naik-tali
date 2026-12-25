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
// Versi 1: sasaran mingguan
const G=n=>[{from:'2000-01-01',n}];
l=g([7,9,11]);A.equal(NT.status(l,a(D0,14),G(3)).belt,1);A.equal(NT.status(l,a(D0,14),G(7)).belt,0);
A.deepEqual(NT.status(l,a(D0,14),G(3)).ups,[a(D0,13)]);
const later=NT.setGoal(G(7),3,a(D0,20));A.equal(NT.status(l,a(D0,20),later).belt,0);   // tidak ubah sejarah
const up=NT.setGoal(G(3),7,a(D0,20));A.equal(NT.status(l,a(D0,20),up).belt,1);
A.equal(NT.setGoal(later,5,a(D0,20)).length,2);A.equal(NT.goalAt(later,a(D0,19)),7);
A.equal(NT.weekStart('2026-12-27'),'2026-12-21');A.equal(NT.weekStart('2026-12-21'),'2026-12-21');
// peringatan backup
const S=(log,backupAt,snooze)=>({habits:[{log}],backupAt,snooze});
A.equal(NT.backupDue(S({'2026-12-26':1,'2026-12-27':1},null),'2026-12-27'),false);
l={'2026-12-26':1,'2026-12-27':1,'2026-12-28':1};
A.equal(NT.backupDue(S(l,null),'2026-12-28'),true);A.equal(NT.backupDue(S(l,null,'2026-12-28'),'2026-12-28'),false);A.equal(NT.backupDue(S(l,null,'2026-12-28'),'2026-12-29'),true);
A.equal(NT.backupDue(S(l,'2026-12-26'),'2027-01-01'),false);A.equal(NT.backupDue(S(l,'2026-12-26'),'2027-01-02'),true);
// data MVP lama
const old=NT.parse('{"v":1,"habits":[{"id":"a","name":"x","log":{"2026-12-26":1},"archived":false,"seen":0}],"backupAt":null}');
A.equal(NT.goalAt(old.habits[0].goals,'2026-12-26'),7);A.equal(old.habits[0].log['2026-12-26'],1);A.deepEqual(NT.parse(JSON.stringify(old)),old);
A.throws(()=>NT.parse('{"v":1,"habits":[{"id":"a","name":"x","log":{},"goals":[{"from":"2026-12-26","n":9}]}]}'));
A.equal(NT.eta({},D0,G(7)),a(D0,13));A.equal(NT.eta({[D0]:1},D0,G(7)),a(D0,13));A.equal(NT.eta({},D0,G(3)),null);
l=g([7,8,9,10,11]);A.equal(NT.eta(l,a(D0,12),G(7)),a(D0,13));
A.deepEqual(old.habits[0].notes,{});
const N=n=>JSON.stringify({v:1,habits:[{id:'a',name:'x',log:{},notes:n}]});
A.equal(NT.parse(N({'2026-12-26':'bab 3'})).habits[0].notes['2026-12-26'],'bab 3');
for(const n of[[],{x:'a'},{'2026-12-26':3}])A.throws(()=>NT.parse(N(n)));
// beberapa kali sehari
A.equal(old.habits[0].times,1);
let H={times:3,log:{},parts:{}};
NT.toggleSlot(H,D0,1);NT.toggleSlot(H,D0,2);A.equal(NT.bits(NT.slots(H,D0)),2);A.ok(!H.log[D0]);
NT.toggleSlot(H,D0,0);A.ok(H.log[D0]);NT.toggleSlot(H,D0,1);A.ok(!H.log[D0]);A.equal(NT.slots(H,D0),5);
NT.setTimes(H,2,D0);A.ok(H.log[D0]);A.equal(NT.slots(H,D0),3);
H={times:1,log:{[D0]:1},parts:{}};NT.setTimes(H,3,D0);A.ok(H.log[D0]);A.equal(NT.slots(H,D0),7);
NT.toggleSlot(H,D0,2);A.equal(NT.slots(H,D0),3);A.ok(!H.log[D0]);
NT.toggleSlot(H,D0,0);NT.toggleSlot(H,D0,1);A.deepEqual(H.parts,{});
for(const n of[0,6,'3'])A.throws(()=>NT.parse(JSON.stringify({v:1,habits:[{id:'a',name:'x',log:{},times:n}]})));
// satu tali: hari lengkap
const mk=(log,o={})=>({log,goals:G(7),spans:[{from:D0,to:null}],times:1,parts:{},...o}),X={[D0]:1};
const I=(...h)=>NT.dayInfo(h,D0);
A.deepEqual(I(),{n:0,done:0,need:0,ok:false});
A.ok(I(mk(X)).ok);A.ok(!I(mk(X),mk({})).ok);A.ok(I(mk(X),mk(X),mk({})).ok);A.ok(!I(mk(X),mk({}),mk({})).ok);
A.deepEqual(I(mk(X),mk(X),mk(X),mk(X),mk({}),mk({})),{n:6,done:4,need:5,ok:false});
A.ok(I(mk(X),mk({},{goals:G(3)})).ok);A.ok(!I(mk({}),mk(X,{goals:G(3)})).ok);   // mingguan tidak menghalang, tidak ganti
A.ok(I(mk({},{goals:G(3)}),mk(X,{goals:G(2)})).ok);                               // semua mingguan: satu cukup
let hs=[mk(X)];A.equal(NT.startDay(hs,D0),a(D0,1));hs.push(mk({},{spans:[{from:NT.startDay(hs,D0),to:null}]}));
A.ok(NT.dayInfo(hs,D0).ok);A.ok(!NT.dayInfo(hs,a(D0,1)).ok);                      // tambah habit tidak rosakkan hari ini
hs=[mk({[D0]:1,[a(D0,1)]:1}),mk({})];A.deepEqual(NT.days(hs),{});
NT.archive(hs[1],a(D0,1));A.deepEqual(NT.days(hs),{[a(D0,1)]:1});                 // arkib tidak ubah hari lepas
NT.restore(hs[1],hs,a(D0,1));A.equal(hs[1].spans.length,2);A.equal(hs[1].spans[1].from,a(D0,2));
let full={};for(let i=0;i<135;i++)full[a(D0,i)]=1;
A.equal(NT.status(NT.days([mk(full),mk(full),mk({})]),a(D0,134)).belt,5);
A.equal(old.seen,null);A.deepEqual(old.habits[0].spans,[{from:'2026-12-26',to:null}]);
A.equal(old.habits[0].color,0);A.throws(()=>NT.parse('{"v":1,"habits":[{"id":"a","name":"x","log":{},"color":9}]}'));
console.log('logik lulus');
