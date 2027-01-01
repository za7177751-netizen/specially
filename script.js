document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       1. PASSWORD PROTECTION
    ========================================= */

    const passwordScreen = document.getElementById("passwordScreen");
    const passwordForm = document.getElementById("passwordForm");
    const websitePassword = document.getElementById("websitePassword");
    const passwordError = document.getElementById("passwordError");

    const correctPassword = "09072007";
    let websiteUnlocked = false;

    /* =========================================
       2. SCROLL REVEAL ANIMATIONS
    ========================================= */

    function startWebsiteAnimations() {

        const revealElements = document.querySelectorAll(
            ".section-heading, " +
            ".intro-card, " +
            ".timeline-item, " +
            ".friend-card, " +
            ".friends-ending, " +
            ".pain-content, " +
            ".malaika-header, " +
            ".malaika-message, " +
            ".dua-card, " +
            ".feeling-card, " +
            ".growth-card, " +
            ".final-letter, " +
            ".ending-content, " +
            ".new-year-content"
        );

        revealElements.forEach((element) => {
            element.classList.add("reveal");
        });

        if ("IntersectionObserver" in window) {

            const observer = new IntersectionObserver(
                (entries, currentObserver) => {

                    entries.forEach((entry) => {

                        if (entry.isIntersecting) {
                            entry.target.classList.add("active");
                            currentObserver.unobserve(entry.target);
                        }

                    });

                },
                {
                    threshold: 0.12,
                    rootMargin: "0px 0px -40px 0px"
                }
            );

            revealElements.forEach((element) => {
                observer.observe(element);
            });

        } else {

            revealElements.forEach((element) => {
                element.classList.add("active");
            });

        }
    }

    function unlockWebsite() {

        if (websiteUnlocked) return;

        websiteUnlocked = true;

        if (passwordError) {
            passwordError.textContent = "";
        }

        if (passwordScreen) {

            passwordScreen.classList.add("hidden");

            setTimeout(() => {
                passwordScreen.style.display = "none";
            }, 850);

        }

        document.body.style.overflow = "";

        startWebsiteAnimations();
    }

    if (passwordScreen && passwordForm && websitePassword) {

        passwordForm.addEventListener("submit", (event) => {

            event.preventDefault();

            const enteredPassword = websitePassword.value.trim();

            if (enteredPassword === correctPassword) {

                unlockWebsite();

            } else {

                if (passwordError) {
                    passwordError.textContent =
                        "Incorrect password. Try again ❤️";
                }

                websitePassword.value = "";
                websitePassword.focus();

            }

        });

    }

    /* =========================================
       3. NEW YEAR DATE AND MESSAGE
    ========================================= */

    const newYearTitle = document.getElementById("newYearTitle");
    const newYearMessage = document.getElementById("newYearMessage");
    const mainNewYearTitle = document.getElementById("mainNewYearTitle");
    const newYearDate = document.getElementById("newYearDate");

    const newYearTime = new Date(2027, 0, 1, 0, 0, 0);

    function updateNewYearMessage() {

        const isNewYear = new Date() >= newYearTime;

        if (isNewYear) {

            if (newYearTitle) {
                newYearTitle.textContent = "Happy New Year 2027! ❤️";
            }

            if (newYearMessage) {
                newYearMessage.textContent =
                    "A new year, new hopes and beautiful beginnings.";
            }

            if (mainNewYearTitle) {
                mainNewYearTitle.textContent = "Happy New Year 2027!";
            }

            if (newYearDate) {
                newYearDate.textContent = "A NEW CHAPTER BEGINS";
            }

        } else {

            if (newYearTitle) {
                newYearTitle.textContent = "Advance Happy New Year 2027! ❤️";
            }

            if (newYearMessage) {
                newYearMessage.textContent =
                    "Wishing you a beautiful year ahead.";
            }

            if (mainNewYearTitle) {
                mainNewYearTitle.textContent =
                    "Advance Happy New Year 2027!";
            }

            if (newYearDate) {
                newYearDate.textContent = "WELCOME 2027";
            }

        }
    }

    updateNewYearMessage();
    setInterval(updateNewYearMessage, 60000);

    /* =========================================
       4. FIREWORKS ANIMATION
    ========================================= */

    const fireworksContainer =
        document.getElementById("fireworksContainer");

    let fireworksInterval = null;

    function createFirework() {

        if (!fireworksContainer) return;

        const firework = document.createElement("span");

        firework.classList.add("firework");

        const randomLeft = Math.random() * 90 + 5;
        const randomTop = Math.random() * 75 + 10;

        firework.style.left = randomLeft + "%";
        firework.style.top = randomTop + "%";

        const colors = [
            "#ff5c9a",
            "#ff9cbe",
            "#ffffff",
            "#ffd4e3"
        ];

        const randomColor =
            colors[Math.floor(Math.random() * colors.length)];

        firework.style.background = randomColor;

        firework.style.boxShadow =
            `0 0 8px ${randomColor}, 0 0 20px ${randomColor}`;

        fireworksContainer.appendChild(firework);

        setTimeout(() => {
            firework.remove();
        }, 1600);

    }

    function startFireworks() {

        if (!fireworksContainer || fireworksInterval) return;

        for (let i = 0; i < 8; i++) {
            setTimeout(createFirework, i * 180);
        }

        fireworksInterval = setInterval(() => {

            for (let i = 0; i < 3; i++) {
                setTimeout(createFirework, i * 150);
            }

        }, 1800);

    }

    function stopFireworks() {

        if (fireworksInterval) {
            clearInterval(fireworksInterval);
            fireworksInterval = null;
        }

    }

    /* =========================================
       5. LIVE NEW YEAR COUNTDOWN
    ========================================= */

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    const countdownHeading =
        document.querySelector(".countdown-heading");

    function updateCountdown() {

        const now = new Date();
        const difference = newYearTime - now;

        if (difference <= 0) {

            if (daysElement) daysElement.textContent = "00";
            if (hoursElement) hoursElement.textContent = "00";
            if (minutesElement) minutesElement.textContent = "00";
            if (secondsElement) secondsElement.textContent = "00";

            if (countdownHeading) {
                countdownHeading.textContent =
                    "2027 HAS ARRIVED! ❤️";
            }

            startFireworks();

            return;
        }

        const days = Math.floor(
            difference / (1000 * 60 * 60 * 24)
        );

        const hours = Math.floor(
            (difference / (1000 * 60 * 60)) % 24
        );

        const minutes = Math.floor(
            (difference / (1000 * 60)) % 60
        );

        const seconds = Math.floor(
            (difference / 1000) % 60
        );

        if (daysElement) {
            daysElement.textContent = String(days).padStart(2, "0");
        }

        if (hoursElement) {
            hoursElement.textContent = String(hours).padStart(2, "0");
        }

        if (minutesElement) {
            minutesElement.textContent = String(minutes).padStart(2, "0");
        }

        if (secondsElement) {
            secondsElement.textContent = String(seconds).padStart(2, "0");
        }

    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

    /* =========================================
       6. NEW YEAR SECTION FIREWORKS
    ========================================= */

    const newYearSection = document.getElementById("newYear");

    if (newYearSection && "IntersectionObserver" in window) {

        const fireworksObserver = new IntersectionObserver(
            (entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {
                        startFireworks();
                    } else {
                        stopFireworks();
                    }

                });

            },
            {
                threshold: 0.2
            }
        );

        fireworksObserver.observe(newYearSection);

    }

    /* =========================================
       7. MOBILE NAVIGATION
    ========================================= */

    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    if (menuBtn && navLinks) {

        menuBtn.addEventListener("click", () => {

            navLinks.classList.toggle("active");

            const isOpen = navLinks.classList.contains("active");

            menuBtn.setAttribute("aria-expanded", String(isOpen));

        });

        navLinks.querySelectorAll("a").forEach((link) => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("active");
                menuBtn.setAttribute("aria-expanded", "false");

            });

        });

        document.addEventListener("click", (event) => {

            const clickedInsideMenu =
                navLinks.contains(event.target);

            const clickedMenuButton =
                menuBtn.contains(event.target);

            if (!clickedInsideMenu && !clickedMenuButton) {

                navLinks.classList.remove("active");
                menuBtn.setAttribute("aria-expanded", "false");

            }

        });

    }

    /* =========================================
       8. NAVBAR SCROLL EFFECT
    ========================================= */

    const navbar = document.querySelector(".navbar");

    if (navbar) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 50) {

                navbar.style.background = "rgba(8, 6, 8, 0.98)";

                navbar.style.boxShadow =
                    "0 5px 25px rgba(0, 0, 0, 0.25)";

            } else {

                navbar.style.background = "rgba(8, 6, 8, 0.95)";
                navbar.style.boxShadow = "none";

            }

        });

    }

    /* =========================================
       9. SMOOTH NAVIGATION
    ========================================= */

    document.querySelectorAll('a[href^="#"]').forEach((link) => {

        link.addEventListener("click", (event) => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const targetElement =
                document.getElementById(targetId.slice(1));

            if (targetElement) {

                event.preventDefault();

                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });

    /* =========================================
       10. PASSWORD INPUT ERROR CLEARING
    ========================================= */

    if (websitePassword) {

        websitePassword.addEventListener("input", () => {

            if (passwordError) {
                passwordError.textContent = "";
            }

        });

    }

    /* =========================================
       11. BACKGROUND MUSIC PLAYER
    ========================================= */

    const music = document.getElementById("backgroundMusic");
    const musicToggle = document.getElementById("musicToggle");
    const musicIcon = document.getElementById("musicIcon");
    const musicText = document.getElementById("musicText");

    if (music && musicToggle && musicIcon && musicText) {

        musicToggle.addEventListener("click", async () => {

            if (music.paused) {

                try {

                    await music.play();

                } catch (error) {

                    musicText.textContent = "Music Not Available";

                    console.error("Audio Error:", error);

                }

            } else {

                music.pause();

            }

        });

        music.addEventListener("play", () => {

            musicIcon.textContent = "♫";
            musicText.textContent = "Pause Music";
            musicToggle.classList.add("playing");

        });

        music.addEventListener("pause", () => {

            musicIcon.textContent = "♫";
            musicText.textContent = "Play Music";
            musicToggle.classList.remove("playing");

        });

        music.addEventListener("ended", () => {

            musicIcon.textContent = "♫";
            musicText.textContent = "Play Music";
            musicToggle.classList.remove("playing");

        });

        music.addEventListener("error", () => {

            musicText.textContent = "Music Not Available";

        });

    }

    /* =========================================
       12. INITIAL WEBSITE STATE
    ========================================= */

    if (passwordScreen && !passwordScreen.classList.contains("hidden")) {

        document.body.style.overflow = "hidden";

        if (websitePassword) {
            websitePassword.focus();
        }

    } else {

        unlockWebsite();

    }

    console.log("Website Loaded Successfully ❤️");

});
