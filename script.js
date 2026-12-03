
document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // VINYL ARCHIVE — CHAPTER NAVIGATION
    // ======================================

    const vinylRecords = document.querySelectorAll(".vinyl[data-chapter]");
    const chapters = document.querySelectorAll(".chapter");
    const archive = document.querySelector("#archive");

    const secretTrigger = document.querySelector("#secret-trigger");
    const secretMessage = document.querySelector("#secret-message");

    function openChapter(chapterName) {
        const selectedChapter = document.getElementById(chapterName);

        if (!selectedChapter) return;

        chapters.forEach((chapter) => {
            chapter.classList.remove("active");
            chapter.setAttribute("aria-hidden", "true");
        });

        vinylRecords.forEach((record) => {
            record.classList.remove("selected");
            record.setAttribute("aria-pressed", "false");
        });

        selectedChapter.classList.add("active");
        selectedChapter.setAttribute("aria-hidden", "false");

        const selectedRecord = document.querySelector(
            `.vinyl[data-chapter="${chapterName}"]`
        );

        if (selectedRecord) {
            selectedRecord.classList.add("selected");
            selectedRecord.setAttribute("aria-pressed", "true");
        }

        selectedChapter.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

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

    vinylRecords.forEach((record) => {
        record.setAttribute("aria-pressed", "false");

        record.addEventListener("click", () => {
            openChapter(record.dataset.chapter);
        });
    });

    document.querySelectorAll("[data-close]").forEach((button) => {
        button.addEventListener("click", closeChapter);
    });

    // Hidden birthday message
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

    // Escape key closes an open chapter
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            if (document.querySelector(".chapter.active")) {
                closeChapter();
            }
        }
    });


    // ======================================
    // MUSIC PLAYER — CALLIGRAPHY BY SABA
    // ======================================

    const musicToggle = document.querySelector("#music-toggle");
    const musicIcon = document.querySelector("#music-icon");
    const youtubeContainer = document.querySelector("#youtube-player-container");

    const SONG_VIDEO_ID = "U_IEiTWaEtM";

    let youtubePlayer = null;
    let playerReady = false;
    let isPlaying = false;
    let playRequested = false;

    function updateMusicButton() {
        if (!musicToggle || !musicIcon) return;

        musicIcon.textContent = isPlaying ? "Ⅱ" : "▶";

        musicToggle.setAttribute(
            "aria-label",
            isPlaying ? "Pause music" : "Play music"
        );
    }

    function createYouTubePlayer() {
        if (
            youtubePlayer ||
            !youtubeContainer ||
            !window.YT ||
            !window.YT.Player
        ) {
            return;
        }

        youtubePlayer = new YT.Player("youtube-player", {
            width: "200",
            height: "113",
            videoId: SONG_VIDEO_ID,

            playerVars: {
                autoplay: 0,
                controls: 0,
                playsinline: 1,
                rel: 0,
                origin: window.location.origin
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

                onError: (event) => {
                    isPlaying = false;
                    playRequested = false;
                    updateMusicButton();

                    console.error(
                        "YouTube player error. Error code:",
                        event.data
                    );
                }
            }
        });
    }

    function loadYouTubeAPI() {
        // API is already available
        if (window.YT && window.YT.Player) {
            createYouTubePlayer();
            return;
        }

        // Register callback BEFORE loading the API
        window.onYouTubeIframeAPIReady = createYouTubePlayer;

        // Avoid adding the same API script more than once
        if (!document.querySelector("#youtube-api")) {
            const script = document.createElement("script");

            script.id = "youtube-api";
            script.src = "https://www.youtube.com/iframe_api";
            script.async = true;

            script.onerror = () => {
                console.error("Could not load the YouTube player API.");
            };

            document.head.appendChild(script);
        }
    }

    // Play / pause button
    if (musicToggle) {
        musicToggle.addEventListener("click", () => {

            // Remember the request if the player is still loading
            if (!playerReady || !youtubePlayer) {
                playRequested = !playRequested;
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

    updateMusicButton();

    // Load the player without autoplaying the song
    if (musicToggle && youtubeContainer) {
        loadYouTubeAPI();
    }

});
