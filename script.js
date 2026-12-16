
const API_BASE =
    "https://server-production-3c8c2e4b.up.railway.app";

const sound = document.getElementById("sound");

const startBtn = document.getElementById("startBtn");
const closeBtn = document.getElementById("closeBtn");

const startScreen = document.getElementById("startScreen");
const blackScreen = document.getElementById("blackScreen");
const popupOverlay = document.getElementById("popupOverlay");
const mainScreen = document.getElementById("mainScreen");
const timerDisplay = document.getElementById("timer");

// Connect audio to Railway API
sound.src = `${API_BASE}/api/voice`;
sound.loop = true;
sound.preload = "auto";

// Check server connection
async function checkServer() {
    try {
        const response = await fetch(`${API_BASE}/api/status`);

        if (!response.ok) {
            throw new Error("Server unavailable");
        }

        const data = await response.json();

        console.log("Server status:", data);

        if (!data.audio) {
            console.error("Audio file missing on server");
        }

    } catch (error) {
        console.error("API connection error:", error);
    }
}

checkServer();

// Start application
startBtn.addEventListener("click", async () => {

    try {
        sound.currentTime = 0;
        await sound.play();
    } catch (error) {
        alert("Unable to play audio. Check server connection.");
        return;
    }

    startScreen.classList.add("hidden");
    blackScreen.classList.remove("hidden");

    let seconds = 10;
    timerDisplay.textContent = seconds;

    const countdown = setInterval(() => {

        seconds--;
        timerDisplay.textContent = seconds;

        if (seconds <= 0) {

            clearInterval(countdown);

            blackScreen.classList.add("hidden");
            popupOverlay.classList.remove("hidden");

        }

    }, 1000);

});

// Close popup and stop sound
closeBtn.addEventListener("click", () => {

    sound.pause();
    sound.currentTime = 0;

    popupOverlay.classList.add("hidden");
    mainScreen.classList.remove("hidden");

});
