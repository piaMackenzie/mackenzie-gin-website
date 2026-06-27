(function(){
  'use strict';
  const gate=document.getElementById('ageGate');
  const enter=document.getElementById('enterSite');
  const shell=document.querySelector('.site-shell');
  if(!gate||!enter||!shell)return;
  const openSite=()=>{
    sessionStorage.setItem('mackenzieAgeConfirmed','true');
    gate.classList.add('is-hidden');
    document.body.classList.remove('is-locked');
    shell.classList.add('is-visible');
    window.setTimeout(()=>document.body.classList.add('is-revealed'),180);
  };
  if(sessionStorage.getItem('mackenzieAgeConfirmed')==='true')openSite();
  enter.addEventListener('click',openSite);
  gate.addEventListener('keydown',(event)=>{if(event.key==='Escape')enter.focus();});
  window.addEventListener('load',()=>enter.focus());
}());
