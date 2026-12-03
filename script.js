
document.addEventListener("DOMContentLoaded", () => {
    // Main elements
    const vinylRecords = document.querySelectorAll(".vinyl[data-chapter]");
    const chapters = document.querySelectorAll(".chapter");
    const archive = document.querySelector("#archive");

    const secretTrigger = document.querySelector("#secret-trigger");
    const secretMessage = document.querySelector("#secret-message");

    // Open a chapter when a vinyl record is selected
    function openChapter(chapterName) {
        const selectedChapter = document.getElementById(chapterName);

        if (!selectedChapter) return;

        // Close every chapter first
        chapters.forEach((chapter) => {
            chapter.classList.remove("active");
            chapter.setAttribute("aria-hidden", "true");
        });

        // Reset the selected state on all records
        vinylRecords.forEach((record) => {
            record.classList.remove("selected");
            record.setAttribute("aria-pressed", "false");
        });

        // Open the chosen chapter
        selectedChapter.classList.add("active");
        selectedChapter.setAttribute("aria-hidden", "false");

        // Highlight the selected record
        const selectedRecord = document.querySelector(
            `.vinyl[data-chapter="${chapterName}"]`
        );

        if (selectedRecord) {
            selectedRecord.classList.add("selected");
            selectedRecord.setAttribute("aria-pressed", "true");
        }

        // Bring the chapter into view
        selectedChapter.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    // Close all chapters and return to the vinyl archive
    function closeChapter() {
        chapters.forEach((chapter) => {
            chapter.classList.remove("active");
            chapter.setAttribute("aria-hidden", "true");
        });

        vinylRecords.forEach((record) => {
            record.classList.remove("selected");
            record.setAttribute("aria-pressed", "false");
        });

        if (archive) {
            archive.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }
    }

    // Add click events to all vinyl records
    vinylRecords.forEach((record) => {
        record.setAttribute("aria-pressed", "false");

        record.addEventListener("click", () => {
            const chapterName = record.dataset.chapter;
            openChapter(chapterName);
        });
    });

    // Add click events to chapter close buttons
    document.querySelectorAll("[data-close]").forEach((button) => {
        button.addEventListener("click", closeChapter);
    });

    // Reveal the hidden birthday message
    if (secretTrigger && secretMessage) {
        secretTrigger.setAttribute("aria-expanded", "false");

        secretTrigger.addEventListener("click", () => {
            const isVisible = secretMessage.classList.toggle("visible");

            secretTrigger.setAttribute(
                "aria-expanded",
                String(isVisible)
            );

            secretTrigger.textContent = isVisible
                ? "HIDE THE MESSAGE ↑"
                : "THERE'S SOMETHING ELSE HERE...";
        });
    }

    // Allow the Escape key to close an open chapter
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            const openChapter = document.querySelector(".chapter.active");

            if (openChapter) {
                closeChapter();
            }
        }
    });

});

// ======================================
// MUSIC PLAYER — CALLIGRAPHY BY SABA
// ======================================

const musicToggle = document.querySelector("#music-toggle");
const musicIcon = document.querySelector("#music-icon");
const youtubeContainer = document.querySelector("#youtube-player-container");

const SONG_VIDEO_ID = "U_IEiTWaEtM";

let youtubePlayer = null;
let isPlaying = false;
let playerReady = false;
let playRequested = false;

// Update the music button
function updateMusicButton() {
    if (!musicIcon || !musicToggle) return;

    musicIcon.textContent = isPlaying ? "Ⅱ" : "▶";

    musicToggle.setAttribute(
        "aria-label",
        isPlaying ? "Pause music" : "Play music"
    );
}

// Create the YouTube player
function createYouTubePlayer() {
    if (!youtubeContainer || youtubePlayer) return;

    youtubePlayer = new YT.Player("youtube-player", {
        width: "200",
        height: "113",
        videoId: SONG_VIDEO_ID,

        playerVars: {
            autoplay: 0,
            controls: 0,
            playsinline: 1,
            rel: 0,
            enablejsapi: 1
        },

        events: {
            onReady: (event) => {
                playerReady = true;

                if (playRequested) {
                    event.target.playVideo();
                }
            },

            onStateChange: (event) => {
                if (event.data === YT.PlayerState.PLAYING) {
                    isPlaying = true;
                    playRequested = false;
                    updateMusicButton();
                }

                if (
                    event.data === YT.PlayerState.PAUSED ||
                    event.data === YT.PlayerState.ENDED
                ) {
                    isPlaying = false;
                    updateMusicButton();
                }
            },

            onError: () => {
                isPlaying = false;
                playRequested = false;
                updateMusicButton();
                console.error("The YouTube video could not be played.");
            }
        }
    });
}

// Load YouTube's player API
function loadYouTubeAPI() {
    if (window.YT && window.YT.Player) {
        createYouTubePlayer();
        return;
    }

    if (!document.querySelector("#youtube-api")) {
        const script = document.createElement("script");

        script.id = "youtube-api";
        script.src = "https://www.youtube.com/iframe_api";

        document.head.appendChild(script);
    }

    window.onYouTubeIframeAPIReady = createYouTubePlayer;
}

// Play or pause music
if (musicToggle) {
    musicToggle.addEventListener("click", () => {
        if (!playerReady || !youtubePlayer) {
            playRequested = true;
            loadYouTubeAPI();
            return;
        }

        if (isPlaying) {
            youtubePlayer.pauseVideo();
        } else {
            youtubePlayer.playVideo();
        }
    });
}

// Initialise the player
updateMusicButton();
loadYouTubeAPI();

