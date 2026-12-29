
const giftBox = document.getElementById("gift-box");
const giftImage = document.getElementById("gift-image");
const openButton = document.getElementById("open-gift");
const giftMessage = document.getElementById("gift-message");

const giftSong = document.getElementById("gift-song");
const musicControls = document.getElementById("music-controls");
const toggleSong = document.getElementById("toggle-song");
const replaySong = document.getElementById("replay-song");
const songTimer = document.getElementById("song-timer");

const startTime = 35;
const fadeDuration = 5;
const playbackDuration = 40;
const endTime = startTime + playbackDuration;
const maxVolume = 0.02;

let giftOpened = false;

giftSong.volume = 0;

function updateTimer() {
    const elapsed = Math.max(0, giftSong.currentTime - startTime);
    const remaining = Math.max(0, playbackDuration - elapsed);

    const seconds = String(Math.ceil(remaining)).padStart(2, "0");
    songTimer.textContent = `00:${seconds}`;
}

async function playGiftSong() {
    giftSong.pause();
    giftSong.currentTime = startTime;
    giftSong.volume = 0;

    try {
        await giftSong.play();
        toggleSong.textContent = "Pause ♡";
    } catch (error) {
        toggleSong.textContent = "Play ♡";
        giftMessage.textContent = "Tap play to hear your little song ♡";
    }

    updateTimer();
}

openButton.addEventListener("click", () => {
    if (giftOpened) return;

    giftOpened = true;

    giftBox.classList.add("opened");
    giftImage.classList.add("show");

    openButton.hidden = true;
    musicControls.hidden = false;

    giftMessage.textContent = "A little surprise, just for you ♡";

    playGiftSong();
});

toggleSong.addEventListener("click", async () => {
    if (giftSong.paused) {
        try {
            await giftSong.play();
            toggleSong.textContent = "Pause ♡";
        } catch (error) {
            toggleSong.textContent = "Play ♡";
        }
    } else {
        giftSong.pause();
        toggleSong.textContent = "Play ♡";
    }
});

replaySong.addEventListener("click", () => {
    playGiftSong();
});

giftSong.addEventListener("timeupdate", () => {
    const elapsed = giftSong.currentTime - startTime;

    // Fade in: gradually increase volume over 5 seconds
        if (elapsed >= 0 && elapsed < fadeDuration) {
    giftSong.volume = maxVolume * (elapsed / fadeDuration);
        } else if (elapsed >= fadeDuration) {
    giftSong.volume = maxVolume;
    }

    updateTimer();

    // Stop after 40 seconds of playback
    if (giftSong.currentTime >= endTime) {
        giftSong.pause();
        giftSong.currentTime = startTime;
        giftSong.volume = 0;

        toggleSong.textContent = "Play ♡";
        updateTimer();
    }
});

giftSong.addEventListener("ended", () => {
    toggleSong.textContent = "Play ♡";
    giftSong.volume = 0;
    updateTimer();
});
