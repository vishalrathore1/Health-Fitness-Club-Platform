
import { supabase } from "./supabase-config.js";

async function protectPage() {
  const { data, error } = await supabase.auth.getSession();

  if (error || !data.session) {
    window.location.replace("./login.html");
    return;
  }

  // Show the logged-in user's email if this element exists
  const userEmail = document.getElementById("userEmail");

  if (userEmail) {
    userEmail.textContent = data.session.user.email;
  }
}

protectPage();

// Logout functionality
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      alert("Logout failed: " + error.message);
      return;
    }

    window.location.replace("./login.html");
  });
}

