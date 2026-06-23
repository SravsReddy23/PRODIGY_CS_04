// MATRIX BACKGROUND
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.height = window.innerHeight;
canvas.width = window.innerWidth;

let letters = "01";
letters = letters.split("");

let fontSize = 14;
let columns = canvas.width / fontSize;
let drops = [];

for (let x = 0; x < columns; x++)
    drops[x] = 1;

function draw() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#0F0";
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
        let text = letters[Math.floor(Math.random() * letters.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975)
            drops[i] = 0;

        drops[i]++;
    }
}
setInterval(draw, 33);

// THEME TOGGLE
function toggleTheme() {
    document.body.classList.toggle("light");
    document.body.classList.toggle("dark");
}

// PASSWORD ANALYZER
document.getElementById("password").addEventListener("input", async function() {
    let value = this.value;
    let strength = value.length > 10 ? "Strong" : "Weak";
    document.getElementById("strength").innerText = "Strength: " + strength;

    const encoder = new TextEncoder();
    const data = encoder.encode(value);
    const hash = await crypto.subtle.digest("SHA-256", data);
    const hashArray = Array.from(new Uint8Array(hash));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

    document.getElementById("hashPreview").innerText =
        "SHA-256: " + hashHex.substring(0, 40) + "...";
});

// BREACH CHECK (Have I Been Pwned API)
async function checkBreach() {
    let email = document.getElementById("emailInput").value;
    let result = document.getElementById("breachResult");

    if (!email) {
        result.innerText = "Enter valid email";
        return;
    }

    try {
        let response = await fetch(
            `https://haveibeenpwned.com/api/v3/breachedaccount/${email}`,
            {
                headers: {
                    "hibp-api-key": "Hiba@2009",
                    "user-agent": "cybershield-demo"
                }
            }
        );

        if (response.status === 200) {
            result.innerText = "⚠ Email found in breaches!";
        } else if (response.status === 404) {
            result.innerText = "✅ No breach found.";
        } else {
            result.innerText = "Error checking breach.";
        }

    } catch {
        result.innerText = "API connection error.";
    }
}

// ATTACK SIMULATION
function simulateAttack() {
    let box = document.getElementById("attackBox");
    box.innerHTML = "Launching brute-force attack...";

    let progress = 0;
    let interval = setInterval(() => {
        progress += 10;
        box.innerHTML = `Attack Progress: ${progress}%`;

        if (progress >= 100) {
            clearInterval(interval);
            box.innerHTML = "🛡 Attack Blocked by Security System!";
        }
    }, 400);
}

// PDF EXPORT
function downloadPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.text("CyberShield Security Report", 10, 10);
    doc.text(document.getElementById("strength").innerText, 10, 20);
    doc.text(document.getElementById("breachResult").innerText, 10, 30);

    doc.save("CyberShield_Report.pdf");
}function generateAIPassword() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&!";
    let password = "";
    for (let i = 0; i < 14; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
}

function showSuggestions() {
    let container = document.getElementById("aiSuggestions");
    container.innerHTML = "";

    for (let i = 0; i < 3; i++) {
        container.innerHTML += "<div>" + generateAIPassword() + "</div>";
    }
}
showSuggestions();function calculateEntropy(password) {
    let charset = 0;
    if (/[a-z]/.test(password)) charset += 26;
    if (/[A-Z]/.test(password)) charset += 26;
    if (/[0-9]/.test(password)) charset += 10;
    if (/[^A-Za-z0-9]/.test(password)) charset += 32;

    return Math.round(password.length * Math.log2(charset));
}

document.getElementById("confirmPassword").addEventListener("input", function() {
    let pass = document.getElementById("password").value;
    let confirm = this.value;
    let status = document.getElementById("confirmStatus");

    if (pass === confirm) {
        status.innerText = "✅ Passwords Match";
    } else {
        status.innerText = "❌ Passwords Do Not Match";
    }
});
let entropyChart = null;

function updateEntropyChart(entropy) {
    const canvas = document.getElementById("entropyChart");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (entropyChart !== null) {
        entropyChart.destroy();
    }

    entropyChart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: ["Password Entropy"],
            datasets: [{
                label: "Entropy (bits)",
                data: [entropy],
                backgroundColor: "rgba(0, 255, 0, 0.7)"
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 120
                }
            }
        }
    });
}

document.getElementById("password").addEventListener("input", function () {
    let entropy = calculateEntropy(this.value);
    updateEntropyChart(entropy);
});
function generateHeatmap() {
    const canvas = document.getElementById("heatmapCanvas");
    const ctx = canvas.getContext("2d");

    canvas.width = 400;
    canvas.height = 200;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < 80; i++) {
        let x = Math.random() * canvas.width;
        let y = Math.random() * canvas.height;

        let intensity = Math.random();
        ctx.fillStyle = `rgba(255, 0, 0, ${intensity})`;

        ctx.beginPath();
        ctx.arc(x, y, 10, 0, Math.PI * 2);
        ctx.fill();
    }
}

window.onload = function () {
    generateHeatmap();
};
generateHeatmap();function loadAdminAnalytics() {
    let panel = document.getElementById("adminPanel");

    panel.innerHTML = `
    Active Sessions: 12 <br>
    Failed Logins: 5 <br>
    Blocked Attacks: 3 <br>
    System Risk Level: Medium
    `;
}
loadAdminAnalytics();async function downloadPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    let password = document.getElementById("password").value;
    let entropy = calculateEntropy(password);
    let confirmStatus = document.getElementById("confirmStatus").innerText;

    doc.setFontSize(16);
    doc.text("CyberShield GOD MODE Security Report", 10, 10);

    doc.setFontSize(12);
    doc.text("Password Analysis:", 10, 20);
    doc.text("Entropy Score: " + entropy + " bits", 10, 30);
    doc.text("Strength: " + (entropy > 60 ? "Strong" : "Weak"), 10, 40);
    doc.text("Confirmation Status: " + confirmStatus, 10, 50);

    doc.text("AI Suggested Passwords:", 10, 65);
    doc.text(generateAIPassword(), 10, 75);
    doc.text(generateAIPassword(), 10, 85);
    doc.text(generateAIPassword(), 10, 95);

    doc.text("Admin Analytics Summary:", 10, 110);
    doc.text("Active Sessions: 12", 10, 120);
    doc.text("Failed Logins: 5", 10, 130);
    doc.text("Blocked Attacks: 3", 10, 140);

    doc.text("Security Recommendation:", 10, 155);
    doc.text("Use 14+ characters with symbols and enable 2FA.", 10, 165);

    doc.save("CyberShield_GODMODE_Report.pdf");
}