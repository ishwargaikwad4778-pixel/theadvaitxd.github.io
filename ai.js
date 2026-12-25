// <--------------- VERSION NUMBERS - UPDATE HERE ONLY --------------->
const VERSIONS = {
  advaitbot: "V6",
  website: "V5",
  login: "V1",
  tebex: "V0",
};
// <--------------- BRAIN - ALL ANSWERS --------------->
const ADVAITBOT_BRAIN = [
{ keywords: ["18+", "nsfw", "porn", "sex", "nude", "horny", "onlyfans", "harm", "hurt people", "kill", "threat", "threaten", "suicide", "self harm", "rape", "abuse", "bully", "toxic", "swear", "gaali", "spam", "advertise", "hack", "cheat", "grief"], q: "Rule breaking?", a: "Nope, read these rules... 📜\n\n🚫 No NSFW / 18+ stuff - Instant Mute or Kick, Repeat = Ban\n⚠️ No Threats / Harming people - Instant Ban\n🤬 No Excessive Swearing - Warn → Mute → Kick\n🤝 No Toxicity / Disrespect - Warn → Mute → Kick\n🔗 No Advertising / Random Links - Delete + Warn → Mute → Kick\n🚫 No Spamming - Warn → Mute → Kick\n\nIf you do any of that, staff will handle it. Staff decisions are final.\n\nWant full rules? Just type 'rules'" },
{ keywords: ["rule", "rules", "punishment", "punish", "ban", "mute", "kick", "warn"], q: "What are rules?", a: "Chill, here are the rules 📜\n\n🚫 Spamming / Flooding → 1st: Warn, 2nd: 10m Mute, 3rd: 1h Mute, 4th: Kick\n📢 Unnecessary Pings → 1st: Warn, 2nd: 30m Mute, 3rd: 1d Mute\n🤝 Toxicity / Disrespect → 1st: Warn, 2nd: 1h Mute, 3rd: 1d Mute, 4th: Kick\n🤬 Excessive Swearing → 1st: Warn, 2nd: 10m Mute, 3rd: 1h Mute, 4th: Kick\n🔗 Advertising / Random Links → 1st: Delete + Warn, 2nd: 1h Mute, 3rd: Kick\n🔞 NSFW Content → Instant 1d Mute or Kick, Repeat: Ban\n⚠️ Threats / Harmful Behavior → Instant Ban\n🚨 Self-harm Threats / Jokes → Instant Mute + Staff Review\n🎫 Ticket Spam / Application Spam → 1st: Warn, 2nd: 1h Mute, 3rd: Kick\n⚙️ Bypassing Punishments → Instant Ban\n🚫 No NSFW memes, sexual jokes, explicit or shock content → Delete + Mute → Kick / Ban\n😂 Dark humor is allowed only if it doesn't break other rules!\n📘 Saying 'I never read the rules' is NOT an excuse.\n👑 Staff decisions are final." },
{ keywords: ["website game", "web game", "break game", "destroy game", "destroy website", "break website", "break advaitmc", "how to play game", "play game", "game on website", "shoot website", "throw block", "drag block"], q: "How to play website game?", a: "OH YOU FOUND IT?! 🎮💥 THE DESTROY MODE!\n\nHere's how to play:\n\n1. Click the 🎮 button at bottom-right corner\n2. Click the big 🧱 block - BOOM! 20 MYSTERY blocks appear!\n3. Every block is ??? - you don't know what it is until you break it\n4. HOLD a block to GRAB it - drag it anywhere\n5. FLICK it FAST to SHOOT / THROW it at the website!\n6. Buttons at bottom: ⟳ Rotate • ⇋ Flip • 🏀 Bounce • 👁️ Reveal power\n7. Double-tap a block = Flip it\n\nSECRET POWERS - each block is random:\n🏀 BOUNCY - bounces like crazy\n🧲 STICKY - sticks to anything\n🧱 HEAVY - falls FAST, hits HARD\n🪶 LIGHT - floats down slow\n👻 FLOATING - floats in VOID, no gravity!\n\nDESTROYING:\n1st hit on title / card = it starts HANGING + wobbling\n2nd hit = it FALLS OFF and reveals a sticky note behind! Like 'did you just brake that?' 😭\n\nNEW: 🔥 COMBO - hit 3 things in 2 sec = bonus! 📱 Shake phone = blocks fly! Type 'advait' + Enter = secret page!\n\nBOSS: Creeper appears SUDDENLY while you play - it SHOOTS fireballs at your blocks! Kill it (10 HP) → Ender Dragon appears (20 HP, flies, shoots 2 fireballs)! Kill Dragon = +500!\n\nEXIT:\n✖ Exit - Keep My Art = closes game, destruction STAYS so you can explore it\n↺ Reset Website = brings everything back clean\n\nGo try shooting the big title 'Make your mark on AdvaitMC' first!" },
{ keywords: ["election", "elections", "mayor", "vote", "voting", "constitution", "poll", "anti-vote", "party"], q: "Elections / Mayor?", a: "🗳️ ADVAITMC ELECTIONS - Power to the players!\n\nAdvaitMC is NOT run on one person's mood. It runs on the CONSTITUTION.\n\n👑 MAYOR - Elected EVERY WEEK:\nMonday: Campaign starts - Make a Party (2-3 friends)\nFriday: Voting\nSaturday: New Mayor takes over for 1 week\n\n📊 MAYOR POLLS:\nNo proof = No update!\nNeeds 20+ votes + 60% YES to pass\nMayor must show poll screenshot to Owner\n\n⚖️ ANTI-VOTE:\nIf Mayor does nothing for 3 days, community can remove him\nNeeds 60% YES + 15 votes\nKicked Mayor can't run again for 2 weeks\n\n🚫 RED LINES - NEVER, even if 100% vote YES:\nNo NSFW mods, No hacks, No pay-to-win, No doxxing\n\n⚖️ MAYOR ADMIN RULE:\n❌ 'Admin mute this guy'\n✔️ 'Admin please mute this guy + proof' - Admin checks proof and decides\n\nSee full Elections section on this website - between Team and Info!" },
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
{ keywords: ["season 2", "when season 2", "launch", "release", "when will it start", "when is season 2", "date"], q: "When is Season 2?", a: "🚀 SEASON 2 LAUNCH:\n📅 20/09/2027\n🕓 16:10 (4:10 PM)\n\nMark your calendar! Join Discord so you don't miss Day 1!\n\n🗳️ NEW IN SEASON 2 - ELECTIONS!\nEvery week YOU elect the Mayor! Make a Party (2-3 friends), campaign Monday, vote Friday, new Mayor Saturday.\nMayor polls need 20+ votes + 60% YES + proof. If Mayor does nothing for 3 days, Anti-Vote can kick him!\nRed Lines NEVER allowed: No NSFW, No hacks, No pay-to-win, No doxxing.\n\nAsk me 'Elections' for full Constitution!" },
{ keywords: ["whats new", "what is new", "new in season 2", "season 2 features", "paid perks", "perks", "ranks"], q: "What's new in Season 2?", a: "Season 2 is planning to offer:\n✨ Paid Perks\n🎮 More Game Modes\n🌍 A Wider Community\n🗳️ ELECTIONS - Weekly Mayor voted by YOU! Constitution, Mayor Polls, Anti-Vote\n\nBigger, better, and more fun than Season 1!" },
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
{ keywords: ["my rank", "what is my rank", "what rank am i", "my role"], q: "What is my rank?", a: "__MY_RANK__" },
];
const ADVAITBOT_CREATORS = {
  "clownpierce": "🤡 ClownPierce - Lifesteal\n\nKnown as Minecraft's deadliest assassin. Best crystal PvP, never gives up, plays Lifesteal + Kaboodle SMP. Famous for hunting everyone and almost never dying.",
  "flamefrags": "🔥 FlameFrags - Lifesteal / Unstable SMP\n\nCalled the 'Immortal Demon'. Best PvPer on Lifesteal, protagonist of Unstable Universe. Plays Lifesteal + Unstable SMP. Famous for 1vMany fights and mace / totem plays.",
  "parrot": "🦜 ParrotX2 / Parrot - Lifesteal / Unstable SMP\n\nCreator / owner of Lifesteal SMP and founder of Unstable Universe. Plays Lifesteal + Unstable SMP. Famous for creating the whole Lifesteal idea and running 1000-player events.",
  "spoke": "💬 SpokeIsHere / Spoke - Lifesteal / Unstable SMP\n\nLifesteal owner in later seasons, mastermind + storyteller. Plays Lifesteal + Unstable SMP. Famous for big 1000-player simulations like Prison, Civilization, Cold War.",
  "branzy": "🧠 Branzy - Lifesteal\n\nOG Lifesteal strategist. Plays Lifesteal. Famous for alliances, betrayals and outsmarting everyone. ClownPierce's main rival.",
  "mapicc": "🗺️ Mapicc - Lifesteal\n\nCo-creator of Lifesteal concept with Parrot. Plays Lifesteal. Famous for smart plays, traps and being the brain behind Lifesteal's start.",
  "rekrap2": "🦊 Rekrap2 - Lifesteal\n\nCautious / scam king. Plays Lifesteal. Famous for scamming Max Netherite off people and surviving by being too careful to kill.",
  "princezam": "👑 PrinceZam - Lifesteal\n\nRoyal / lore-heavy player. Plays Lifesteal. Famous for big story arcs, betrayals and royal roleplay.",
  "ashswag": "⚔️ AshSwag - Lifesteal\n\nOG Lifesteal PvPer. Plays Lifesteal. Famous for aggressive PvP and being an early seasons legend.",
  "manepear": "🍐 ManePear - Lifesteal / Unstable SMP\n\nFlame's duo. Plays Lifesteal + Unstable SMP. Famous as 'Best Duo on Lifesteal Ever' with FlameFrags.",
  "minutetech": "⏱️ MinuteTech - Lifesteal\n\nGrinder. Plays Lifesteal. Famous for survival challenges, advancement hunting and hardcore runs.",
  "jumperwho": "🐰 JumperWho - Lifesteal\n\nHigh-skill PvPer. Plays Lifesteal + Levels SMP. Famous for sneaky plays and clean PvP.",
  "peentar": "🎯 Peentar / Pentar - Lifesteal\n\nBig fighter. Plays Lifesteal + Levels SMP. Famous for being in Flame's circle and big SMP fights.",
  "sb737": "🛡️ SB737 - Lifesteal\n\nSurvival legend. Plays Lifesteal. Famous for hardcore / survival content, joined Lifesteal Season 6.",
  "squiddo": "🦑 Squiddo / TheRealSquiddo - Lifesteal\n\nCreative + PvP. Plays Lifesteal. Famous for joining mid Season 5 and becoming a fan-favourite.",
  "wemmbu": "💜 Wemmbu - Lifesteal / Unstable SMP\n\nKing of the Mace. Plays Lifesteal + Unstable SMP. Famous for 1000-player events, Purge, hunting entire servers and leading Infused Nation.",
  "mrbeast": "🤑 MrBeast - Minecraft Challenges / MrBeast Gaming\n\nBiggest YouTuber in the world. Plays Minecraft challenges, survival, hide & seek, 100-player events. Famous for huge cash prize Minecraft videos and MrBeast Gaming channel.",
  "dream": "💚 Dream - Minecraft Manhunt / Dream SMP\n\nMost famous Minecraft YouTuber of the 2020s. Plays Minecraft Manhunt, Dream SMP, speedruns. Famous for Manhunt vs Hunters and creating Dream SMP.",
  "technoblade": "🩸 Technoblade - Minecraft PvP / Dream SMP / Hypixel\n\nLegend. Plays Minecraft PvP, Bed Wars, Skyblock, Dream SMP. Famous as 'Technoblade never dies' - best PvPer ever, Blade."
};
const ADVAITBOT_CREATOR_ALIASES = {
  "mrbeast": "mrbeast", "mr beast": "mrbeast", "mrbeastgaming": "mrbeast", "jimmy": "mrbeast",
  "clownpearce": "clownpierce", "clown pierce": "clownpierce", "clown": "clownpierce",
  "flame": "flamefrags", "flamefrags": "flamefrags",
  "wembu": "wemmbu", "wembo": "wemmbu", "wemmbu": "wemmbu",
  "parrotx2": "parrot", "parrot": "parrot",
  "spokeishere": "spoke", "spoke": "spoke",
  "techno": "technoblade", "technoblade": "technoblade",
  "dream": "dream",
  "mane": "manepear", "manepear": "manepear",
  "minute": "minutetech", "minutetech": "minutetech",
  "jumper": "jumperwho", "jumperwho": "jumperwho",
  "pentar": "peentar", "peentar": "peentar",
  "sb": "sb737", "sb737": "sb737",
  "squid": "squiddo", "squiddo": "squiddo",
  "branzy": "branzy", "mapicc": "mapicc", "rekrap": "rekrap2", "rekrap2": "rekrap2", "zam": "princezam", "princezam": "princezam", "ash": "ashswag", "ashswag": "ashswag"
};
const ADVAITBOT_JOKES = [
  "Why did the Minecraft player bring a ladder to the bar? Because he heard the drinks were on the house! 😄",
  "What do you call a fake noodle? An Impasta! ...okay that one wasn't Minecraft, my bad 😅",
  "Why is /rtp the best command? Because even AdvaitBot doesn't know where you will land! 😂"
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
let advaitbotWaitingForPassword = false;
let advaitbotWaitingForVersionPassword = false;
let advaitbotAdminUnlocked = false;
let advaitbotLastQA = { q: "", a: "" };
let advaitbotReportQA = { q: "", a: "", btn: null };
function toggleAdvaitBot(){
  const box=document.getElementById('advaitbot-box');
  if(!box) return;
  box.classList.toggle('open');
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
function addAdvaitBotMsg(text, who, showReport=true){
  const box=document.getElementById('advaitbot-messages');
  if(!box) return;
  const div=document.createElement('div');
  div.className='ab-msg ab-'+who;
  const txt=document.createElement('div');
  txt.textContent=text;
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
  if(clean === "/advaitmcquestions" || clean === "/ advaitmcquestions"){ advaitbotWaitingForPassword = true; return "🔒 Admin access. Enter password:"; }
  if((clean === "/advaitmcclear" || clean === "/ advaitmcclear") && advaitbotAdminUnlocked){ localStorage.removeItem('advaitbot_saved_questions'); advaitbotAdminUnlocked = false; advaitbotWaitingForPassword = false; return "✅ Cleared all saved questions on this device."; }
  if(clean === "joke" || clean === "funny" || clean.includes(" joke ") || clean.includes(" funny ")) { return ADVAITBOT_JOKES[Math.floor(Math.random()*ADVAITBOT_JOKES.length)] + "\n\nWant another? Just say 'joke' again!"; }
  let cleanName = clean.replace(/who is|what is|tell me about|who's/g,'').trim();
  for(let alias in ADVAITBOT_CREATOR_ALIASES){
    if(cleanName === alias || clean.includes(" " + alias + " ") || cleanName.includes(alias)){
      let realKey = ADVAITBOT_CREATOR_ALIASES[alias];
      if(ADVAITBOT_CREATORS[realKey]) return ADVAITBOT_CREATORS[realKey];
    }
  }
  let noSpace = cleanName.replace(/\s+/g,'');
  for(let key in ADVAITBOT_CREATORS){
    if(clean.includes(key) || cleanName === key || noSpace === key) return ADVAITBOT_CREATORS[key];
  }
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
async function fetchMinecraftWiki(question){
  let term = question.toLowerCase().replace(/what is|who is|how to|tell me about|what's|whats|the|a|an|\?|tell me|explain|what does|what do/g,'').trim();
  if(!term) term = question;
  term = term.replace(/minecraft|advaitmc|server|please/g,'').trim();
  if(!term) return null;
  try{
    const searchUrl = `https://minecraft.wiki/api.php?action=query&list=search&srsearch=${encodeURIComponent(term)}&format=json&origin=*&srlimit=1`;
    const res = await fetch(searchUrl);
    const data = await res.json();
    if(!data.query || !data.query.search || data.query.search.length === 0) return null;
    const title = data.query.search[0].title;
    let firstWord = term.split(' ')[0].replace(/[^a-z0-9]/g,'');
    if(firstWord.length > 3 && !title.toLowerCase().replace(/[^a-z0-9]/g,'').includes(firstWord) && !title.toLowerCase().includes(firstWord)){ return null; }
    const extractUrl = `https://minecraft.wiki/api.php?action=query&prop=extracts&explaintext=1&exsentences=3&titles=${encodeURIComponent(title)}&format=json&origin=*`;
    const res2 = await fetch(extractUrl);
    const data2 = await res2.json();
    const pages = data2.query.pages;
    const page = pages[Object.keys(pages)[0]];
    let text = (page.extract || "").trim();
    text = text.replace(/\n+/g, ' ').trim();
    if(text.length > 600) text = text.slice(0, 600) + "...";
    if(!text) { let snippet = data.query.search[0].snippet.replace(/<[^>]*>/g,'').trim(); if(!snippet || snippet === "...") return null; text = snippet; }
    return `📖 ${title}:\n\n${text}\n\nWant more? Full page: https://minecraft.wiki/w/${encodeURIComponent(title.replace(/ /g,'_'))}`;
  }catch(e){ return null; }
}
async function askAdvaitBot(text){
  if(text.trim().toLowerCase() === "/version"){
    advaitbotWaitingForVersionPassword = true;
    addAdvaitBotMsg(text,'user', false);
    setTimeout(()=>addAdvaitBotMsg("🔒 This is a staff-only command.\nEnter password for /version:", 'bot', false), 400);
    return;
  }
  if(advaitbotWaitingForVersionPassword){
    advaitbotWaitingForVersionPassword = false;
    addAdvaitBotMsg(text,'user', false);
    if(text.trim() === "RTX5090"){
      setTimeout(()=>addAdvaitBotMsg(`✅ Access granted!\n\n🔢 ADVAITMC VERSIONS:\n\n🤖 AdvaitBot -> ${VERSIONS.advaitbot}\n🌐 Website -> ${VERSIONS.website}\n🔑 Login -> ${VERSIONS.login}\n🛒 Tebex -> ${VERSIONS.tebex}` + (VERSIONS.tebex === "V0" ? " (not ready yet)" : ""), 'bot', false), 400);
    } else { setTimeout(()=>addAdvaitBotMsg("❌ Wrong password for /version.", 'bot', false), 400); }
    return;
  }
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
  if(advaitbotWaitingForPassword){
    advaitbotWaitingForPassword = false;
    if(text.trim() === "TheAdvaitXD3911"){ advaitbotAdminUnlocked = true; setTimeout(()=>addAdvaitBotMsg("✅ Welcome back, Advait! 👑", 'bot', false), 400); }
    else { setTimeout(()=>addAdvaitBotMsg("❌ Wrong password.", 'bot', false), 400); }
    return;
  }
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
  addAdvaitBotMsg("Hmm, not in my AdvaitMC notes... checking Minecraft Wiki... 🔍", 'bot', false);
  let wikiAns = await fetchMinecraftWiki(text);
  if(wikiAns){
    let display = getAbDisplayName();
    if(display) wikiAns = `${display}, ${wikiAns}`;
    advaitbotLastQA = { q: text, a: wikiAns };
    mem.lastQ = text; mem.lastA = wikiAns; saveAdvaitMemory(mem);
    addAdvaitBotMsg(wikiAns,'bot', true);
  } else {
    try{
      let saved = JSON.parse(localStorage.getItem('advaitbot_saved_questions') || '[]');
      saved.push({ q: text, time: new Date().toLocaleString() });
      localStorage.setItem('advaitbot_saved_questions', JSON.stringify(saved));
      await sendToDiscordWebhook(`❓ New Q (bot didn't know): ${text}`);
    }catch(e){}
    let display = getAbDisplayName();
    let fallback = display ? `${display}, I don't know that yet but I saved your question for Advait to teach me! Try asking about: How to Join, Team, Rules, Elections, Website Game, or a Minecraft mob like 'wither', 'warden', 'elytra'.` : "I don't know that yet but I saved your question for Advait to teach me! Try asking about: How to Join, Team, Rules, Elections, Website Game, or a Minecraft mob like 'wither', 'warden', 'elytra'.";
    addAdvaitBotMsg(fallback,'bot', false);
  }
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
window.AB_AI_ENDPOINT = window.AB_AI_ENDPOINT || ""; // set in switchboard.js
function abSw(name){ try{ if(typeof abSwitch==="function") return abSwitch(name); if(window.AB_SWITCHES && name in AB_SWITCHES) return !!AB_SWITCHES[name]; }catch(e){} return true; }
function abSign(text, who){ return abSw('advaitBotSignatures') ? text + "\n\n-" + who : text; }
const AB_BRAINS = [
  ['advaitBotGemini','gemini','Gemini'],['advaitBotGroq','groq','Groq'],
  ['advaitBotNvidia','nvidia','NVIDIA'],['advaitBotCloudflare','cloudflare','Cloudflare'],
  ['advaitBotOpenRouter','openrouter','OpenRouter'],['advaitBotKilo','kilo','Kilo'],
  ['advaitBotRequesty','requesty','Requesty'],['advaitBotCohere','cohere','Cohere'],
  ['advaitBotSambaNova','sambanova','SambaNova']
];
const AB_FACTS = "AdvaitMC facts (ONLY source for server stuff, never invent): IP not configured yet, paused for Season 2 launching 20/09/2027 16:10 IST. Owner Advait/TheAdvaitXD, Manager Foxy, Mods Liam_Larry+Leo, Trainees Dragon+Star, Senior Mod empty. Modes: Survival, Lifesteal, OneBlock, SkyBlock, Parkour, TNT Run, Head Steal. Weekly Mayor elections, Constitution, polls need 20+ votes + 60% yes. Gems: 1 gem = $0.01, buy any amount on Tebex. Website game is separate game.html: click mobs/blocks, max 10 mob-blocks, hotbar+offhand, sword/shield, cobwebs trap bosses, Creeper 50 clicks explodes, Dragon 100, zombie/spider 10, skeletons shoot arrows. NO Destroy Mode, NO Edit Mode anymore.";
async function abCallAI(mode, brain, question){
  if(!window.AB_AI_ENDPOINT) return null;
  try{
    const r = await fetch(window.AB_AI_ENDPOINT, {method:'POST',headers:{'Content-Type':'application/json'},
      body: JSON.stringify({mode, brain, question, facts: AB_FACTS})});
    if(!r.ok) return null;
    const d = await r.json();
    return (d && d.text) ? String(d.text).trim() : null;
  }catch(e){ return null; }
}
async function abRoute(q){
  if(!abSw('advaitBotRouter')) return null;
  const v = await abCallAI('route','nvidia',q);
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
const _abOriginalAsk = askAdvaitBot;
let _abPendingUnsure = null;
async function askAdvaitBotSmart(text){
  const clean = text.toLowerCase().trim();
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
  const local = (typeof findAdvaitBotAnswer==="function") ? findAdvaitBotAnswer(text) : null;
  const obvious = /advaitmc|tebex|season 2|scout rank|ranger rank|champion rank|mythic rank/.test(clean);
  // smart off / no server yet / quiz / commands / rank-name setting -> original bot, untouched
  if(!abSw('advaitBotSmartBrain') || !window.AB_AI_ENDPOINT || obvious ||
     advaitbotQuizActive || clean.startsWith('/') || detectRank(text) || detectName(text)){
    return _abOriginalAsk(text);
  }
  const verdict = await abRoute(text);
  if(verdict === 'SERVER' || verdict === null && local) return _abOriginalAsk(text);
  if(verdict === 'UNSURE' && abSw('advaitBotAskWhenUnsure')){
    _abPendingUnsure = text;
    addAdvaitBotMsg(text,'user',false);
    return addAdvaitBotMsg(abSign("Wait 👀 do you mean on AdvaitMC, or in real life?","AdvaitBot"),'bot',false);
  }
  if(verdict === 'WORLD' || verdict === 'MIXED' || (verdict === null && !local)){
    addAdvaitBotMsg(text,'user',false);
    const typing = addAdvaitBotMsg("thinking... 🧠",'bot',false);
    const a = await abSmartAnswer(text, verdict==='MIXED');
    if(typing) typing.remove();
    if(a){ advaitbotLastQA={q:text,a}; return addAdvaitBotMsg(a,'bot',true); }
    // every brain tired/off -> original wiki fallback (remove duplicate user msg first)
    const msgs=document.getElementById('advaitbot-messages');
    if(msgs && msgs.lastChild) msgs.lastChild.remove();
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
