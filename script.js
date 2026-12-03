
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
