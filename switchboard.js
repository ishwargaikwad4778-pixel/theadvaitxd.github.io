/* ============================================================
   ADVAITMC SWITCH BOARD — the ONE file that turns things on/off
   HOW TO USE:
     1. Open this file.
     2. Find the feature you want.
     3. Change true -> false to turn it OFF, false -> true to turn it ON.
     4. Upload ONLY this file. Refresh the site. Done.
   RULES:
     - true  = feature works normally.
     - false = feature is hidden / does not run. No errors, no broken buttons.
     - If a line is missing or this file fails to load, EVERYTHING defaults to true,
       so the site never dies because of a typo here.
     - siteOnline = false puts the whole site on a "down for updates" screen.
   FOR ai.js (AdvaitBot brain): before doing a fandom search, check
   abSwitch('advaitBotFandomSearch') — if it is false, skip the search.
   ============================================================ */
window.AB_SWITCHES = {

  /* ---------- MASTER ---------- */
  siteOnline: true,          // false = whole site shows "down for updates" screen

  /* ---------- SITE CHROME ---------- */
  themePicker: true,         // the 5 theme dots (Green/Red/Blue/Pink/Gold)
  countdown: true,           // countdown to 20/09/2027
  footer: true,              // footer
  versionLinks: true,        // "switch to mobile / PC version" links in footer

  /* ---------- SHOP ---------- */
  shop: true,                // whole Shop section
  gemShop: true,             // "Buy as many gems as you want!" stepper
  ranks: true,               // Scout / Ranger / Champion / Mythic rank cards
  tebex: true,               // all Tebex store links / buttons


  /* ---------- SEASON SPECIAL ---------- */
  seasonSpecial: true,       // season's special thing: S2 = Mayor + Elections, S3 = whatever comes next. false = hidden

  /* ---------- EVENTS (festival decorations) ---------- */
  events: true,              // MASTER: false = NO festival decoration at all
  eventChristmas: true,      // Christmas: snow, lights, pointy trees, wreath (auto Dec 1 - Jan 6)
  eventNewYear: true,        // New Year decoration (coming soon)
  eventHoli: true,           // Holi decoration (coming soon)
  eventDussehra: true,       // Dussehra decoration (coming soon)
  eventDiwali: true,         // Diwali decoration (coming soon)
  eventHalloween: true,      // Halloween decoration (coming soon)

  /* ---------- SEASON 2 HUNT ---------- */
  season2: true,             // whole Season 2 section
  s2EdgeTab: true,           // the Season 2 edge tab on the side
  s2Archive: true,           // the Archive (S2 lock modal + fragments)

  /* ---------- ADVAITBOT ---------- */
  advaitBot: true,           // AdvaitBot chat box + button (PC + mobile)
  advaitBotFandomSearch: true, // AdvaitBot searching Fandom (ai.js checks this)

  /* ---------- ADVAITBOT SMART BRAINS ---------- */
  advaitBotSmartBrain: true, // master: false = full dumb keyword mode only
  advaitBotRouter: true,     // NVIDIA bouncer checks SERVER / WORLD / MIXED / UNSURE
  advaitBotGemini: true,     // Gemini answers?
  advaitBotNvidia: true,     // NVIDIA answers? (also the bouncer)
  advaitBotGroq: true,       // Groq answers? (not Grok lol)
  advaitBotCloudflare: true, // Cloudflare Llama answers?
  advaitBotOpenRouter: true, // OpenRouter answers?
  advaitBotKilo: true,       // Kilo answers?
  advaitBotRequesty: true,   // Requesty answers?
  advaitBotCohere: true,     // Cohere answers?
  advaitBotSambaNova: true,  // SambaNova answers?
  advaitBotSignatures: true, // show -Gemini / -Groq / -AdvaitBot at end?
  advaitBotAskWhenUnsure: true, // UNSURE = ask "which one do you mean?"

  /* ---------- LOGIN ---------- */
  login: true,               // Sign In button + login modal (all methods)
  discordLogin: true,        // "Continue with Discord"
  googleLogin: false,         // "Continue with Google"
  emailLogin: false,          // email + password login

  /* ---------- SOCIAL ---------- */
  discordLinks: true,        // every Discord invite link
  joinServer: true,          // "Join Server" buttons

  /* ---------- GAME (game.html) ---------- */
  game: true,                // game links / game icon on the site
  gamePage: true,            // the game page itself (false = "game is switched off")
  gameBosses: true,          // Creeper + Dragon bosses spawn
  gameMobs: true,            // mob-blocks spawn
  gameCobweb: true,          // Use Cobweb button + trapping
  gameSound: true,           // game sounds

  /* ---------- MOBILE ONLY ---------- */
  stickyBar: true,           // mobile bottom bar (Sign In / Shop / Join)
  botFab: true,               // mobile floating AdvaitBot button

  /* ---------- PC ONLY ---------- */
  miniGame: true,            // PC block-breaker mini game
  bossBattle: true,          // PC boss battle section
  editMode: true,            // Edit Site / peaceful-mode buttons
  sound: true                // site sound button
};

/* Helper: abSwitch('advaitBot') -> true/false. Missing flag = true (fail-open). */
window.abSwitch = function(name){
  try{
    if(window.AB_SWITCHES && Object.prototype.hasOwnProperty.call(window.AB_SWITCHES, name)){
      return !!window.AB_SWITCHES[name];
    }
  }catch(e){}
  return true;
};
/* AdvaitBot Worker URL: paste your https://....workers.dev URL between quotes */
window.AB_AI_ENDPOINT = "https://advaitbot-verify.ishwargaikwad4778.workers.dev";
console.log('Switch Board loaded ✅');
