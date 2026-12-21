const $=id=>document.getElementById(id);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const wa=`https://wa.me/${ME.whatsapp}`;
document.title=`${ME.name} – ${ME.title} in Karu, Nasarawa State`;
$("logo").textContent=ME.name.split(" ").filter((w,i,a)=>i===0||i===a.length-1).map(w=>w[0]).join("");
$("hName").textContent=ME.name;$("hTitle").textContent=ME.title;$("hTag").textContent=ME.tagline;
$("hLoc").textContent="Based in Gitata, Karu · Nasarawa State, Nigeria";
$("hWa").href=wa;
const ph=$("hPhoto");ph.src=ME.photo;ph.alt=`Portrait of ${ME.name}`;
const soc=[["GitHub",ME.github],["LinkedIn",ME.linkedin],["Gitata Mirror on Facebook",ME.facebook],["Download CV",ME.cv]].filter(s=>s[1]);
$("social").innerHTML=soc.map(s=>`<li><a href="${esc(s[1])}" target="_blank" rel="noopener">${s[0]}</a></li>`).join("");
$("aboutText").innerHTML=ABOUT.map(p=>`<p>${esc(p)}</p>`).join("");
$("facts").innerHTML=[["Location",ME.location],["Education",ME.education],ME.nysc?["NYSC",ME.nysc]:null,["Focus","Websites, web apps and community platforms"],["Available for","Freelance projects and web development roles"]].filter(Boolean).map(f=>`<li><b>${f[0]}</b>${esc(f[1])}</li>`).join("");
$("skillList").innerHTML=SKILLS.map(g=>`<div class="skillbox rv"><h3>${esc(g.group)}</h3><div class="chips">${g.items.map(i=>`<span class="chip">${esc(i)}</span>`).join("")}</div></div>`).join("");
const ini=n=>(n.replace(/([a-z])([A-Z])/g,"$1 $2").split(/\s+/).map(w=>w[0]).join("").slice(0,2)).toUpperCase();
$("projList").innerHTML=PROJECTS.map((p,i)=>`<article class="proj rv" tabindex="0" role="button" data-i="${i}" aria-label="View details of ${esc(p.name)}"><div class="pthumb">${p.img?`<img src="${esc(p.img)}" alt="Screenshot of ${esc(p.name)}" loading="lazy">`:`<i>${esc(ini(p.name))}</i>`}</div><div class="pbody"><span class="ptag">${esc(p.tag)}</span><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p><div class="chips">${p.stack.map(x=>`<span class="chip">${esc(x)}</span>`).join("")}</div><span class="more">View details →</span></div></article>`).join("");
$("projList").classList.toggle("one",PROJECTS.length===1);
$("expList").innerHTML=EXPERIENCE.map(x=>`<article class="exp rv"><div class="expdot"></div><div><span class="ptag">${esc(x.org)}</span><h3>${esc(x.role)}</h3><p>${esc(x.desc)}</p>${x.link?`<div class="plinks"><a class="live" href="${esc(x.link)}" target="_blank" rel="noopener">${esc(x.linkText||"Open")}</a></div>`:""}</div></article>`).join("");
const dlg=$("dlg");
function openP(i){
  const p=PROJECTS[i];
  $("dTag").textContent=p.tag;$("dTitle").textContent=p.name;$("dDesc").textContent=p.desc;
  $("dList").innerHTML=(p.more||[]).map(x=>`<li>${esc(x)}</li>`).join("");
  $("dStack").innerHTML=p.stack.map(x=>`<span class="chip">${esc(x)}</span>`).join("");
  $("dLinks").innerHTML=(p.live?`<a class="live" href="${esc(p.live)}" target="_blank" rel="noopener">Visit live site</a>`:"")+(p.code?`<a href="${esc(p.code)}" target="_blank" rel="noopener">Source code</a>`:"");
  if(dlg.showModal)dlg.showModal();else dlg.setAttribute("open","");
}
$("projList").addEventListener("click",e=>{const c=e.target.closest(".proj");if(c)openP(+c.dataset.i)});
$("projList").addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.classList.contains("proj")){e.preventDefault();openP(+e.target.dataset.i)}});
$("dClose").addEventListener("click",()=>dlg.close?dlg.close():dlg.removeAttribute("open"));
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
$("svcList").innerHTML=SERVICES.map(s=>`<div class="svc rv"><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></div>`).join("");
const ways=[["WhatsApp",ME.phone,wa],["Call me",ME.phone,"tel:"+ME.phone],ME.email?["Email",ME.email,"mailto:"+ME.email]:null,ME.github?["GitHub","github.com/"+ME.github.split("/").pop(),ME.github]:null].filter(Boolean);
$("ways").innerHTML=ways.map(w=>`<a class="way rv" href="${esc(w[2])}"${w[2].startsWith("http")?' target="_blank" rel="noopener"':""}><b>${w[0]}</b><span>${esc(w[1])}</span></a>`).join("");
$("copy").textContent=`© ${new Date().getFullYear()} ${ME.name}. Gitata, Karu LGA, Nasarawa State, Nigeria.`;
// structured data
const ld=document.createElement("script");ld.type="application/ld+json";
ld.textContent=JSON.stringify({"@context":"https://schema.org","@type":"Person",name:ME.name,jobTitle:ME.title,alumniOf:"Nasarawa State University, Keffi",address:{"@type":"PostalAddress",addressLocality:"Karu",addressRegion:"Nasarawa State",addressCountry:"NG"},url:ME.url||undefined,sameAs:[ME.github,ME.linkedin,ME.facebook].filter(Boolean)});
document.head.appendChild(ld);
// menu
const burger=$("burger"),menu=$("menu");
const calm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
function dance(el){
  if(calm)return;
  el.classList.remove("dance");void el.offsetWidth;el.classList.add("dance");
  el.addEventListener("animationend",()=>el.classList.remove("dance"),{once:true});
}
burger.addEventListener("click",e=>{if(e.detail===0)dance(burger);const o=menu.classList.toggle("open");burger.setAttribute("aria-expanded",o)});
menu.addEventListener("click",e=>{
  const a=e.target.closest("a");if(!a)return;
  if(e.detail===0)dance(a);
  setTimeout(()=>{menu.classList.remove("open");burger.setAttribute("aria-expanded","false")},calm?0:800);
});
menu.addEventListener("pointerdown",e=>{const l=e.target.closest("a");if(l)dance(l)});
burger.addEventListener("pointerdown",()=>dance(burger));
// reveal on scroll
const els=document.querySelectorAll(".rv");
if("IntersectionObserver" in window){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.12});els.forEach(e=>io.observe(e))}else els.forEach(e=>e.classList.add("in"));
// contact form
$("cf").addEventListener("submit",async e=>{
  e.preventDefault();
  const btn=e.target.querySelector("button"),note=$("note");
  btn.disabled=true;btn.textContent="Sending...";
  try{
    const r=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:ME.formKey,subject:"New message from your portfolio website",from_name:"Portfolio – "+ME.name,name:$("n").value,email:$("e").value,message:$("m").value,botcheck:$("bc").checked})});
    const d=await r.json();if(!d.success)throw new Error(d.message);
    e.target.reset();note.className="ok";note.textContent="Thank you. Your message has been sent. I will reply soon.";
  }catch(x){note.className="err";note.innerHTML=`Sorry, the message could not be sent. Please <a href="${wa}" target="_blank" rel="noopener">message me on WhatsApp</a>.`}
  btn.disabled=false;btn.textContent="Send message";
});

const tcMap={royal:"#16133f",ocean:"#0b1f3a",emerald:"#062e26",sunset:"#2a0f3d"};
$("tc").content=tcMap[ME.theme||"royal"]||"#16133f";
const links=[...document.querySelectorAll("#menu a:not(.navcta)")];
if("IntersectionObserver" in window){
  const secs=links.map(a=>document.querySelector(a.getAttribute("href"))).filter(Boolean);
  const so=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){links.forEach(l=>l.classList.toggle("on",l.getAttribute("href")==="#"+x.target.id))}}),{rootMargin:"-45% 0px -50% 0px"});
  secs.forEach(e=>so.observe(e));
}
