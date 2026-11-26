const modeSwitch = document.getElementById("modeSwitch");
const welcomeBtn = document.getElementById("welcomeBtn");
const welcomeReply = document.getElementById("welcomeReply");

modeSwitch.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    const isDark = document.body.classList.contains("dark-theme");
    modeSwitch.textContent = isDark ? "☀️ Light Theme" : "🌙 Dark Theme";
});

welcomeBtn.addEventListener("click", () => {
    welcomeReply.textContent = "Welcome! Glad you checked out Md Sha Amanot Bijoy's portfolio.";
});