// ---------- login.js ----------
const SUPABASE_URL = "https://bvxoubxgcywkxctlsll.supabase.co";
const SUPABASE_KEY = "sb_publishable_45m7Sz87ZwpjO0fiRM1b0Q_ZLCpsRRh";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

function openLogin(){
  const m = document.getElementById('login-modal');
  if(m) m.style.display = 'flex';
}
function closeLogin(){
  const m = document.getElementById('login-modal');
  if(m) m.style.display = 'none';
}

function loginWithGoogle(){
  supabaseClient.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: window.location.origin + '/account.html' } });
}
function loginWithDiscord(){
  supabaseClient.auth.signInWithOAuth({ provider: 'discord', options: { redirectTo: window.location.origin + '/account.html' } });
}

async function loginWithEmail(){
  const email = document.getElementById('login-email').value.trim();
  const pass = document.getElementById('login-pass').value;
  if(!email || !pass){ alert('Enter email + password'); return; }
  const { error } = await supabaseClient.auth.signInWithPassword({ email, password: pass });
  if(error){
    // No account yet? Create one
    const { error: signUpError } = await supabaseClient.auth.signUp({ email, password: pass });
    if(signUpError){ alert(signUpError.message); return; }
    alert('Account created! Check your email to confirm, then login again.');
  } else {
    window.location.href = '/account.html';
  }
}

async function logout(){
  await supabaseClient.auth.signOut();
  window.location.href = '/';
}

async function checkUser(){
  const el = document.getElementById('user-info');
  if(!el) return;

  // Show Sign In instantly, so box is never empty while we check Supabase
  el.innerHTML = '<button onclick="openLogin()" class="signin-btn">Sign In</button>';

  try {
    const { data } = await supabaseClient.auth.getUser();
    const user = data.user;
    if(!user) return; // stays as Sign In

    const name = user.user_metadata.full_name || user.user_metadata.name || user.user_metadata.preferred_username || (user.email ? user.email.split('@')[0] : 'Player');
    const avatar = user.user_metadata.avatar_url || user.user_metadata.picture || '';
    const icon = avatar ? '<img src="' + avatar + '" alt="">' : '<span style="font-size:18px">👤</span>';
    // This is the [ 👤 Name ] box you asked for
    el.innerHTML = '<a href="/account.html" class="user-box">' + icon + '<span>' + name + '</span></a>';
  } catch(e){
    console.log('checkUser error', e);
  }
}

// Run now + on load + when auth changes (so it always shows)
checkUser();
document.addEventListener('DOMContentLoaded', checkUser);
supabaseClient.auth.onAuthStateChange(() => checkUser());
// ---------- login.js end ----------
