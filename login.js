<---------- login.js start ---------->
// AdvaitMC - Supabase Login
const SUPABASE_URL = "https://bvxoubxgcywkxctlsll.supabase.co";
const SUPABASE_KEY = "sb_publishable_45m7Sz87ZwpjO0fiRM1b0Q_ZLCpsRRh";

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

function loginWithGoogle() {
  supabaseClient.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: window.location.origin + '/account.html' }
  });
}

function loginWithDiscord() {
  supabaseClient.auth.signInWithOAuth({
    provider: 'discord',
    options: { redirectTo: window.location.origin + '/account.html' }
  });
}

async function logout() {
  await supabaseClient.auth.signOut();
  window.location.href = '/';
}

async function checkUser() {
  const { data } = await supabaseClient.auth.getUser();
  const user = data.user;
  const el = document.getElementById('user-info');
  if (!el) return;

  if (user) {
    const name = user.user_metadata.full_name || user.user_metadata.name || user.email;
    const avatar = user.user_metadata.avatar_url || user.user_metadata.picture || '';
    el.innerHTML = `<img src="${avatar}" style="width:32px;height:32px;border-radius:50%;vertical-align:middle"> <b>${name}</b> <button onclick="logout()" style="padding:8px 12px;border-radius:8px;border:1px solid #53604b;background:transparent;color:#fff;cursor:pointer">Logout</button>`;
  } else {
    el.innerHTML = `<button onclick="loginWithGoogle()" style="padding:8px 12px;border-radius:8px;background:#fff;color:#000;border:none;cursor:pointer;font-weight:700">Login with Google</button> <button onclick="loginWithDiscord()" style="padding:8px 12px;border-radius:8px;background:#5865F2;color:#fff;border:none;cursor:pointer;font-weight:700">Login with Discord</button>`;
  }
}

document.addEventListener('DOMContentLoaded', checkUser);
<---------- login.js end ---------->
