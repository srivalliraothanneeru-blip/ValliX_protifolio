const typingEl = document.getElementById("typing");
const phrases = [
  "Cybersecurity Enthusiast",
  "AI Explorer",
  "Ethical Hacking Learner",
  "SOC Explorer",
  "Python Learner"
];
let phraseIndex=0, charIndex=0, deleting=false;
function typeLoop(){
  const phrase=phrases[phraseIndex];
  typingEl.textContent=phrase.slice(0,charIndex);
  if(!deleting){
    charIndex++;
    if(charIndex>phrase.length){deleting=true;setTimeout(typeLoop,1300);return;}
  }else{
    charIndex--;
    if(charIndex<0){deleting=false;phraseIndex=(phraseIndex+1)%phrases.length;charIndex=0;}
  }
  setTimeout(typeLoop,deleting?45:85);
}
typeLoop();

const nav=document.querySelector(".nav");
document.getElementById("menuBtn").addEventListener("click",()=>nav.classList.toggle("menu-open"));
document.querySelectorAll("#navLinks a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("menu-open")));

const themeToggle=document.getElementById("themeToggle");
const savedTheme=localStorage.getItem("vallix-theme");
if(savedTheme==="light") document.body.classList.add("light");
themeToggle.textContent=document.body.classList.contains("light")?"☾":"☼";
themeToggle.addEventListener("click",()=>{
  document.body.classList.toggle("light");
  const light=document.body.classList.contains("light");
  localStorage.setItem("vallix-theme",light?"light":"dark");
  themeToggle.textContent=light?"☾":"☼";
});

const cursor=document.getElementById("cursor-glow");
window.addEventListener("pointermove",e=>{
  cursor.style.left=e.clientX+"px"; cursor.style.top=e.clientY+"px";
});

document.querySelectorAll(".filter").forEach(btn=>{
  btn.addEventListener("click",()=>{
    document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));
    btn.classList.add("active");
    const f=btn.dataset.filter;
    document.querySelectorAll(".skill-card").forEach(card=>{
      card.style.display=(f==="all"||card.dataset.type===f)?"block":"none";
    });
  });
});

const modal=document.getElementById("certModal"), modalImage=document.getElementById("modalImage");
document.querySelectorAll(".cert-card").forEach(card=>{
  card.querySelector("button").addEventListener("click",()=>{
    modalImage.src=card.dataset.cert; modal.classList.add("open"); modal.setAttribute("aria-hidden","false");
  });
});
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");}
document.getElementById("modalClose").addEventListener("click",closeModal);
document.querySelector(".modal-backdrop").addEventListener("click",closeModal);
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});

document.querySelectorAll(".ctf-tab").forEach(tab=>{
  tab.addEventListener("click",()=>{
    document.querySelectorAll(".ctf-tab").forEach(x=>x.classList.remove("active"));
    document.querySelectorAll(".ctf-panel").forEach(x=>x.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById("tab-"+tab.dataset.tab).classList.add("active");
  });
});

let solved=new Set();
function updateProgress(){
  document.getElementById("progressBar").style.width=(solved.size/3*100)+"%";
  document.getElementById("progressText").textContent=`${solved.size} / 3 challenges solved`;
}
function markSolved(key,el){
  solved.add(key); el.textContent="✓ Correct! Challenge solved."; el.className="result success"; updateProgress();
}
function checkFlag(){
  const el=document.getElementById("flagResult");
  if(document.getElementById("flagInput").value.trim()==="VALLIX{curiosity_is_a_superpower}") markSolved("flag",el);
  else {el.textContent="Not quite. Inspect the page source/comments and try again.";el.className="result error";}
}
function checkDecode(){
  const el=document.getElementById("decodeResult");
  if(document.getElementById("decodeInput").value.trim().toLowerCase()==="welcome to vallix") markSolved("decode",el);
  else {el.textContent="Try decoding the Base64 string.";el.className="result error";}
}
function checkCode(line){
  const el=document.getElementById("codeResult");
  if(line===3) markSolved("code",el);
  else {el.textContent="Nope — inspect which condition incorrectly grants access.";el.className="result error";}
}

const countKey="vallix-local-visits";
let visits=Number(localStorage.getItem(countKey)||0)+1;
localStorage.setItem(countKey,visits);
document.getElementById("visitorCount").textContent=visits;
