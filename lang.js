'use strict';
// Teks asal ialah Bahasa Melayu. EN memetakan setiap teks kepada Inggeris; {} ialah nilai yang berubah.
const LANG=(()=>{
  const KEY='naik-tali-bahasa',s=(n,w)=>n+' '+w+(+n===1?'':'s');
  const EN={
    'Tambah habit':'Add habit','Masa untuk backup':'Time to back up','Ingatkan esok':'Remind me tomorrow','Simpan backup':'Save backup','Ringkasan hari ini':'Today’s summary','Tali saya':'My belt',
    'Cadangan habit':'Habit ideas','Tekan satu untuk tambah. Nama dan sasaran boleh diubah.':'Tap one to add it. You can change the name and goal.','Arkib':'Archive','Backup':'Backup','Pulihkan':'Restore','Bahasa':'Language',
    'Nama habit':'Habit name','Contoh: baca 1 muka surat':'Example: read 1 page','Sasaran':'Goal','Setiap hari':'Every day',
    '6 kali seminggu':'6 times a week','5 kali seminggu':'5 times a week','4 kali seminggu':'4 times a week','3 kali seminggu':'3 times a week','2 kali seminggu':'2 times a week','1 kali seminggu':'Once a week',
    'Berapa kali sehari':'Times per day','1 kali':'Once','2 kali (pagi, malam)':'Twice (morning, night)','3 kali (pagi, petang, malam)':'3 times (morning, evening, night)','4 kali':'4 times','5 kali':'5 times',
    'Warna':'Colour','Batal':'Cancel','Simpan':'Save','Arkibkan habit':'Archive habit','Tutup':'Close',
    'Muat turun fail, atau salin teks dan simpan di tempat lain seperti WhatsApp sendiri.':'Download the file, or copy the text and keep it somewhere else, such as a WhatsApp chat with yourself.','Muat turun fail':'Download file','Salin teks':'Copy text',
    'Pulihkan backup':'Restore backup','Pilih fail backup':'Choose backup file','Atau tampal teks backup':'Or paste the backup text','Ganti data sekarang':'Replace data now',
    'Contoh: baca bab 3':'Example: read chapter 3','Simpan nota':'Save note','Bulan sebelumnya':'Previous month','Bulan seterusnya':'Next month',
    'Sijil naik tali':'Belt certificate','Nama pada sijil (pilihan)':'Name on certificate (optional)','Simpan gambar':'Save image','Lihat sijil':'View certificate','Teruskan':'Continue',
    'Oren':'Orange','Biru':'Blue','Hijau':'Green','Ungu':'Purple','Kuning':'Yellow','Merah jambu':'Pink','Firus':'Turquoise','Hijau muda':'Light green','Putih':'White','Merah':'Red','Hitam':'Black',
    'Storan disekat. Data tidak akan disimpan.':'Storage is blocked. Your data will not be saved.','Data lama tidak dapat dibaca. Pulihkan daripada backup.':'Your old data could not be read. Restore it from a backup.','Gagal simpan. Buat backup sekarang.':'Could not save. Make a backup now.',
    'Baca 1 muka surat':'Read 1 page','Regangan 5 minit':'Stretch for 5 minutes','Latih 1 Tul':'Practise 1 Tul','Minum air selepas bangun':'Drink water after waking up','Kemas katil':'Make the bed','Jalan kaki 15 minit':'Walk for 15 minutes','Tidur sebelum 11 malam':'Sleep before 11 pm',
    'setiap hari':'every day','{} kali seminggu':n=>+n===1?'once a week':n+' times a week','Pagi':'Morning','Petang':'Evening','Malam':'Night',
    'Tali {}':'{0} Belt','Tali {}, {} / {} hari':'{0} Belt, {1} / {2} days','Tali {}, ujian grading {} / {}':'{0} Belt, grading test {1} / {2}','Tali {}, {} hari':(b,n)=>b+' Belt, '+s(n,'day'),
    '{} hari lengkap':n=>s(n,'full day'),'Tali hitam dicapai. Teruskan rutin.':'Black belt reached. Keep the routine going.','{} / {} hari lengkap':'{0} / {1} full days',
    '{} hari lengkap lagi sebelum ujian grading ke tali {}.':(n,b)=>s(n,'more full day')+' before the grading test for '+b+' belt.','Ujian grading: {} / {} hari':'Grading test: {0} / {1} days',
    'Belum lulus, tali tidak turun. ':'Not passed yet, but you keep your belt. ','Ujian 7 hari bermula pada hari lengkap yang seterusnya.':'The 7-day test starts on your next full day.',
    'Cukup {} hari. Tali naik selepas ujian tamat.':n=>s(n,'day')+' done. Your belt goes up when the test ends.','Perlu {} hari lengkap sebelum hari ke-7 tamat.':'You need {0} full days before day 7 ends.','Paling awal naik tali: {}.':'Earliest promotion: {0}.',
    'Laluan tali':'Belt path','Sejarah tali':'Belt history','Hari lengkap':'Full days','Sijil':'Certificate','Minggu ini {} / {}':'This week {0} / {1}','Hari ini {} / {} kali':'Today {0} / {1} times','Kali {}':'Time {0}',
    'Tanda siap':'Mark done','Siap':'Done','Siap hari ini: ':'Done today: ','Tanda siap hari ini: ':'Mark done today: ','✓ Semalam':'✓ Yesterday','Semalam':'Yesterday','Batal siap semalam:':'Undo yesterday:','Tanda siap semalam:':'Mark done yesterday:',
    'Ubah nota':'Edit note','Nota':'Note','Tambah nota':'Add note','Sejarah':'History','Ubah':'Edit','Hari ini lengkap':'Today is a full day','habit siap hari ini':'habits done today','Habit mula dikira esok.':'Your habits start counting tomorrow.',
    'Tertinggal satu masih dikira.':'Missing one still counts.','Satu hari ditambah pada tali.':'One day added to your belt.','{} habit lagi untuk hari lengkap.':n=>s(n,'more habit')+' for a full day.','Is Se Ra Kh Ju Sa Ah':'Mo Tu We Th Fr Sa Su',
    '{}: hari lengkap':'{0}: full day','{}: {} daripada {} habit siap':'{0}: {1} of {2} habits done','Dari tali putih ke tali hitam':'From white belt to black belt',
    'Siapkan habit harian untuk dapat hari lengkap, kemudian lulus ujian grading. Paling cepat 135 hari.':'Finish your daily habits to earn full days, then pass the grading tests. It takes at least 135 days.',
    'hari {}':'day {0}','mula':'start','Tambah habit pertama':'Add your first habit','Penuh: 6 habit':'Full: 6 habits','Aktifkan':'Reactivate','Backup terakhir: {}. ':'Last backup: {0}. ','Belum ada backup. ':'No backup yet. ','Data hanya ada dalam peranti ini.':'Your data is only on this device.',
    'Backup terakhir sudah lebih seminggu.':'Your last backup is over a week old.','Belum pernah backup.':'You have never made a backup.','Kalau data dalam peranti ini terpadam, rekod tali akan hilang.':'If the data on this device is deleted, your belt record is lost.',
    'Naik ke tali {}':'Promoted to {0} Belt','Lulus ujian grading. Teruskan rutin harian.':'You passed the grading test. Keep up your daily routine.','Hari sudah bertukar. Cuba tanda semula.':'The day has changed. Please mark it again.','+1 hari':'+1 day',
    'Ubah habit':'Edit habit','Habit baru':'New habit','Dikira untuk hari lengkap.':'Counts towards a full day.','Tidak menghalang hari lengkap.':'Does not block a full day.','Tulis nama habit dahulu.':'Enter a habit name first.','Maksimum 6 habit aktif. Arkibkan satu dahulu.':'You can have up to 6 active habits. Archive one first.',
    'Hari ini sudah lengkap. Habit baru mula dikira esok.':'Today is already a full day. The new habit starts counting tomorrow.','Habit diarkibkan. Rekod masih disimpan.':'Habit archived. Its record is kept.','Nota {}':'Note for {0}','Nota disimpan.':'Note saved.','Nota dikosongkan.':'Note cleared.',
    ', siap':', done',', tertinggal':', missed',', ada nota':', has a note','{} hari siap':n=>s(n,'day')+' done',', {} hari tidak lengkap (garis putus-putus)':n=>', '+s(n,'day')+' not full (dashed)',', {} hari tertinggal (garis putus-putus)':n=>', '+s(n,'day')+' missed (dashed)',
    'Sijil Naik Tali':'Belt Certificate','lulus ujian grading melalui rutin':'passed the grading test with the routine','{}, {} hari lengkap':(d,n)=>d+', '+s(n,'full day'),'Sijil tali {}':'{0} Belt certificate','sijil-tali-{}':'{0}-belt-certificate',
    'Gambar gagal dibuat. Cuba sekali lagi.':'The image could not be made. Please try again.','Semak gambar dalam folder Downloads.':'Check your Downloads folder for the image.','Muat turun tiada di sini. Guna Salin teks.':'Downloads are not available here. Use Copy text.','Backup disimpan.':'Backup saved.','Fail tidak disimpan. Guna Salin teks.':'The file was not saved. Use Copy text.',
    'Semak fail dalam folder Downloads.':'Check your Downloads folder for the file.','Teks backup disalin.':'Backup text copied.','Tidak dapat salin. Guna muat turun fail.':'Could not copy. Use Download file.',
    'Backup ini ada {} habit. Data semasa ({} habit) akan diganti.':(a,b)=>'This backup has '+s(a,'habit')+'. Your current data ('+s(b,'habit')+') will be replaced.','Ini bukan backup Naik Tali yang sah.':'This is not a valid Naik Tali backup.','Fail terlalu besar.':'The file is too large.','Data dipulihkan.':'Data restored.'
  };
  let lang='ms';try{if(localStorage.getItem(KEY)==='en')lang='en'}catch(e){}
  const missing=new Set(),nodes=[];
  function get(key,args=[]){
    if(lang==='ms'){let i=0;return key.replace(/\{\}/g,()=>args[i++])}
    const v=EN[key];if(v===undefined){missing.add(key);let i=0;return key.replace(/\{\}/g,()=>args[i++])}
    return typeof v==='function'?v(...args):v.replace(/\{(\d)\}/g,(_,i)=>args[i]);
  }
  // Teks tetap dalam HTML dikumpul sekali, kemudian ditukar setiap kali bahasa berubah.
  function collect(root){
    const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    while(w.nextNode()){const n=w.currentNode,k=n.data.trim();if(k in EN&&!n.parentElement.closest('script,style'))nodes.push([k,v=>n.data=v])}
    root.querySelectorAll('[aria-label],[placeholder]').forEach(e=>{for(const a of['aria-label','placeholder']){const k=e.getAttribute(a);if(k in EN)nodes.push([k,v=>e.setAttribute(a,v)])}});
  }
  const apply=()=>{document.documentElement.lang=lang;for(const[k,f]of nodes)f(get(k))};
  return{EN,missing,collect,apply,get code(){return lang},get locale(){return lang==='en'?'en-GB':'ms-MY'},
    set(v){lang=v==='en'?'en':'ms';try{localStorage.setItem(KEY,lang)}catch(e){}apply()},
    t:k=>get(k),L:(p,...a)=>get(p.join('{}'),a)};
})();
const t=LANG.t,L=LANG.L;
