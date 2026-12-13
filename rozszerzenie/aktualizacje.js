'use strict';
// Wyłącznie publiczne dane jednego repozytorium i pobranie ZIP na żądanie.
const ARKUpdates=(()=>{
  const api='https://api.github.com/repos/Arkadiusz-87/ARK-Google-Pasek';
  const limit=5*1024*1024;
  function compare(a,b) {
    const left=a.split('.').map(Number),right=b.split('.').map(Number);
    for(let i=0;i<4;i++){
      const delta=(left[i]||0)-(right[i]||0);
      if(delta)return delta;
    }
    return 0;
  }
  function newest(files){
    if(!Array.isArray(files))return null;
    const valid=[];
    for(const f of files){
      const m=/^ARK-Google-Pasek-((?:0|[1-9]\d{0,4})(?:\.(?:0|[1-9]\d{0,4})){2,3})\.zip$/.exec(f?.name);
      if(!m || f.type!=='file' || m[1].split('.').some(n=>Number(n)>65535) ||
        !/^[a-f0-9]{40}$/.test(f.sha) || !Number.isInteger(f.size) || f.size<22 || f.size>limit)continue;
      valid.push({name:f.name,version:m[1],size:f.size,sha:f.sha});
    }
    return valid.sort((a,b)=>compare(b.version,a.version))[0]||null;
  }
  async function get(path){
    const res=await fetch(api+path,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',
      redirect:'error',signal:AbortSignal.timeout(15000)});
    if(res.status===403 || res.status===429)throw new Error('limit');
    if(!res.ok)throw new Error('network');
    return res.json();
  }
  function hex(buffer){
    return Array.from(new Uint8Array(buffer),n=>n.toString(16).padStart(2,'0')).join('');
  }
  async function unpackResponse(file,body) {
    // Porównanie z identyfikatorem obiektu Git wykrywa niepełne lub pomylone pobranie.
    if(body?.encoding!=='base64' || body.sha!==file.sha || body.size!==file.size ||
       typeof body.content!=='string' || body.content.length>limit*1.5) throw new Error('bad');
    const data=Uint8Array.from(atob(body.content),c=>c.charCodeAt(0));
    if(data.length!==file.size || data[0]!==80 || data[1]!==75 || data[2]!==3 || data[3]!==4)throw new Error('bad');
    const header=new TextEncoder().encode('blob '+data.length+'\0');
    const git=new Uint8Array(data.length+header.length);
    git.set(header);git.set(data,header.length);
    if(hex(await crypto.subtle.digest('SHA-1',git))!==file.sha)throw new Error('bad');
    return data;
  }
  async function init() {
    const key=ARKGoogle.key;
    const saved=await chrome.storage.local.get(key).catch(()=>({}));
    const lang=ARKGoogle.normalize(saved[key]).language;
    const t=(key,params)=>ARKLang.pick(lang,key,params);
    const $=id=>document.getElementById(id);
    const current=chrome.runtime.getManifest().version;
    $('version').textContent='v'+current;
    let candidate=null;
    const say=(msg,cls='')=>{$('result').textContent=t(msg);$('result').className=cls;};
    function failure(e){
      if(e.message==='bad')say('Plik różni się od wskazanego przez GitHub. Pobieranie przerwano.','error');
      else if(e.message==='limit')say('GitHub ograniczył liczbę zapytań. Spróbuj później.','error');
      else say('Nie udało się połączyć z GitHubem. Spróbuj ponownie lub otwórz repozytorium.','error');
    }
    $('check').onclick=async()=>{
      candidate=null;
      $('check').disabled=true;$('download').hidden=true;say('Sprawdzam dostępne paczki…');
      try{
        const file=newest(await get('/contents?ref=main'));
        if(!file){say('W katalogu głównym repozytorium nie ma poprawnej paczki ZIP.','error');return;}
        const cmp=compare(file.version,current);
        if(cmp===0)say(t('Masz najnowszą opublikowaną wersję ({current}).',{current}),'ok');
        else if(cmp<0)say(t('Masz wersję {current}. Najnowsza paczka na GitHubie to {version}. Zachowaj bieżącą wersję.',{current,version:file.version}),'ok');
        else {
          candidate=file;
          say(t('Dostępna wersja {version} ({size} KB). Po pobraniu trzeba podmienić pliki.',{version:file.version,size:Math.ceil(file.size/1024)}),'ok');
          $('download').textContent=t('Pobierz ZIP {version}',{version:file.version});
          $('download').hidden=false;
        }
      }catch(e){failure(e);}
      finally{$('check').disabled=false;}
    };
    $('download').onclick=async()=>{
      const file=candidate;
      if(!file || compare(file.version,current)<=0)return;
      $('download').disabled=$('check').disabled=true;
      say('Pobieram i sprawdzam plik…');
      try{
        const data=await unpackResponse(file,await get('/git/blobs/'+file.sha));
        const href=URL.createObjectURL(new Blob([data],{type:'application/zip'}));
        const a=document.createElement('a');a.href=href;a.download=file.name;
        document.body.append(a);a.click();a.remove();
        setTimeout(()=>URL.revokeObjectURL(href),30000);
        say('Paczka sprawdzona i przekazana do pobrania. Po zapisaniu rozpakuj ją zgodnie z instrukcją.','ok');
        $('how').open=true;$('how').scrollIntoView({block:'nearest'});
      }catch(e){failure(e);}
      finally{$('download').disabled=$('check').disabled=false;}
    };
    $('reload').onclick=()=>chrome.runtime.reload();
  }
  return {init,newest,compare,unpackResponse};
})();
ARKUpdates.init();
