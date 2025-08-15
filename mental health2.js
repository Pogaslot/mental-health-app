// static/js/breathe.js
let running=false, phaseEl, circleEl;
function startBreathing(){
  if(running) return; running=true;
  phaseEl=document.getElementById('phase'); circleEl=document.getElementById('circle');
  const loop=async()=>{
    while(running){
      phaseEl.textContent='Inhale 4'; circleEl.style.transform='scale(1.2)'; await delay(4000);
      phaseEl.textContent='Hold 4'; await delay(4000);
      phaseEl.textContent='Exhale 6'; circleEl.style.transform='scale(1.0)'; await delay(6000);
    }
  }; loop();
}
function delay(ms){ return new Promise(r=>setTimeout(r,ms)); }
