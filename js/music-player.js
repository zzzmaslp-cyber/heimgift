
/* ========================================
   H.L.U. — MUSIC PLAYER
   Classic iPod Edition
======================================== */

// ELEMENTS

const albumCover = document.getElementById("album-cover");
const songTitle = document.getElementById("song-title");
const songArtist = document.getElementById("song-artist");

const progressBar = document.getElementById("progress-bar");
const currentTimeDisplay = document.getElementById("current-time");
const durationDisplay = document.getElementById("duration");

const playPauseButton = document.getElementById("play-pause-button");
const previousButton = document.getElementById("previous-button");
const nextButton = document.getElementById("next-button");
const centerButton = document.getElementById("center-button");

const playlistContainer = document.getElementById("playlist");
const songCount = document.getElementById("song-count");
const wheelMenu = document.getElementById("wheel-menu");

// AUDIO

const audio = new Audio();
audio.volume = 0.7;

// PLAYLIST

// Place your audio files inside assets/audio/
// Place your cover images inside assets/images/music/

const songs = [

    {
        title: "Freakin' Bad",
        artist: "Xdinary Heroes",
        duration: "3:09",
        audio: "../assets/audio/freakin-bad.mp3",
        cover: "../assets/images/music/freakin-bad.jpg"
    },

    {
        title: "CASE 143",
        artist: "Stray Kids",
        duration: "3:11",
        audio: "../assets/audio/case-143.mp3",
        cover: "../assets/images/music/case-143.jpg"
    },

    {
        title: "Ruler of My Heart",
        artist: "Alien Stage",
        duration: "3:16",
        audio: "../assets/audio/ruler-of-my-heart.mp3",
        cover: "../assets/images/music/ruler-of-my-heart.jpg"
    },

    {
        title: "I'm Like a Lawyer",
        artist: "Fall Out Boy",
        duration: "3:31",
        audio: "../assets/audio/im-like-a-lawyer.mp3",
        cover: "../assets/images/music/fall-out-boy.jpg"
    }

];

let currentSongIndex = 0;
let isPlaying = false;

// FORMAT TIME

function formatTime(seconds) {

    if (!Number.isFinite(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;

}

// LOAD SONG

function loadSong(index, autoplay = false) {

    if (index < 0 || index >= songs.length) return;

    currentSongIndex = index;

    const song = songs[currentSongIndex];

    songTitle.textContent = song.title;
    songArtist.textContent = song.artist;

    albumCover.src = song.cover;
    albumCover.alt = `${song.title} by ${song.artist}`;

    progressBar.value = 0;
    currentTimeDisplay.textContent = "0:00";
    durationDisplay.textContent = song.duration;

    audio.src = song.audio;
    audio.load();

    updatePlaylist();

    playPauseButton.textContent = "▶";

    isPlaying = false;

    if (autoplay) {
        playSong();
    }

}

// PLAY

function playSong() {

    if (!audio.src) return;

    audio.play()
        .then(() => {

            isPlaying = true;
            playPauseButton.textContent = "Ⅱ";

        })
        .catch(error => {

            console.error("Audio playback error:", error);

        });

}

// PAUSE

function pauseSong() {

    audio.pause();

    isPlaying = false;

    playPauseButton.textContent = "▶";

}

// PLAY / PAUSE

function togglePlay() {

    if (isPlaying) {

        pauseSong();

    } else {

        playSong();

    }

}

// NEXT SONG

function nextSong() {

    const nextIndex = (currentSongIndex + 1) % songs.length;

    loadSong(nextIndex, true);

}

// PREVIOUS SONG

function previousSong() {

    if (audio.currentTime > 3) {

        audio.currentTime = 0;
        return;

    }

    const previousIndex =
        (currentSongIndex - 1 + songs.length) % songs.length;

    loadSong(previousIndex, true);

}

// UPDATE PROGRESS

audio.addEventListener("timeupdate", () => {

    if (!audio.duration) return;

    const progress =
        (audio.currentTime / audio.duration) * 100;

    progressBar.value = progress;

    currentTimeDisplay.textContent =
        formatTime(audio.currentTime);

    durationDisplay.textContent =
        formatTime(audio.duration);

});

// SEEK

progressBar.addEventListener("input", () => {

    if (!audio.duration) return;

    audio.currentTime =
        (progressBar.value / 100) * audio.duration;

});

// SONG ENDED

audio.addEventListener("ended", () => {

    nextSong();

});

// LOAD DURATION

audio.addEventListener("loadedmetadata", () => {

    durationDisplay.textContent =
        formatTime(audio.duration);

});

// PLAYLIST

function updatePlaylist() {

    playlistContainer.innerHTML = "";

    songs.forEach((song, index) => {

        const songElement = document.createElement("div");

        songElement.className = "song-item";

        if (index === currentSongIndex) {

            songElement.classList.add("active");

        }

        songElement.setAttribute("role", "button");
        songElement.setAttribute("tabindex", "0");

        const cover = document.createElement("img");

        cover.src = song.cover;
        cover.alt = "";

        cover.onerror = () => {
            cover.style.visibility = "hidden";
        };

        const information = document.createElement("div");

        information.className = "song-item-info";

        const title = document.createElement("h3");
        title.textContent = song.title;

        const artist = document.createElement("p");
        artist.textContent = song.artist;

        information.append(title, artist);

        const duration = document.createElement("span");

        duration.className = "song-item-duration";
        duration.textContent = song.duration;

        songElement.append(
            cover,
            information,
            duration
        );

        songElement.addEventListener("click", () => {

            loadSong(index, true);

        });

        songElement.addEventListener("keydown", event => {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();
                loadSong(index, true);

            }

        });

        playlistContainer.appendChild(songElement);

    });

    songCount.textContent =
        `${String(songs.length).padStart(2, "0")} SONGS`;

}

// VOLUME CONTROL

const volumeContainer = document.createElement("div");

volumeContainer.className = "volume-container";

volumeContainer.innerHTML = `
    <span>VOL</span>
    <input
        type="range"
        id="volume-control"
        min="0"
        max="1"
        step="0.01"
        value="0.7"
        aria-label="Volume"
    >
`;

document.querySelector(".progress-container")
    .appendChild(volumeContainer);

const volumeControl = document.getElementById("volume-control");

volumeControl.addEventListener("input", () => {

    audio.volume = Number(volumeControl.value);

});

// CLICK WHEEL CONTROLS

playPauseButton.addEventListener("click", togglePlay);

centerButton.addEventListener("click", togglePlay);

nextButton.addEventListener("click", nextSong);

previousButton.addEventListener("click", previousSong);

// MENU BUTTON

wheelMenu.addEventListener("click", () => {

    playlistContainer.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});

// TOP / BOTTOM OF THE WHEEL

const wheel = document.querySelector(".ipod-wheel");

wheel.addEventListener("click", event => {

    if (event.target !== wheel) return;

    const rect = wheel.getBoundingClientRect();

    const clickY = event.clientY - rect.top;

    if (clickY < rect.height * 0.32) {

        const previousIndex =
            (currentSongIndex - 1 + songs.length) % songs.length;

        loadSong(previousIndex, false);

    } else if (clickY > rect.height * 0.68) {

        nextSong();

    }

});

// KEYBOARD CONTROLS

document.addEventListener("keydown", event => {

    if (event.target.tagName === "INPUT") return;

    if (event.code === "Space") {

        event.preventDefault();
        togglePlay();

    }

    if (event.code === "ArrowRight") {

        nextSong();

    }

    if (event.code === "ArrowLeft") {

        previousSong();

    }

});

// INITIALIZE

loadSong(0);

console.log("H.L.U. Music Player initialized ♡");
