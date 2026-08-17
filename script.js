const navbar=document.getElementById("navbar");
const menu=document.querySelector(".menu-toggle");
const links=document.querySelector(".nav-links");
const cursor=document.querySelector(".cursor-glow");

window.addEventListener("scroll",()=>{
  navbar.classList.toggle("scrolled",window.scrollY>30);
  const sections=[...document.querySelectorAll("main section[id]")];
  const pos=window.scrollY+160;
  sections.forEach(s=>{
    const link=document.querySelector(`.nav-links a[href="#${s.id}"]`);
    if(link) link.classList.toggle("active",pos>=s.offsetTop && pos<s.offsetTop+s.offsetHeight);
  });
});

menu.addEventListener("click",()=>links.classList.toggle("open"));
document.querySelectorAll(".nav-links a").forEach(a=>a.addEventListener("click",()=>links.classList.remove("open")));

document.addEventListener("mousemove",(e)=>{
  cursor.style.left=e.clientX+"px";
  cursor.style.top=e.clientY+"px";
});

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting) entry.target.classList.add("show");
  });
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

document.getElementById("year").textContent=new Date().getFullYear();
