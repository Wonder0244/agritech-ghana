const initialProducts = [
 {id:1,name:"Fresh tomatoes",category:"Vegetables",price:85,unit:"per crate",quantity:"12 crates",location:"Techiman",seller:"Ama’s Fresh Farm",phone:"0240000001",description:"Freshly harvested, ripe tomatoes.",emoji:"🍅",style:""},
 {id:2,name:"Sweet pineapple",category:"Fruits",price:12,unit:"each",quantity:"80 pieces",location:"Nsawam",seller:"Green Valley Farms",phone:"0240000002",description:"Sweet, juicy pineapples.",emoji:"🍍",style:"fruit"},
 {id:3,name:"Yellow maize",category:"Grains",price:420,unit:"per 100kg bag",quantity:"25 bags",location:"Tamale",seller:"Northern Harvest",phone:"0240000003",description:"Clean, well-dried maize.",emoji:"🌽",style:"grain"},
 {id:4,name:"Fresh cassava",category:"Tubers",price:65,unit:"per bundle",quantity:"30 bundles",location:"Kumasi",seller:"Adwoa Farms",phone:"0240000004",description:"Freshly harvested cassava roots.",emoji:"🥔",style:"tuber"},
 {id:5,name:"Garden eggs",category:"Vegetables",price:45,unit:"per bowl",quantity:"40 bowls",location:"Akim Oda",seller:"Akosua’s Garden",phone:"0240000005",description:"Fresh garden eggs from our farm.",emoji:"🍆",style:""},
 {id:6,name:"Sweet oranges",category:"Fruits",price:90,unit:"per bag",quantity:"18 bags",location:"Berekum",seller:"Sunrise Orchard",phone:"0240000006",description:"Naturally sweet local oranges.",emoji:"🍊",style:"fruit"},
 {id:7,name:"Brown beans",category:"Grains",price:360,unit:"per 100kg bag",quantity:"10 bags",location:"Bolgatanga",seller:"Upper East Agro",phone:"0240000007",description:"Quality dried beans, ready for sale.",emoji:"🫘",style:"grain"},
 {id:8,name:"Sweet potatoes",category:"Tubers",price:75,unit:"per sack",quantity:"22 sacks",location:"Cape Coast",seller:"Coastal Roots",phone:"0240000008",description:"Fresh sweet potatoes.",emoji:"🍠",style:"tuber"}
];

const STORE_KEY="agritech_ghana_listings_v1";
let products=loadProducts();
const grid=document.getElementById("productGrid");
const search=document.getElementById("searchInput");
const category=document.getElementById("categoryFilter");
const locationSelect=document.getElementById("locationFilter");
const sort=document.getElementById("sortFilter");
const modal=document.getElementById("listingModal");
const form=document.getElementById("listingForm");
const toast=document.getElementById("toast");
let toastTimer;

function loadProducts(){try{const saved=localStorage.getItem(STORE_KEY);return saved?JSON.parse(saved):initialProducts.slice()}catch(e){return initialProducts.slice()}}
function saveProducts(){localStorage.setItem(STORE_KEY,JSON.stringify(products))}
function money(value){return new Intl.NumberFormat("en-GH",{minimumFractionDigits:2,maximumFractionDigits:2}).format(value)}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function refreshLocations(){
 if(!locationSelect)return;
 const selected=locationSelect.value;
 const places=[...new Set(products.map(p=>p.location))].sort();
 locationSelect.innerHTML='<option value="all">All locations</option>'+places.map(p=>`<option value="${escapeHTML(p)}">${escapeHTML(p)}</option>`).join("");
 if(places.includes(selected))locationSelect.value=selected;
}
function render(){
 if(!grid||!search||!category||!locationSelect||!sort)return;
 const term=search.value.trim().toLowerCase();
 let list=products.filter(p=>(p.name+" "+p.seller+" "+p.location+" "+p.description).toLowerCase().includes(term))
 .filter(p=>category.value==="all"||p.category===category.value)
 .filter(p=>locationSelect.value==="all"||p.location===locationSelect.value);
 if(sort.value==="low")list.sort((a,b)=>a.price-b.price);
 if(sort.value==="high")list.sort((a,b)=>b.price-a.price);
 if(sort.value==="name")list.sort((a,b)=>a.name.localeCompare(b.name));
 document.getElementById("resultCount").textContent=`Showing ${list.length} ${list.length===1?"listing":"listings"}`;
 grid.innerHTML=list.map(p=>`
 <article class="product-card">
  <div class="product-visual ${escapeHTML(p.style||"")}"><span class="product-tag">${escapeHTML(p.category)}</span><span>${escapeHTML(p.emoji||"🌱")}</span></div>
  <div class="product-body"><h3>${escapeHTML(p.name)}</h3><div class="seller-line">By ${escapeHTML(p.seller)} · ${escapeHTML(p.quantity)}</div>
   <div class="product-bottom"><div class="product-price">GH₵ ${money(p.price)}<small> / ${escapeHTML(p.unit)}</small></div><div class="product-location">⌖ ${escapeHTML(p.location)}</div></div>
   <button class="contact-btn" data-contact="${p.id}">Contact farmer ↗</button>
  </div>
 </article>`).join("");
 document.getElementById("emptyState").classList.toggle("hidden",list.length!==0);
 grid.classList.toggle("hidden",list.length===0);
 grid.querySelectorAll("[data-contact]").forEach(btn=>btn.addEventListener("click",()=>contactSeller(Number(btn.dataset.contact))));
}
function contactSeller(id){
 const p=products.find(item=>item.id===id);if(!p)return;
 const digits=p.phone.replace(/\D/g,"");
 const message=`Hello ${p.seller}, I found your ${p.name} listing on AgriTech Ghana. Is it still available?`;
 const url=`https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
 window.open(url,"_blank","noopener,noreferrer");
}
let previousFocus=null;
function showModal(){
 if(!modal||!form)return;
 previousFocus=document.activeElement;
 modal.classList.remove("hidden");
 document.body.style.overflow="hidden";
 form.elements.name.focus();
}
function hideModal(){
 if(!modal)return;
 if(modal.classList.contains("hidden"))return;
 modal.classList.add("hidden");
 document.body.style.overflow="";
 if(previousFocus)previousFocus.focus();
}
function showToast(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),3000)}
["sellNavBtn","heroSellBtn","sellMarketBtn","bannerSellBtn"].forEach(id=>document.getElementById(id)?.addEventListener("click",showModal));
document.getElementById("closeModal")?.addEventListener("click",hideModal);
modal?.addEventListener("click",e=>{if(e.target===modal)hideModal()});
document.addEventListener("keydown",e=>{
 if(!modal)return;
 if(modal.classList.contains("hidden"))return;
 if(e.key==="Escape"){hideModal();return}
 if(e.key==="Tab"){
  const fields=[...modal.querySelectorAll("button, input, select, textarea, a[href]")].filter(el=>!el.disabled);
  const first=fields[0],last=fields[fields.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
 }
});
[search,category,locationSelect,sort].filter(Boolean).forEach(el=>el.addEventListener(el===search?"input":"change",render));
function clearFilters(){
 if(search)search.value="";
 if(category)category.value="all";
 if(locationSelect)locationSelect.value="all";
 if(sort)sort.value="featured";
 render();
}
document.getElementById("clearFilters")?.addEventListener("click",clearFilters);
document.getElementById("emptyClear")?.addEventListener("click",clearFilters);
form?.addEventListener("submit",e=>{
 e.preventDefault();
 const data=new FormData(form);
 const phone=String(data.get("phone")).trim();
 if(phone.replace(/\D/g,"").length<9){showToast("Please enter a valid phone number.");return}
 const name=String(data.get("name")).trim();
 const categoryValue=String(data.get("category"));
 const emojiByCategory={Vegetables:"🥬",Fruits:"🍊",Grains:"🌾",Tubers:"🍠"};
 const item={id:Date.now(),name,category:categoryValue,price:Number(data.get("price")),unit:String(data.get("unit")).trim(),quantity:String(data.get("quantity")).trim(),location:String(data.get("location")).trim(),seller:String(data.get("seller")).trim(),phone,description:String(data.get("description")).trim(),emoji:emojiByCategory[categoryValue]||"🌱",style:categoryValue==="Fruits"?"fruit":categoryValue==="Grains"?"grain":categoryValue==="Tubers"?"tuber":""};
 if(!item.price||item.price<=0){showToast("Enter a price greater than zero.");return}
 products.unshift(item);
 try{saveProducts()}catch(err){products.shift();showToast("Could not save listing. Check browser storage.");return}
 refreshLocations();clearFilters();hideModal();form.reset();
 document.getElementById("marketplace")?.scrollIntoView({behavior:"smooth"});
 showToast("Your produce listing has been published!");
});
document.getElementById("menuToggle")?.addEventListener("click",()=>{
 const open=document.getElementById("mainNav").classList.toggle("open");
 document.getElementById("menuToggle").setAttribute("aria-expanded",String(open));
});
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav")?.classList.remove("open")));
if(document.getElementById("year"))document.getElementById("year").textContent=new Date().getFullYear();
refreshLocations();render();
