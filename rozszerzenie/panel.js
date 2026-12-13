'use strict';
(async () => {
  const {catalog,byId,normalize,ranges,move,icon,key}=ARKGoogle;
  const $=id=>document.getElementById(id);
  const el=(tag,cls,text)=>{
    const node=document.createElement(tag);
    if(cls) node.className=cls;
    if(text!==undefined) node.textContent=text;
    return node;
  };
  const status=(msg,err=false)=>{
    $('status').textContent=msg;
    $('status').classList.toggle('error',err);
  };
  let s, rev=0, dragId=null;
  try {
    s=normalize((await chrome.storage.local.get(key))[key]);
  } catch {
    status('Nie udało się odczytać ustawień.',true);
    return;
  }
  function save() {
    const n=++rev;
    status('Zapisywanie…');
    chrome.storage.local.set({[key]:normalize(s)}).then(()=>{
      if(n===rev) status('Zapisano lokalnie');
    }).catch(()=>{if(n===rev) status('Błąd zapisu ustawień',true);});
  }
  function tabs(showApps) {
    $('layout').hidden=showApps;
    $('apps').hidden=!showApps;
    $('layoutTab').setAttribute('aria-pressed',String(!showApps));
    $('appsTab').setAttribute('aria-pressed',String(showApps));
  }
  $('layoutTab').onclick=()=>tabs(false);
  $('appsTab').onclick=()=>tabs(true);
  const titles={size:'Rozmiar ikon',width:'Szerokość skrótu',gap:'Odstęp w pionie',radius:'Zaokrąglenie'};
  for (const [k,[min,max]] of Object.entries(ranges)) {
    const row=el('div','row'),label=el('label','',titles[k]),input=el('input'),out=el('output');
    input.type='range';input.min=min;input.max=max;input.id=k;input.step=1;
    label.htmlFor=k;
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
  const flags=['labels','newTab','enabled','wrap'];
  function power(){ $('powerLabel').textContent=s.enabled?'Włączony':'Wyłączony'; }
  for(const k of flags) $(k).onchange=()=>{
    s[k]=$(k).checked;
    power();
    save();
  };
  $('place').onchange=()=>{s.place=$('place').value;save();};
  function highlight(k){
    for(const b of $(k).querySelectorAll('button')) b.setAttribute('aria-pressed',String(s[k]===b.dataset.value));
  }
  for (const k of ['align','theme']) {
    for(const b of $(k).querySelectorAll('button')) b.onclick=()=>{
      s[k]=b.dataset.value;highlight(k);save();
    };
  }
  function action(symbol,name,type,fn,disabled=false) {
    const b=el('button',type,symbol);
    b.title=name;b.setAttribute('aria-label',name);b.disabled=disabled;
    b.onclick=fn;
    return b;
  }
  const simplify=str=>str.toLocaleLowerCase('pl').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ł','l');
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
    const {id,name}=app;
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
    row.append(icon(app),el('span','name',name));
    if(selected) {
      if(!filtered) row.append(
        action('↑','Przesuń wyżej – '+name,'up',()=>commit(move(s.apps,i,i-1),id,'up'),i===0),
        action('↓','Przesuń niżej – '+name,'down',()=>commit(move(s.apps,i,i+1),id,'down'),i===s.apps.length-1)
      );
      row.append(action('−','Usuń z paska – '+name,'remove',()=>{
        const next=s.apps[i+1]||s.apps[i-1];
        commit(s.apps.filter(x=>x!==id),next,filtered?null:'remove');
      }));
    } else {
      row.append(action('+','Dodaj do paska – '+name,'add',()=>{
        commit([...s.apps,id],id,null);
        status('Dodano • '+name);
      }));
    }
    return row;
  }
  function list() {
    const q=simplify($('find').value.trim());
    const matches=app=>simplify(app.name+' '+app.id+' '+app.url).includes(q);
    const selected=s.apps.map(id=>byId.get(id)).filter(matches);
    const available=catalog.filter(a=>!s.apps.includes(a.id)&&matches(a))
      .sort((a,b)=>a.name.localeCompare(b.name,'pl'));
    $('count').textContent=s.apps.length;
    $('hint').textContent=q?'Wyczyść wyszukiwanie, aby ustawić kolejność.':
      'Przeciągnij skrót lub użyj strzałek, żeby zmienić kolejność.';
    const box=$('list'),old=box.scrollTop;
    const children=[];
    if(selected.length || !q) children.push(el('h2','group','Na pasku · '+selected.length));
    if(!s.apps.length && !q) children.push(el('p','empty','Pasek jest pusty. Dodaj aplikację przyciskiem +.'));
    for(const app of selected)children.push(item(app,true,!!q));
    if(available.length)children.push(el('h2','group','Do dodania · '+available.length));
    for(const app of available)children.push(item(app,false,!!q));
    if(!children.length)children.push(el('p','empty','Brak pasujących aplikacji.'));
    box.replaceChildren(...children);
    box.scrollTop=old;
  }
  $('find').oninput=()=>{$('list').scrollTop=0;list();};
  function refresh() {
    for(const k of flags) $(k).checked=s[k];
    $('place').value=s.place;
    for(const k of Object.keys(ranges)) {
      $(k).value=s[k];$(k+'Value').value=s[k]+' px';
      $(k).setAttribute('aria-valuetext',s[k]+' px');
    }
    highlight('align');highlight('theme');power();list();
  }
  $('reset').onclick=()=>$('question').showModal();
  $('cancel').onclick=()=>$('question').close();
  $('yes').onclick=()=>{
    s=normalize();$('find').value='';$('list').scrollTop=0;
    refresh();save();$('question').close();
  };
  refresh();
})();
