const GAMES=["Fortnite","Minecraft","Roblox","Call of Duty","Rocket League"];
const ICONS={"Fortnite":"⚡","Minecraft":"▦","Roblox":"◇","Call of Duty":"✚","Rocket League":"◉"};
const listings=[
{id:1,game:"Fortnite",type:"Rank coaching",title:"Build & ranked improvement session",desc:"One-on-one practice focused on mechanics, decision-making, and ranked strategy.",seller:"NovaCoach",rating:"4.9",price:8,unit:"per session",symbol:"⚡"},
{id:2,game:"Minecraft",type:"Item help",title:"Survival resource & gear guidance",desc:"Co-op guidance for gathering resources and planning a fair survival progression route.",seller:"BlockMentor",rating:"5.0",price:6,unit:"per session",symbol:"▦"},
{id:3,game:"Rocket League",type:"Rank coaching",title:"Rotation & aerial fundamentals",desc:"Replay review and guided drills to improve positioning, recoveries, and consistency.",seller:"AerialAce",rating:"4.8",price:10,unit:"per session",symbol:"◉"},
{id:4,game:"Call of Duty",type:"Level progression",title:"Loadout & objective strategy coaching",desc:"Learn map awareness, objective play, and efficient progression through normal matches.",seller:"Tactix",rating:"4.9",price:7,unit:"per session",symbol:"✚"},
{id:5,game:"Roblox",type:"Level progression",title:"Game progression walkthrough",desc:"Guided help learning game mechanics, routes, and strategies in supported Roblox experiences.",seller:"PixelPilot",rating:"4.7",price:5,unit:"per session",symbol:"◇"},
{id:6,game:"Fortnite",type:"Item help",title:"Quest & unlock walkthrough",desc:"A guided walkthrough for eligible quests and unlocks earned through regular gameplay.",seller:"QuestGuide",rating:"4.8",price:5,unit:"per session",symbol:"✦"}
];
const $=s=>document.querySelector(s);let selectedGame="All";let requests=JSON.parse(localStorage.getItem("cart3rRequests")||"[]");let favorites=JSON.parse(localStorage.getItem("cart3rFavorites")||"[]");let showFavorites=false;
function renderGames(){ $("#gameGrid").innerHTML=GAMES.map(g=>`<button class="game-card ${selectedGame===g?"active":""}" data-game="${g}"><span class="game-icon">${ICONS[g]}</span><b>${g}</b><small>Explore services ↗</small></button>`).join("");$("#gameFilter").innerHTML='<option value="All">All games</option>'+GAMES.map(g=>`<option>${g}</option>`).join("");}
function renderListings(){let q=$("#searchInput").value.toLowerCase(),game=$("#gameFilter").value,type=$("#typeFilter").value,sort=$("#sortFilter").value;let arr=listings.filter(x=>(!showFavorites||favorites.includes(x.id))&&(game==="All"||x.game===game)&&(selectedGame==="All"||x.game===selectedGame)&&(type==="All"||x.type===type)&&[x.title,x.desc,x.seller,x.game,x.type].join(" ").toLowerCase().includes(q));if(sort==="low")arr.sort((a,b)=>a.price-b.price);if(sort==="high")arr.sort((a,b)=>b.price-a.price);$("#serviceGrid").innerHTML=arr.map(x=>`<article class="service-card"><div class="service-banner"><span class="service-game">${x.game.toUpperCase()}</span><span class="service-symbol">${x.symbol}</span></div><div class="service-body"><span class="service-type">${x.type}</span><h3>${x.title}</h3><p class="service-desc">${x.desc}</p><div class="seller-row"><span class="seller-avatar">${x.seller[0]}</span><span class="seller-name">${x.seller}</span><span class="seller-rating">★ ${x.rating} <span style="color:#7e89a0">sample</span></span></div><div class="service-bottom"><span class="price">$ ${x.price}<small> / ${x.unit.replace("per ","")}</small></span><div class="listing-actions"><button class="btn btn-outline save-btn ${favorites.includes(x.id)?"is-saved":""}" data-favorite="${x.id}" type="button" aria-label="Save ${x.title}">${favorites.includes(x.id)?"★ Saved":"☆ Save"}</button><button class="btn btn-outline share-btn" data-share="${x.id}" type="button">↗ Share</button><button class="btn btn-primary request-btn" data-request="${x.id}">Request ↗</button></div></div></div></article>`).join("");$("#emptyState").classList.toggle("hidden",arr.length!==0);}
function updateCount(){$("#requestCount").textContent=requests.length;$("#favoriteCount").textContent=favorites.length;}
function toast(msg){let t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2400)}
function openModal(html){$("#modalContent").innerHTML=html;$("#modalBackdrop").classList.remove("hidden")}
function closeModal(){$("#modalBackdrop").classList.add("hidden")}
function requestForm(id){let x=listings.find(a=>a.id===id);openModal(`<div class="eyebrow">SERVICE REQUEST</div><h2 id="modalTitle">Request this service</h2><p><b>${x.title}</b><br>${x.game} · ${x.type} · $ ${x.price} / ${x.unit}</p><form id="requestForm"><label class="form-label">Your display name</label><input class="form-input" name="name" maxlength="24" required placeholder="Player name"><label class="form-label">What would you like help with?</label><textarea class="form-area" name="details" maxlength="300" required placeholder="Tell the coach what you want to practice…"></textarea><button class="btn btn-primary" type="submit">Save request</button></form><div class="notice">Demo only: this saves a request on this device. No payment is taken and no seller is contacted. Never share your password or account login.</div>`);$("#requestForm").addEventListener("submit",e=>{e.preventDefault();let f=new FormData(e.target);requests.push({title:x.title,game:x.game,price:x.price,name:f.get("name"),details:f.get("details"),date:new Date().toLocaleDateString(),status:"Saved locally"});localStorage.setItem("cart3rRequests",JSON.stringify(requests));updateCount();closeModal();toast("Request saved on this device.");});}
function showRequests(){openModal(`<div class="eyebrow">YOUR ACTIVITY</div><h2 id="modalTitle">My requests</h2><p>Requests saved in this browser on this device.</p>${requests.length?requests.map((r,i)=>`<div class="request-item"><b>${r.title}</b><small>${r.game} · $ ${r.price} · ${r.date} · ${r.status}</small><small>Player: ${escapeHtml(r.name)}</small></div>`).join(""):'<p>You have no saved requests yet. Explore the marketplace to get started.</p>'}<button class="btn btn-outline" id="clearRequests">Clear local requests</button><div class="notice">These are local demo records, not real orders. They are not sent to a seller or stored on a server.</div>`);let b=$("#clearRequests");if(b)b.addEventListener("click",()=>{requests=[];localStorage.removeItem("cart3rRequests");updateCount();showRequests();});}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function sellerForm(){openModal(`<div class="eyebrow">SELLER CORNER</div><h2 id="modalTitle">Submit a service draft</h2><p>Suggest a coaching or legitimate gameplay-help listing for future review.</p><form id="sellerForm"><label class="form-label">Display name</label><input class="form-input" name="seller" maxlength="24" required placeholder="Your player name"><label class="form-label">Game</label><select class="form-select" name="game">${GAMES.map(g=>`<option>${g}</option>`).join("")}</select><label class="form-label">Service type</label><select class="form-select" name="type"><option>Rank coaching</option><option>Level progression</option><option>Item help</option></select><label class="form-label">Service description</label><textarea class="form-area" name="desc" maxlength="240" required placeholder="Describe the fair-play help you offer…"></textarea><label class="form-label">Suggested price (USD)</label><input class="form-input" name="price" type="number" min="1" max="100" required placeholder="10"><button class="btn btn-primary">Save draft on this device</button></form><div class="notice">Demo only. This draft is not published, reviewed, or sent to an administrator. Real seller onboarding and payments are not enabled.</div>`);$("#sellerForm").addEventListener("submit",e=>{e.preventDefault();closeModal();toast("Draft noted — publishing is not enabled yet.");});}
$("#gameGrid").addEventListener("click",e=>{let b=e.target.closest("[data-game]");if(!b)return;selectedGame=selectedGame===b.dataset.game?"All":b.dataset.game;$("#gameFilter").value=selectedGame;renderGames();renderListings();document.querySelector("#services").scrollIntoView({behavior:"smooth"});});
$("#serviceGrid").addEventListener("click",async e=>{let fav=e.target.closest("[data-favorite]");if(fav){const id=Number(fav.dataset.favorite);favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];localStorage.setItem("cart3rFavorites",JSON.stringify(favorites));updateCount();renderListings();toast(favorites.includes(id)?"Service saved.":"Removed from saved.");return;}let share=e.target.closest("[data-share]");if(share){const item=listings.find(x=>x.id===Number(share.dataset.share));const url=new URL(location.href);url.hash="services";const message=item.title+" — "+item.game+" · $"+item.price+" per session · "+url.href;try{if(navigator.share)await navigator.share({title:"CART3R BOOST service",text:item.title+" — "+item.game,url:url.href});else{await navigator.clipboard.writeText(message);toast("Listing details copied to clipboard.");}}catch(err){if(err.name!=="AbortError")toast("Could not share this listing.");}return;}let req=e.target.closest("[data-request]");if(req)requestForm(Number(req.dataset.request));});
$("#favoritesToggle").addEventListener("click",()=>{showFavorites=!showFavorites;$("#favoritesToggle").classList.toggle("active",showFavorites);$("#favoritesToggle").innerHTML=(showFavorites?"★ Saved only":"☆ Saved")+" <span id=\"favoriteCount\">"+favorites.length+"</span>";renderListings();});
["searchInput","gameFilter","typeFilter","sortFilter"].forEach(id=>$("#"+id).addEventListener(id==="searchInput"?"input":"change",()=>{selectedGame="All";renderGames();renderListings();}));
$("#clearFilters").addEventListener("click",()=>{$("#searchInput").value="";$("#gameFilter").value="All";$("#typeFilter").value="All";$("#sortFilter").value="featured";selectedGame="All";renderGames();renderListings();});
$("#copyCashTag").addEventListener("click",async()=>{try{await navigator.clipboard.writeText("$tylerMarcum18");toast("Cash App $cashtag copied.");}catch(e){toast("Cash App $cashtag: $tylerMarcum18");}});
$("#ordersOpen").addEventListener("click",showRequests);$("#sellerOpen").addEventListener("click",sellerForm);$("#modalClose").addEventListener("click",closeModal);$("#modalBackdrop").addEventListener("click",e=>{if(e.target.id==="modalBackdrop")closeModal()});$("#mobileMenu").addEventListener("click",()=>document.querySelector("#games").scrollIntoView({behavior:"smooth"}));
renderGames();renderListings();updateCount();

// PUBLIC CHAT — connect a Supabase project to enable shared live messages.
// Paste your project's Project URL and anon/public key below after setup.
// Never put a service_role or secret key in website code.
const CHAT_SUPABASE_URL = "PASTE_SUPABASE_PROJECT_URL_HERE";
const CHAT_SUPABASE_ANON_KEY = "PASTE_SUPABASE_ANON_KEY_HERE";
let chatClient = null;
let chatChannel = null;
const chatStatus = document.querySelector("#chatStatus");
const chatMessages = document.querySelector("#chatMessages");
function setChatStatus(message, connected=false) {
  if (!chatStatus) return;
  chatStatus.textContent = (connected ? "● " : "● ") + message;
  chatStatus.classList.toggle("connected", connected);
}
function addChatMessage(message) {
  const empty = chatMessages.querySelector(".chat-placeholder");
  if (empty) empty.remove();
  if (chatMessages.querySelector('[data-message-id="' + message.id + '"]')) return;
  const item = document.createElement("article");
  item.className = "chat-message";
  item.dataset.messageId = message.id;
  const head = document.createElement("div");
  head.className = "chat-message-head";
  const name = document.createElement("strong");
  name.textContent = message.display_name;
  const time = document.createElement("time");
  time.textContent = new Date(message.created_at).toLocaleTimeString([], {hour:"numeric",minute:"2-digit"});
  const body = document.createElement("p");
  body.textContent = message.message;
  head.append(name,time); item.append(head,body); chatMessages.append(item);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}
async function startPublicChat() {
  if (!chatMessages || !window.supabase || CHAT_SUPABASE_URL.startsWith("PASTE_") || CHAT_SUPABASE_ANON_KEY.startsWith("PASTE_")) {
    setChatStatus("Setup required");
    chatMessages.innerHTML = '<div class="chat-placeholder">The chat room is ready, but the live server still needs its connection details. Admin setup is required before messages can be shared.</div>';
    return;
  }
  try {
    chatClient = window.supabase.createClient(CHAT_SUPABASE_URL, CHAT_SUPABASE_ANON_KEY);
    const {data,error} = await chatClient.from("public_chat_messages").select("id,display_name,message,created_at").order("created_at",{ascending:true}).limit(100);
    if (error) throw error;
    chatMessages.innerHTML = "";
    data.forEach(addChatMessage);
    chatChannel = chatClient.channel("cart3r-public-chat").on("postgres_changes",{event:"INSERT",schema:"public",table:"public_chat_messages"},payload=>addChatMessage(payload.new)).subscribe(status=>{
      if(status==="SUBSCRIBED") setChatStatus("Live chat connected",true);
      if(status==="CHANNEL_ERROR" || status==="TIMED_OUT") setChatStatus("Connection issue");
    });
  } catch(error) {
    setChatStatus("Could not connect");
    chatMessages.innerHTML = '<div class="chat-placeholder">Could not connect to the chat server. Check the Supabase setup and database policies.</div>';
  }
}
document.querySelector("#chatForm")?.addEventListener("submit",async event=>{
  event.preventDefault();
  const nameInput=document.querySelector("#chatName");
  const textInput=document.querySelector("#chatText");
  const display_name=nameInput.value.trim().replace(/\\s+/g," ").slice(0,20);
  const message=textInput.value.trim().slice(0,500);
  if(!display_name || !message) return;
  if(!chatClient) { toast("Public chat server is not connected yet."); return; }
  const sendButton=event.currentTarget.querySelector("button");
  sendButton.disabled=true;
  const {error}=await chatClient.from("public_chat_messages").insert({display_name,message});
  sendButton.disabled=false;
  if(error) { toast("Message could not be sent."); return; }
  textInput.value="";
});
startPublicChat();

const dailyChallenges=[["Fortnite","Practice 10 minutes of controlled edits and clean resets."],["Minecraft","Spend 10 minutes improving your aim in a safe practice world."],["Roblox","Learn one new mechanic in a game you enjoy."],["Call of Duty","Play one match focusing on map awareness and objective play."],["Rocket League","Complete 10 minutes of recoveries and aerial-control drills."]];
function setupDailyChallenge(){const today=new Date();const key="cart3rDaily_"+today.getFullYear()+"-"+(today.getMonth()+1)+"-"+today.getDate();const day=Math.floor(Date.UTC(today.getFullYear(),today.getMonth(),today.getDate())/86400000);const item=dailyChallenges[((day%dailyChallenges.length)+dailyChallenges.length)%dailyChallenges.length];const text=document.querySelector("#dailyChallengeText");const date=document.querySelector("#dailyChallengeDate");const button=document.querySelector("#dailyComplete");if(!text||!date||!button)return;text.textContent=item[0]+": "+item[1];date.textContent=today.toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"});if(localStorage.getItem(key)==="yes"){button.textContent="Completed today ✓";button.disabled=true;}button.addEventListener("click",()=>{localStorage.setItem(key,"yes");button.textContent="Completed today ✓";button.disabled=true;toast("Daily challenge completed! Nice work.");});}
setupDailyChallenge();
