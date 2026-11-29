// ================= ADVAITBOT v9.2 - SEPARATE FILE =================
// Lives in DigiPlat htdocs. Edit ONLY this file to teach bot new things.
// index.html just loads it with <script src="ai.js"></script>
// HOW TO FIND STUFF: Press Ctrl+F and search for the banner, like:
// <-------------- AdvaitBot Filter -------------->

// <-------------- AdvaitBot Config / Version -------------->
let advaitbotWaitingForPassword = false;
let advaitbotWaitingForVersionPassword = false;
let advaitbotAdminUnlocked = false;
let advaitbotSelectedReason = "";
let advaitbotLastQA = { q: "", a: "" };
let advaitbotReportQA = { q: "", a: "", btn: null };
let siteVersion = "V9.3";
// <-------------- AdvaitBot Config / Version -------------->

// <-------------- AdvaitBot Name Memory -------------->
// Saves user's name in localStorage (this device only for now, Supabase later)
// User says: "my name is Arjun" -> bot remembers forever on this device
let advaitbotUserName = localStorage.getItem("advaitbot_user_name") || "";
function getNameTag(){
  return advaitbotUserName ? " " + advaitbotUserName : "";
}
function saveUserName(name){
  name = (name||"").trim().replace(/[^a-zA-Z ]/g,"").split(" ")[0] || "";
  if(!name || name.length < 2) return false;
  if(["fuck","shit","bitch","bot","advaitbot","admin"].includes(name.toLowerCase())) return false;
  advaitbotUserName = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
  localStorage.setItem("advaitbot_user_name", advaitbotUserName);
  return true;
}
// <-------------- AdvaitBot Name Memory -------------->

// <-------------- AdvaitBot Brain / Answers -------------->
// ALL the Q&A live here. To teach bot a new answer, just add a new line here.
const ADVAITBOT_BRAIN = [
{ keywords: ["diamonds", "diamond", "what is diamond"], q: "What is diamonds?", a: "💎 Diamonds are a rare ore found deep underground (Y -59 to -16). Mine Diamond Ore with an Iron Pickaxe or better. Used for Diamond Tools, Armor, Enchanting Table, and more!" },
{ keywords: ["notch", "noch", "who is notch", "who created minecraft", "creator of minecraft"], q: "Who is Notch?", a: "👑 Notch (Markus Persson) is the creator of Minecraft! He made the first version in 2009 and later sold Mojang to Microsoft." },
{ keywords: ["18+", "nsfw", "porn", "sex", "nude", "horny", "onlyfans", "harm", "hurt people", "kill", "threat", "threaten", "suicide", "self harm", "rape", "abuse", "bully", "toxic", "swear", "gaali", "spam", "advertise", "hack", "cheat", "grief"], q: "Rule breaking?", a: "Nope, read these rules... 📜\n\n🚫 No NSFW / 18+ stuff - Instant Mute or Kick, Repeat = Ban\n⚠️ No Threats / Harming people - Instant Ban\n🤬 No Excessive Swearing - Warn → Mute → Kick\n🤝 No Toxicity / Disrespect - Warn → Mute → Kick\n🔗 No Advertising / Random Links - Delete + Warn → Mute → Kick\n🚫 No Spamming - Warn → Mute → Kick\n\nIf you do any of that, staff will handle it. Staff decisions are final.\n\nWant full rules? Just type 'rules'" },
{ keywords: ["rule", "rules", "punishment", "punish", "ban", "mute", "kick", "warn"], q: "What are rules?", a: "Chill, here are the rules 📜\n\n🚫 Spamming / Flooding → 1st: Warn, 2nd: 10m Mute, 3rd: 1h Mute, 4th: Kick\n📢 Unnecessary Pings → 1st: Warn, 2nd: 30m Mute, 3rd: 1d Mute\n🤝 Toxicity / Disrespect → 1st: Warn, 2nd: 1h Mute, 3rd: 1d Mute, 4th: Kick\n🤬 Excessive Swearing → 1st: Warn, 2nd: 10m Mute, 3rd: 1h Mute, 4th: Kick\n🔗 Advertising / Random Links → 1st: Delete + Warn, 2nd: 1h Mute, 3rd: Kick\n🔞 NSFW Content → Instant 1d Mute or Kick, Repeat: Ban\n⚠️ Threats / Harmful Behavior → Instant Ban\n🚨 Self-harm Threats / Jokes → Instant Mute + Staff Review\n🎫 Ticket Spam / Application Spam → 1st: Warn, 2nd: 1h Mute, 3rd: Kick\n⚙️ Bypassing Punishments → Instant Ban\n🚫 No NSFW memes, sexual jokes, explicit or shock content → Delete + Mute → Kick / Ban\n😂 Dark humor is allowed only if it doesn't break other rules!\n📘 Saying 'I never read the rules' is NOT an excuse.\n👑 Staff decisions are final." },
{ keywords: ["discord", "join discord", "invite", "discord link", "info page"], q: "How to join Discord?", a: "No stress, easy one!\nTo join our Discord:\n1. On this website, go to top bar\n2. Click the 4th option 'Info'\n3. Click 'Discord ↗️'\nIt will take you straight to our server." },
{ keywords: ["ticket", "support", "help", "problem", "issue", "report"], q: "How to make a ticket?", a: "Easy!\n1. Go to #create-a-ticket in 'Support...' Section\n2. Click on 'create a tick'\n3. Describe your problem and hit 'submit'\nIt will make a private channel with you and the staff. Just wait for someone to reply." },
{ keywords: ["mod", "apply", "staff", "become mod", "application", "interview", "admin", "appy", "builder"], q: "How to apply for mod / staff?", a: "Want to join the team? Nice!\n1. Go to #Apply-for-mod in 'Support...' Section in Discord\n2. Start your application with Appy in private DMs\n3. Wait for it to be accepted or denied.\n\nP.S. Senior Moderator role is still EMPTY - you could be there! 👀" },
{ keywords: ["command", "commands", "economy", "daily", "shop", "sell", "auction", "jobs", "coinflip", "cfz"], q: "Economy Commands?", a: "Here you go 💰\n/cfz [amount] - Coinflip (50/50 to double it) - Example: /cfz 100\n/daily - Daily reward\n/ah - Auction House\n/jobs - List of jobs to earn money\n/shop - Shop GUI\n/sell - Sell GUI" },
{ keywords: ["teleport", "rtp", "lobby", "spawn", "tp"], q: "Teleport Commands?", a: "🗺️ TELEPORT:\n/rtp - Random teleport\n/lobby - Teleport to lobby\n/spawn - Teleport to spawn" },
{ keywords: ["home", "homes", "base"], q: "Home Commands?", a: "🏠 HOMES:\n/home create [name] - Example: /home create base\n/homes - Shows all your homes\n/home delete [name] - Deletes that home" },
{ keywords: ["warp", "pw", "player warp"], q: "Warp Commands?", a: "📍 PLAYER WARPS:\n/pw create [name] - Example: /pw create shop\n/pw [name] - Example: /pw shop\n/pw - Shows all player warps\n/pw delete [name] - Deletes your warp" },
{ keywords: ["discord help", "discord commands", "bolt bot"], q: "Discord Help?", a: "💥 DISCORD HELP:\n@Bolt Bot AI - Chat with Bolt - Example: @Bolt hello\n/suggest - Submit suggestion - Example: /suggest add pvp\ntickets - Go in #create-a-ticket\napply for mod - Go in #Apply-for-mod\n/fun 8ball - Example: /fun 8ball will i win?\n/rate - Rate anything" },
{ keywords: ["ip", "server ip", "address", "what is ip", "join ip"], q: "What is Server IP?", a: "So the IP is Not configured yet.\nWe are paused for Season 2 right now. The new IP will be shared on Discord + this website when Season 2 starts. Join Discord to get it first!" },
{ keywords: ["join", "how to join", "how to play", "play minecraft", "connect", "multiplayer"], q: "How to join Minecraft?", a: "Super easy, chill:\n1. Open Minecraft\n2. Go to Multiplayer\n3. Click Add Server\n4. Paste our IP in IP bar (Not configured yet - coming in Season 2)\n5. Paste 'AdvaitMC' in Name bar\n6. Hit Enter and Play!\n\nFor Bedrock / Phone, ask me 'How to join on phone?'" },
{ keywords: ["bedrock", "phone", "mobile", "pocket edition", "console", "xbox", "ps4", "ps5"], q: "How to join on Bedrock / Phone?", a: "For Bedrock / Phone:\n1. Go to Play\n2. Go to Servers\n3. Scroll down to Add Servers / My Servers\n4. Put IP [Not configured yet] in IP bar\n5. Put 'AdvaitMC' in Name bar\n6. Put Port as default\n7. Hit Save and Join!" },
{ keywords: ["version", "which version", "what version", "latest", "update"], q: "What version?", a: "We use the Latest Version.\nAnd we use special plugins so old version AND new version players can still join even if the server delays to be updated. So no worry about version, just join with what you have!" },
{ keywords: ["gamemode", "gamemodes", "modes", "what can i play", "lifesteal", "skyblock", "oneblock", "parkour", "tnt", "head steal"], q: "What gamemodes?", a: "We have a lot:\n⚔️ Survival\n❤️ Lifesteal\n🧱 OneBlock\n☁️ SkyBlock\n🏃 Parkour\n💥 TNT Run\n💀 Head Steal" },
{ keywords: ["money", "rich", "richest", "economy", "earn money", "giveaway", "giveaways"], q: "What is AdvaitMC about?", a: "Simple - earn money and be the richest player!\nWith giveaways and events, jobs, shops, auction house and more. Grind, trade, win events and climb to #1 richest!" },
{ keywords: ["online", "is server online", "is server up", "is server down", "paused", "status"], q: "Is server online?", a: "Right now the server is PAUSED for Season 2 ⏸️\nWe are rebuilding everything bigger and better. Join Discord to know when it starts - you don't want to miss Day 1!" },
{ keywords: ["what is advaitmc", "about advaitmc", "what is this", "project", "server about"], q: "What is AdvaitMC?", a: "AdvaitMC is a server offering multiple game modes with a fun community! 🎮\nSurvival, Lifesteal, OneBlock, SkyBlock, Parkour, TNT Run, Head Steal - all in one place." },
{ keywords: ["why paused", "why is it paused", "why down", "why closed", "why offline"], q: "Why is server paused?", a: "We paused AdvaitMC to make our Season 2.\nWe want Season 2 to be way bigger and better, so we paused to rebuild everything properly." },
{ keywords: ["season 2", "when season 2", "launch", "release", "when will it start", "when is season 2", "date"], q: "When is Season 2?", a: "🚀 SEASON 2 LAUNCH:\n📅 20/09/2027\n🕓 16:10 (4:10 PM)\n\nMark your calendar! Join Discord so you don't miss Day 1!" },
{ keywords: ["whats new", "what is new", "new in season 2", "season 2 features", "paid perks", "perks", "ranks"], q: "What's new in Season 2?", a: "Season 2 is planning to offer:\n✨ Paid Perks\n🎮 More Game Modes\n🌍 A Wider Community\n\nBigger, better, and more fun than Season 1!" },
{ keywords: ["will i lose", "keep money", "keep rank", "money reset", "rank reset", "will my rank", "will my money", "wipe", "reset"], q: "Will I lose my money / ranks?", a: "Good news!\nNo one's money or ranks will be removed till the launch of Season 2.\nYour progress is safe!" },
{ keywords: ["trailer", "trailers", "sneak", "sneak peek", "sneak peak", "teaser", "preview"], q: "Where are trailers?", a: "Trailers will be dropped in our Discord server!\nGo to #sneak-peaks channel in 'Important' section.\nJoin Discord from the Info page on this website to see them first!" },
{ keywords: ["who is advait", "owner", "founder", "theadvaitxd", "who made", "who created"], q: "Who is Advait?", a: "👑 Advait (TheAdvaitXD) is the Owner and Founder of AdvaitMC Empire.\nHe started everything." },
{ keywords: ["who is foxy", "foxy", "manager"], q: "Who is Foxy?", a: "🦊 Foxy is our most trusted staff member with the role Manager.\nSecond in command, the person who keeps everything running." },
{ keywords: ["who is liam", "who is liam larry", "liam larry", "liam_larry", "liam", "larry", "tell me about liam"], q: "Who is Liam?", a: "🔰 Liam_Larry - Moderator\n\nExperienced Moderator. He helps moderate the community and support players.\n\nIf you need help, you can ask him in Discord!" },
{ keywords: ["who is leo", "leo", "tell me about leo"], q: "Who is Leo?", a: "🔰 Leo - Moderator\n\nExperienced Moderator. He helps moderate the community and support players.\n\nIf you need help, you can ask him in Discord!" },
{ keywords: ["who are the moderators", "who are mods", "moderators", "mods", "moderator"], q: "Who are the Moderators?", a: "🛡️ Our Trusted Moderators:\n\n• Liam_Larry - Experienced Moderator\n• Leo - Experienced Moderator\n\nThey are the perfect people who can help you with any problem!\n\nAsk me 'Who is Leo?' or 'Who is Liam?' for just one of them." },
{ keywords: ["dragon", "star", "trainee", "new staff", "staff members"], q: "Who are the new Staff?", a: "🌟 Our 2 New Staff:\n\n• Dragon - Trainee\n• Star - Trainee\n\nThey are still training but they are very sharp and good at what they do!" },
{ keywords: ["team", "staff", "staff team", "who is staff", "admins", "hierarchy", "roles", "who runs"], q: "Who is the Team?", a: "👑 ADVAITMC TEAM:\n\n👑 Owner: Advait (TheAdvaitXD) - Founder of AdvaitMC Empire\n🦊 Manager: Foxy - Most trusted staff\n🛡️ Moderators: Liam_Larry + Leo - Experienced, here to help you\n🌟 Trainees: Dragon + Star - New, sharp, and learning fast\n\n⚠️ Senior Moderator role is still EMPTY - you could be there!\n\nAdmins: Foxy, Liam Larry, Leo, Star, Dragon" },
{ keywords: ["senior", "senior moderator", "senior mod", "empty role", "vacancy"], q: "Senior Moderator?", a: "Senior Moderator role is still EMPTY! 👀\nThat could be YOU. Apply in #Apply-for-mod in Discord and prove yourself!" },
{ keywords: ["event", "events", "tournament", "competition", "build battle", "pvp event"], q: "What events do you have?", a: "Yup, AdvaitMC does offer events!\nBut they are not always occasional - some can be sudden SURPRISE events! 👀\nKeep your eyes on #Giveaway and #Announcement in 'Important' category in Discord. All requirements will be there with the event." },
{ keywords: ["how to join event", "join event", "sign up event", "event signup"], q: "How to join events?", a: "Easy - keep your eyes on #Giveaway and #Announcement in 'Important' category in Discord.\nAll the requirements will be provided there with the event. Just follow them!" },
{ keywords: ["youtube", "yt", "channel", "videos", "social", "instagram", "tiktok"], q: "YouTube / Socials?", a: "📺 Our YouTube channel:\nGo to 'Info' category on this very website - top bar, 4th option - there you can get the link to our YouTube channel!" },
{ keywords: ["suggest", "suggestion", "suggestions", "idea", "ideas", "suggest idea"], q: "How to suggest ideas?", a: "To suggest ideas:\n1. Go to any channel where you have permission to type in Discord\n2. Type /Suggest and hit Enter\n3. A form will pop up - fill in your idea there and hit Enter\n\nYour idea will go to the #Suggestion channel to be voted on!" },
{ keywords: ["giveaway", "giveaways", "free", "prize", "prizes", "win"], q: "How to join giveaways?", a: "🎁 To join giveaways:\nGo to #Giveaway channel in our Discord in the Important category.\nAll the information on how to enter will be provided there itself. Good luck!" },
{ keywords: ["announcement", "announcements", "news", "updates"], q: "Where are announcements?", a: "Keep your eyes on #Announcement channel in 'Important' category in Discord for all events, updates, and news!" },
{ keywords: ["joke", "funny", "make me laugh"], q: "Tell me a joke", a: "Okay chill one 😄\n\nWhy did the Creeper go to therapy?\nBecause he had too many explosive emotions! 💥\n\nWant another? Just say 'another joke'" },
{ keywords: ["another joke", "one more joke", "more joke"], q: "Another joke", a: "Haha okay 😄\n\nWhy is AdvaitMC the richest server?\nBecause even the Trainees are stacking diamonds while you are still looking for your home! /home create base 😂" },
{ keywords: ["are you real", "are you ai", "are you human", "are you robot"], q: "Are you real AI?", a: "Haha, I'm AdvaitBot - chill helper bot for AdvaitMC.\nI'm not a big AI like ChatGPT, I just know everything about AdvaitMC. But I try my best to be chill like Advait 😎" },
{ keywords: ["thank", "thanks", "thank you", "thx", "nice", "cool", "awesome", "great"], q: "Thanks", a: "Anytime! Chill 😎\nIf you need anything else about AdvaitMC, just ask me. And join Discord - that's where all the fun is!" },
{ keywords: ["bye", "goodbye", "see you", "gtg"], q: "Bye", a: "See you! 👋\nCome back anytime. And don't forget - Season 2 is coming, stay ready!" },
{ keywords: ["hi", "hello", "hey", "yo", "namaste", "hola"], q: "Hi", a: "Hey! 👋 Chill, I'm AdvaitBot.\nAsk me anything about AdvaitMC - How to Join, Season 2, Team, Events, Rules, or just ask me for a joke!" },
{ keywords: ["who are you", "your name", "advaitbot"], q: "Who are you?", a: "I'm AdvaitBot! 🤖\nChill helper for AdvaitMC. I can help you with Minecraft, Discord, Season 2, Team, Events, Rules, Tickets, and Commands. All in easy language." },
{ keywords: ["single player", "survival", "first day", "first night", "how to survive", "beginner", "start minecraft"], q: "Single Player Survival", a: "Single Player Survival - First Day Guide:\n1. Punch trees -> Wood -> Crafting Table\n2. Make Wooden Pickaxe -> Mine Stone\n3. Make Stone Tools + Furnace\n4. Kill sheep / cows for food + bed (3 wool)\n5. Build small house before night\n6. Sleep in bed to skip night\n\nNext: Mine iron -> diamonds (Y -59) -> Nether -> End -> Beat Ender Dragon!" },
{ keywords: ["creative", "creative mode"], q: "Creative", a: "Creative Mode:\n- Unlimited blocks, fly, no health/hunger\n- Perfect for building\n- Command: /gamemode creative\n- You can't die (except /kill or void)" },
{ keywords: ["hardcore", "hard core", "one life"], q: "Hardcore", a: "Hardcore Mode:\n- Same as Survival but you have ONLY 1 life\n- If you die, world is deleted / spectate only\n- Difficulty is locked to Hard" },
{ keywords: ["enchant", "enchanting", "enchantment table", "xp farm"], q: "Enchanting", a: "Enchanting:\n1. Need Enchantment Table (4 Obsidian + 2 Diamond + 1 Book)\n2. Need Lapis Lazuli + XP levels\n3. Surround table with 15 Bookshelves for max level 30\n4. Best enchants: Sharpness, Protection, Mending, Fortune, Efficiency" },
{ keywords: ["nether", "nether portal", "how to go nether"], q: "Nether", a: "Nether Portal:\n- Need 10+ Obsidian (4x5 frame, corners optional)\n- Light it with Flint and Steel\n- Take Gold Armor - Piglins won't attack\n- Bring food, blocks, pickaxe\n- Nether has Blaze, Ghast, Piglin, Fortress, Bastion" },
{ keywords: ["ender dragon", "end portal", "how to go end", "end city", "elytra"], q: "End", a: "To reach The End:\n1. Find Stronghold with Eye of Ender (Blaze Powder + Ender Pearl)\n2. Fill End Portal with 12 Eyes of Ender\n3. Beat Ender Dragon - destroy End Crystals first!\n4. After beating, explore End Cities for Elytra (wings to fly)" },
{ keywords: ["diamond", "where to find diamond", "best level diamond", "iron", "where to find iron"], q: "Ores", a: "Where to find ores:\n- Diamonds: Y -59, best with Fortune pickaxe\n- Iron: Y 15 to -20, everywhere\n- Gold: Y -16, also in Nether\n- Lapis: Y 0\n- Ancient Debris (Netherite): Y 15 in Nether" },
{ keywords: ["warden", "deep dark", "ancient city"], q: "Warden", a: "Warden is the strongest mob:\n- Lives in Deep Dark / Ancient City\n- Don't fight it, SNEAK past it\n- It hears sound, not sees you\n- Crouch + don't make noise" },
{ keywords: ["redstone", "redstone farm", "auto farm", "iron farm"], q: "Redstone / Farms", a: "Easy Farms to start:\n- Wheat / Carrot farm - Water + Hoe\n- Iron Farm - Villager + Zombie + Golem spawn\n- XP Farm - Mob spawner + fall damage\n- Redstone is like electricity - Torch + Dust + Lever / Button" },
{ keywords: ["marketplace", "market place", "minecoin", "minecoins", "buy skin", "buy world"], q: "Marketplace", a: "Marketplace (Bedrock ONLY):\n- It's the official store INSIDE Minecraft Bedrock (Phone / Xbox / PS)\n- You buy with Minecoins (real money)\n- You can buy: Worlds, Skin Packs, Texture Packs, Mashups\n- Java Edition has NO Marketplace - Java uses free Mods instead\n- Tip: Search 'Free' in Marketplace, there are free items every week!" },
{ keywords: ["java vs bedrock", "java or bedrock", "difference java bedrock", "which version"], q: "Java vs Bedrock", a: "Java vs Bedrock:\n- Java: PC only, Free Mods, Better servers, No Marketplace\n- Bedrock: Phone / Xbox / PS / PC, Crossplay, Has Marketplace, Paid addons\n- AdvaitMC supports BOTH!" },
{ keywords: ["server", "servers", "smp", "bedwars"], q: "Servers", a: "Servers = Play with others online\nTypes:\n- SMP: Survival with friends\n- Lifesteal: Kill = Steal hearts\n- Bedwars: Protect your bed, break others\n- Skyblock: Start on tiny island\n- Prison / Factions: Grind + PvP\n\nHow to join any server: Multiplayer > Add Server > Paste IP > Join\nAdvaitMC is also a Server - ask me 'How to join AdvaitMC?'" },
{ keywords: ["realm", "realms", "realms plus"], q: "Realms", a: "Realms = Mojang's official private server:\n- You pay monthly, Mojang hosts it for you\n- Only you + friends you invite can join\n- Realms: Just the server\n- Realms Plus: Server + 150+ free Marketplace packs\n- Free Trial available\n- Realms vs Normal Server: Realms = easy, no setup. Normal Server = free, but you setup yourself\n\nAdvaitMC is NOT a Realm, it's a public Server - anyone can join!" },
{ keywords: ["dumbest mob", "dumb mob", "stupid mob", "worst mob", "dumbest", "stupidest mob", "dumbest minecraft mob"], q: "Dumbest mob?", a: "LOL easiest one 😂\n\n🐷 Pig is the dumbest mob - it just walks around, falls in holes, and doesn't even run from you.\n\nClose second: 🐑 Sheep - will literally walk off a cliff if you lead it.\n\nWho do YOU think is dumbest?" },
{ keywords: ["smartest mob", "smart mob", "clever mob", "best mob"], q: "Smartest mob?", a: "🧠 Smartest mob? Easy - Villager!\n\nThey trade, they have jobs, they run from zombies, they sleep at night, they breed... they basically have a whole economy. More organized than some real servers 😂" },
{ keywords: ["strongest mob", "most powerful mob", "hardest mob", "scariest mob"], q: "Strongest mob?", a: "💀 Strongest mob is Warden - 500 HP, kills you in 2 hits even in Netherite.\n\nSecond: Wither + Ender Dragon (bosses).\n\nPro tip: Don't fight Warden. Just SNEAK past it. Crouch = survive." },
];
// <-------------- AdvaitBot Brain / Answers -------------->

// <-------------- AdvaitBot Learned Answers -------------->
// Stuff users taught the bot with "wrong" / "learn". Saved in localStorage.
let advaitbotLearned = JSON.parse(localStorage.getItem("advaitbot_learned") || "[]");
let advaitbotWaitingForCorrection = false;
let advaitbotLastWrongQ = "";
// <-------------- AdvaitBot Learned Answers -------------->

// <-------------- AdvaitBot Filter -------------->
// This is the swear filter. It catches typos like fcking, fuking, ficking, etc.
// NEVER edit this unless you want to add a new bad word to "stems" or "BANNED".
function normalizeForFilter(text){
  let s = (text||"").toLowerCase();
  s = s.replace(/0/g,"o").replace(/1/g,"i").replace(/3/g,"e").replace(/4/g,"a").replace(/5/g,"s").replace(/7/g,"t").replace(/@/g,"a").replace(/\$/g,"s").replace(/!/g,"i");
  s = s.replace(/[^a-z ]/g," ");
  s = s.replace(/ph/g,"f").replace(/ck/g,"k").replace(/oo/g,"u");
  return " " + s.replace(/\s+/g," ").trim() + " ";
}
function isClose(a, b){
  if(a === b) return true;
  if(Math.abs(a.length - b.length) > 2) return false;
  let same = 0;
  for(let c of a){ if(b.includes(c)) same++; }
  return same >= b.length * 0.8;
}
function hasSwearWord(text){
  let raw = (text||"").toLowerCase().replace(/[^a-z]/g," ");
  let norm = normalizeForFilter(text);
  let combined = raw + " " + norm;
  let stems = ["fck","fuk","fick","fvck","phuck","shit","shyt","bitch","btch","sex","porn","nude","rape","horny","onlyfans","penis","vagina","boob","cock","wank","anal","orgasm","masturbate","hentai","slut","whore","bastard","motherf","dick","pussy","asshole"];
  for(let s of stems){ if(combined.includes(s)) return true; }
  let words = norm.trim().split(" ").filter(Boolean);
  const BANNED = ["fuck","shit","bitch","sex","porn","nude","rape","horny","onlyfans","penis","vagina","boob","cock","wank","anal","orgasm","masturbate","hentai","slut","whore","bastard","motherfucker","dick","pussy"];
  for(let w of words){
    for(let bad of BANNED){
      if(w.includes(bad) || isClose(w, bad)) return true;
    }
  }
  return false;
}
function isCleanText(text){
  if((text||"").length > 300) return false;
  return !hasSwearWord(text);
}
// <-------------- AdvaitBot Filter -------------->

// <-------------- AdvaitBot Teaching About Swear -------------->
// DIFFERENCE between USING a swear vs TEACHING about it:
// USING = "f*** you" -> should get warned
// TEACHING = "my message contained F U C K, you were supposed to warn me" -> should be allowed
function isTeachingAboutSwear(text){
  let low = (text||"").toLowerCase();
  // V9.2: Catch "F U C K" with spaces too - remove all non-letters and check
  let noSpaces = low.replace(/[^a-z]/g,"");
  let hasSpacedSwear = noSpaces.includes("fuck") || noSpaces.includes("shit") || noSpaces.includes("bitch");
  if(!hasSwearWord(text) && !hasSpacedSwear) return false;
  let teachingPhrases = ["you were supposed","you should","supposed to warn","contained","my message","my last message","i said","the word","you missed","you didn't","you did not","warn me","correct","not to use","don't use","dont use","you were meant"];
  return teachingPhrases.some(p => low.includes(p));
}
// <-------------- AdvaitBot Teaching About Swear -------------->

// <-------------- AdvaitBot Teaching / Learning -------------->
// When user says "wrong" and teaches correct answer, it comes here.
// isSafeToLearn = bot only learns AdvaitMC / Minecraft stuff, nothing dirty.
function isSafeToLearn(question, answer){
  let low = (answer||"").toLowerCase();
  let qlow = (question||"").toLowerCase();
  const SAFE_TOPICS = ["advait","advaitmc","minecraft","server","discord","season","rank","gem","rule","event","giveaway","team","mod","staff","foxy","liam","leo","dragon","star","survival","lifesteal","skyblock","oneblock","parkour","diamond","nether","enchant","command","shop","ticket","join","play","build","creeper","zombie","villager","owner","manager","moderator","trainee","youtube","info","joke","ip","version","bedrock","java","realm","marketplace","redstone","warden","ender","hardcore","creative","ore","iron","gold","mob","pig","sheep","cow","skeleton","spider","witch","golem"];
  let hasSafeTopic = SAFE_TOPICS.some(w => low.includes(w) || qlow.includes(w));
  if(!hasSafeTopic) return false;
  if(/[\u0400-\u04FF\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF\u0600-\u06FF\u0900-\u097F]/.test(answer)) return false;
  if(!isCleanText(answer) || !isCleanText(question)) return false;
  return true;
}
function saveLearned(){
  localStorage.setItem("advaitbot_learned", JSON.stringify(advaitbotLearned));
}
function teachBot(question, answer){
  if(isTeachingAboutSwear(answer)){
    return "✅ Got it! I understand now - if someone says that word, I should warn them to keep it clean. Thanks for teaching me!";
  }
  if(!isSafeToLearn(question, answer)) return "BLOCKED";
  advaitbotLearned = advaitbotLearned.filter(x => x.q.toLowerCase() !== question.toLowerCase());
  advaitbotLearned.unshift({ q: question, a: answer });
  if(advaitbotLearned.length > 200) advaitbotLearned.pop();
  saveLearned();
  return "✅ Learned! I will remember: '" + question + "' = '" + answer + "'";
}
function findInLearned(text){
  let low = text.toLowerCase();
  for(let item of advaitbotLearned){
    if(low.includes(item.q.toLowerCase()) || item.q.toLowerCase().includes(low)){
      return item.a + "\n\n🧠 (I learned this from you!)";
    }
  }
  return null;
}
// <-------------- AdvaitBot Teaching / Learning -------------->

// <-------------- AdvaitBot Vibe -------------->
// love = hype / happy, hate = insult, neutral = normal
// FIXED: removed "w" (it matched ANY word with w), added "hat you" / "h8" typos
function getUserVibe(text){
  let low = text.toLowerCase();
  const LOVE_WORDS = ["love","like","liked","loved","awesome","amazing","cool","great","best","fire","lit","good","nice","funny","lol","haha","😂","❤️","🔥","gg","thanks","thank","lets go","lets goo","lfg","letsgoo","gooo","goo","yess","yesss","lets gooo","hyped","hype"];
  const HATE_WORDS = ["hate","hated","hates","hat you","h8","stupid","dumb","idiot","suck","sucks","trash","worst","bad","boring","lame","shut up","kill","die","noob","useless","annoying"];
  let loveScore = 0, hateScore = 0;
  for(let w of LOVE_WORDS) if(low.includes(w)) loveScore++;
  for(let w of HATE_WORDS) if(low.includes(w)) hateScore++;
  if(low.includes("hat you") || low.includes("hate you")) hateScore += 3;
  if(loveScore > hateScore) return "love";
  if(hateScore > loveScore) return "hate";
  return "neutral";
}
// <-------------- AdvaitBot Vibe -------------->

// <-------------- AdvaitBot Jokes -------------->
const ADVAITBOT_JOKES = [
  "Why did the Minecraft player bring a ladder to the bar? Because he heard the drinks were on the house! 😄",
  "What do you call a fake noodle? An Impasta! ...okay that one wasn't Minecraft, my bad 😅",
  "Why is /rtp the best command? Because even AdvaitBot doesn't know where you will land! 😂"
];
// <-------------- AdvaitBot Jokes -------------->

// <-------------- AdvaitBot Wiki Search -------------->
// If bot doesn't know answer, it checks Minecraft Wiki
async function searchMinecraftWiki(query){
  const tries = [
    "https://minecraft.wiki/api.php?action=query&format=json&origin=*&list=search&srsearch=" + encodeURIComponent(query) + "&srlimit=1",
    "https://minecraft.fandom.com/api.php?action=query&format=json&origin=*&list=search&srsearch=" + encodeURIComponent(query) + "&srlimit=1",
    "https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(query)
  ];
  for(let url of tries){
    try{
      const res = await fetch(url);
      const data = await res.json();
      if(data.query && data.query.search && data.query.search[0]){
        let title = data.query.search[0].title;
        let text = data.query.search[0].snippet.replace(/<[^>]*>/g, "");
        return "📚 From Minecraft Wiki - " + title + ":\n\n" + text;
      }
      if(data.extract){
        return "📚 From Wiki - " + data.title + ":\n\n" + data.extract.slice(0, 600);
      }
    }catch(e){ continue; }
  }
  return null;
}
// <-------------- AdvaitBot Wiki Search -------------->

// <-------------- AdvaitBot UI / Messages -------------->
// Handles opening/closing box, showing messages on screen
const WORKER_URL = "https://advaitbot-verify.ishwargaikwad4778.workers.dev";
const DISCORD_WEBHOOK_URL = "";
function toggleAdvaitBot(){ const box=document.getElementById('advaitbot-box'); box.classList.toggle('open'); if(box.classList.contains('open') && document.getElementById('advaitbot-messages').innerHTML===''){ addAdvaitBotMsg("Hey! I'm AdvaitBot 🤖 Chill helper for AdvaitMC.\nAsk me anything - How to Join, Team, Events, Rules, or just say 'Tell me a joke'!", 'bot', false); } }
function toggleAdvaitBotExpand(e){ if(e) e.stopPropagation(); document.getElementById('advaitbot-box').classList.toggle('expanded'); }
function addAdvaitBotMsg(text, who, showReport=true){ const div=document.createElement('div'); div.className='ab-msg ab-'+who; const txt=document.createElement('div'); txt.textContent=text; div.appendChild(txt); if(who==='bot' && showReport){ const btn=document.createElement('button'); btn.className='ab-report-btn'; btn.textContent='👎 Report - was this wrong?'; btn.onclick=()=>openAdvaitBotReport(text, btn); div.appendChild(btn); } const box=document.getElementById('advaitbot-messages'); box.appendChild(div); box.scrollTop=box.scrollHeight; return div; }
function showSavedQuestions(){
  try{
    let saved = JSON.parse(localStorage.getItem('advaitbot_saved_questions') || '[]');
    if(saved.length === 0) return "📋 No saved questions yet on THIS device. Check your Discord #bot-questions channel for questions from ALL players!";
    return "📋 SAVED QUESTIONS ON THIS DEVICE (" + saved.length + "):\n\n" + saved.map((s,i)=> (i+1)+". " + s.q + " - " + s.time).join("\n") + "\n\nFor ALL players, check Discord #bot-questions\nTo clear them, type /AdvaitMCClear";
  }catch(e){ return "Could not load saved questions. Check Discord #bot-questions"; }
}
// <-------------- AdvaitBot UI / Messages -------------->

// <-------------- AdvaitBot Report -------------->
// "👎 Report - was this wrong?" button -> sends report to Advait via Worker + captcha
function openAdvaitBotReport(botAnswer, btn){
  advaitbotReportQA = { q: advaitbotLastQA.q, a: botAnswer, btn: btn };
  advaitbotSelectedReason = "";
  document.querySelectorAll('.ab-report-opt').forEach(b=>b.classList.remove('selected'));
  document.getElementById('advaitbot-report-note').value='';
  document.getElementById('advaitbot-report-panel').classList.add('open');
  document.getElementById('advaitbot-report-panel').scrollIntoView({behavior:'smooth', block:'nearest'});
}
function selectReportReason(el){ advaitbotSelectedReason = el.getAttribute('data-reason'); document.querySelectorAll('.ab-report-opt').forEach(b=>b.classList.remove('selected')); el.classList.add('selected'); }
function closeAdvaitBotReport(){ document.getElementById('advaitbot-report-panel').classList.remove('open'); }
async function sendAdvaitBotReport(){
  if(!advaitbotSelectedReason){ alert('Please pick a reason first!'); return; }
  const note = document.getElementById('advaitbot-report-note').value.trim();
  const payload = `🚨 **Wrong Answer Report**\n**Q:** ${advaitbotReportQA.q || '(unknown)'}\n**Bot said:** ${advaitbotReportQA.a.slice(0,800)}\n**Reason:** ${advaitbotSelectedReason}\n**Note:** ${note || '(none)'}`;
  const token = window.hcaptcha ? hcaptcha.getResponse() : '';
  if(!token){ alert('Please complete the captcha first!'); return; }
  try{
    const res = await fetch(WORKER_URL, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ token: token, report: payload })
    });
    const data = await res.json();
    if(!data.success){ alert('Captcha failed, try again!'); hcaptcha.reset(); return; }
  }catch(e){ alert('Failed to send report, try again!'); return; }
  if(advaitbotReportQA.btn){ advaitbotReportQA.btn.outerHTML = '<div class="ab-report-done">✅ Thanks! Report sent to Advait.</div>'; }
  closeAdvaitBotReport();
  addAdvaitBotMsg("Thanks for reporting! 🙏 Advait will fix that answer. Try asking in a different way for now.", 'bot', false);
  if(window.hcaptcha) hcaptcha.reset();
}
// <-------------- AdvaitBot Report -------------->

// <-------------- AdvaitBot Find Answer -------------->
// Looks in BRAIN for best matching answer. Handles typos.
function isTypoMatch(text, keyword) {
  if (text.includes(" " + keyword + " ")) return true;
  const words = text.split(" ");
  for (const w of words) {
    if (w.length < 4) continue;
    if (w.slice(0, 4) === keyword.slice(0, 4)) return true;
    if (keyword.includes(w) || w.includes(keyword)) return true;
  }
  return false;
}
function findAdvaitBotAnswer(input){
  const lower = " " + input.toLowerCase().replace(/[?!.,]/g," ") + " ";
  const clean = lower.replace(/\s+/g," ");
  if(input.trim() === "/AdvaitMCClear" && advaitbotAdminUnlocked){ localStorage.removeItem('advaitbot_saved_questions'); advaitbotAdminUnlocked = false; advaitbotWaitingForPassword = false; return "✅ Cleared all saved questions on this device."; }
  if(clean.includes(" joke ") || clean.includes(" funny ")) { return ADVAITBOT_JOKES[Math.floor(Math.random()*ADVAITBOT_JOKES.length)] + "\n\nWant another? Just say 'joke' again!"; }
  let best=null, bestScore=0;
  for(const item of ADVAITBOT_BRAIN){
    let score=0;
    for(const k of item.keywords){
      const kw = " " + k.toLowerCase() + " ";
      if(isTypoMatch(clean, k)) score += k.length * 2;
      else if(clean.trim() === k.toLowerCase()) score += 20;
    }
    if(score>bestScore){ bestScore=score; best=item; }
  }
  if(best) return best.a;
  try{
    let saved = JSON.parse(localStorage.getItem('advaitbot_saved_questions') || '[]');
    saved.push({ q: input, time: new Date().toLocaleString() });
    localStorage.setItem('advaitbot_saved_questions', JSON.stringify(saved));
  }catch(e){}
  try{
    if(DISCORD_WEBHOOK_URL){
      fetch(DISCORD_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: `❓ **New Unanswered Question**\n> ${input}\n🕓 ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}` })
      }).catch(()=>{});
    }
  }catch(e){}
  return "Sorry I do not know the answer of your quere tho i have saved your question for improvement, check for typo mistakes in your quere and go to \"AdvaitBot\" page to see instructions on how to use me";
}
// <-------------- AdvaitBot Find Answer -------------->

// <-------------- AdvaitBot Asks Questions -------------->
// THIS IS THE MAIN BRAIN - Every message user sends comes here first.
// ORDER MATTERS HERE - Don't shuffle this:
// 1. Name Memory
// 2. Correction / Teaching (MUST be before swear check, or teaching gets blocked)
// 3. Passwords / Admin
// 4. Vibe / Swear check
// 5. Wrong / Learn
// 6. Normal answer / Wiki
async function askAdvaitBot(text){
  addAdvaitBotMsg(text,'user', false);

  // ---- STEP 1: Name Memory ----
  let lowName = text.toLowerCase().trim();
  let nameMatch = lowName.match(/my name is ([a-z]+)/) || lowName.match(/call me ([a-z]+)/) || lowName.match(/i am ([a-z]+)/) || lowName.match(/i'm ([a-z]+)/);
  if(nameMatch){
    if(saveUserName(nameMatch[1])){
      setTimeout(()=>addAdvaitBotMsg("Nice to meet you" + getNameTag() + "! 🔥 I'll remember you.\n\nNow ask me anything about AdvaitMC!", 'bot', false), 400);
      return;
    }
  }
  if(lowName.includes("what is my name") || lowName.includes("do you know my name") || lowName.includes("who am i")){
    if(advaitbotUserName){
      setTimeout(()=>addAdvaitBotMsg("You're" + getNameTag() + " of course! I remember you 😎", 'bot', false), 400);
    } else {
      setTimeout(()=>addAdvaitBotMsg("Hmm I don't know yet! Tell me - what's your name? Just say 'my name is...' and I'll remember it forever.", 'bot', false), 400);
    }
    return;
  }

  // ---- STEP 2: Correction / Teaching - BEFORE swear check (V9.2 FIX) ----
  // If user said "wrong" last time, THIS message is the correction.
  // We MUST check this before vibe/swear, or "my message contained F U C K..." gets blocked as swear.
  if(advaitbotWaitingForCorrection){
    advaitbotWaitingForCorrection = false;
    if(isTeachingAboutSwear(text)){
      setTimeout(()=>addAdvaitBotMsg("Ohhh my bad" + getNameTag() + " 😅 You're right - your last message had that word in it and I missed it.\n\nGot it now, next time I'll warn to keep it clean. Thanks for teaching me!", 'bot', false), 400);
      return;
    }
    let learnedMsg = teachBot(advaitbotLastWrongQ, text);
    if(learnedMsg === "BLOCKED"){
      setTimeout(()=>addAdvaitBotMsg("Nope, I'm not learning that. 😤 Let's keep AdvaitMC clean. I only learn AdvaitMC / Minecraft stuff.", 'bot', false), 400);
    } else {
      setTimeout(()=>addAdvaitBotMsg(learnedMsg + "\n\nThank you for teaching me! I won't make that mistake again.", 'bot', false), 400);
    }
    return;
  }

  // ---- STEP 3: Passwords / Admin ----
  if(advaitbotWaitingForVersionPassword){
    advaitbotWaitingForVersionPassword = false;
    if(text.trim() === "RTX5090"){
      setTimeout(()=>addAdvaitBotMsg("✅ Access Granted. Current Version: " + siteVersion, 'bot', false), 400);
    } else {
      setTimeout(()=>addAdvaitBotMsg("❌ Wrong password. Access denied.", 'bot', false), 400);
    }
    return;
  }
  if(text.trim().toLowerCase() === "/version" || text.trim().toLowerCase() === "/verson"){
    advaitbotWaitingForVersionPassword = true;
    setTimeout(()=>addAdvaitBotMsg("Admin access requested. Please give password:", 'bot', false), 400);
    return;
  }
  if(advaitbotWaitingForPassword){
    advaitbotWaitingForPassword = false;
    if(text.trim() === "TheAdvaitXD3911"){ advaitbotAdminUnlocked = true; setTimeout(()=>addAdvaitBotMsg("✅ Welcome back, Advait! 👑\n\n" + showSavedQuestions(), 'bot', false), 400); }
    else { setTimeout(()=>addAdvaitBotMsg("❌ Wrong password. Nice try.", 'bot', false), 400); }
    return;
  }

  // ---- STEP 4: Vibe / Swear check ----
  let vibe = getUserVibe(text);
  let hasSwear = hasSwearWord(text);
  let lowForTarget = text.toLowerCase();
  let isAboutGame = lowForTarget.includes("mob") || lowForTarget.includes("minecraft") || lowForTarget.includes("creeper") || lowForTarget.includes("zombie") || lowForTarget.includes("skeleton") || lowForTarget.includes("villager") || lowForTarget.includes("enderman") || lowForTarget.includes("pig") || lowForTarget.includes("cow") || lowForTarget.includes("what") || lowForTarget.includes("which") || lowForTarget.includes("?");
  let isAboutBot = lowForTarget.includes("you") || lowForTarget.includes("bot") || lowForTarget.includes("advaitbot") || lowForTarget.includes("advait");
  if(vibe === "love" && !isAboutGame){
    if(hasSwear){
      setTimeout(()=>addAdvaitBotMsg("LETS GOOO 🔥 Appreciate the hype" + getNameTag() + "!\n\nPsst - keep it clean tho, AdvaitMC is family-friendly 😅\n\nWant another joke? Just say 'joke'!", 'bot', false), 400);
    } else {
      setTimeout(()=>addAdvaitBotMsg("LETS GOOO 🔥 Appreciate the hype" + getNameTag() + "!\n\nWant another joke? Just say 'joke'!", 'bot', false), 400);
    }
    return;
  }
  if(vibe === "hate" && isAboutBot && !isAboutGame){
    setTimeout(()=>addAdvaitBotMsg("Ayo chill" + getNameTag() + " 😅 No need for that language.\n\nIf I got something wrong, say 'wrong' and teach me - I learn fast!", 'bot', false), 400);
    return;
  }
  if(hasSwear && vibe === "neutral" && !isAboutGame){
    setTimeout(()=>addAdvaitBotMsg("Ayo chill" + getNameTag() + " 😅 Keep it clean, AdvaitMC is family-friendly.", 'bot', false), 400);
    return;
  }
  if(hasSwear && isAboutGame && !lowForTarget.includes("what") && !lowForTarget.includes("which") && !lowForTarget.includes("?")){
    setTimeout(()=>addAdvaitBotMsg("Ayo chill" + getNameTag() + " 😅 Keep it clean, AdvaitMC is family-friendly.", 'bot', false), 400);
    return;
  }

  // ---- STEP 5: Wrong / Learn ----
  let lowText = text.toLowerCase();
  if(lowText.startsWith("wrong ") || lowText.startsWith("wrong,") || lowText === "wrong" || lowText.includes("you're wrong") || lowText.includes("you are wrong") || lowText.includes("that's wrong")){
    if((lowText.startsWith("wrong ") || lowText.startsWith("wrong,")) && text.length > 7){
      let correction = text.slice(6).trim();
      if(isTeachingAboutSwear(correction)){
        setTimeout(()=>addAdvaitBotMsg("Ohhh my bad" + getNameTag() + " 😅 You're right - I missed it.\n\nGot it now, next time I'll warn to keep it clean. Thanks for teaching me!", 'bot', false), 400);
        return;
      }
      let q = advaitbotLastQA ? advaitbotLastQA.q : "last question";
      let msg = teachBot(q, correction);
      if(msg === "BLOCKED"){
        setTimeout(()=>addAdvaitBotMsg("Nope, I'm not learning that. 😤 Let's keep AdvaitMC clean. I only learn AdvaitMC / Minecraft stuff.", 'bot', false), 400);
      } else {
        setTimeout(()=>addAdvaitBotMsg(msg + "\n\nGot it! Ask me '" + q + "' again to test me.", 'bot', false), 400);
      }
      return;
    }
    advaitbotWaitingForCorrection = true;
    advaitbotLastWrongQ = (advaitbotLastQA && advaitbotLastQA.q) ? advaitbotLastQA.q : "your last message";
    let lastWasHype = getUserVibe(advaitbotLastWrongQ) === "love" || advaitbotLastWrongQ.toLowerCase().includes("lets go") || advaitbotLastWrongQ.toLowerCase().includes("lfg");
    if(lastWasHype){
      advaitbotWaitingForCorrection = false;
      setTimeout(()=>addAdvaitBotMsg("My bad my bad 😅 I thought you were asking something, you were just hyped! LETS GOOO 🔥", 'bot', false), 400);
      return;
    }
    setTimeout(()=>addAdvaitBotMsg("Oh sorry" + getNameTag() + "! 😅 What's the correct answer for '" + advaitbotLastWrongQ + "'? Tell me and I'll learn it.", 'bot', false), 400);
    return;
  }
  if(lowText.startsWith("learn ") || lowText.startsWith("teach ")){
    let parts = text.slice(6).split("|");
    if(parts.length === 2){
      let msg = teachBot(parts[0].trim(), parts[1].trim());
      if(msg === "BLOCKED"){
        setTimeout(()=>addAdvaitBotMsg("Nope, I'm not learning that. 😤 Let's keep AdvaitMC clean. I only learn AdvaitMC / Minecraft stuff.", 'bot', false), 400);
      } else {
        setTimeout(()=>addAdvaitBotMsg(msg, 'bot', false), 400);
      }
      return;
    }
  }

  // ---- STEP 6: Greeting with name ----
  if(lowText === "hi" || lowText === "hello" || lowText === "hey" || lowText === "yo" || lowText === "namaste" || lowText === "hola"){
    if(advaitbotUserName){
      setTimeout(()=>addAdvaitBotMsg("Hey" + getNameTag() + "! 👋 Chill, I'm AdvaitBot.\nAsk me anything about AdvaitMC - How to Join, Season 2, Team, Events, Rules, or just ask me for a joke!", 'bot', false), 400);
      return;
    }
  }

  // ---- STEP 7: Normal answer / Wiki ----
  let learnedAns = findInLearned(text);
  if(learnedAns){
    advaitbotLastQA = { q: text, a: learnedAns };
    setTimeout(()=>addAdvaitBotMsg(learnedAns,'bot', true),400);
    return;
  }
  const ans = findAdvaitBotAnswer(text);
  advaitbotLastQA = { q: text, a: ans };
  if(!ans.startsWith("Sorry I do not know")){
    setTimeout(()=>addAdvaitBotMsg(ans,'bot', true),400);
    return;
  }
  let looksLikeQuestion = lowText.includes("what") || lowText.includes("how") || lowText.includes("why") || lowText.includes("where") || lowText.includes("who") || lowText.includes("when") || lowText.includes("?") || lowText.includes("minecraft") || lowText.includes("mob") || lowText.includes("diamond") || lowText.includes("nether") || lowText.includes("enchant") || lowText.includes("tell me") || lowText.includes("explain");
  if(!looksLikeQuestion){
    setTimeout(()=>addAdvaitBotMsg("Haha got you" + getNameTag() + " 😅\n\nAsk me something about AdvaitMC - How to Join, Season 2, Team, Rules, or say 'joke'!", 'bot', false), 400);
    return;
  }
  addAdvaitBotMsg("Hmm, I don't know that one... let me check Minecraft Wiki real quick... 🔍", 'bot', false);
  const wikiAns = await searchMinecraftWiki(text);
  if(wikiAns){
    teachBot(text, wikiAns);
    advaitbotLastQA = { q: text, a: wikiAns };
    setTimeout(()=>addAdvaitBotMsg(wikiAns,'bot', true),400);
  } else {
    setTimeout(()=>addAdvaitBotMsg(ans,'bot', true),400);
  }
}
// <-------------- AdvaitBot Asks Questions -------------->

// <-------------- AdvaitBot Send -------------->
// When user presses Send button / Enter, this runs
function sendAdvaitBot(){ const inp=document.getElementById('advaitbot-input'); const text=inp.value.trim(); if(!text) return; inp.value=''; askAdvaitBot(text); }
// <-------------- AdvaitBot Send -------------->
