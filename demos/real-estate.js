// AAROHAN REALTY — page interactions
const listings = [
  {name:"The Arbour Residence",city:"DELHI NCR · GURUGRAM",price:"₹1.85 Cr",description:"A calm, contemporary apartment concept with generous living spaces and landscaped surroundings.",specs:["3 BHK","1,850 sq.ft.","Apartment","For sale"],image:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85"},
  {name:"Sea Line House",city:"MUMBAI · WORLI",price:"₹3.25 Cr",description:"A refined city residence concept designed around light, open-plan living and an urban outlook.",specs:["3 BHK","2,100 sq.ft.","Apartment","For sale"],image:"https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85"},
  {name:"The Courtyard Villa",city:"BENGALURU · WHITEFIELD",price:"₹2.75 Cr",description:"A spacious villa concept with a private garden, relaxed indoor-outdoor flow and room to grow.",specs:["4 BHK","3,200 sq.ft.","Villa","For sale"],image:"https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85"},
  {name:"Gulmohar House",city:"JAIPUR · CIVIL LINES",price:"₹65,000 / month",description:"A warm independent-home rental concept in a leafy, established residential neighbourhood.",specs:["3 BHK","2,000 sq.ft.","Independent house","For rent"],image:"https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85"},
  {name:"Valley View Apartment",city:"DEHRADUN · RAJPUR ROAD",price:"₹38,000 / month",description:"A bright apartment concept with generous windows and a peaceful foothills setting.",specs:["2 BHK","1,250 sq.ft.","Apartment","For rent"],image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85"},
  {name:"Meridian Workspaces",city:"DELHI NCR · NOIDA",price:"₹9.5 Cr",description:"A commercial office-space concept for teams seeking a modern and flexible business address.",specs:["Office","5,000 sq.ft.","Commercial","For sale"],image:"https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85"}
];
const cards=[...document.querySelectorAll(".property-card")];
let activeType="Buy";
const modal=document.getElementById("propertyModal");
function applyFilters(){
  const city=document.getElementById("locationFilter").value;
  const kind=document.getElementById("kindFilter").value;
  const price=document.getElementById("priceFilter").value;
  const sort=document.getElementById("sortSelect").value;
  let visible=cards.filter(card=>{
    const amount=Number(card.dataset.price);
    const typeMatch=card.dataset.type===activeType;
    const cityMatch=city==="all"||card.dataset.city===city;
    const kindMatch=kind==="all"||card.dataset.kind===kind;
    let priceMatch=true;
    if(price==="under1") priceMatch=amount<10000000;
    if(price==="1to3") priceMatch=amount>=10000000&&amount<=30000000;
    if(price==="above3") priceMatch=amount>30000000;
    return typeMatch&&cityMatch&&kindMatch&&priceMatch;
  });
  cards.forEach(card=>card.hidden=!visible.includes(card));
  if(sort!=="featured"){
    visible.sort((a,b)=>sort==="low"?Number(a.dataset.price)-Number(b.dataset.price):Number(b.dataset.price)-Number(a.dataset.price));
    const grid=document.getElementById("propertyGrid");
    visible.forEach(card=>grid.appendChild(card));
  }
  document.getElementById("resultCount").textContent=String(visible.length).padStart(2,"0")+" MATCHING LISTINGS";
  document.getElementById("emptyState").hidden=visible.length!==0;
}
document.querySelectorAll(".type-tab").forEach(tab=>tab.addEventListener("click",()=>{
  document.querySelectorAll(".type-tab").forEach(item=>item.classList.remove("active"));
  tab.classList.add("active");activeType=tab.dataset.type;applyFilters();
}));
document.getElementById("searchButton").addEventListener("click",()=>{
  applyFilters();document.getElementById("properties").scrollIntoView({behavior:"smooth"});
});
["locationFilter","kindFilter","priceFilter","sortSelect"].forEach(id=>document.getElementById(id).addEventListener("change",applyFilters));
function openProperty(index){
  const item=listings[index];if(!item)return;
  document.getElementById("modalImage").src=item.image;
  document.getElementById("modalImage").alt=item.name;
  document.getElementById("modalLocation").textContent=item.city;
  document.getElementById("modalTitle").textContent=item.name;
  document.getElementById("modalDescription").textContent=item.description;
  document.getElementById("modalSpecs").innerHTML=item.specs.map(value=>`<span>${value}</span>`).join("");
  document.getElementById("modalPrice").textContent=item.price;
  modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
}
document.querySelectorAll("[data-property]").forEach(button=>button.addEventListener("click",()=>openProperty(Number(button.dataset.property))));
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";}
document.querySelectorAll("[data-close]").forEach(button=>button.addEventListener("click",closeModal));
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeModal()});
document.getElementById("modalEnquire").addEventListener("click",closeModal);
document.getElementById("enquiryForm").addEventListener("submit",event=>{
  event.preventDefault();
  const name=document.getElementById("name").value.trim();
  const contact=document.getElementById("contactValue").value.trim();
  if(!name||!contact){document.getElementById("formFeedback").textContent="Please complete your name and contact details.";return;}
  document.getElementById("formFeedback").textContent="Thank you, "+name+". This is a demo form; no enquiry has been sent or stored.";
  event.target.reset();
});
const menuToggle=document.getElementById("menuToggle"),mainNav=document.getElementById("mainNav");
menuToggle.addEventListener("click",()=>{const open=mainNav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));menuToggle.textContent=open?"×":"☰";});
mainNav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{mainNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");menuToggle.textContent="☰";}));
const backTop=document.getElementById("backTop");
window.addEventListener("scroll",()=>backTop.classList.toggle("show",window.scrollY>500),{passive:true});
backTop.addEventListener("click",()=>window.scrollTo({top:0,left:0,behavior:"smooth"}));
if("IntersectionObserver" in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}}),{threshold:.12});
  document.querySelectorAll(".reveal").forEach(element=>observer.observe(element));
}else{document.querySelectorAll(".reveal").forEach(element=>element.classList.add("visible"));}
applyFilters();
