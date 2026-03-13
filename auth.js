const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const authMessage = document.getElementById("authMessage");
const sendSignupCodeBtn = document.getElementById("sendSignupCodeBtn");

function showMessage(msg, isError = false) {
  authMessage.textContent = msg;
  authMessage.classList.toggle("error", isError);
}

// ✅ Send verification code via email
sendSignupCodeBtn.addEventListener("click", async () => {
  const email = document.getElementById("signupEmail").value.trim();
  if (!email) return showMessage("Enter a valid email first", true);

  try {
    const res = await fetch("http://localhost:5000/api/auth/send-code", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();
    if (!res.ok)
      return showMessage(data.message || "Failed to send code", true);

    // ✅ No code shown in UI
    showMessage(
      "Verification code sent to your email. Please check your inbox.",
    );
  } catch (err) {
    console.error(err);
    showMessage("Error sending verification code. Try again.", true);
  }
});

// Signup
signupForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const full_name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value;
  const code = document.getElementById("signupCode").value.trim(); // code from email

  try {
    const res = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ full_name, email, password, code }),
    });

    const data = await res.json();
    if (!res.ok) return showMessage(data.message || "Signup failed", true);

    showMessage("Signup successful. You can now log in.");
  } catch (err) {
    console.error(err);
    showMessage("Error during signup. Try again.", true);
  }
});

// Login
// Remove the mandatory email code verification for login
loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;

  const res = await fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();
  if (!res.ok) return showMessage(data.message, true);

  // ✅ Store JWT in localStorage
  localStorage.setItem("authToken", data.token);
  localStorage.setItem("authUserEmail", data.user.email);
  localStorage.setItem("authStatus", "authenticated"); // optional

  showMessage("Login successful. Redirecting...");
  setTimeout(() => window.location.replace("index.html"), 500);
});

// Example protected request
async function fetchUsers() {
  const token = localStorage.getItem("authToken");
  if (!token) return showMessage("Not authenticated", true);

  try {
    const res = await fetch("http://localhost:5000/api/users", {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();
    if (!res.ok)
      return showMessage(data.message || "Error fetching users", true);

    console.log("Protected data:", data);
  } catch (err) {
    console.error(err);
    showMessage("Failed to fetch protected data", true);
  }
}

// Logout
function logout() {
  localStorage.removeItem("authToken");
  localStorage.removeItem("authUserEmail");
  window.location.replace("login.html");
}
