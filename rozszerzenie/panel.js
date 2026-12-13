'use strict';
(async () => {
  const {catalog,byId,normalize,ranges,field,menuPosition,canAlign,move,icon,key}=ARKGoogle;
  const $=id=>document.getElementById(id);
  const el=(tag,cls,text)=>{
    const node=document.createElement(tag);
    if(cls) node.className=cls;
    if(text!==undefined) node.textContent=text;
    return node;
  };
  const status=(msg,err=false)=>{
    $('status').textContent=t(msg);
    $('status').classList.toggle('error',err);
  };
  let s, rev=0, dragId=null;
  const t=(key,args)=>ARKLang.pick(s?.language??'pl',key,args);
  try {
    s=normalize((await chrome.storage.local.get(key))[key]);
  } catch {
    status('Nie udało się odczytać ustawień.',true);
    return;
  }
  ARKLang.localize(document,s.language);
  function save(reload=false) {
    const n=++rev;
    status('Zapisywanie…');
    chrome.storage.local.set({[key]:normalize(s)}).then(()=>{
      if(n===rev){status('Zapisano lokalnie');if(reload)location.reload();}
    }).catch(()=>{if(n===rev) status('Błąd zapisu ustawień',true);});
  }
  $('language').value=s.language;
  $('language').onchange=()=>{s.language=$('language').value;save(true);};
  const tabs=['layout','apps','more'];
  for(const name of tabs) $(name+'Tab').onclick=()=>{
    for(const id of tabs){
      $(id).hidden=name!==id;
      $(id+'Tab').setAttribute('aria-pressed',String(id===name));
    }
  };
  function menuHint(){
    $('menuHint').textContent=t(s.menuMode==='strip'
      ?'Ikona na pasku rozwija pozostałe aplikacje od A do Z. Strzałki przewijają listę w pętli. Oryginalne menu nadal jest w nagłówku Google.'
      :'Ikona otwiera oryginalne menu Google. Po ukryciu paska przycisk wraca do nagłówka.');
    $('dots').options[0].disabled=s.menuMode==='strip';
    $('dots').value=menuPosition(s);
    $('hideHeaderMenuRow').hidden=s.menuMode!=='strip';
    syncAlignment();
  }
  for(const k of ['dots','dotsIcon','menuMode']) $(k).onchange=()=>{s[k]=$(k).value;menuHint();save();};
  const titles={size:'Rozmiar ikon',width:'Szerokość skrótu',gap:'Odstęp od stopki',radius:'Zaokrąglenie',
    classicSize:'Rozmiar ikon',classicFont:'Rozmiar tekstu',classicSpace:'Odstęp między linkami',classicGap:'Odstęp od góry'};
  for (const [k,[min,max]] of Object.entries(ranges)) {
    const row=el('div','row'),label=el('label','',t(titles[k])),input=el('input'),out=el('output');
    input.type='range';input.min=min;input.max=max;input.id=k;input.step=1;
    label.htmlFor=k;row.id=k+'Row';
    out.id=k+'Value';out.setAttribute('for',k);
    input.oninput=()=>{
      s[k]=Number(input.value);
      out.value=s[k]+' px';
      input.setAttribute('aria-valuetext',out.value);
      save();
    };
    row.append(label,input,out);
    $('sliders').append(row);
  }
  const flags=['labels','underline','newTab','enabled','wrap','hideHeaderLinks','hideHeaderMenu'];
  function power(){ $('powerLabel').textContent=t(s.enabled?'Włączony':'Wyłączony'); }
  for(const k of flags) $(k).onchange=()=>{
    s[k]=$(k).checked;
    power();
    save();
  };
  function highlight(k){
    for(const b of $(k).querySelectorAll('button')) b.setAttribute('aria-pressed',String(s[field(s,k)]===b.dataset.value));
  }
  for (const k of ['align','theme']) {
    for(const b of $(k).querySelectorAll('button')) b.onclick=()=>{
      s[field(s,k)]=b.dataset.value;highlight(k);save();
    };
  }
  for(const button of $('design').querySelectorAll('button')) button.onclick=()=>{
    s.layout=button.dataset.value;
    showLayout();
    save();
  };
  function showLayout() {
    const classic=s.layout==='classic';
    for (const button of $('design').querySelectorAll('button')) {
      button.setAttribute('aria-pressed',String(s.layout===button.dataset.value));
    }
    syncAlignment();
    $('labelRow').hidden=classic;
    $('underlineRow').hidden=!classic;
    for (const k of Object.keys(ranges)) $(k+'Row').hidden=k.startsWith('classic')!==classic;
  }
  function syncAlignment(){
    const available=canAlign(s);
    $('alignRow').hidden=!available;
    const where=t(s.layout==='classic'?'Klasyczny pasek jest zawsze u góry.':'Kafelki są zawsze nad stopką.');
    $('layoutNote').textContent=available?where:where+' '+t('Gdy menu jest pośrodku, skróty są po obu jego stronach.');
    highlight('align');
  }
  function action(symbol,name,type,fn,disabled=false) {
    const b=el('button',type,symbol);
    b.title=name;b.setAttribute('aria-label',name);b.disabled=disabled;
    b.onclick=fn;
    return b;
  }
  const simplify=str=>str.toLocaleLowerCase(s.language).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ł','l');
  function commit(ids,focusId,control) {
    s.apps=ids;
    save();list();
    const row=$('item-'+focusId);
    if(row && control) {
      const btn=row.querySelector('.'+control+':not(:disabled)') || row.querySelector('button:not(:disabled)');
      btn?.focus({preventScroll:true});
      row.scrollIntoView({block:'nearest'});
    }
  }
  function item(app,selected,filtered) {
    const row=el('div','item');
    const {id}=app,name=t(app.name);
    row.id='item-'+id;
    const i=s.apps.indexOf(id);
    if(selected && !filtered) {
      const grip=el('span','grip','⠿');
      grip.setAttribute('aria-hidden','true');
      row.append(grip);
      row.draggable=true;
      row.ondragstart=e=>{
        dragId=id;
        e.dataTransfer.effectAllowed='move';
        e.dataTransfer.setData('text/plain',id);
      };
      row.ondragover=e=>{
        if(!dragId || dragId===id)return;
        e.preventDefault();e.dataTransfer.dropEffect='move';row.classList.add('over');
      };
      row.ondragleave=e=>{if(!row.contains(e.relatedTarget))row.classList.remove('over');};
      row.ondragend=()=>{dragId=null;document.querySelectorAll('.over').forEach(x=>x.classList.remove('over'));};
      row.ondrop=e=>{
        e.preventDefault();
        if(!dragId || dragId===id)return;
        const old=dragId;dragId=null;
        commit(move(s.apps,s.apps.indexOf(old),i),old,'down');
      };
    }
    row.append(icon({...app,name}),el('span','name',name));
    if(selected) {
      if(!filtered) row.append(
        action('↑',t('Przesuń wyżej')+' – '+name,'up',()=>commit(move(s.apps,i,i-1),id,'up'),i===0),
        action('↓',t('Przesuń niżej')+' – '+name,'down',()=>commit(move(s.apps,i,i+1),id,'down'),i===s.apps.length-1)
      );
      row.append(action('−',t('Usuń z paska')+' – '+name,'remove',()=>{
        const next=s.apps[i+1]||s.apps[i-1];
        commit(s.apps.filter(x=>x!==id),next,filtered?null:'remove');
      }));
    } else {
      row.append(action('+',t('Dodaj do paska')+' – '+name,'add',()=>{
        commit([...s.apps,id],id,null);
        status(t('Dodano')+' • '+name);
      }));
    }
    return row;
  }
  function list() {
    const q=simplify($('find').value.trim());
    const matches=app=>simplify(t(app.name)+' '+app.name+' '+app.id+' '+app.url).includes(q);
    const selected=s.apps.map(id=>byId.get(id)).filter(matches);
    const available=catalog.filter(a=>!s.apps.includes(a.id)&&matches(a))
      .sort((a,b)=>t(a.name).localeCompare(t(b.name),s.language));
    $('count').textContent=s.apps.length;
    $('hint').textContent=t(q?'Wyczyść wyszukiwanie, aby ustawić kolejność.':
      'Przeciągnij skrót lub użyj strzałek, żeby zmienić kolejność.');
    const box=$('list'),old=box.scrollTop;
    const children=[];
    if(selected.length || !q) children.push(el('h2','group',t('Na pasku')+' · '+selected.length));
    if(!s.apps.length && !q) children.push(el('p','empty',t('Pasek jest pusty. Dodaj aplikację przyciskiem +.')));
    for(const app of selected)children.push(item(app,true,!!q));
    if(available.length)children.push(el('h2','group',t('Do dodania')+' · '+available.length));
    for(const app of available)children.push(item(app,false,!!q));
    if(!children.length)children.push(el('p','empty',t('Brak pasujących aplikacji.')));
    box.replaceChildren(...children);
    box.scrollTop=old;
  }
  $('find').oninput=()=>{$('list').scrollTop=0;list();};
  function refresh() {
    for(const k of flags) $(k).checked=s[k];
    showLayout();
    for(const k of ['dotsIcon','menuMode']) $(k).value=s[k];
    menuHint();
    for(const k of Object.keys(ranges)) {
      $(k).value=s[k];$(k+'Value').value=s[k]+' px';
      $(k).setAttribute('aria-valuetext',s[k]+' px');
    }
    highlight('theme');power();list();
  }
  $('reset').onclick=()=>$('question').showModal();
  $('cancel').onclick=()=>$('question').close();
  $('yes').onclick=()=>{
    s=normalize({language:s.language});$('find').value='';$('list').scrollTop=0;
    refresh();save();$('question').close();
  };
  refresh();
})();
