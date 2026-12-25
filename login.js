const SUPABASE_URL = "https://bvxoubxggcywkxctlsll.supabase.co";
const SUPABASE_KEY = "sb_publishable_45m7Sz87ZwpjO0fiRM1b0Q_ZLCpsRRh";

// Never let a failed Supabase library kill the whole file.
// If the library didn't load, the Sign In button still opens the popup,
// and the login buttons show a friendly message instead of crashing.
var supabaseClient = null;
try{
  if(window.supabase && window.supabase.createClient){
    supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
  } else {
    console.log('Supabase library did not load - sign-in popup will still open.');
  }
}catch(e){ console.log('Supabase setup failed:', e); }

function openLogin(){ var m=document.getElementById('login-modal'); if(m) m.style.display='flex'; }
function closeLogin(){ var m=document.getElementById('login-modal'); if(m) m.style.display='none'; }

function supabaseReady(){
  if(!supabaseClient){ alert('Sign-in is temporarily unavailable. Check your connection and refresh the page.'); return false; }
  return true;
}
async function loginWithGoogle(){
  if(!supabaseReady()) return;
  const { data, error } = await supabaseClient.auth.signInWithOAuth({ provider:'google', options:{ redirectTo: window.location.origin + '/account.html' } });
  if(error) alert('Google Error: ' + error.message);
}
async function loginWithDiscord(){
  if(!supabaseReady()) return;
  const { data, error } = await supabaseClient.auth.signInWithOAuth({ provider:'discord', options:{ redirectTo: window.location.origin + '/account.html' } });
  if(error) alert('Discord Error: ' + error.message);
}

async function loginWithEmail(){
  if(!supabaseReady()) return;
  const email = document.getElementById('login-email').value.trim();
  const pass = document.getElementById('login-pass').value;
  if(!email || !pass){ alert('Enter email + password'); return; }
  try{
    const { error } = await supabaseClient.auth.signInWithPassword({ email, password: pass });
    if(error){
      const { data: signUpData, error: signUpError } = await supabaseClient.auth.signUp({ email, password: pass });
      if(signUpError){ alert('Email Error: ' + signUpError.message); return; }
      if(signUpData && signUpData.user && Array.isArray(signUpData.user.identities) && signUpData.user.identities.length===0){ alert('That email already has an account — wrong password? Try again.'); return; }
      alert('Account created! Check your email to confirm, then login again.');
    } else {
      window.location.href = '/account.html';
    }
  }catch(e){ alert('Failed to fetch: ' + e.message + '\n\nCheck: 1) Is Supabase project paused? 2) Are you blocking storage in Edge?'); }
}

async function logout(){
  try{ localStorage.removeItem('ab_s2_fragments'); localStorage.removeItem('ab_s2_unlocked'); }catch(e){}
  if(supabaseClient){ await supabaseClient.auth.signOut(); }
  window.location.href='/';
}

async function checkUser(){
  const el = document.getElementById('user-info');
  if(!el) return;
  el.innerHTML = '<button onclick="openLogin()" class="signin-btn">Sign In</button>';
  if(!supabaseClient) return;
  try{
    const { data } = await supabaseClient.auth.getUser();
    const user = data.user;
    if(!user) return;
    const name = user.user_metadata.full_name || user.user_metadata.name || user.user_metadata.preferred_username || (user.email ? user.email.split('@')[0] : 'Player');
    const avatar = user.user_metadata.avatar_url || user.user_metadata.picture || '';
    const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const icon = avatar ? '<img src="' + esc(avatar) + '" alt="">' : '<span style="font-size:18px">👤</span>';
    el.innerHTML = '<a href="/account.html" class="user-box">' + icon + '<span>' + esc(name) + '</span></a>';
  }catch(e){ console.log(e); }
}
checkUser();
document.addEventListener('DOMContentLoaded', checkUser);
if(supabaseClient){ supabaseClient.auth.onAuthStateChange(() => checkUser()); }

// --- Season 2 progress lives on the ACCOUNT (user_metadata), follows any device ---
async function abS2CloudGet(){
  try{
    if(!supabaseClient) return null;
    const { data } = await supabaseClient.auth.getUser();
    const s = data.user && data.user.user_metadata && data.user.user_metadata.ab_s2;
    if(!s) return null;
    return { fragments: s.fragments || {}, unlocked: !!s.unlocked };
  }catch(e){ return null; }
}
async function abS2CloudSet(fragments, unlocked){
  try{
    if(!supabaseClient) return;
    const { data } = await supabaseClient.auth.getUser();
    if(!data.user) return;
    await supabaseClient.auth.updateUser({ data: { ab_s2: { fragments: fragments || {}, unlocked: !!unlocked } } });
  }catch(e){ console.log('S2 cloud save failed:', e); }
}
window.abGetCurrentUser = async function abGetCurrentUser(){
  try{
    if(!supabaseClient) return null;
    const { data } = await supabaseClient.auth.getUser();
    return (data && data.user) ? data.user : null;
  }catch(e){ return null; }
};
