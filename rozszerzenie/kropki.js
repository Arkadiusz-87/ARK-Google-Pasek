'use strict';
// Zachowaj element <a>, nasłuchiwanie Google, aria-expanded i zarządzanie fokusem.
// Współrzędne liczymy względem okna. Przesunięcie nie wymaga dostępu do zawartości ramki.
const ARKDots=(()=>{
  const buttonAttr='data-ark-google-dots', boxAttr='data-ark-google-box';
  const selector=[
    'a[role="button"][aria-label="Aplikacje Google"]',
    'a[role="button"][aria-label="Google apps"]',
    'button[aria-label="Aplikacje Google"]',
    'button[aria-label="Google apps"]',
    'header a[role="button"][href*="/about/products"]'
  ].join(',');
  const px=n=>Math.round(n)+'px';
  const variable=(el,key,val)=>{
    const property='--ark-'+key;
    if(el.style.getPropertyValue(property)!==val)el.style.setProperty(property,val);
  };
  function reset(el,attr,keys) {
    if(!el)return;
    el.removeAttribute(attr);
    for(const key of keys) el.style.removeProperty('--ark-'+key);
  }
  function geometry(rect,w,h,menuWidth) {
    const below=h-rect.bottom-14, above=rect.top-14;
    const up=below<Math.min(570,above);
    const space=up?above:below;
    const width=Math.min(menuWidth||370,w-16);
    return {
      left:Math.max(8,Math.min(w-8-width,rect.right-width)),
      top:up?null:rect.bottom+6,
      bottom:up?h-rect.top+6:null,
      room:Math.max(1,space)
    };
  }
  let slot=null,button=null,box=null,frameId=0;
  let compact=false,light=false,scroller=null;
  function clearBox(){
    reset(box,boxAttr,['left','top','bottom','room']);box=null;
  }
  function release(){
    clearBox();
    reset(button,buttonAttr,['x','y','ink','scale']);button=null;
  }
  function schedule(){
    if(slot && !frameId)frameId=requestAnimationFrame(()=>{frameId=0;sync();});
  }
  const expanded=new MutationObserver(schedule);
  const resize=new ResizeObserver(schedule);
  const watch=new MutationObserver(schedule);
  const locate=()=>document.querySelector(selector);
  function sync(){
    if(!slot?.isConnected){release();return;}
    const current=button?.isConnected?button:locate();
    if(current!==button){
      expanded.disconnect();release();button=current;
      if(button)expanded.observe(button,{attributes:true,attributeFilter:['aria-expanded']});
    }
    if(!button){slot.hidden=true;return;}
    if(slot.hidden)slot.hidden=false;
    const rect=slot.getBoundingClientRect();
    const w=document.documentElement.clientWidth,h=document.documentElement.clientHeight;
    if(!rect.width || !rect.height || !w || !h){release();return;}
    const x=rect.left+rect.width/2,y=rect.top+rect.height/2;
    variable(button,'x',px(x-20));variable(button,'y',px(y-20));
    variable(button,'scale',compact?'0.76':'1');
    variable(button,'ink',light?'#3c506e':'#c7dafa');
    if(!button.hasAttribute(buttonAttr))button.setAttribute(buttonAttr,'on');
    if(button.getAttribute('aria-expanded')!=='true'){clearBox();return;}
    const f=document.querySelector('iframe[name="app"][src^="https://ogs.google.com/"],iframe[name="app"][src^="//ogs.google.com/"]');
    const parent=f?.parentElement;
    if(!parent || parent===document.body || parent===document.documentElement ||
       !['absolute','fixed'].includes(getComputedStyle(parent).position)){clearBox();return;}
    if(parent!==box){clearBox();box=parent;}
    const geo=geometry(rect,w,h,box.getBoundingClientRect().width);
    variable(box,'left',px(geo.left));
    variable(box,'top',geo.top===null?'auto':px(geo.top));
    variable(box,'bottom',geo.bottom===null?'auto':px(geo.bottom));
    variable(box,'room',px(geo.room));
    if(!box.hasAttribute(boxAttr))box.setAttribute(boxAttr,'on');
  }
  function attach(next,isCompact,isLight) {
    compact=isCompact;light=isLight;
    if(next!==slot) {
      watch.disconnect();expanded.disconnect();resize.disconnect();
      scroller?.removeEventListener('scroll',schedule);
      release();slot=next;scroller=slot?.parentElement;
      if(slot){
        watch.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['src','name']});
        resize.observe(slot);resize.observe(scroller);resize.observe(document.body);
        scroller.addEventListener('scroll',schedule,{passive:true});
      }
    }
    if(slot)sync();
  }
  window.addEventListener('resize',schedule,{passive:true});
  window.addEventListener('scroll',schedule,{capture:true,passive:true});
  window.addEventListener('pageshow',schedule);
  window.addEventListener('pagehide',release);
  return {attach,geometry};
})();
