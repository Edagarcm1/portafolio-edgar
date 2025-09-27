
const $ = (sel, ctx=document)=>ctx.querySelector(sel);
const $$ = (sel, ctx=document)=>[...ctx.querySelectorAll(sel)];
$("#year").textContent = new Date().getFullYear();
const toggle = $(".nav-toggle");
const links = $(".nav-links");
toggle?.addEventListener("click", ()=> links.classList.toggle("open"));
$$(".nav-links a").forEach(a=>a.addEventListener("click", ()=>links.classList.remove("open")));
const root = document.documentElement;
const btnTheme = $("#themeToggle");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const saved = localStorage.getItem("theme");
if(saved){ root.classList.toggle("dark", saved==="dark"); }
else { root.classList.toggle("dark", prefersDark); }
btnTheme?.addEventListener("click", ()=>{
  root.classList.toggle("dark");
  localStorage.setItem("theme", root.classList.contains("dark") ? "dark" : "light");
});
const sections = $$("section[id]");
const navLinks = $$(".nav-links a");
const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      navLinks.forEach(a=>a.classList.toggle("active", a.getAttribute("href")==="#"+entry.target.id));
    }
  });
},{threshold:0.5});
sections.forEach(s=>observer.observe(s));
const chips = $$(".chip");
const cards = $$(".project");
chips.forEach(chip=>chip.addEventListener("click", ()=>{
  chips.forEach(c=>c.classList.remove("active"));
  chip.classList.add("active");
  const f = chip.dataset.filter;
  cards.forEach(card=>{
    const show = (f==="all") || (card.dataset.tags?.includes(f));
    card.style.display = show ? "" : "none";
  });
}));
const modal = $("#galleryModal");
const img = $(".modal-img", modal);
const dotsWrap = $(".modal-dots", modal);
const btnClose = $(".modal-close", modal);
const btnPrev = $(".modal-nav.prev", modal);
const btnNext = $(".modal-nav.next", modal);
let gal = []; let idx = 0;
function openGallery(urls){ gal = urls; idx = 0; render(); modal.classList.add("open"); modal.setAttribute("aria-hidden","false"); }
function render(){
  if(!gal.length) return;
  img.src = gal[idx];
  dotsWrap.innerHTML = "";
  gal.forEach((_,i)=>{
    const b = document.createElement("button");
    if(i===idx) b.classList.add("active");
    b.addEventListener("click", ()=>{ idx=i; render(); });
    dotsWrap.appendChild(b);
  });
}
function closeGallery(){ modal.classList.remove("open"); modal.setAttribute("aria-hidden","true"); }
btnClose.addEventListener("click", closeGallery);
modal.addEventListener("click", (e)=>{ if(e.target===modal) closeGallery(); });
btnPrev.addEventListener("click", ()=>{ idx=(idx-1+gal.length)%gal.length; render(); });
btnNext.addEventListener("click", ()=>{ idx=(idx+1)%gal.length; render(); });
$$(".zoom").forEach(z=>{
  z.addEventListener("click", ()=>{
    const urls = JSON.parse(z.dataset.gallery || "[]");
    openGallery(urls);
  });
});
