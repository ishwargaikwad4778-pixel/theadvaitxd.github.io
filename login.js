<---------- login.js start ---------->
const SUPABASE_URL = "https://bvxoubxgcywkxctlsll.supabase.co";
const SUPABASE_KEY = "sb_publishable_45m7Sz87ZwpjO0fiRM1b0Q_ZLCpsRRh";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

function openLogin(){ document.getElementById('login-modal').style.display='flex'; }
function closeLogin(){ document.getElementById('login-modal').style.display='none'; }

function loginWithGoogle(){ supabaseClient.auth.signInWithOAuth({ provider:'google', options:{ redirectTo: window.location.origin + '/account.html' } }); }
function loginWithDiscord(){ supabaseClient.auth.signInWithOAuth({ provider:'discord', options:{ redirectTo: window.location.origin + '/account.html' } }); }

async function loginWithEmail(){
  const email = document.getElementById('login-email').value;
  const pass = document.getElementById('login-pass').value;
  if(!email || !pass){ alert('Enter email + password'); return; }
  const { error } = await supabaseClient.auth.signInWithPassword({ email, password: pass });
  if(error){
    // if no account, create one
    const { error: signUpError } = await supabaseClient.auth.signUp({ email, password: pass });
    if(signUpError){ alert(signUpError.message); return; }
    alert('Account created! Check your email to confirm, then login again.');
  } else {
    window.location.href = '/account.html';
  }
}

async function logout(){ await supabaseClient.auth.signOut(); window.location.href='/'; }

async function checkUser(){
  const { data } = await supabaseClient.auth.getUser();
  const user = data.user;
  const el = document.getElementById('user-info');
  if(!el) return;
  if(user){
    const name = user.user_metadata.full_name || user.user_metadata.name || user.email.split('@')[0];
    const avatar = user.user_metadata.avatar_url || user.user_metadata.picture || '';
    const icon = avatar ? `<img src="${avatar}" style="width:28px;height:28px;border-radius:50%">` : `<span style="font-size:18px">👤</span>`;
    el.innerHTML = `<a href="/account.html" style="display:flex;align-items:center;gap:8px;padding:8px 14px;border:1px solid #53604b;border-radius:10px;background:#191e18;color:#fff;font-weight:700">${icon} ${name}</a>`;
  } else {
    el.innerHTML = `<button onclick="openLogin()" style="padding:10px 18px;border-radius:10px;background:#b8f26a;color:#172010;border:none;font-weight:800;cursor:pointer">Sign In</button>`;
  }
}
document.addEventListener('DOMContentLoaded', checkUser);
<---------- login.js end ---------->
