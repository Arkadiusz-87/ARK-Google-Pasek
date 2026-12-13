'use strict';
const ARKGoogle = (() => {
  // Identyfikator, polska etykieta, adres i przesunięcie w arkuszu ikon Google.
  const sheet = 'https://ssl.gstatic.com/gb/images/sprites/p_2x_43cb2b308bc5.png';
  const catalog = [
    ['gmail','Gmail','mail.google.com/mail/',2668],
    ['drive','Dysk','drive.google.com/',1682],
    ['gemini','Gemini','gemini.google.com/',58],
    ['notebook','NotebookLM','notebooklm.google.com/',2030],
    ['youtube','YouTube','www.youtube.com/',1044],
    ['calendar','Kalendarz','calendar.google.com/calendar',696],
    ['maps','Mapy','maps.google.com/',2784],
    ['docs','Dokumenty','docs.google.com/document/',2204],
    ['translate','Tłumacz','translate.google.com/',2378],
    ['keep','Keep','keep.google.com/',406],
    ['sheets','Arkusze','docs.google.com/spreadsheets/',1798],
    ['slides','Prezentacje','docs.google.com/presentation/',986],
    ['forms','Formularze','docs.google.com/forms/',2320],
    ['photos','Zdjęcia','photos.google.com/',1566],
    ['meet','Meet','meet.google.com/',1276],
    ['chat','Czat','chat.google.com/',1508],
    ['tasks','Lista zadań','tasks.google.com/tasks',2958],
    ['contacts','Kontakty','contacts.google.com/',2610],
    ['news','Wiadomości','news.google.com/',2842],
    ['music','YouTube Music','music.youtube.com/',3016],
    ['one','Google One','one.google.com/',1334],
    ['flow','Flow','flow.google.com/',2900],
    ['vids','Vids','docs.google.com/videos/',1218],
    ['analytics','Google Analytics','analytics.google.com/analytics/web/',1972],
    ['ads','Google Ads','ads.google.com/',1914],
    ['business','Profil Firmy','business.google.com/',1450],
    ['merchant','Merchant Center','merchants.google.com/',2552],
    ['classroom','Classroom','classroom.google.com/',2436],
    ['earth','Earth','earth.google.com/web/',0],
    ['travel','Podróże','www.google.com/travel/',522],
    ['finance','Finanse','www.google.com/finance',1392],
    ['books','Książki','books.google.com/',2146],
    ['arts','Sztuka i kultura','artsandculture.google.com/',464],
    ['play','Google Play','play.google.com/',348],
    ['saved','Zapisano','www.google.com/save',928],
    ['blogger','Blogger','www.blogger.com/',870],
    ['wallet','Portfel','wallet.google.com/',754],
    ['shopping','Zakupy','www.google.com/shopping',1160],
    ['store','Chrome Web Store','chromewebstore.google.com/',1740],
    ['passwords','Menedżer haseł','passwords.google.com/',1624]
  ].map(([id,name,path,y]) => ({id,name,url:'https://'+path,y}));
  const byId = new Map(catalog.map(app=>[app.id, app]));
  const defaults = {
    enabled:true, apps:['gmail','drive','gemini','notebook','youtube','calendar','maps','docs','translate','keep'],
    align:'center', size:36, width:86, gap:16, radius:26, labels:true,
    newTab:false, hideHeaderLinks:false, hideHeaderMenu:false, theme:'dark', wrap:false, dots:'center', dotsIcon:'google', menuMode:'strip', language:'pl', layout:'classic',
    classicSize:24, classicFont:11, classicSpace:0, classicGap:0,
    classicAlign:'center', underline:true
  };
  const ranges = {size:[24,64],width:[56,136],gap:[0,120],radius:[0,48],
    classicSize:[12,24],classicFont:[11,17],classicSpace:[0,24],classicGap:[0,120]};
  const choices = {dots:['native','start','center','end'],dotsIcon:['dots','google'],menuMode:['native','strip'],language:ARKLang.languages,layout:['tiles','classic'],
    classicAlign:['left','center','right'],align:['left','center','right'],theme:['dark','light','auto']};
  function normalize(value) {
    const raw = value && typeof value === 'object' ? value : {};
    const s = {...defaults, apps:defaults.apps.slice()};
    if (Array.isArray(raw.apps)) s.apps = [...new Set(raw.apps.filter(id=>byId.has(id)))];
    for (const [k,v] of Object.entries(defaults)) {
      if (typeof v==='boolean' && typeof raw[k]==='boolean') s[k]=raw[k];
    }
    for (const [k,allowed] of Object.entries(choices)) if (allowed.includes(raw[k])) s[k]=raw[k];
    // Profile zapisane przed dodaniem wyboru ikony zachowują dziewięć kropek.
    if (!Object.hasOwn(raw,'dotsIcon') && ['start','end','native'].includes(raw.dots)) s.dotsIcon='dots';
    for (const [k,[min,max]] of Object.entries(ranges)) {
      if (Number.isFinite(raw[k])) s[k]=Math.max(min, Math.min(max, Math.round(raw[k])));
    }
    return s;
  }
  // Widoki mają własne wyrównanie i odstęp. Położenie wynika ze stylu.
  function field(s, name) {
    if (s.layout!=='classic') return name;
    return ({align:'classicAlign',gap:'classicGap'})[name] || name;
  }
  const menuPosition=s=>s.menuMode==='strip' && s.dots==='native' ? 'center' : s.dots;
  const canAlign=s=>s.layout!=='classic' || menuPosition(s)!=='center';
  function move(ids, from, to) {
    const arr = ids.slice();
    if (from>=0 && to>=0 && from<arr.length && to<arr.length) arr.splice(to,0,arr.splice(from,1)[0]);
    return arr;
  }
  let loading;
  function loadSheet() {
    if (!loading) loading = new Promise(resolve=>{
      const img = new Image();
      img.onload = ()=>resolve(true);
      img.onerror = ()=>resolve(false);
      img.referrerPolicy = 'no-referrer';
      img.src = sheet;
    });
    return loading;
  }
  function icon(app) {
    const el = document.createElement('span');
    el.className='app-icon';
    el.setAttribute('aria-hidden','true');
    el.textContent = app.name.split(' ').map(w=>w[0]).join('').slice(0,2);
    el.style.backgroundSize='100% '+(100*3127/53)+'%';
    el.style.backgroundPosition='0 '+(100*app.y/(3127-53))+'%';
    loadSheet().then(ok=>{
      if (!ok) return;
      el.style.backgroundImage='url("'+sheet+'")';
      el.textContent='';
    });
    return el;
  }
  const key='arkGoogle2';
  return {catalog,byId,defaults,normalize,ranges,field,menuPosition,canAlign,move,icon,key};
})();
