const passwordInput = document.getElementById("password");
const strengthText = document.getElementById("strength-text");
const progressBar = document.getElementById("progress-bar");

passwordInput.addEventListener("input", () => {
    const password = passwordInput.value;
    let strength = 0;

    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    updateUI(strength);
});

function updateUI(strength) {
    const levels = [
        { text: "Very Weak", color: "#ef4444", width: "20%" },
        { text: "Weak", color: "#f97316", width: "40%" },
        { text: "Medium", color: "#eab308", width: "60%" },
        { text: "Strong", color: "#22c55e", width: "80%" },
        { text: "Very Strong", color: "#16a34a", width: "100%" }
    ];

    if (strength === 0) {
        strengthText.textContent = "";
        progressBar.style.width = "0%";
        return;
    }

    const level = levels[strength - 1];
    strengthText.textContent = level.text;
    strengthText.style.color = level.color;
    progressBar.style.width = level.width;
    progressBar.style.background = level.color;
}

// Light/Dark toggle
const modeToggle = document.getElementById('mode-toggle');
modeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    if(document.body.classList.contains('light-mode')){
        modeToggle.textContent = "🌙 Dark Mode";
    } else {
        modeToggle.textContent = "🌞 Light Mode";
    }
});
