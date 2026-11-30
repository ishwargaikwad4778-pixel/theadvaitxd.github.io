const SUPABASE_URL = "https://bvxoubxggcywkxctlsll.supabase.co";
const SUPABASE_KEY = "sb_publishable_45m7Sz87ZwpjO0fiRM1b0Q_ZLCpsRRh";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

function openLogin(){ document.getElementById('login-modal').style.display='flex'; }
function closeLogin(){ document.getElementById('login-modal').style.display='none'; }

async function loginWithGoogle(){
  const { data, error } = await supabaseClient.auth.signInWithOAuth({ provider:'google', options:{ redirectTo: window.location.origin + '/account.html' } });
  if(error) alert('Google Error: ' + error.message);
}
async function loginWithDiscord(){
  const { data, error } = await supabaseClient.auth.signInWithOAuth({ provider:'discord', options:{ redirectTo: window.location.origin + '/account.html' } });
  if(error) alert('Discord Error: ' + error.message);
}

async function loginWithEmail(){
  const email = document.getElementById('login-email').value.trim();
  const pass = document.getElementById('login-pass').value;
  if(!email || !pass){ alert('Enter email + password'); return; }
  try{
    const { error } = await supabaseClient.auth.signInWithPassword({ email, password: pass });
    if(error){
      const { error: signUpError } = await supabaseClient.auth.signUp({ email, password: pass });
      if(signUpError){ alert('Email Error: ' + signUpError.message); return; }
      alert('Account created! Check your email to confirm, then login again.');
    } else {
      window.location.href = '/account.html';
    }
  }catch(e){ alert('Failed to fetch: ' + e.message + '\n\nCheck: 1) Is Supabase project paused? 2) Are you blocking storage in Edge?'); }
}

async function logout(){ await supabaseClient.auth.signOut(); window.location.href='/'; }

async function checkUser(){
  const el = document.getElementById('user-info');
  if(!el) return;
  el.innerHTML = '<button onclick="openLogin()" class="signin-btn">Sign In</button>';
  try{
    const { data } = await supabaseClient.auth.getUser();
    const user = data.user;
    if(!user) return;
    const name = user.user_metadata.full_name || user.user_metadata.name || user.user_metadata.preferred_username || (user.email ? user.email.split('@')[0] : 'Player');
    const avatar = user.user_metadata.avatar_url || user.user_metadata.picture || '';
    const icon = avatar ? '<img src="' + avatar + '" alt="">' : '<span style="font-size:18px">👤</span>';
    el.innerHTML = '<a href="/account.html" class="user-box">' + icon + '<span>' + name + '</span></a>';
  }catch(e){ console.log(e); }
}
checkUser();
document.addEventListener('DOMContentLoaded', checkUser);
supabaseClient.auth.onAuthStateChange(() => checkUser());
