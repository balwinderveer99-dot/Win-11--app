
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
    <input type="tel" placeholder="Enter mobile number" id="mobile">
    <button id="sendOtp">Send OTP</button>
    <input type="text" placeholder="Enter OTP" id="otp">
    <button id="verifyOtp">Verify OTP</button>
    <p id="userMessage"></p>
  `;

  document.getElementById("sendOtp").onclick = () => {
    document.getElementById("userMessage").textContent =
      "OTP service needs secure server setup.";
  };

  document.getElementById("verifyOtp").onclick = () => {
    document.getElementById("userMessage").textContent =
      "OTP verification is not connected yet.";
  };
});

adminLoginBtn.addEventListener("click", () => {
  loginArea.innerHTML = `
    <h2>Admin Login</h2>
    <input type="text" placeholder="Admin ID" id="adminId">
    <input type="password" placeholder="Password" id="adminPassword">
    <button id="adminSubmit">Login</button>
    <p id="adminMessage"></p>
  `;

  document.getElementById("adminSubmit").onclick = () => {
    document.getElementById("adminMessage").textContent =
      "Secure admin authentication needs server setup.";
  };
});
