
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

// अपने Notes से Firebase Config की वैल्यू यहाँ भरें
const firebaseConfig = {
  apiKey: "PASTE_API_KEY_HERE",
  authDomain: "PASTE_AUTH_DOMAIN_HERE",
  projectId: "PASTE_PROJECT_ID_HERE",
  appId: "PASTE_APP_ID_HERE"
};

const firebaseApp = initializeApp(firebaseConfig);
const auth = getAuth(firebaseApp);

const installBtn = document.getElementById("installBtn");
const userLoginBtn = document.getElementById("userLoginBtn");
const adminLoginBtn = document.getElementById("adminLoginBtn");
const loginArea = document.getElementById("loginArea");

let installPrompt = null;

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  installBtn.hidden = false;
});

installBtn.addEventListener("click", async () => {
  if (!installPrompt) {
    alert("Install option is not available yet. Try Chrome menu.");
    return;
  }
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  installBtn.hidden = true;
});

userLoginBtn.addEventListener("click", () => {
  loginArea.innerHTML = `
    <h2>User Login</h2>
    <p>Mobile OTP login अभी सेटअप नहीं हुआ है।</p>
  `;
});

adminLoginBtn.addEventListener("click", () => {
  loginArea.innerHTML = `
    <h2>Admin Login</h2>
    <input type="email" id="adminEmail" placeholder="Admin Email">
    <input type="password" id="adminPassword" placeholder="Password">
    <button id="adminSubmit">Login</button>
    <p id="adminMessage"></p>
  `;

  document.getElementById("adminSubmit").onclick = async () => {
    const email = document.getElementById("adminEmail").value.trim();
    const password = document.getElementById("adminPassword").value;
    const message = document.getElementById("adminMessage");

    if (!email || !password) {
      message.textContent = "Email और Password भरें।";
      return;
    }const firebaseConfig = {
apiKey: "AIzaSyB0UgDBS5vBjs7RHL-MMvThl3ha7RVeNhw",
authDomain: "win-11-cdbfc.firebaseapp.com",
projectId: "win-11-cdbfc",
storageBucket: "win-11-cdbfc.firebasestorage.app",
messagingSenderId: "183468976326",
appId: "1:183468976326:web:9435bd382ea72d1bed8fc7"
};


    message.textContent = "Login हो रहा है...";

    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      message.textContent = "Login सफल: " + result.user.email;
    } catch (error) {
      message.textContent = "Login असफल: " + error.message;
    }
  };
});
