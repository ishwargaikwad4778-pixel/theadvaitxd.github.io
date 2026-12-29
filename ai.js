/* ===== Custom flat emojis (also lives in ai.js so HTML version cannot kill them) ===== */
if(!window.__abIconsInAiJs){window.__abIconsInAiJs=1;

/* AdvaitMC flat gradient SVG icons (Discord/Nitro style, no image files) */
(function(){
 var ICONS={"package": "<path d=\"M12 3l9 5v8l-9 5-9-5V8z\"/><path d=\"M3 8l9 5 9-5M12 13v8\"/>", "scroll": "<path d=\"M7 4h11a2 2 0 012 2v12a2 2 0 01-2 2H7\"/><path d=\"M7 4a2 2 0 00-2 2v1h4M7 20a2 2 0 01-2-2v-1h4M11 9h6M11 13h6\"/>", "speaker": "<path d=\"M4 10v4h4l5 4V6l-5 4z\"/><path d=\"M16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11\"/>", "mute": "<path d=\"M4 10v4h4l5 4V6l-5 4z\"/><path d=\"M16 9l6 6M22 9l-6 6\"/>", "unlock": "<rect x=\"5\" y=\"11\" width=\"14\" height=\"9\" rx=\"2\"/><path d=\"M8 11V7a4 4 0 017.8-1.3\"/><circle cx=\"12\" cy=\"15.5\" r=\"1.4\" fill=\"currentColor\"/>", "lock": "<rect x=\"5\" y=\"11\" width=\"14\" height=\"9\" rx=\"2\"/><path d=\"M8 11V7a4 4 0 018 0v4\"/><circle cx=\"12\" cy=\"15.5\" r=\"1.4\" fill=\"currentColor\"/>", "crown": "<path d=\"M3 8l4.5 4L12 5l4.5 7L21 8l-1.6 9H4.6z\"/><path d=\"M5 20h14\"/>", "rocket": "<path d=\"M12 15c5-4 7-9 7-12-3 0-8 2-12 7l-3 7 7-3z\"/><circle cx=\"14.5\" cy=\"9.5\" r=\"1.8\"/><path d=\"M5 15c-1.5.5-2.5 2-3 5 3-.5 4.5-1.5 5-3\"/>", "swords": "<path d=\"M4 4l11 11M20 4L9 15\"/><path d=\"M14 4h6v6M10 4H4v6\"/><path d=\"M13 17l3 3M11 17l-3 3\"/>", "badge": "<path d=\"M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z\"/><path d=\"M9 12l2 2 4-4\"/>", "shield": "<path d=\"M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z\"/>", "sprout": "<path d=\"M12 21v-8\"/><path d=\"M12 13C12 9 9 6 4 6c0 5 3 8 8 7z\"/><path d=\"M12 11c0-4 3-7 8-7 0 5-3 8-8 7z\"/>", "temple": "<path d=\"M3 21h18M4 18h16M6 18v-7M10 18v-7M14 18v-7M18 18v-7M3 11l9-7 9 7z\"/>", "chat": "<path d=\"M21 12a8 8 0 01-8 8H4l2-3a8 8 0 1115-5z\"/><path d=\"M8.5 12h.01M12 12h.01M15.5 12h.01\" stroke-width=\"3\"/>", "game": "<rect x=\"2\" y=\"7\" width=\"20\" height=\"11\" rx=\"5.5\"/><path d=\"M7 11v4M5 13h4\"/><circle cx=\"16\" cy=\"11.5\" r=\"1\" fill=\"currentColor\"/><circle cx=\"18.5\" cy=\"14.5\" r=\"1\" fill=\"currentColor\"/>", "robot": "<rect x=\"4\" y=\"8\" width=\"16\" height=\"11\" rx=\"3\"/><path d=\"M12 8V4M8 4h8\"/><circle cx=\"9\" cy=\"13\" r=\"1.2\" fill=\"currentColor\"/><circle cx=\"15\" cy=\"13\" r=\"1.2\" fill=\"currentColor\"/><path d=\"M9.5 16.5h5\"/>", "heart": "<path d=\"M12 20.5S4 15.5 4 9.8A4.6 4.6 0 0112 7a4.6 4.6 0 018 2.8c0 5.7-8 10.7-8 10.7z\"/>", "eyeoff": "<path d=\"M3 12s3.5-6 9-6c2 0 3.7.8 5.1 2M21 12s-3.5 6-9 6c-2 0-3.7-.8-5.1-2\"/><path d=\"M4 4l16 16\"/>", "person": "<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c1.5-4 5-5.5 8-5.5s6.5 1.5 8 5.5\"/>", "palette": "<path d=\"M12 3a9 9 0 100 18c1.5 0 2-1 1.4-2.2-.5-1 .2-2.3 1.6-2.3H18a3.5 3.5 0 003.5-3.5C21.5 7.5 17.2 3 12 3z\"/><circle cx=\"7.5\" cy=\"10\" r=\"1.2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"7\" r=\"1.2\" fill=\"currentColor\"/><circle cx=\"16.5\" cy=\"10\" r=\"1.2\" fill=\"currentColor\"/>", "eyes": "<path d=\"M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "cart": "<path d=\"M3 4h2l2.4 12.2A2 2 0 009.4 18h8.9a2 2 0 002-1.6L22 8H6\"/><circle cx=\"10\" cy=\"21\" r=\"1.3\" fill=\"currentColor\"/><circle cx=\"18\" cy=\"21\" r=\"1.3\" fill=\"currentColor\"/>", "gem": "<path d=\"M7 3h10l4 6-9 12L3 9z\"/><path d=\"M3 9h18M12 21L8.5 9 12 3l3.5 6z\"/>", "sparkles": "<path d=\"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z\"/><path d=\"M19 15l.9 2.6L22.5 18.5l-2.6.9L19 22l-.9-2.6-2.6-.9 2.6-.9z\"/>", "fire": "<path d=\"M12 3s5 4.5 5 9.5A5 5 0 017 12.5c0-2 1-3.5 1-3.5s.3 1.3 1.5 2C9.5 8 10.5 5.5 12 3z\"/><path d=\"M12 21a3 3 0 01-3-3c0-2 3-4 3-4s3 2 3 4a3 3 0 01-3 3z\"/>", "book": "<path d=\"M5 3h13a1 1 0 011 1v17H6a2 2 0 01-2-2V4a1 1 0 011-1z\"/><path d=\"M4 19a2 2 0 012-2h13\"/>", "prohibited": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M5.5 5.5l13 13\"/>", "runner": "<circle cx=\"15\" cy=\"4.5\" r=\"1.8\"/><path d=\"M13 8l-3.5 2L7 13M13 8l2.5 3 3.5 1M13 8l-1 5 3 3v5M12 13l-4 2-1 5\"/>", "music": "<path d=\"M9 18V5l11-2v13\"/><circle cx=\"6.5\" cy=\"18\" r=\"2.5\"/><circle cx=\"17.5\" cy=\"16\" r=\"2.5\"/>", "pickaxe": "<path d=\"M4 4c6-2 14 2 16 8-5-4-11-5-16-3z\"/><path d=\"M12 9L5 21\"/>", "smile": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8.5 14.5a5 5 0 007 0\"/><path d=\"M9 9.5h.01M15 9.5h.01\" stroke-width=\"3\"/>", "check": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8 12.5l2.5 2.5L16 9.5\"/>", "target": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"1.3\" fill=\"currentColor\"/>", "phone": "<rect x=\"7\" y=\"2.5\" width=\"10\" height=\"19\" rx=\"2.5\"/><path d=\"M11 18.5h2\"/>", "arrowdown": "<path d=\"M12 3v16M6 13l6 6 6-6\"/>", "close": "<path d=\"M5 5l14 14M19 5L5 19\"/>", "expand": "<path d=\"M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5\"/>", "brain": "<path d=\"M9 4a3.5 3.5 0 00-3.5 3.5c-1.7.6-2.5 2-2.5 3.7 0 1.2.5 2.2 1.3 2.9A4 4 0 008 20.5c.6 0 1-.4 1-1V6c0-1.1 0-2 0-2z\"/><path d=\"M15 4a3.5 3.5 0 013.5 3.5c1.7.6 2.5 2 2.5 3.7 0 1.2-.5 2.2-1.3 2.9A4 4 0 0116 20.5c-.6 0-1-.4-1-1V6c0-1.1 0-2 0-2z\"/>", "camera": "<path d=\"M4 8h3l2-3h6l2 3h3a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V9a1 1 0 011-1z\"/><circle cx=\"12\" cy=\"13.5\" r=\"3.5\"/>", "mic": "<rect x=\"9\" y=\"3\" width=\"6\" height=\"11\" rx=\"3\"/><path d=\"M5.5 11a6.5 6.5 0 0013 0M12 17.5V21\"/>", "paperclip": "<path d=\"M20 12.5l-8.2 8.2a5 5 0 01-7-7L13 5.5a3.3 3.3 0 014.7 4.7l-8.2 8.2a1.7 1.7 0 01-2.4-2.4l7.4-7.4\"/>", "coin": "<ellipse cx=\"12\" cy=\"17\" rx=\"8\" ry=\"3.2\"/><path d=\"M4 17v-2.5c0 1.8 3.6 3.2 8 3.2s8-1.4 8-3.2V17\"/><circle cx=\"12\" cy=\"9\" r=\"6\"/><path d=\"M9.5 12V6l3 4V6M15 6v6\"/>"};
 var MAP={"📦": "package", "📜": "scroll", "🔊": "speaker", "🔇": "mute", "🔓": "unlock", "👑": "crown", "🚀": "rocket", "⚔️": "swords", "⚔": "swords", "🔰": "badge", "🌱": "sprout", "🏛️": "temple", "🏛": "temple", "💬": "chat", "🎮": "game", "🤖": "robot", "🙏": "heart", "🤫": "eyeoff", "👤": "person", "🎨": "palette", "👀": "eyes", "🛒": "cart", "💎": "gem", "🛡️": "shield", "🛡": "shield", "✨": "sparkles", "🔥": "fire", "📕": "book", "🚫": "prohibited", "🏃": "runner", "🎵": "music", "⛏️": "pickaxe", "⛏": "pickaxe", "😂": "smile", "✅": "check", "🔒": "lock", "🏹": "target", "📱": "phone", "👇": "arrowdown", "✖": "close", "✕": "close", "⛶": "expand", "🧠": "brain", "📷": "camera", "🎤": "mic", "📎": "paperclip", "🪙": "coin"};
 var keys=Object.keys(MAP).sort(function(a,b){return b.length-a.length;});
 var st=document.createElement('style');
 st.textContent='.ab-icon{display:inline-flex;width:1.3em;height:1.3em;vertical-align:-0.3em;color:#c084fc}'+
 '.ab-icon svg{width:100%;height:100%}'+
 '#advaitbot-btn{background:linear-gradient(145deg,#a855f7,#ec4899)!important;box-shadow:0 8px 28px rgba(217,70,239,.5)!important;color:#fff!important;display:flex!important;align-items:center;justify-content:center}'+
 '#advaitbot-btn .ab-icon{width:34px;height:34px;color:#fff}'+
 '#advaitbot-btn:hover{transform:scale(1.08) rotate(-4deg)}';
 document.head.appendChild(st);
 function icon(name){
   var s=document.createElement('span');s.className='ab-icon';
   s.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+ICONS[name]+'</svg>';
   return s;
 }
 function swap(node){
  if(node.nodeType===3){
   var t=node.nodeValue;
   if(!keys.some(function(k){return t.indexOf(k)>-1;}))return;
   var frag=document.createDocumentFragment(),rest=t;
   while(rest){
     var best=null,bi=-1;
     keys.forEach(function(k){var i=rest.indexOf(k);if(i>-1&&(bi<0||i<bi)){bi=i;best=k;}});
     if(!best){frag.appendChild(document.createTextNode(rest));break;}
     if(bi>0)frag.appendChild(document.createTextNode(rest.slice(0,bi)));
     frag.appendChild(icon(MAP[best])); rest=rest.slice(bi+best.length);
   }
   node.parentNode.replaceChild(frag,node); return;
  }
  if(node.nodeType===1&&!/SCRIPT|STYLE|TEXTAREA|INPUT/.test(node.tagName)&&!node.classList.contains('ab-icon')){
   Array.prototype.slice.call(node.childNodes).forEach(swap);
  }
 }
 function run(){
   if(!document.body)return;
   var btn=document.getElementById('advaitbot-btn');
   if(btn&&!btn.dataset.coin){btn.dataset.coin='1';btn.innerHTML='';btn.appendChild(icon('coin'));}
   swap(document.body);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
 [300,1000,2500].forEach(function(t){setTimeout(run,t);});
 var _obs=new MutationObserver(function(ms){
   _obs.disconnect();
   try{ms.forEach(function(m){m.addedNodes.forEach(function(n){
     if(n.nodeType===1&&n.classList&&n.classList.contains('ab-icon'))return;
     swap(n);
   });});}catch(e){}
   _obs.observe(document.documentElement,{childList:true,subtree:true});
 });
 _obs.observe(document.documentElement,{childList:true,subtree:true});
})();

}

// <--------------- BRAIN - ALL ANSWERS --------------->
const ADVAITBOT_BRAIN = [
{ keywords: ["18+", "nsfw", "porn", "sex", "nude", "horny", "onlyfans", "harm", "hurt people", "kill", "threat", "threaten", "suicide", "self harm", "rape", "abuse", "bully", "toxic", "swear", "gaali", "spam", "advertise", "hack", "cheat", "grief"], q: "Rule breaking?", a: "Nope, read these rules... 📜\n\n🚫 No NSFW / 18+ stuff - Instant Mute or Kick, Repeat = Ban\n⚠️ No Threats / Harming people - Instant Ban\n🤬 No Excessive Swearing - Warn → Mute → Kick\n🤝 No Toxicity / Disrespect - Warn → Mute → Kick\n🔗 No Advertising / Random Links - Delete + Warn → Mute → Kick\n🚫 No Spamming - Warn → Mute → Kick\n\nIf you do any of that, staff will handle it. Staff decisions are final.\n\nWant full rules? Just type 'rules'" },
{ keywords: ["rule", "rules", "punishment", "punish", "ban", "mute", "kick", "warn"], q: "What are rules?", a: "Chill, here are the rules 📜\n\n🚫 Spamming / Flooding → 1st: Warn, 2nd: 10m Mute, 3rd: 1h Mute, 4th: Kick\n📢 Unnecessary Pings → 1st: Warn, 2nd: 30m Mute, 3rd: 1d Mute\n🤝 Toxicity / Disrespect → 1st: Warn, 2nd: 1h Mute, 3rd: 1d Mute, 4th: Kick\n🤬 Excessive Swearing → 1st: Warn, 2nd: 10m Mute, 3rd: 1h Mute, 4th: Kick\n🔗 Advertising / Random Links → 1st: Delete + Warn, 2nd: 1h Mute, 3rd: Kick\n🔞 NSFW Content → Instant 1d Mute or Kick, Repeat: Ban\n⚠️ Threats / Harmful Behavior → Instant Ban\n🚨 Self-harm Threats / Jokes → Instant Mute + Staff Review\n🎫 Ticket Spam / Application Spam → 1st: Warn, 2nd: 1h Mute, 3rd: Kick\n⚙️ Bypassing Punishments → Instant Ban\n🚫 No NSFW memes, sexual jokes, explicit or shock content → Delete + Mute → Kick / Ban\n😂 Dark humor is allowed only if it doesn't break other rules!\n📘 Saying 'I never read the rules' is NOT an excuse.\n👑 Staff decisions are final." },
{ keywords: ["website game", "web game", "break game", "destroy game", "destroy website", "break website", "break advaitmc", "how to play game", "play game", "game on website", "shoot website", "throw block", "drag block"], q: "How to play website game?", a: "OH YOU FOUND IT?! 🎮💥 THE DESTROY MODE!\n\nHere's how to play:\n\n1. Click the 🎮 button at bottom-right corner\n2. Click the big 🧱 block - BOOM! 20 MYSTERY blocks appear!\n3. Every block is ??? - you don't know what it is until you break it\n4. HOLD a block to GRAB it - drag it anywhere\n5. FLICK it FAST to SHOOT / THROW it at the website!\n6. Buttons at bottom: ⟳ Rotate • ⇋ Flip • 🏀 Bounce • 👁️ Reveal power\n7. Double-tap a block = Flip it\n\nSECRET POWERS - each block is random:\n🏀 BOUNCY - bounces like crazy\n🧲 STICKY - sticks to anything\n🧱 HEAVY - falls FAST, hits HARD\n🪶 LIGHT - floats down slow\n👻 FLOATING - floats in VOID, no gravity!\n\nDESTROYING:\n1st hit on title / card = it starts HANGING + wobbling\n2nd hit = it FALLS OFF and reveals a sticky note behind! Like 'did you just brake that?' 😭\n\nNEW: 🔥 COMBO - hit 3 things in 2 sec = bonus! 📱 Shake phone = blocks fly! Type 'advait' + Enter = secret page!\n\nBOSS: Creeper appears SUDDENLY while you play - it SHOOTS fireballs at your blocks! Kill it (10 HP) → Ender Dragon appears (20 HP, flies, shoots 2 fireballs)! Kill Dragon = +500!\n\nEXIT:\n✖ Exit - Keep My Art = closes game, destruction STAYS so you can explore it\n↺ Reset Website = brings everything back clean\n\nGo try shooting the big title 'Make your mark on AdvaitMC' first!" },
{ keywords: ["election", "elections", "mayor", "vote for mayor", "voting", "constitution", "mayor poll", "anti-vote", "election party"], q: "Elections / Mayor?", a: "🗳️ ADVAITMC ELECTIONS - Power to the players!\n\nAdvaitMC is NOT run on one person's mood. It runs on the CONSTITUTION.\n\n👑 MAYOR - Elected EVERY WEEK:\nMonday: Campaign starts - Make a Party (2-3 friends)\nFriday: Voting\nSaturday: New Mayor takes over for 1 week\n\n📊 MAYOR POLLS:\nNo proof = No update!\nNeeds 20+ votes + 60% YES to pass\nMayor must show poll screenshot to Owner\n\n⚖️ ANTI-VOTE:\nIf Mayor does nothing for 3 days, community can remove him\nNeeds 60% YES + 15 votes\nKicked Mayor can't run again for 2 weeks\n\n🚫 RED LINES - NEVER, even if 100% vote YES:\nNo NSFW mods, No hacks, No pay-to-win, No doxxing\n\n⚖️ MAYOR ADMIN RULE:\n❌ 'Admin mute this guy'\n✔️ 'Admin please mute this guy + proof' - Admin checks proof and decides\n\nSee full Elections section on this website - between Team and Info!" },
{ keywords: ["discord", "join discord", "discord invite", "discord link", "info page"], q: "How to join Discord?", a: "No stress, easy one!\nTo join our Discord:\n1. On this website, go to top bar\n2. Click the 4th option 'Info'\n3. Click 'Discord ↗️'\nIt will take you straight to our server." },
{ keywords: ["ticket", "support ticket", "need help in server", "server problem", "report player", "report bug"], q: "How to make a ticket?", a: "Easy!\n1. Go to #create-a-ticket in 'Support...' Section\n2. Click on 'create a tick'\n3. Describe your problem and hit 'submit'\nIt will make a private channel with you and the staff. Just wait for someone to reply." },
{ keywords: ["apply for mod", "become mod", "staff application", "mod application", "become staff", "apply for staff", "become builder"], q: "How to apply for mod / staff?", a: "Want to join the team? Nice!\n1. Go to #Apply-for-mod in 'Support...' Section in Discord\n2. Start your application with Appy in private DMs\n3. Wait for it to be accepted or denied.\n\nP.S. Senior Moderator role is still EMPTY - you could be there! 👀" },
{ keywords: ["economy commands", "server commands", "daily reward", "gem shop", "sell items", "auction house", "server jobs", "coinflip"], q: "Economy Commands?", a: "Here you go 💰\n/cfz [amount] - Coinflip (50/50 to double it) - Example: /cfz 100\n/daily - Daily reward\n/ah - Auction House\n/jobs - List of jobs to earn money\n/shop - Shop GUI\n/sell - Sell GUI" },
{ keywords: ["teleport", "rtp", "lobby", "spawn", "tp"], q: "Teleport Commands?", a: "🗺️ TELEPORT:\n/rtp - Random teleport\n/lobby - Teleport to lobby\n/spawn - Teleport to spawn" },
{ keywords: ["set home", "home command", "homes", "player base"], q: "Home Commands?", a: "🏠 HOMES:\n/home create [name] - Example: /home create base\n/homes - Shows all your homes\n/home delete [name] - Deletes that home" },
{ keywords: ["warp", "pw", "player warp"], q: "Warp Commands?", a: "📍 PLAYER WARPS:\n/pw create [name] - Example: /pw create shop\n/pw [name] - Example: /pw shop\n/pw - Shows all player warps\n/pw delete [name] - Deletes your warp" },
{ keywords: ["discord help", "discord commands", "bolt bot"], q: "Discord Help?", a: "💥 DISCORD HELP:\n@Bolt Bot AI - Chat with Bolt - Example: @Bolt hello\n/suggest - Submit suggestion - Example: /suggest add pvp\ntickets - Go in #create-a-ticket\napply for mod - Go in #Apply-for-mod\n/fun 8ball - Example: /fun 8ball will i win?\n/rate - Rate anything" },
{ keywords: ["ip", "server ip", "server address", "what is ip", "join ip"], q: "What is Server IP?", a: "So the IP is Not configured yet.\nWe are paused for Season 2 right now. The new IP will be shared on Discord + this website when Season 2 starts. Join Discord to get it first!" },
{ keywords: ["how to join advaitmc", "how to join server", "join advaitmc", "join server", "connect to advaitmc"], q: "How to join Minecraft?", a: "Super easy, chill:\n1. Open Minecraft\n2. Go to Multiplayer\n3. Click Add Server\n4. Paste our IP in IP bar (Not configured yet - coming in Season 2)\n5. Paste 'AdvaitMC' in Name bar\n6. Hit Enter and Play!\n\nFor Bedrock / Phone, ask me 'How to join on phone?'" },
{ keywords: ["bedrock", "join on phone", "join on mobile", "pocket edition", "join on console", "join on xbox", "join on ps4", "join on ps5"], q: "How to join on Bedrock / Phone?", a: "For Bedrock / Phone:\n1. Go to Play\n2. Go to Servers\n3. Scroll down to Add Servers / My Servers\n4. Put IP [Not configured yet] in IP bar\n5. Put 'AdvaitMC' in Name bar\n6. Put Port as default\n7. Hit Save and Join!" },
{ keywords: ["server version", "which version", "what version", "minecraft version for advaitmc", "server update"], q: "What version?", a: "We use the Latest Version.\nAnd we use special plugins so old version AND new version players can still join even if the server delays to be updated. So no worry about version, just join with what you have!" },
{ keywords: ["gamemode", "gamemodes", "modes", "what can i play", "lifesteal", "skyblock", "oneblock", "parkour", "tnt", "head steal"], q: "What gamemodes?", a: "We have a lot:\n⚔️ Survival\n❤️ Lifesteal\n🧱 OneBlock\n☁️ SkyBlock\n🏃 Parkour\n💥 TNT Run\n💀 Head Steal" },
{ keywords: ["earn money in advaitmc", "richest in advaitmc", "richest player", "server economy", "make money in server", "giveaway", "giveaways"], q: "What is AdvaitMC about?", a: "Simple - earn money and be the richest player!\nWith giveaways and events, jobs, shops, auction house and more. Grind, trade, win events and climb to #1 richest!" },
{ keywords: ["is server online", "is server up", "is server down", "server paused", "server status"], q: "Is server online?", a: "Right now the server is PAUSED for Season 2 ⏸️\nWe are rebuilding everything bigger and better. Join Discord to know when it starts - you don't want to miss Day 1!" },
{ keywords: ["what is advaitmc", "about advaitmc", "what is this", "project", "server about"], q: "What is AdvaitMC?", a: "AdvaitMC is a server offering multiple game modes with a fun community! 🎮\nSurvival, Lifesteal, OneBlock, SkyBlock, Parkour, TNT Run, Head Steal - all in one place." },
{ keywords: ["why paused", "why is it paused", "why down", "why closed", "why offline"], q: "Why is server paused?", a: "We paused AdvaitMC to make our Season 2.\nWe want Season 2 to be way bigger and better, so we paused to rebuild everything properly." },
{ keywords: ["season 2", "when season 2", "season 2 launch", "season 2 release", "when will it start", "when is season 2", "launch date"], q: "When is Season 2?", a: "🚀 SEASON 2 LAUNCH:\n📅 20/09/2027\n🕓 16:10 (4:10 PM)\n\nMark your calendar! Join Discord so you don't miss Day 1!\n\n🗳️ NEW IN SEASON 2 - ELECTIONS!\nEvery week YOU elect the Mayor! Make a Party (2-3 friends), campaign Monday, vote Friday, new Mayor Saturday.\nMayor polls need 20+ votes + 60% YES + proof. If Mayor does nothing for 3 days, Anti-Vote can kick him!\nRed Lines NEVER allowed: No NSFW, No hacks, No pay-to-win, No doxxing.\n\nAsk me 'Elections' for full Constitution!" },
{ keywords: ["whats new", "what is new", "new in season 2", "season 2 features", "paid perks", "perks", "ranks"], q: "What's new in Season 2?", a: "Season 2 is planning to offer:\n✨ Paid Perks\n🎮 More Game Modes\n🌍 A Wider Community\n🗳️ ELECTIONS - Weekly Mayor voted by YOU! Constitution, Mayor Polls, Anti-Vote\n\nBigger, better, and more fun than Season 1!" },
{ keywords: ["will i lose", "keep money", "keep rank", "money reset", "rank reset", "will my rank", "will my money", "server wipe", "season reset"], q: "Will I lose my money / ranks?", a: "Good news!\nNo one's money or ranks will be removed till the launch of Season 2.\nYour progress is safe!" },
{ keywords: ["season 2 trailer", "server trailer", "sneak peek", "sneak peak", "season 2 teaser"], q: "Where are trailers?", a: "Trailers will be dropped in our Discord server!\nGo to #sneak-peaks channel in 'Important' section.\nJoin Discord from the Info page on this website to see them first!" },
{ keywords: ["who is advait", "who is the owner", "owner of advaitmc", "founder of advaitmc", "theadvaitxd", "who made advaitmc", "who created advaitmc", "who made this server", "who created this server", "who made the server"], q: "Who is Advait?", a: "👑 Advait (TheAdvaitXD) is the Owner and Founder of AdvaitMC Empire.\nHe started everything." },
{ keywords: ["who is foxy", "foxy", "who is the manager", "manager of advaitmc"], q: "Who is Foxy?", a: "🦊 Foxy is our most trusted staff member with the role Manager.\nSecond in command, the person who keeps everything running." },
{ keywords: ["who is liam", "who is liam larry", "liam larry", "liam_larry", "liam", "larry", "tell me about liam"], q: "Who is Liam?", a: "🔰 Liam_Larry - Moderator\n\nExperienced Moderator. He helps moderate the community and support players.\n\nIf you need help, you can ask him in Discord!" },
{ keywords: ["who is leo", "leo", "tell me about leo"], q: "Who is Leo?", a: "🔰 Leo - Moderator\n\nExperienced Moderator. He helps moderate the community and support players.\n\nIf you need help, you can ask him in Discord!" },
{ keywords: ["who are the moderators", "who are mods", "moderators", "mods", "moderator"], q: "Who are the Moderators?", a: "🛡️ Our Trusted Moderators:\n\n• Liam_Larry - Experienced Moderator\n• Leo - Experienced Moderator\n\nThey are the perfect people who can help you with any problem!\n\nAsk me 'Who is Leo?' or 'Who is Liam?' for just one of them." },
{ keywords: ["dragon staff", "star staff", "trainee", "new staff", "staff members"], q: "Who are the new Staff?", a: "🌟 Our 2 New Staff:\n\n• Dragon - Trainee\n• Star - Trainee\n\nThey are still training but they are very sharp and good at what they do!" },
{ keywords: ["advaitmc team", "staff team", "server team", "who is staff", "admins", "hierarchy", "roles", "who runs"], q: "Who is the Team?", a: "👑 ADVAITMC TEAM:\n\n👑 Owner: Advait (TheAdvaitXD) - Founder of AdvaitMC Empire\n🦊 Manager: Foxy - Most trusted staff\n🛡️ Moderators: Liam_Larry + Leo - Experienced, here to help you\n🌟 Trainees: Dragon + Star - New, sharp, and learning fast\n\n⚠️ Senior Moderator role is still EMPTY - you could be there!\n\nAdmins: Foxy, Liam Larry, Leo, Star, Dragon" },
{ keywords: ["senior moderator", "senior mod", "senior mod", "empty role", "vacancy"], q: "Senior Moderator?", a: "Senior Moderator role is still EMPTY! 👀\nThat could be YOU. Apply in #Apply-for-mod in Discord and prove yourself!" },
{ keywords: ["server event", "server events", "advaitmc event", "build battle event", "pvp event"], q: "What events do you have?", a: "Yup, AdvaitMC does offer events!\nBut they are not always occasional - some can be sudden SURPRISE events! 👀\nKeep your eyes on #Giveaway and #Announcement in 'Important' category in Discord. All requirements will be there with the event." },
{ keywords: ["how to join event", "join event", "sign up event", "event signup"], q: "How to join events?", a: "Easy - keep your eyes on #Giveaway and #Announcement in 'Important' category in Discord.\nAll the requirements will be provided there with the event. Just follow them!" },
{ keywords: ["advaitmc youtube", "advait youtube", "youtube channel of advait", "advaitmc instagram", "advaitmc socials"], q: "YouTube / Socials?", a: "📺 Our YouTube channel:\nGo to 'Info' category on this very website - top bar, 4th option - there you can get the link to our YouTube channel!" },
{ keywords: ["suggest idea for advaitmc", "server suggestion", "suggestion for server", "idea for advaitmc"], q: "How to suggest ideas?", a: "To suggest ideas:\n1. Go to any channel where you have permission to type in Discord\n2. Type /Suggest and hit Enter\n3. A form will pop up - fill in your idea there and hit Enter\n\nYour idea will go to the #Suggestion channel to be voted on!" },
{ keywords: ["giveaway", "giveaways", "free gems", "free rank", "prize", "win giveaway"], q: "How to join giveaways?", a: "🎁 To join giveaways:\nGo to #Giveaway channel in our Discord in the Important category.\nAll the information on how to enter will be provided there itself. Good luck!" },
{ keywords: ["announcement", "announcements", "server news", "server updates"], q: "Where are announcements?", a: "Keep your eyes on #Announcement channel in 'Important' category in Discord for all events, updates, and news!" },
{ keywords: ["are you real", "are you ai", "are you human", "are you robot"], q: "Are you real AI?", a: "Haha, I'm AdvaitBot - chill helper bot for AdvaitMC.\nI'm not a big AI like ChatGPT, I just know everything about AdvaitMC. But I try my best to be chill like Advait 😎" },
{ keywords: ["thank", "thanks", "thank you", "thx"], q: "Thanks", a: "Anytime! Chill 😎\nIf you need anything else about AdvaitMC, just ask me. And join Discord - that's where all the fun is!" },
{ keywords: ["bye", "goodbye", "see you", "gtg"], q: "Bye", a: "See you! 👋\nCome back anytime. And don't forget - Season 2 is coming, stay ready!" },
{ keywords: ["hi", "hello", "hey", "yo", "namaste", "hola"], q: "Hi", a: "Hey! 👋 Chill, I'm AdvaitBot.\nAsk me anything about AdvaitMC - How to Join, Season 2, Team, Events, Rules, or just ask me for a joke!" },
{ keywords: ["msd","ms dhoni","dhoni","mahi"], q: "Who is MSD?", a: "MSD = MS Dhoni 🏏 Captain Cool, Thala for a reason!" },
{ keywords: ["who are you", "your name", "advaitbot"], q: "Who are you?", a: "I'm AdvaitBot! 🤖\nChill helper for AdvaitMC. I can help you with Minecraft, Discord, Season 2, Team, Events, Rules, Tickets, and Commands. All in easy language." },
{ keywords: ["my rank", "what is my rank", "what rank am i", "my role"], q: "What is my rank?", a: "__MY_RANK__" },
];
const ADVAITBOT_QUIZ = [
  { q: "Q1/5: Who is the Owner of AdvaitMC?", answers: ["advait","theadvaitxd"] },
  { q: "Q2/5: When is Season 2? (just the date)", answers: ["20/09/2027","20-09-2027","20 09 2027","20 september","september 20","20/9/2027"] },
  { q: "Q3/5: Who is the Manager?", answers: ["foxy"] },
  { q: "Q4/5: How many Gems is Mythic rank?", answers: ["1499","1,499","1499 gems"] },
  { q: "Q5/5: Senior Moderator role is...? (empty / filled)", answers: ["empty","open"] },
];
let advaitbotQuizActive = false;
let advaitbotQuizIndex = 0;
let advaitbotQuizScore = 0;
function startAdvaitBotQuiz(){
  advaitbotQuizActive = true; advaitbotQuizIndex = 0; advaitbotQuizScore = 0;
  addAdvaitBotMsg("🎯 QUIZ MODE ON! I ask, YOU answer!\nType 'stop quiz' anytime to quit.\n\n" + ADVAITBOT_QUIZ[0].q, 'bot', false);
}
function handleAdvaitBotQuizAnswer(text){
  let clean = text.toLowerCase().trim();
  if(clean === "stop quiz" || clean === "quit" || clean === "stop"){
    advaitbotQuizActive = false;
    addAdvaitBotMsg(`Quiz stopped! Score: ${advaitbotQuizScore}/${advaitbotQuizIndex} - Type 'quiz me' to try again!`, 'bot', false);
    return;
  }
  let cur = ADVAITBOT_QUIZ[advaitbotQuizIndex];
  let correct = cur.answers.some(a => clean.includes(a));
  if(correct){ advaitbotQuizScore++; addAdvaitBotMsg(`✅ CORRECT! Score: ${advaitbotQuizScore}/${advaitbotQuizIndex+1}`, 'bot', false); }
  else { addAdvaitBotMsg(`❌ Nope! Correct was: ${cur.answers[0]}\nScore: ${advaitbotQuizScore}/${advaitbotQuizIndex+1}`, 'bot', false); }
  advaitbotQuizIndex++;
  if(advaitbotQuizIndex >= ADVAITBOT_QUIZ.length){
    advaitbotQuizActive = false;
    let msg = advaitbotQuizScore === 5 ? "👑 PERFECT 5/5! You are a TRUE AdvaitMC legend!" : advaitbotQuizScore >= 3 ? `Nice! ${advaitbotQuizScore}/5 - Pretty good!` : `You got ${advaitbotQuizScore}/5 - Go read the Team page and try again! 😅`;
    setTimeout(()=>addAdvaitBotMsg(`🎯 QUIZ DONE!\n${msg}\nType 'quiz me' to play again!`, 'bot', false), 600);
    let mem = getAdvaitMemory(); mem.quizBest = Math.max(mem.quizBest||0, advaitbotQuizScore); saveAdvaitMemory(mem);
  } else {
    setTimeout(()=>addAdvaitBotMsg(ADVAITBOT_QUIZ[advaitbotQuizIndex].q, 'bot', false), 600);
  }
}
const DISCORD_WEBHOOK_URL = ""; // REMOVED: was exposed publicly, regenerate in Discord, never commit webhook URLs
async function sendToDiscordWebhook(content){
  if(!DISCORD_WEBHOOK_URL || !DISCORD_WEBHOOK_URL.includes("/api/webhooks/")) return false;
  try{ let res = await fetch(DISCORD_WEBHOOK_URL, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ content: content.slice(0,1900) }) }); return res.ok; }catch(e){ return false; }
}
// --- MEMORY + RANK - NEW ---
function getAdvaitMemory(){
  try{ let m = JSON.parse(localStorage.getItem('advaitbot_memory_v17') || '{}'); return { name: m.name||"", rank: m.rank||"", asked: m.asked||[], lastQ: m.lastQ||"", lastA: m.lastA||"", quizBest: m.quizBest||0 }; }catch(e){ return {name:"",rank:"",asked:[],lastQ:"",lastA:"",quizBest:0}; }
}
function saveAdvaitMemory(mem){ localStorage.setItem('advaitbot_memory_v17', JSON.stringify(mem)); }
function getAbDisplayName(){
  let mem = getAdvaitMemory();
  if(mem.rank && mem.name) return mem.rank + ' ' + mem.name;
  if(mem.rank) return mem.rank;
  if(mem.name) return mem.name;
  return "";
}
function detectRank(input){
  let lower = input.toLowerCase();
  // "i am mythic" / "my rank is champion" / "i have scout" / "rank mythic"
  let m = lower.match(/(?:my rank is|i am|i'm|im|i have|rank is|rank)\s+(scout|ranger|champion|mythic|owner|manager|moderator|senior moderator|trainee)/);
  if(!m) return null;
  // Don't treat "what is my rank" as setting rank
  if(lower.includes("what") && lower.includes("rank")) return null;
  let r = m[1];
  if(r === "senior moderator") return "Senior Moderator";
  return r.charAt(0).toUpperCase()+r.slice(1);
}
function detectName(input){
  let lower = input.toLowerCase();
  // If it's a rank sentence, don't steal it as name
  if(detectRank(input)) return null;
  let m = lower.match(/(?:i am|i'm|im|my name is|call me)\s+([a-zA-Z0-9_]{2,16})/);
  if(!m) return null;
  let name = m[1].replace(/[^a-zA-Z0-9_]/g,'');
  // Block rank words + bot words from becoming name
  if(["advaitbot","bot","minecraft","minecraftplayer","player","admin","moderator","owner","staff","scout","ranger","champion","mythic","manager","trainee"].includes(name.toLowerCase())) return null;
  if(name.length < 2 || name.length > 16) return null;
  return name;
}
function getAdvaitBotScores(){
  try{ return JSON.parse(localStorage.getItem('advaitbot_scores') || '{}'); }catch(e){ return {}; }
}
function saveAdvaitBotScore(question, answer, delta){
  let scores = getAdvaitBotScores();
  let key = question.toLowerCase().trim().slice(0,80);
  if(!scores[key]) scores[key] = { score: 0, answer: answer.slice(0,300), count: 0 };
  scores[key].score += delta; scores[key].count += 1; scores[key].answer = answer.slice(0,300);
  if(scores[key].score > 100) scores[key].score = 100;
  if(scores[key].score < -100) scores[key].score = -100;
  localStorage.setItem('advaitbot_scores', JSON.stringify(scores));
  return scores[key].score;
}
function isBlacklisted(question){
  let scores = getAdvaitBotScores();
  let key = question.toLowerCase().trim().slice(0,80);
  return scores[key] && scores[key].score <= -90;
}
function isTrustedAnswer(question){
  let scores = getAdvaitBotScores();
  let key = question.toLowerCase().trim().slice(0,80);
  return scores[key] && scores[key].score >= 100 ? scores[key] : null;
}
let advaitbotLastQA = { q: "", a: "" };
let advaitbotReportQA = { q: "", a: "", btn: null };
function toggleAdvaitBot(){
  const box=document.getElementById('advaitbot-box');
  if(!box) return;
  box.classList.toggle('open');
  if(box.classList.contains('open')){ try{abRestoreChat();}catch(e){} try{abAddAttachButton();}catch(e){} }
  if(box.classList.contains('open') && document.getElementById('advaitbot-messages').innerHTML===''){
    let mem = getAdvaitMemory();
    let display = getAbDisplayName();
    let greet = display ? `Hey ${display}! 👋 I'm AdvaitBot 🤖\nAsk me anything - How to Join, Season 2, Elections, Team, Events, Rules, Website Game, or just say 'Tell me a joke'!` : "Hey! I'm AdvaitBot 🤖 Chill helper for AdvaitMC.\nAsk me anything - How to Join, Season 2, Elections, Team, Events, Rules, Website Game, or just say 'Tell me a joke'!";
    if(!mem.rank) greet += `\n\nTip: Tell me your rank - type 'I am Mythic' and I'll remember it! 👑`;
    if(mem.lastQ) greet += `\n\n🧠 Last time you asked: "${mem.lastQ}"\nWant me to continue on that? Or type 'quiz me' to play!`;
    else greet += `\n\nTip: Type 'quiz me' - I will quiz YOU! 🎯`;
    if(mem.quizBest) greet += `\n🏆 Your quiz best: ${mem.quizBest}/5`;
    addAdvaitBotMsg(greet, 'bot', false);
  }
}
function toggleAdvaitBotExpand(e){ if(e) e.stopPropagation(); document.getElementById('advaitbot-box').classList.toggle('expanded'); }
function abMdTable(h){
  const lines=h.split('\n'); let out=[],i=0;
  const cells=l=>l.trim().replace(/^\||\|$/g,'').split('|').map(c=>c.trim());
  while(i<lines.length){
    if(/^\s*\|.*\|\s*$/.test(lines[i])&&i+1<lines.length&&/^\s*\|[\s:|-]+\|\s*$/.test(lines[i+1])){
      const head=cells(lines[i]); i+=2; let rows=[];
      while(i<lines.length&&/^\s*\|.*\|\s*$/.test(lines[i])){rows.push(cells(lines[i]));i++;}
      out.push('<div style="overflow-x:auto;margin:8px 0"><table style="border-collapse:collapse;width:100%;font-size:.92em;background:rgba(255,255,255,.04);border-radius:10px;overflow:hidden"><thead><tr>'+head.map(c=>'<th style="text-align:left;padding:8px 10px;border:1px solid rgba(168,85,247,.35);background:rgba(168,85,247,.18)">'+c+'</th>').join('')+'</tr></thead><tbody>'+rows.map((r,ri)=>'<tr style="background:'+(ri%2?'rgba(255,255,255,.03)':'transparent')+'">'+r.map(c=>'<td style="padding:7px 10px;border:1px solid rgba(168,85,247,.25)">'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>');
    } else {out.push(lines[i]);i++;}
  }
  return out.join('\n');
}
function addAdvaitBotMsg(text, who, showReport=true){
  if(who==='user' && window._abSuppressUserOnce){ window._abSuppressUserOnce=false; return null; }
  const box=document.getElementById('advaitbot-messages');
  if(!box) return;
  const div=document.createElement('div');
  div.className='ab-msg ab-'+who;
  const txt=document.createElement('div');
  if(who==='bot'){
    let h=String(text).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    h=h.replace(/^#{1,4}\s*(.+)$/gm,'<b style="font-size:1.08em">$1</b>')
       .replace(/^---+$/gm,'<hr style="border:none;border-top:1px solid #ffffff33;margin:8px 0">')
       .replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>')
       .replace(/(^|\n)\*\s+/g,'$1• '); h=abMdTable(h); h=h
       .replace(/\n/g,'<br>');
    txt.innerHTML=h;
  } else txt.textContent=text;
  div.appendChild(txt);
  if(who==='bot' && showReport){
    const btn=document.createElement('button');
    btn.className='ab-report-btn';
    btn.style.cssText='background:transparent!important;background-color:transparent!important;border:none!important;color:#b8f26a!important;font-size:11px!important;cursor:pointer!important;margin-top:6px!important;padding:0!important;text-align:left!important;box-shadow:none!important;outline:none!important';
    btn.textContent='⭐ How was the response?';
    btn.onclick=()=>openAdvaitBotReport(text, btn);
    div.appendChild(btn);
  }
  box.appendChild(div);
  box.scrollTop=box.scrollHeight;
  return div;
}
let advaitbotReportType = 'bad';
let advaitbotReportReason = '';
function setAdvaitBotReportType(type){
  advaitbotReportType = type; advaitbotReportReason = '';
  let g=document.getElementById('report-good-options'); if(g) g.style.display = type === 'good' ? 'block' : 'none';
  let b=document.getElementById('report-bad-options'); if(b) b.style.display = type === 'bad' ? 'block' : 'none';
  let goodBtn = document.getElementById('report-good-btn'); let badBtn = document.getElementById('report-bad-btn');
  if(goodBtn){ goodBtn.style.background = type === 'good' ? '#a3e635' : '#333'; goodBtn.style.color = type === 'good' ? '#172010' : '#fff'; }
  if(badBtn){ badBtn.style.background = type === 'bad' ? '#ef4444' : '#333'; badBtn.style.color = '#fff'; }
}
function selectAdvaitBotReason(btn, reason){
  advaitbotReportReason = reason;
  document.querySelectorAll('#advaitbot-report-panel button').forEach(b => b.style.outline = '');
  btn.style.outline = '2px solid #a3e635';
}
function openAdvaitBotReport(botAnswer, btn){
  advaitbotReportQA = { q: advaitbotLastQA.q, a: botAnswer, btn: btn };
  advaitbotReportReason = '';
  const note = document.getElementById('advaitbot-report-note'); if(note) note.value = '';
  setAdvaitBotReportType('bad');
  let p=document.getElementById('advaitbot-report-panel'); if(p) p.classList.add('open');
}
function closeAdvaitBotReport(){ let p=document.getElementById('advaitbot-report-panel'); if(p) p.classList.remove('open'); }
async function sendAdvaitBotFeedback(){
  let type = advaitbotReportType;
  let reason = advaitbotReportReason || (type === 'good' ? 'Good' : 'Wrong');
  let noteEl = document.getElementById('advaitbot-report-note');
  let note = noteEl ? noteEl.value.trim() : '';
  if(note) reason += ' | Note: ' + note;
  let delta = type === 'good' ? 10 : -10;
  let newScore = saveAdvaitBotScore(advaitbotReportQA.q, advaitbotReportQA.a, delta);
  let emoji = type === 'good' ? '✅' : '🚨';
  let extra = newScore <= -90 ? '⛔ BLACKLISTED' : newScore >= 100 ? '⭐ TRUSTED' : '';
  let payload = `${emoji} **${type.toUpperCase()} Review (${newScore}/100)** ${extra}\n**Q:** ${advaitbotReportQA.q}\n**A:** ${advaitbotReportQA.a.slice(0,400)}\n**Reason:** ${reason}\n🕓 ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}`;
  let ok = await sendToDiscordWebhook(payload);
  if(advaitbotReportQA.btn){
    let done=document.createElement('div'); done.className='ab-report-done'; done.style.cssText='background:transparent;color:#b8f26a;font-size:12px;margin-top:6px';
    if(newScore <= -90) done.textContent='⛔ Blacklisted (-90). Will not use again.';
    else if(newScore >= 100) done.textContent='⭐ Trusted (+100)! Will use first.';
    else if(type === 'good') done.textContent=`Thanks! Score: ${newScore} 👍 Good noted!` + (ok ? " Sent to Discord!" : " (Discord failed)");
    else done.textContent=`Thanks! Score: ${newScore} 👎 Will fix this.` + (ok ? " Sent to Discord!" : " (Discord failed)");
    advaitbotReportQA.btn.replaceWith(done);
  }
  closeAdvaitBotReport();
}
function findAdvaitBotAnswer(input){
  let lower = " " + input.toLowerCase().replace(/[?!.,]/g," ") + " ";
  let clean = lower.replace(/\s+/g," ").trim();
  if(["hi","hii","hey","heyy","hello","yo","namaste","hola","hi advait","hey advait","hi advaitbot","hello advaitbot"].includes(clean)){
    return "Hey! 👋 Chill, I'm AdvaitBot.\nAsk me anything about AdvaitMC - How to Join, Season 2, Elections, Team, Events, Rules, Website Game, or just say 'Tell me a joke'!";
  }
  if(["bye","goodbye","see you","gtg","bye bye"].includes(clean)){
    return "See you! 👋\nCome back anytime. And don't forget - Season 2 is coming, stay ready!";
  }
  if(["thanks","thank you","thx","thank","thanks bro","thanks advaitbot"].includes(clean)){
    return "Anytime! Chill 😎\nIf you need anything else about AdvaitMC, just ask me. And join Discord - that's where all the fun is!";
  }
  if(clean.includes("what did i ask") || clean.includes("last question") || clean.includes("what was my last") || clean === "remember me"){
    let mem = getAdvaitMemory();
    if(!mem.lastQ) return "I don't remember yet - ask me something first, then I'll remember it!";
    return `🧠 Last time you asked: "${mem.lastQ}"\nMy answer was: ${mem.lastA.slice(0,300)}\nWant me to continue on that?`;
  }
  if(clean === "quiz me" || clean === "quiz" || clean === "test me" || clean === "ask me" || clean === "quiz mode"){
    return "__START_QUIZ__";
  }
  if(isBlacklisted(input)) return null;
  let trusted = isTrustedAnswer(input);
  if(trusted) return trusted.answer + " ⭐ (Trusted answer)";
  let best=null, bestScore=0;
  for(const item of ADVAITBOT_BRAIN){
    let score=0;
    for(const k of item.keywords){
      if(k.length <= 3){ if(lower.includes(" "+k.toLowerCase()+" ")) score += k.length * 3; }
      else { if(clean.includes(" "+k.toLowerCase()+" " ) || clean.includes(k.toLowerCase())) score += k.length * 2; }
    }
    if(score>bestScore){ bestScore=score; best=item; }
  }
  if(best && bestScore >= 6){
    if(best.a === "__MY_RANK__"){
      let mem = getAdvaitMemory();
      if(mem.rank) return `Your rank is ${mem.rank}${mem.name ? ' ' + mem.name : ''} 👑\nWant to change it? Just type 'I am Scout' / 'I am Ranger' / 'I am Champion' / 'I am Mythic'`;
      return "I don't know your rank yet! Tell me - type 'I am Mythic' / 'I am Scout' / 'I am Ranger' / 'I am Champion' and I'll remember it! 👑";
    }
    return best.a;
  }
  return null;
}
async function askAdvaitBot(text){
  // RANK FIRST - before name, so "I am Mythic" doesn't become name=Mythic
  let detectedRank = detectRank(text);
  if(detectedRank){
    let mem = getAdvaitMemory(); mem.rank = detectedRank; saveAdvaitMemory(mem);
    addAdvaitBotMsg(text,'user', false);
    let display = getAbDisplayName();
    setTimeout(()=>addAdvaitBotMsg(`Got it! I'll remember you as ${display} from now on! 👑\nAsk me 'what is my rank' anytime and I'll tell you!`, 'bot', false), 400);
    return;
  }
  let detectedName = detectName(text);
  if(detectedName){
    let mem = getAdvaitMemory(); mem.name = detectedName; saveAdvaitMemory(mem);
    addAdvaitBotMsg(text,'user', false);
    setTimeout(()=>addAdvaitBotMsg(`Got it! I'll remember you as ${getAbDisplayName()} from now on! 😎${mem.rank ? '' : "\nTip: Tell me your rank too - type 'I am Mythic' 👑"}`, 'bot', false), 400);
    return;
  }
  addAdvaitBotMsg(text,'user', false);
  if(advaitbotQuizActive){ handleAdvaitBotQuizAnswer(text); return; }
  let mem = getAdvaitMemory();
  mem.asked.push(text); if(mem.asked.length>20) mem.asked.shift(); saveAdvaitMemory(mem);
  let ans = findAdvaitBotAnswer(text);
  if(ans === "__START_QUIZ__"){ startAdvaitBotQuiz(); return; }
  if(ans){
    let display = getAbDisplayName();
    if(display && !ans.startsWith("Hey")) ans = `Hey ${display}! ` + ans;
    advaitbotLastQA = { q: text, a: ans };
    mem.lastQ = text; mem.lastA = ans; saveAdvaitMemory(mem);
    setTimeout(()=>addAdvaitBotMsg(ans,'bot', true),400);
    return;
  }
  if(text.trim().length <= 3){
    addAdvaitBotMsg("Hey! 👋 I'm AdvaitBot. Ask me something longer - like 'How to Join', 'Season 2', 'Elections', or 'Tell me a joke'!", 'bot', false);
    return;
  }
  try{
    let saved = JSON.parse(localStorage.getItem('advaitbot_saved_questions') || '[]');
    saved.push({ q: text, time: new Date().toLocaleString() });
    localStorage.setItem('advaitbot_saved_questions', JSON.stringify(saved));
  }catch(e){}
  let display = getAbDisplayName();
  addAdvaitBotMsg((display ? display + ", " : "") + "I don't know that yet but I saved your question for Advait to teach me! Try asking about: How to Join, Team, Rules, Elections, or Website Game.", 'bot', false);
}
function sendAdvaitBotMsg(){
  const inp = document.getElementById('advaitbot-input');
  if(!inp) return;
  const text = inp.value.trim();
  if(!text) return;
  inp.value = '';
  askAdvaitBot(text);
}
function sendAdvaitBot(){ sendAdvaitBotMsg(); }
function bindAdvaitBotEnter(){
  const inp = document.getElementById('advaitbot-input');
  if(inp && !inp.dataset.bound){
    inp.dataset.bound = "1";
    inp.addEventListener('keydown', (e) => { if(e.key === 'Enter') sendAdvaitBotMsg(); });
  }
}
document.addEventListener('DOMContentLoaded', bindAdvaitBotEnter);
bindAdvaitBotEnter();

// --- FIX: index.html used to look for window.advaitBotReply, but ai.js called it askAdvaitBot --
// Paste these 3 lines at the VERY END of ai.js so both names work:
console.log('AdvaitBot loaded from ai.js ✅');


/* ============================================================
   ADVAITBOT SMART LAYER V7 — paste at VERY END of ai.js
   (after window.advaitBotReply lines, then DELETE those 2 lines)
   Flow: obvious/local -> AdvaitBot | else NVIDIA bouncer ->
   SERVER=AdvaitBot, WORLD/MIXED=AI chain, UNSURE=ask back
   Keys NEVER live here. They live in the Worker secrets.
   ============================================================ */
window.AB_AI_ENDPOINT = window.AB_AI_ENDPOINT || "https://advaitbot-verify.ishwargaikwad4778.workers.dev"; // baked in, switchboard can override
window.AB_VERSION="neo-memory-image-v3"; console.log("AdvaitBot version",window.AB_VERSION);
function abSw(name){ try{ if(typeof abSwitch==="function") return abSwitch(name); if(window.AB_SWITCHES && name in AB_SWITCHES) return !!AB_SWITCHES[name]; }catch(e){} return true; }
function abSign(text, who){ if(!abSw('advaitBotSignatures')) return text; return text + "\n\n" + (who === 'AdvaitBot' ? '-AdvaitBot' : 'Used ' + who + ' Model to answer'); }
const AB_BRAINS = [
  ['advaitBotGroq','groq','Groq'],['advaitBotCerebras','cerebras','Cerebras'],
  ['advaitBotNvidia','nvidia','NVIDIA'],['advaitBotMistral','mistral','Mistral'],
  ['advaitBotCloudflare','cloudflare','Cloudflare'],['advaitBotOpenRouter','openrouter','OpenRouter'],
  ['advaitBotKilo','kilo','Kilo'],['advaitBotRequesty','requesty','Requesty'],
  ['advaitBotCohere','cohere','Cohere'],['advaitBotAgnes','agnes','Agnes'],
  ['advaitBotGemini','gemini','Gemini'],
];
const AB_FACTS = "AdvaitMC facts (ONLY source for server stuff, never invent): IP not configured yet, paused for Season 2 launching 20/09/2027 16:10 IST. Owner Advait/TheAdvaitXD, Manager Foxy, Mods Liam_Larry+Leo, Trainees Dragon+Star, Senior Mod empty. Modes: Survival, Lifesteal, OneBlock, SkyBlock, Parkour, TNT Run, Head Steal. Weekly Mayor elections, Constitution, polls need 20+ votes + 60% yes. Gems: 1 gem = $0.01, buy any amount on Tebex. Website game is separate game.html: click mobs/blocks, max 10 mob-blocks, hotbar+offhand, sword/shield, cobwebs trap bosses, Creeper 50 clicks explodes, Dragon 100, zombie/spider 10, skeletons shoot arrows. NO Destroy Mode, NO Edit Mode anymore. AdvaitBot: free without sign-in, infinite text chat, 4 images/day, 15s image cooldown, vision+voice attach. AdvaitBot Plus: Same brain, less limits, $1.49/month or $5.99 lifetime, 5% off everything, Coming Soon until Tebex ready, gift codes stack, referral gives buyer 5% off Plus and referrer 100 gems. Developer mode is owner-only after /admin unlock: /dev plus, /dev free, /dev reset. FORMAT RECIPE: chat UI renders markdown. When comparing 2+ things, ALWAYS use a markdown table like | Feature | A | B | then |---|---|---| then rows. Use **bold** for key names/prices, bullet lists with - for lists, ## headings only for long answers. Keep answers short and fun, table cells short. Never say you cannot make tables.";
async function abCallAI(mode, brain, question){
  if(!window.AB_AI_ENDPOINT) return null;
  try{
    const r = await fetch(window.AB_AI_ENDPOINT, {method:'POST',headers:{'Content-Type':'application/json'},
      body: JSON.stringify({mode, brain, question, facts: AB_FACTS, history:(window.abHistoryForAI?abHistoryForAI(question):[])})});
    if(!r.ok) return null;
    const d = await r.json();
    return (d && d.text) ? String(d.text).replace(/\*\*([^*]+)\*\*/g,'$1').replace(/__([^_]+)__/g,'$1').trim() : null;
  }catch(e){ return null; }
}
async function abRoute(q){
  if(!abSw('advaitBotRouter')) return null;
  let v = null;
  for(const b of ['groq','cerebras','nvidia','mistral','cloudflare','openrouter','kilo','requesty','cohere','agnes','gemini']){ v = await abCallAI('route',b,q); if(v) break; } // bouncer fallback chain
  if(!v) return null;
  const m = v.toUpperCase().match(/SERVER|WORLD|MIXED|UNSURE/);
  return m ? m[0] : null; // bouncer said nonsense -> ignore him
}
async function abSmartAnswer(q, mixed){
  for(const [sw,brain,label] of AB_BRAINS){
    if(!abSw(sw)) continue;
    const a = await abCallAI(mixed?'mixed':'world', brain, q);
    if(a) return abSign(a, label);
  }
  return null;
}

/* ===== ADMIN (commands checked in Worker, password never saved/echoed) ===== */
function abUserId(){ let id=localStorage.getItem('advaitbot_user_id');
  if(!id){ id='u-'+Math.random().toString(36).slice(2,10)+Date.now().toString(36); localStorage.setItem('advaitbot_user_id',id); } return id; }
let _abAwaitPass=false;
async function abAdmin(command,password){
  if(!window.AB_AI_ENDPOINT) return addAdvaitBotMsg('Worker URL missing in switchboard.js ⚠️ Paste workers.dev URL in AB_AI_ENDPOINT','bot',false);
  try{ const r=await fetch(window.AB_AI_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({mode:'admin',command,userId:abUserId(),password})});
    const _t=await r.text(); let d; try{ d=JSON.parse(_t); }catch(e){ throw new Error('HTTP '+r.status+' empty/bad reply: '+_t.slice(0,80)); } if(d.needPassword) _abAwaitPass=true; else if(password && /unlocked/i.test(d.text||'')) localStorage.setItem('ab_admin_ok','1'); if(command==='/lock') localStorage.removeItem('ab_admin_ok');
    addAdvaitBotMsg(d.text||('Worker error: '+JSON.stringify(d).slice(0,120)),'bot',false);
  }catch(e){ addAdvaitBotMsg('Worker unreachable: '+e.message,'bot',false); }
}
const _abOriginalAsk = askAdvaitBot;
let _abPendingUnsure = null;
async function askAdvaitBotSmart(text){
  if(window._abBusy) return; // anti-spam: one question at a time
  const clean = text.toLowerCase().trim();
  if(clean.startsWith('/')) _abAwaitPass=false;
  if(_abAwaitPass && !clean.startsWith('/')){ _abAwaitPass=false; addAdvaitBotMsg('••••••','user',false); return abAdmin('/admin',text.trim()); }
  if(clean==='/myid'){ addAdvaitBotMsg(text,'user',false); return addAdvaitBotMsg('Your ID: '+abUserId(),'bot',false); }
  if(['/admin','/lock','/version','/api','/links','/test'].includes(clean)){ addAdvaitBotMsg(text,'user',false); return abAdmin(clean); }
  if(typeof abIsImageRequest==='function' && abIsImageRequest(text)){
    addAdvaitBotMsg(text,'user',false);
    const prompt=text.replace(/^(please\s+)?(draw|generate|create|make|give me|show me|banao)\s+(me\s+)?(an?\s+)?(image|picture|photo|pic|drawing)?\s*(of|oof)?\s*/i,'').trim()||text;
    return abGenerateImage(prompt);
  }
  // answer to "which mayor?" style follow-up
  if(_abPendingUnsure){
    const orig = _abPendingUnsure; _abPendingUnsure = null;
    if(/server|advait|here/.test(clean)) return _abOriginalAsk(orig + " advaitmc");
    const a = await abSmartAnswer(orig, false);
    if(a){ addAdvaitBotMsg(text,'user',false); return addAdvaitBotMsg(a,'bot',true); }
    return _abOriginalAsk(orig);
  }
  // fixed game answer (Destroy Mode is DEAD)
  if(/website game|web game|play game|game on website/.test(clean) && !/minecraft|survival/.test(clean)){
    addAdvaitBotMsg(text,'user',false);
    return addAdvaitBotMsg(abSign("🎮 The website game is its own page now (game.html)!\nClick mobs to collect mob-blocks (max 10), hotbar + offhand, sword & shield have health, cobwebs trap bosses.\nZombie/Spider = 10 clicks, Creeper = 50 (it explodes!), Dragon = 100. Skeletons shoot arrows. If you die: respawn in the middle, no keep-inventory 😭","AdvaitBot"),'bot',true);
  }
  // local maths: instant, free, no Groq, no ugly LaTeX
  const _mathM = clean.replace(/^(what is|whats|calculate|calc|solve)\s+/,'').replace(/\?$/,'').trim();
  if(/^[\d\s+\-*/().%x×÷^]+$/.test(_mathM) && /\d/.test(_mathM) && /[+\-*/x×÷^%]/.test(_mathM)){
    try{
      const expr=_mathM.replace(/[x×]/g,'*').replace(/÷/g,'/').replace(/\^/g,'**');
      const val=Function('"use strict";return('+expr+')')();
      if(typeof val==='number' && isFinite(val)){
        const pretty=_mathM.replace(/\*/g,' × ').replace(/\//g,' ÷ ');
        addAdvaitBotMsg(text,'user',false);
        return addAdvaitBotMsg(abSign(pretty+' = '+(Math.round(val*1e10)/1e10),'AdvaitBot'),'bot',true);
      }
    }catch(e){}
  }
  const local = (typeof findAdvaitBotAnswer==="function") ? findAdvaitBotAnswer(text) : null;
  const obvious = /advaitmc|tebex|season 2|scout rank|ranger rank|champion rank|mythic rank/.test(clean);
  // smart off / no server yet / quiz / commands / rank-name setting -> original bot, untouched
  if(!abSw('advaitBotSmartBrain') || !window.AB_AI_ENDPOINT || obvious ||
     advaitbotQuizActive || clean.startsWith('/') || detectRank(text) || detectName(text)){
    return _abOriginalAsk(text);
  }
  const serverish = /advait|server|season|rank|discord|\bip\b|mayor|election|shop|gem|join|rules|staff|mod\b/.test(clean);
  if(local && serverish){ addAdvaitBotMsg(text,'user',false); return addAdvaitBotMsg(abSign(local,'AdvaitBot'),'bot',true); }
  window._abBusy = true;
  addAdvaitBotMsg(text,'user',false);
  const thinking = addAdvaitBotMsg("Thinking 🧠...",'bot',false);
  const verdict = await abRoute(text);
  if(verdict === 'SERVER' && !/who (made|created|invented|founded|is|was) (minecraft|youtube|google|fortnite|roblox|mrbeast|the president|the prime minister)/.test(clean) || (verdict === null && local && serverish)){
    window._abSuppressUserOnce = true; window._abBusy = false;
    const r = _abOriginalAsk(text);
    setTimeout(()=>{ if(thinking) thinking.remove(); }, 450);
    return r;
  }
  if(verdict === 'UNSURE' && abSw('advaitBotAskWhenUnsure')){
    _abPendingUnsure = text;
    if(thinking) thinking.remove(); window._abBusy = false;
    return addAdvaitBotMsg(abSign("Wait 👀 do you mean on AdvaitMC, or in real life?","AdvaitBot"),'bot',false);
  }
  if(verdict === 'WORLD' || verdict === 'MIXED' || verdict === null || verdict === 'SERVER'){
    const a = await abSmartAnswer(text, verdict==='MIXED');
    if(thinking) thinking.remove(); window._abBusy = false;
    if(a){ advaitbotLastQA={q:text,a}; return addAdvaitBotMsg(a,'bot',true); }
    window._abSuppressUserOnce = true;
    return _abOriginalAsk(text);
  }
  return _abOriginalAsk(text);
}
window.advaitBotReply = askAdvaitBotSmart;
window.advaitBotReplyAsync = askAdvaitBotSmart;
// send button uses sendAdvaitBotMsg -> askAdvaitBot, so reroute it too:
sendAdvaitBotMsg = function(){
  const inp=document.getElementById('advaitbot-input'); if(!inp) return;
  const t=inp.value.trim(); if(!t) return; inp.value=''; askAdvaitBotSmart(t);
};
console.log('AdvaitBot SMART layer V7 loaded 🧠');
(function(){const i=document.getElementById('advaitbot-input');if(i){i.spellcheck=true;i.lang='en';i.setAttribute('autocapitalize','sentences');}})();

/* ===== MEMORY: chats stay after refresh + follow-ups remember ===== */
function abLoadChat(){ try{return JSON.parse(localStorage.getItem('ab_chat_v1')||'[]');}catch(e){return[];} }
function abSaveChat(list){
  list=list.slice(-60);
  try{ if(typeof abCloudSchedule==='function') abCloudSchedule(); }catch(e){}
  for(let tries=0;tries<8;tries++){
    try{localStorage.setItem('ab_chat_v1',JSON.stringify(list));return;}catch(e){
      const old=list.find(m=>m.img); if(old){delete old.img;continue;} if(list.length>10){list=list.slice(5);continue;} return;
    }
  }
}
function abShrinkSrc(src){
  return new Promise(res=>{
    if(!src||!src.startsWith('data:'))return res(src); // web URL is tiny, save as-is
    const im=new Image();
    im.onload=()=>{try{
      const s=Math.min(1,640/Math.max(im.width,im.height)),c=document.createElement('canvas');
      c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);
      c.getContext('2d').drawImage(im,0,0,c.width,c.height);
      res(c.toDataURL('image/jpeg',0.72));
    }catch(e){res(null);}};
    im.onerror=()=>res(null); im.src=src;
  });
}

/* ===== Account chat sync (Supabase): same account = same chat on PC + mobile.
   Key is the Supabase user id. Google/Discord/email with the same verified
   email are linked by Supabase into ONE user, so they share one chat.
   Not signed in = localStorage only, like before. ===== */
function abCloudClient(){
  try{
    if(window.supabaseClient) return window.supabaseClient;
    if(window.__abAuthFb) return window.__abAuthFb;
    if(window.supabase && window.supabase.createClient){
      window.__abChatClient = window.__abChatClient ||
        window.supabase.createClient("https://bvxoubxggcywkxctlsll.supabase.co","sb_publishable_45m7Sz87ZwpjO0fiRM1b0Q_ZLCpsRRh");
      return window.__abChatClient;
    }
  }catch(e){}
  return null;
}
let _abCloudUser=null,_abCloudTimer=null,_abCloudReady=false;
function abChatPayload(list){
  // keep text for all, pictures only for the newest 3 drawings (size)
  let imgs=0; const out=[];
  for(let i=list.length-1;i>=0;i--){
    const m={role:list[i].role,content:list[i].content,ts:list[i].ts||0};
    if(list[i].via)m.via=list[i].via;
    if(list[i].img&&imgs<3){m.img=list[i].img;imgs++;}
    out.unshift(m);
  }
  return out.slice(-60);
}
async function abCloudPush(){
  const c=abCloudClient(); if(!c||!_abCloudUser)return;
  const list=abChatPayload(abLoadChat());
  try{
    const r=await c.from('advaitbot_chats').upsert(
      {user_id:_abCloudUser.id,email:_abCloudUser.email||null,messages:list,updated_at:new Date().toISOString()},
      {onConflict:'user_id'});
    if(r.error) throw r.error;
  }catch(e){
    // table not created yet: fallback to account metadata, text only
    try{ await c.auth.updateUser({data:{ab_chat:list.map(m=>({role:m.role,content:m.content})).slice(-30)}}); }catch(e2){}
  }
}
function abCloudSchedule(){
  if(!_abCloudReady)return;
  clearTimeout(_abCloudTimer); _abCloudTimer=setTimeout(abCloudPush,3000);
}
async function abCloudInit(){ if(window.__abCloudInitDone)return; window.__abCloudInitDone=1;
  for(let i=0;i<40&&!abCloudClient();i++) await new Promise(r=>setTimeout(r,250));
  const c=abCloudClient(); if(!c)return;
  let user=null;
  try{ const r=await c.auth.getUser(); user=r.data&&r.data.user; }catch(e){}
  if(!user)return; // guest: local only
  _abCloudUser=user; _abCloudReady=true;
  let cloud=null;
  try{
    const r=await c.from('advaitbot_chats').select('messages,updated_at').eq('user_id',user.id).maybeSingle();
    if(!r.error&&r.data) cloud=r.data.messages;
  }catch(e){}
  if(!cloud&&user.user_metadata&&Array.isArray(user.user_metadata.ab_chat)) cloud=user.user_metadata.ab_chat;
  const local=abLoadChat();
  if(Array.isArray(cloud)&&cloud.length){
    // merge: cloud order first, then any local messages cloud does not have
    const seen=new Map(); cloud.concat(local).forEach(m=>{const k=(m.ts||0)+'|'+m.role+'|'+m.content; const prev=seen.get(k); if(!prev||(m.img&&!prev.img))seen.set(k,m);}); const all=[...seen.values()];
    all.sort((a,b)=>(a.ts||0)-(b.ts||0));
    const merged=all.slice(-60);
    if(JSON.stringify(merged)!==JSON.stringify(local)){
      try{localStorage.setItem('ab_chat_v1',JSON.stringify(merged));}catch(e){}
      const box=document.getElementById('advaitbot-messages');
      if(box){ box.querySelectorAll('.ab-msg').forEach(el=>el.remove()); delete box.dataset.abRestored; abRestoreChat(); }
    }
  }
  abCloudPush(); // upload merged/local chat so the other device gets it
}
document.addEventListener('DOMContentLoaded',()=>setTimeout(abCloudInit,600));
document.addEventListener('visibilitychange',()=>{if(document.hidden)abCloudPush();});
setTimeout(abCloudInit,1500);

window.abHistoryForAI=function(currentQ){
  let list=abLoadChat();
  if(list.length&&list[list.length-1].role==='user'&&list[list.length-1].content===currentQ) list=list.slice(0,-1);
  return list.slice(-16).map(m=>({role:m.role,content:m.content}));
};
const _abAddMsgOrig=addAdvaitBotMsg;
addAdvaitBotMsg=function(text,who,showReport=true){
  const div=_abAddMsgOrig(text,who,showReport);
  const t=String(text||'');
  if(div&&!window._abRestoring&&t&&!/^(Thinking|Looking|Listening|Drawing)/.test(t)&&t!=='••••••'){
    const list=abLoadChat(); const role=who==='user'?'user':'assistant';
    if(!list.length||list[list.length-1].content!==t||list[list.length-1].role!==role){ list.push({role,content:t.slice(0,1500),ts:Date.now()}); abSaveChat(list); }
  }
  return div;
};
function abRestoreChat(){
  const box=document.getElementById('advaitbot-messages'); if(!box||box.dataset.abRestored) return;
  const list=abLoadChat(); if(!list.length) return; box.dataset.abRestored='1';
  window._abRestoring=true;
  list.forEach(m=>{
    if(m.img){
      const div=document.createElement('div');div.className='ab-msg ab-bot';
      const cap=document.createElement('div');
      cap.textContent='🎨 '+m.content.replace(/^\[drew image:\s*/,'').replace(/\]$/,'')+(m.via?'\nUsed '+m.via+' to draw':'');
      cap.style.cssText='margin-bottom:6px;white-space:pre-wrap;word-break:break-word';div.appendChild(cap);
      const im=document.createElement('img');im.src=m.img;im.alt=cap.textContent;
      im.style.cssText='max-width:min(420px,100%);max-height:55vh;width:auto;height:auto;object-fit:contain;border-radius:12px;display:block';
      div.appendChild(im);box.appendChild(div);
    }else if(/^\[drew image:/.test(m.content)){
      _abAddMsgOrig('🎨 '+m.content.replace(/^\[drew image:\s*/,'').replace(/\]$/,''),'bot',false);
    }else _abAddMsgOrig(m.content,m.role==='user'?'user':'bot',false);
  });
  box.scrollTop=box.scrollHeight;
  window._abRestoring=false;
}
function abRestoreSoon(){abRestoreChat();[300,1000,2500].forEach(t=>setTimeout(abRestoreChat,t));} if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',abRestoreSoon); else abRestoreSoon();
const _abSmartOrig=askAdvaitBotSmart;
askAdvaitBotSmart=async function(text){
  const clean=text.toLowerCase().trim();
  if(clean.startsWith('/dev')){
    addAdvaitBotMsg(text,'user',false);
    if(localStorage.getItem('ab_admin_ok')!=='1') return addAdvaitBotMsg('Developer mode is owner-only 🔐 Unlock with /admin first.','bot',false);
    if(clean==='/dev plus'){localStorage.setItem('ab_dev','plus');return addAdvaitBotMsg('Developer mode: PLUS 🟣 Image quota bypassed for testing.','bot',false);}
    if(clean==='/dev free'){localStorage.setItem('ab_dev','free');return addAdvaitBotMsg('Developer mode: FREE ⚪ Normal limits, like a normal user.','bot',false);}
    if(clean==='/dev reset'){localStorage.removeItem('ab_imggen');return addAdvaitBotMsg('Image quota reset 🎨 4 fresh images.','bot',false);}
    if(clean==='/dev off'){localStorage.removeItem('ab_dev');return addAdvaitBotMsg('Developer mode OFF.','bot',false);}
    return addAdvaitBotMsg('Dev commands: /dev plus | /dev free | /dev reset | /dev off\nCurrent: '+(localStorage.getItem('ab_dev')||'off'),'bot',false);
  }
  if(clean==='/clear'||clean==='clear chat'||clean==='new chat'){
    localStorage.removeItem('ab_chat_v1'); try{abCloudSchedule();}catch(e){}
    const box=document.getElementById('advaitbot-messages'); if(box)box.innerHTML='';
    return addAdvaitBotMsg('Fresh chat 🧹 Old memory cleared!','bot',false);
  }
  const _hist0=abLoadChat(); const _lastBot=[..._hist0].reverse().find(m=>m.role==='assistant');
  if(/\b(i just said|i said|just said it|do it then|make it then|then make|yes make)\b/.test(clean)){
    const _prevUser=[..._hist0].reverse().find(m=>m.role==='user'&&abIsImageRequest(m.content));
    if(_prevUser){ addAdvaitBotMsg(text,'user',false);
      const prompt=_prevUser.content.replace(/^(please\s+)?(draw|generate|create|make|give me|show me|banao)\s+(me\s+)?(an?\s+)?(image|picture|photo|pic|drawing)?\s*(of|oof)?\s*/i,'').trim()||_prevUser.content;
      return abGenerateImage(prompt); }
  }
  const _imgContext=_hist0.slice(-8).some(m=>m.role==='assistant'&&/\[drew image:/.test(m.content));
  if(abSw('advaitBotImageGen')&&(abIsImageRequest(text)||(_imgContext&&clean.split(/\s+/).length<=10&&!/\?\s*$/.test(clean)&&!/^(why|what|how|who|when|where|which|is|are|do|does|did|can|could|then|but|i asked|tell me|explain)/.test(clean)&&!/\b(thank|thanks|butiful|beautiful|wow|nice|cool|great|awesome|love|good|amazing|perfect|eh|ok|okay|haha|lol)\b/.test(clean)))){
    addAdvaitBotMsg(text,'user',false);
    let prompt=text.replace(/^(please\s+)?(draw|generate|create|make|give me|show me|banao)\s+(me\s+)?(an?\s+)?(image|picture|photo|pic|drawing)?\s*(of|oof)?\s*/i,'').trim()||text;
    if(!abIsImageRequest(text)&&/\b(it|that|this)\b/i.test(text)){ // pronoun edit only: keep previous subject
      const _prev=[..._hist0].reverse().find(m=>m.role==='assistant'&&/\[drew image:/.test(m.content));
      const _sm=_prev?_prev.content.match(/\[drew image:\s*([^\]]+)\]/):null; const _subj=_sm?_sm[1].trim():'';
      const _edit=prompt.replace(/^(now\s+)?(make|turn|change)\s+(it|that|this)\s+/i,'').trim();
      if(_subj) prompt=_subj+', '+_edit;
    }
    return abGenerateImage(prompt);
  }
  // follow-up like "make it aura farming" -> skip local gate, go straight to brain WITH history
  const hist=abLoadChat();
  if(hist.length>=2&&!/\b(discord|server|ip|join|rank|ranks|gem|gems|shop|season|mayor|rules|staff|election|advaitmc)\b/.test(clean)&&/\b(it|that|this|them|more|again|same|bhi|aur|wala|wali)\b/.test(clean)&&clean.split(/\s+/).length<=12&&!window._abBusy){
    window._abBusy=true; addAdvaitBotMsg(text,'user',false);
    const thinking=addAdvaitBotMsg('Thinking 🧠...','bot',false);
    const ans=await abSmartAnswer(text,false);
    if(thinking)thinking.remove(); window._abBusy=false;
    if(ans) return addAdvaitBotMsg(ans,'bot',true);
  }
  if(/\b(advaitbot|advait bot|plus|claude|claud|chatgpt|developer mode|dev mode|quota|next image|tomorrow|towmarrow|yourself|your self|about you|who are you)\b/.test(clean)&&!window._abBusy){
    window._abBusy=true; addAdvaitBotMsg(text,'user',false);
    const thinking=addAdvaitBotMsg('Thinking 🧠...','bot',false);
    const ans=await abSmartAnswer(text,true);
    if(thinking)thinking.remove(); window._abBusy=false;
    if(ans) return addAdvaitBotMsg(ans,'bot',true);
  }
  return _abSmartOrig(text);
};

/* ===== LANES: vision staging, any-size, voice-in, image-gen, fullscreen ===== */
function abFileToDataURL(f){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(f);});}
async function abShrinkAnySize(file){
  let src,W,H; const bmp=await createImageBitmap(file).catch(()=>null);
  if(bmp){src=bmp;W=bmp.width;H=bmp.height;}
  else{const url=await abFileToDataURL(file);src=await new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src=url;});W=src.width;H=src.height;}
  let last='';
  for(const maxDim of [1600,1280,1024,800,640]){
    const s=Math.min(1,maxDim/Math.max(W,H)),c=document.createElement('canvas');
    c.width=Math.max(1,Math.round(W*s));c.height=Math.max(1,Math.round(H*s));
    c.getContext('2d').drawImage(src,0,0,c.width,c.height);
    for(const q of [0.85,0.7,0.55,0.4,0.35]){last=c.toDataURL('image/jpeg',q);if(last.length<1100000)return last;}
  }
  return last;
}
window._abPendingFile=null;
function abStageFile(file){
  window._abPendingFile=file; document.getElementById('ab-pending')?.remove();
  const inp=document.getElementById('advaitbot-input')||document.getElementById('bot-input'); if(!inp)return;
  const chip=document.createElement('span'); chip.id='ab-pending';
  chip.style.cssText='position:relative;display:inline-flex;flex:0 0 auto;margin:0 4px;vertical-align:middle';
  if(file.type.startsWith('image/')){
    const im=document.createElement('img');im.src=URL.createObjectURL(file);im.alt=file.name;
    im.style.cssText='width:38px;height:38px;object-fit:cover;border-radius:10px;display:block;border:1px solid #ffffff33';
    chip.appendChild(im);
  }else{
    const s=document.createElement('span');s.textContent='🎤';
    s.style.cssText='width:38px;height:38px;display:flex;align-items:center;justify-content:center;background:#1a2016;border-radius:10px;font-size:18px';
    chip.appendChild(s);
  }
  const x=document.createElement('button');x.textContent='✕';x.title='Remove';
  x.style.cssText='position:absolute;top:-7px;right:-7px;width:18px;height:18px;border-radius:50%;background:#222;color:#fff;border:1px solid #ffffff55;font-size:10px;line-height:1;cursor:pointer;padding:0';
  x.onclick=()=>{window._abPendingFile=null;chip.remove();inp.placeholder='Ask AdvaitBot...';inp.focus();};
  chip.appendChild(x);
  inp.parentElement.insertBefore(chip,inp);
  inp.placeholder='Ask about this...'; inp.focus();
}
function abAddUserImageMsg(file,q){
  const box=document.getElementById('advaitbot-messages'); if(!box)return;
  const div=document.createElement('div');div.className='ab-msg ab-user';
  const im=document.createElement('img');im.src=URL.createObjectURL(file);im.alt=q;
  im.style.cssText='max-width:min(220px,100%);max-height:220px;object-fit:cover;border-radius:12px;display:block;margin-bottom:6px';
  div.appendChild(im);
  const t=document.createElement('div');t.textContent=q;div.appendChild(t);
  box.appendChild(div);box.scrollTop=box.scrollHeight;
}
async function abSendPending(typed){
  const file=window._abPendingFile; window._abPendingFile=null; document.getElementById('ab-pending')?.remove();
  if(!file||window._abBusy)return; window._abBusy=true;
  try{
    if(file.type.startsWith('image/')){
      const q=typed||'What is in this image?'; abAddUserImageMsg(file,q);
      const th=addAdvaitBotMsg('Looking 👀...','bot',false);
      const image=await abShrinkAnySize(file);
      const r=await fetch(window.AB_AI_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({mode:'vision',question:q,image})});
      const d=await r.json().catch(()=>null); if(th)th.remove();
      addAdvaitBotMsg(d&&d.text?abSign(d.text,d.via||'Vision'):'Sorry, I could not see that image 😭 ['+((d&&d.debug)||('no debug, worker status '+r.status))+']','bot',true);
    }else{
      if(file.size>5*1024*1024){addAdvaitBotMsg('Voice note too big 😭 Under 5MB please.','bot',false);return;}
      addAdvaitBotMsg('🎤 Voice note','user',false);
      const th=addAdvaitBotMsg('Listening 🎧...','bot',false);
      const url=await abFileToDataURL(file);
      const r=await fetch(window.AB_AI_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({mode:'transcribe',audio:url.split(',')[1],mime:file.type})});
      const d=await r.json().catch(()=>null); if(th)th.remove();
      window._abBusy=false;
      if(d&&d.text){addAdvaitBotMsg('🎤 "'+d.text+'"','bot',false);return askAdvaitBotSmart(d.text);}
      addAdvaitBotMsg('Sorry, I could not hear that 😭','bot',false);
    }
  }catch(e){addAdvaitBotMsg('That lane failed 😭 Text chat still works!','bot',false);}
  finally{window._abBusy=false;}
}
function abIsImageRequest(t){
  return /\b(draw|generate|create|make|banao|dikhao)\b.*\b(image|picture|photo|pic|drawing|art|wallpaper|tasveer)\b/i.test(t)
      ||/\b(image|picture|photo|pic)\b.{0,12}\b(of|oof|banao)\b/i.test(t)||/^(draw|paint|sketch)\s+/i.test(t)||/^\s*(please\s+)?(make|draw|create|generate)\s+(me\s+)?(a|an|one)\s+\w+(\s+\w+){0,4}\s*$/i.test(t);
}
async function abGenerateImage(prompt){
  const today=new Date().toDateString(); let rec={};
  try{rec=JSON.parse(localStorage.getItem('ab_imggen')||'{}');}catch(e){}
  if(rec.day!==today)rec={day:today,count:0,last:0};
  if(Date.now()-rec.last<15000&&localStorage.getItem('ab_dev')!=='plus')return addAdvaitBotMsg('Slow down artist 😭 Wait '+Math.ceil((15000-(Date.now()-rec.last))/1000)+'s between images.','bot',false);
  if(rec.count>=4&&localStorage.getItem('ab_dev')!=='plus')return addAdvaitBotMsg('Image quota over for today (4/day) 🎨😭 Text chat still infinite!','bot',false);
  rec.count++;rec.last=Date.now();localStorage.setItem('ab_imggen',JSON.stringify(rec));
  const th=addAdvaitBotMsg('Drawing 🎨...','bot',false);
  let src=null,via='';
  try{const r=await fetch(window.AB_AI_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({mode:'imagegen',question:prompt})});
    const d=await r.json().catch(()=>null); if(d&&d.image){src=d.image;via=d.via;} window._abImgDebug=d&&d.debug;}catch(e){}
  if(!src&&/\b(boy|girl|kid|child|baby|teen)\b/i.test(prompt)){if(th)th.remove();return addAdvaitBotMsg('Image brains refused that one 😭 Try "cartoon character with glasses" instead! '+(window._abImgDebug?'['+window._abImgDebug+']':''),'bot',false);}
  if(!src){src='https://image.pollinations.ai/prompt/'+encodeURIComponent(prompt)+'?width=768&height=768&seed='+Date.now();via='Pollinations';}
  if(th)th.remove();
  const box=document.getElementById('advaitbot-messages'),div=document.createElement('div');
  div.className='ab-msg ab-bot';
  const im=document.createElement('img');im.src=src;im.alt=prompt;im.style.cssText='max-width:min(420px,100%);max-height:55vh;width:auto;height:auto;object-fit:contain;border-radius:12px;display:block';
  im.onerror=()=>{div.textContent='Image failed 😭 Try again.';};
  const cap=document.createElement('div');cap.textContent='🎨 '+prompt+'\nUsed '+via+' to draw'+(via==='Pollinations'?'\n[CF failed: '+(window._abImgDebug||'NO DEBUG - worker not updated/deploy failed')+']':'');cap.style.cssText='margin-bottom:6px;white-space:pre-wrap;word-break:break-word';div.appendChild(cap);
  div.appendChild(im);
  box.appendChild(div);box.scrollTop=box.scrollHeight;
  const small=await abShrinkSrc(src);
  const list=abLoadChat();list.push({role:'assistant',content:'[drew image: '+prompt+']',img:small||undefined,via,ts:Date.now()});abSaveChat(list);
}
function abToggleFullscreen(){
  const box=document.getElementById('advaitbot-box')||document.getElementById('bot-box');if(!box)return;
  if(box.dataset.abFull){box.style.cssText=box.dataset.abSaved||'';delete box.dataset.abFull;}
  else{box.dataset.abSaved=box.style.cssText;box.dataset.abFull='1';
    box.style.cssText='position:fixed!important;inset:0!important;width:100vw!important;height:100dvh!important;max-width:none!important;max-height:none!important;border-radius:0!important;z-index:99999!important;display:flex!important;flex-direction:column!important';}
}
window.toggleAdvaitBotExpand=function(e){if(e)e.stopPropagation();abToggleFullscreen();};
function abAddAttachButton(){
  const inp=document.getElementById('advaitbot-input')||document.getElementById('bot-input');
  const row=document.getElementById('advaitbot-input-row')||(inp&&inp.parentElement);
  if(!row||document.getElementById('ab-attach-btn'))return;
  const btn=document.createElement('button');btn.id='ab-attach-btn';btn.type='button';btn.textContent='📎';btn.title='Send image or voice note';
  btn.style.cssText='background:transparent;border:none;font-size:18px;cursor:pointer;padding:0 8px';
  const picker=document.createElement('input');picker.type='file';picker.accept='image/*,audio/*';picker.style.display='none';
  picker.onchange=()=>{if(picker.files[0])abStageFile(picker.files[0]);picker.value='';};
  btn.onclick=()=>picker.click(); row.insertBefore(btn,row.firstChild); row.appendChild(picker);
  const _dup=document.getElementById('ab-full-btn'); if(_dup)_dup.remove(); // header expand icon is the only fullscreen button
}
const _abSendOrig=sendAdvaitBotMsg;
sendAdvaitBotMsg=function(){
  if(window._abPendingFile){const inp=document.getElementById('advaitbot-input');const t=inp?inp.value.trim():'';if(inp)inp.value='';return abSendPending(t);}
  return _abSendOrig();
};
sendAdvaitBot=function(){sendAdvaitBotMsg();};
document.addEventListener('DOMContentLoaded',()=>{
  abAddAttachButton(); abRestoreChat();
  if(typeof sendMbot==='function'){const old=sendMbot;window.sendMbot=function(){
    if(window._abPendingFile){const inp=document.getElementById('bot-input');const t=inp?inp.value.trim():'';if(inp)inp.value='';return abSendPending(t);}
    return old();};}
});
abAddAttachButton(); [300,1000,2500].forEach(t=>setTimeout(abAddAttachButton,t));

window.advaitBotReply=askAdvaitBotSmart; window.advaitBotReplyAsync=askAdvaitBotSmart;
askAdvaitBot=function(t){return askAdvaitBotSmart(t);};

/* ===== UI GLOW-UP + scroll to bottom ===== */
function abScrollBottom(){
  const box=document.getElementById('advaitbot-messages');
  if(box) requestAnimationFrame(()=>{box.scrollTop=box.scrollHeight;});
  const mb=document.getElementById('bot-msgs'); if(mb) mb.scrollTop=mb.scrollHeight;
}
const _abRestoreOrig=abRestoreChat;
abRestoreChat=function(){ _abRestoreOrig(); abScrollBottom(); setTimeout(abScrollBottom,300); setTimeout(abScrollBottom,1000); };
document.addEventListener('DOMContentLoaded',()=>{abScrollBottom();setTimeout(abScrollBottom,500);});
const _abFullOrig=abToggleFullscreen;
abToggleFullscreen=function(){_abFullOrig();abScrollBottom();setTimeout(abScrollBottom,200);};
(function abCoolUI(){
  if(document.getElementById('ab-cool-ui'))return;
  const st=document.createElement('style'); st.id='ab-cool-ui';
  st.textContent=`
  #advaitbot-messages{background:
    radial-gradient(600px 300px at 85% 0%,rgba(168,85,247,.18),transparent 60%),
    radial-gradient(500px 300px at 0% 100%,rgba(236,72,153,.14),transparent 60%),
    url('ai-coin.png') center center/300px auto no-repeat, #10130f !important;
    background-attachment:local,local,local,local !important; scrollbar-width:thin; scrollbar-color:#a855f7 transparent;}
  #advaitbot-messages::-webkit-scrollbar{width:6px}
  #advaitbot-messages::-webkit-scrollbar-thumb{background:linear-gradient(#a855f7,#ec4899);border-radius:99px}
  .ab-msg{border-radius:18px !important;padding:10px 14px !important;max-width:82% !important;line-height:1.45;
    animation:abPop .25s ease; box-shadow:0 4px 18px rgba(0,0,0,.35);}
  @keyframes abPop{from{opacity:0;transform:translateY(8px) scale(.97)}to{opacity:1;transform:none}}
  .ab-user{background:linear-gradient(135deg,#b8f26a,#7ee787) !important;color:#172010 !important;border-bottom-right-radius:6px !important;}
  .ab-bot{background:rgba(28,24,40,.88) !important;color:#f5f4e9 !important;border:1px solid rgba(168,85,247,.45);
    border-bottom-left-radius:6px !important;backdrop-filter:blur(6px);}
  .ab-bot img{border-radius:14px;border:1px solid rgba(168,85,247,.5)}
  #advaitbot-head{background:linear-gradient(90deg,#b8f26a,#a3e635 55%,#c084fc) !important;color:#000 !important;} #advaitbot-head span{color:#000 !important;}
  #advaitbot-input-row{padding:8px;gap:6px;align-items:center}
  #advaitbot-input{background:rgba(255,255,255,.06) !important;border:1px solid rgba(168,85,247,.4) !important;
    border-radius:99px !important;padding:10px 16px !important;outline:none}
  #advaitbot-input:focus{border-color:#ec4899 !important;box-shadow:0 0 0 3px rgba(236,72,153,.25)}
  #advaitbot-input-row button{border-radius:99px !important}
  #ab-attach-btn{transition:transform .15s} #ab-attach-btn:hover{transform:scale(1.25) rotate(-12deg)}
  #advaitbot-box{border:1px solid rgba(168,85,247,.5) !important;box-shadow:0 12px 50px rgba(168,85,247,.35) !important;border-radius:20px;overflow:hidden}
  `;
  document.head.appendChild(st);
})();

/* ===== ADMIN SLASH MENU (Discord-style, only after /admin unlock) ===== */
(function(){
 const CMDS=[
  ['/version','bot versions','🔢'],['/api','API key health and usage','🩺'],
  ['/test','ping Mistral + Agnes + NVIDIA','📡'],['/links','my links','🔗'],
  ['/dev plus','Plus mode, image quota bypassed','💎'],['/dev free','back to free mode','🆓'],
  ['/dev reset','reset image quota','♻️'],['/dev off','developer mode off','⏹️'],
  ['/myid','your user ID','🪪'],['/clear','clear chat history','🧹'],
  ['/lock','lock admin','🔒']];
 function menu(){
  const inp=document.getElementById('advaitbot-input'); if(!inp) return;
  let m=document.getElementById('ab-slash-menu');
  const show=localStorage.getItem('ab_admin_ok')==='1' && inp.value.startsWith('/');
  if(!show){ if(m)m.remove(); return; }
  const q=inp.value.toLowerCase();
  const list=CMDS.filter(c=>c[0].startsWith(q)||q==='/');
  if(!list.length){ if(m)m.remove(); return; }
  if(!m){ m=document.createElement('div'); m.id='ab-slash-menu';
   m.style.cssText='position:absolute;left:8px;right:8px;bottom:64px;z-index:100000;background:#1e1f22;border:1px solid rgba(168,85,247,.5);border-radius:12px;overflow:hidden;box-shadow:0 12px 40px rgba(0,0,0,.6);max-height:320px;overflow-y:auto';
   const box=document.getElementById('advaitbot-box'); if(box){box.style.position=box.style.position||'relative';box.appendChild(m);} }
  m.innerHTML='<div style="padding:8px 12px;color:#b5bac1;font-size:12px;font-weight:700">🕐 Admin Commands</div>'+
   list.map(c=>'<div class="ab-cmd" data-c="'+c[0]+'" style="display:flex;gap:10px;align-items:center;padding:9px 12px;cursor:pointer;color:#fff"><span style="font-size:18px">'+c[2]+'</span><span><b>'+c[0]+'</b><br><small style="color:#b5bac1">'+c[1]+'</small></span><small style="margin-left:auto;color:#949ba4">AdvaitBot</small></div>').join('');
  m.querySelectorAll('.ab-cmd').forEach(el=>{
   el.onmouseenter=()=>el.style.background='#2b2d31'; el.onmouseleave=()=>el.style.background='';
   el.onclick=()=>{ inp.value=el.dataset.c; m.remove(); sendAdvaitBotMsg(); };});
 }
 document.addEventListener('input',e=>{ if(e.target&&e.target.id==='advaitbot-input') menu(); });
 document.addEventListener('keydown',e=>{ if(e.key==='Escape'){const m=document.getElementById('ab-slash-menu'); if(m)m.remove();} });
})();

/* ===== QUOTE REPLY (WhatsApp-style) + EDIT & REGENERATE ===== */
(function(){
 let quote=null;
 function bar(){
  let b=document.getElementById('ab-quote-bar');
  if(!quote){ if(b)b.remove(); return; }
  if(!b){ b=document.createElement('div'); b.id='ab-quote-bar';
   b.style.cssText='margin:0 8px;padding:6px 10px;background:rgba(168,85,247,.18);border-left:3px solid #a855f7;border-radius:8px;color:#eee;font-size:12px;display:flex;gap:8px;align-items:center';
   const row=document.getElementById('advaitbot-input-row'); row.parentNode.insertBefore(b,row); }
  b.innerHTML='<span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">↩ '+quote.replace(/</g,'&lt;').slice(0,90)+'</span><button type="button" style="background:none;border:none;color:#fff;cursor:pointer">✕</button>';
  b.querySelector('button').onclick=()=>{quote=null;bar();};
 }
 function decorate(){
  document.querySelectorAll('#advaitbot-messages .ab-msg').forEach(div=>{
   if(div.dataset.abBtns) return; div.dataset.abBtns='1';
   const txt=(div.firstChild?div.firstChild.textContent:div.textContent)||'';
   if(/^(Thinking|Drawing|Looking|Listening)/.test(txt)) return;
   const tools=document.createElement('span');
   div.style.position='relative'; div.style.setProperty('padding-right',div.classList.contains('ab-user')?'68px':'44px','important'); div.style.minWidth='110px'; tools.style.cssText='position:absolute;top:4px;right:6px;display:inline-flex;gap:4px;background:#000;border:1px solid #b8f26a;border-radius:99px;padding:2px 7px;opacity:1;z-index:2';
   const qb=document.createElement('button'); qb.textContent='↩'; qb.title='Reply to this';
   qb.style.cssText='background:none;border:none;cursor:pointer;font-size:13px;padding:0;color:#b8f26a;font-weight:900';
   qb.onclick=()=>{ quote=txt.trim(); bar(); document.getElementById('advaitbot-input').focus(); };
   tools.appendChild(qb);
   if(div.classList.contains('ab-user')){
    const eb=document.createElement('button'); eb.textContent='✏️'; eb.title='Edit & regenerate';
    eb.style.cssText='background:none;border:none;cursor:pointer;font-size:11px;padding:0';
    eb.onclick=()=>{
     const edited=prompt('Edit your message:',txt.trim()); if(!edited||!edited.trim())return;
     const list=abLoadChat(); let idx=-1;
     for(let i=list.length-1;i>=0;i--) if(list[i].role==='user'&&list[i].content===txt.trim()){idx=i;break;}
     if(idx>=0) abSaveChat(list.slice(0,idx));
     let n=div; while(n){const nx=n.nextElementSibling; n.remove(); n=nx;}
     const inp=document.getElementById('advaitbot-input'); inp.value=edited.trim(); sendAdvaitBotMsg();
    };
    tools.appendChild(eb);
   }
   div.appendChild(tools);
  });
 }
 new MutationObserver(decorate).observe(document.body,{childList:true,subtree:true});
 setInterval(decorate,1500);
 const _send=sendAdvaitBotMsg;
 sendAdvaitBotMsg=function(){
  const inp=document.getElementById('advaitbot-input');
  if(quote&&inp&&inp.value.trim()&&!window._abPendingFile){
   const text=inp.value.trim(); inp.value='';
   const list=abLoadChat(); let idx=-1;
   for(let i=list.length-1;i>=0;i--) if(list[i].content===quote||quote.startsWith(list[i].content.slice(0,60))){idx=i;break;}
   let ctx='';
   if(idx>=0) ctx=list.slice(Math.max(0,idx-5),idx+6).map(m=>(m.role==='user'?'User: ':'AdvaitBot: ')+m.content).join('\n');
   const q=quote; quote=null; bar();
   addAdvaitBotMsg('↩ "'+q.slice(0,120)+'"\n'+text,'user',false);
   window._abSuppressUserOnce=true;
   return askAdvaitBotSmart('[The user is replying to this specific earlier message: "'+q.slice(0,400)+'". Surrounding context, up to 5 messages before and after it:\n'+ctx+'\nAnswer their reply about THAT message accurately.]\nTheir reply: '+text);
  }
  return _send();
 };
})();
