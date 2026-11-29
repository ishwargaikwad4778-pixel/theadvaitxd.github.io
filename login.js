// AdvaitMC - Supabase Login
const SUPABASE_URL = "https://bvxoubxgcywkxctlsll.supabase.co";
const SUPABASE_KEY = "sb_publishable_45m7Sz87ZwpjO0fiRM1b0Q_ZLCpsRRh";

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Login buttons
function loginWithGoogle() {
  supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: window.location.origin + '/account.html' }
  });
}

function loginWithDiscord() {
  supabase.auth.signInWithOAuth({
    provider: 'discord',
    options: { redirectTo: window.location.origin + '/account.html' }
  });
}

async function logout() {
  await supabase.auth.signOut();
  window.location.href = '/';
}

// Show who is logged in
async function checkUser() {
  const { data } = await supabase.auth.getUser();
  const user = data.user;
  const el = document.getElementById('user-info');
  if (!el) return;

  if (user) {
    const name = user.user_metadata.full_name || user.user_metadata.name || user.email;
    const avatar = user.user_metadata.avatar_url || user.user_metadata.picture || '';
    el.innerHTML = `<img src="${avatar}" style="width:32px;height:32px;border-radius:50%;vertical-align:middle"> <b>${name}</b> <button onclick="logout()">Logout</button>`;
  } else {
    el.innerHTML = `<button onclick="loginWithGoogle()">Login with Google</button> <button onclick="loginWithDiscord()">Login with Discord</button>`;
  }
}

checkUser();
