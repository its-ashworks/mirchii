/* =========================================
   MIRCHI — HOMEPAGE JAVASCRIPT
========================================= */

"use strict";


/* =========================================
   GLOBAL SETTINGS
========================================= */

const desktopScreen = window.matchMedia(
    "(min-width: 1024px)"
);

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

const restaurantTimeZone = "Asia/Kolkata";

const whatsappNumber = "918340716685";

const restaurantLocation =
    "https://www.google.com/maps?q=25.7167582,85.1393996";


/* =========================================
   HAMBURGER NAVIGATION
========================================= */

const hamburger = document.getElementById("hamburger");
const dropdownMenu = document.getElementById("dropdown-menu");

if (hamburger && dropdownMenu) {

    function setMenuState(isOpen) {

        hamburger.classList.toggle("active", isOpen);
        dropdownMenu.classList.toggle("show", isOpen);

        hamburger.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        hamburger.setAttribute(
            "aria-label",
            isOpen
                ? "Close navigation menu"
                : "Open navigation menu"
        );

    }

    hamburger.addEventListener("click", () => {

        const isOpen =
            dropdownMenu.classList.contains("show");

        setMenuState(!isOpen);

    });

    // Close after selecting a navigation link

    dropdownMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            setMenuState(false);

        });

    });

    // Close when clicking outside the menu

    document.addEventListener("click", event => {

        if (
            !hamburger.contains(event.target) &&
            !dropdownMenu.contains(event.target)
        ) {

            setMenuState(false);

        }

    });

    // Close using the Escape key

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            dropdownMenu.classList.contains("show")
        ) {

            setMenuState(false);
            hamburger.focus();

        }

    });

}


/* =========================================
   RESTAURANT OPEN / CLOSED STATUS
========================================= */

const restaurantStatus =
    document.getElementById("restaurant-status");

const statusText =
    document.getElementById("status-text");

const openingTimeText =
    document.getElementById("opening-time");


const restaurantClock = new Intl.DateTimeFormat("en-GB", {

    timeZone: restaurantTimeZone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"

});


function updateRestaurantStatus() {

    if (
        !restaurantStatus ||
        !statusText ||
        !openingTimeText
    ) return;

    // Always use Indian Standard Time

    const parts = restaurantClock.formatToParts(
        new Date()
    );

    const hours = Number(
        parts.find(part => part.type === "hour").value
    );

    const minutes = Number(
        parts.find(part => part.type === "minute").value
    );

    const currentMinutes = hours * 60 + minutes;

    const openingTime = 13 * 60;
    const closingTime = 23 * 60;

    const isOpen =
        currentMinutes >= openingTime &&
        currentMinutes < closingTime;

    statusText.textContent =
        isOpen ? "OPEN NOW" : "CLOSED";

    openingTimeText.textContent = isOpen
        ? "· CLOSES AT 11:00 PM"
        : "· OPENS AT 1:00 PM";

    restaurantStatus.classList.toggle(
        "closed",
        !isOpen
    );

}

updateRestaurantStatus();

setInterval(updateRestaurantStatus, 60000);

/* =========================================
   HEADER SCROLL BEHAVIOUR
========================================= */

const header = document.querySelector(".header");
const hero = document.querySelector(".hero");

if (header && hero) {

    let scrollPoint = 0;
    let previousScrollState = null;
    let navigationFrame = null;

    function updateNavigation() {

        const isScrolled = window.scrollY > scrollPoint;

        if (isScrolled === previousScrollState) return;

        previousScrollState = isScrolled;

        document.body.classList.toggle(
            "scrolled",
            isScrolled
        );

        if (
            isScrolled &&
            hamburger &&
            dropdownMenu &&
            dropdownMenu.classList.contains("show")
        ) {

            hamburger.classList.remove("active");
            dropdownMenu.classList.remove("show");

            hamburger.setAttribute(
                "aria-expanded",
                "false"
            );

            hamburger.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        }

    }

    function scheduleNavigationUpdate() {

        if (navigationFrame !== null) return;

        navigationFrame = requestAnimationFrame(() => {

            navigationFrame = null;

            updateNavigation();

        });

    }

    window.addEventListener(
        "scroll",
        scheduleNavigationUpdate,
        { passive: true }
    );

    const heroObserver = new ResizeObserver(entries => {

        const entry = entries[0];

        scrollPoint = entry.borderBoxSize
            ? entry.borderBoxSize[0].blockSize / 2
            : hero.offsetHeight / 2;

        scheduleNavigationUpdate();

    });

    heroObserver.observe(hero);

}

/* =========================================
   FOODS & FLAVOURS INFINITE SLIDER
========================================= */

(() => {

    const foodTrack =
        document.getElementById("food-track");

    const foodSlider =
        document.querySelector(".food-slider");

    const foodIndicators =
        document.querySelectorAll(
            "#food-indicators button"
        );

    if (!foodTrack || !foodSlider) return;

    const originalSlides = Array.from(
        foodTrack.querySelectorAll(".food-slide")
    );

    const totalFoods = originalSlides.length;

    if (!totalFoods) return;


    /* CREATE INFINITE LOOP CLONES */

    const firstClone =
        originalSlides[0].cloneNode(true);

    const lastClone =
        originalSlides[totalFoods - 1].cloneNode(true);

    firstClone.setAttribute("aria-hidden", "true");
    lastClone.setAttribute("aria-hidden", "true");

    firstClone.classList.add("food-clone");
    lastClone.classList.add("food-clone");

    // Prevent cloned links from receiving keyboard focus

    [firstClone, lastClone].forEach(clone => {

        clone.querySelectorAll(
            "a, button, input, select, textarea, [tabindex]"
        ).forEach(element => {

            element.setAttribute("tabindex", "-1");

        });

    });

    foodTrack.appendChild(firstClone);

    foodTrack.insertBefore(
        lastClone,
        foodTrack.firstChild
    );


    /* SLIDER STATE */

    let currentFood = 1;

    let foodAutoSlide = null;
    let foodTransitionTimer = null;

    let isFoodMoving = false;
    let isTouching = false;

    let touchStartX = 0;
    let touchStartY = 0;


    /* UPDATE INDICATOR DOTS */

    function updateIndicators() {

        const realIndex =
            ((currentFood - 1) % totalFoods + totalFoods)
            % totalFoods;

        foodIndicators.forEach((indicator, index) => {

            const isActive = index === realIndex;

            indicator.classList.toggle(
                "active",
                isActive
            );

            indicator.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });

    }


    /* POSITION SLIDER WITHOUT ANIMATION */

    function positionSlider() {

        foodTrack.style.transition = "none";

        foodTrack.style.transform = desktopScreen.matches
            ? "none"
            : `translateX(-${currentFood * 100}%)`;

    }


    /* FINISH AND RESET TRANSITION */

    function finishFoodTransition() {

        clearTimeout(foodTransitionTimer);

        foodTransitionTimer = null;

        // Seamlessly return from cloned slides

        if (currentFood >= totalFoods + 1) {

            currentFood = 1;

        } else if (currentFood <= 0) {

            currentFood = totalFoods;

        }

        positionSlider();

        // Apply the reset before the next transition

        void foodTrack.offsetWidth;

        isFoodMoving = false;

        updateIndicators();

    }


    /* MOVE TO A FOOD CATEGORY */

    function moveFood(index) {

        if (desktopScreen.matches) return;

        if (isFoodMoving) return;

        if (index < 0 || index > totalFoods + 1) return;

        if (index === currentFood) return;

        currentFood = index;

        // Respect reduced-motion preferences

        if (reducedMotion.matches) {

            finishFoodTransition();
            return;

        }

        isFoodMoving = true;

        foodTrack.style.transition =
            "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)";

        foodTrack.style.transform =
            `translateX(-${currentFood * 100}%)`;

        updateIndicators();

        // Backup if transitionend fails to fire

        clearTimeout(foodTransitionTimer);

        foodTransitionTimer = setTimeout(
            finishFoodTransition,
            750
        );

    }


    /* COMPLETE SMOOTH TRANSITIONS */

    foodTrack.addEventListener(
        "transitionend",
        event => {

            if (event.target !== foodTrack) return;

            if (event.propertyName !== "transform") return;

            if (!isFoodMoving) return;

            finishFoodTransition();

        }
    );


    /* AUTOMATIC SLIDESHOW */

    function stopFoodAutoSlide() {

        clearInterval(foodAutoSlide);

        foodAutoSlide = null;

    }

    function startFoodAutoSlide() {

        stopFoodAutoSlide();

        if (
            desktopScreen.matches ||
            reducedMotion.matches ||
            document.hidden ||
            isTouching ||
            totalFoods < 2
        ) return;

        foodAutoSlide = setInterval(() => {

            moveFood(currentFood + 1);

        }, 2500);

    }


    /* INDICATOR BUTTONS */

    foodIndicators.forEach((indicator, index) => {

        indicator.addEventListener("click", () => {

            moveFood(index + 1);

            startFoodAutoSlide();

        });

    });


    /* MOBILE SWIPE FUNCTIONALITY */

    foodSlider.addEventListener(
        "touchstart",
        event => {

            if (desktopScreen.matches) return;

            isTouching = true;

            stopFoodAutoSlide();

            touchStartX =
                event.touches[0].clientX;

            touchStartY =
                event.touches[0].clientY;

        },
        { passive: true }
    );


    foodSlider.addEventListener(
        "touchend",
        event => {

            if (!isTouching) return;

            isTouching = false;

            if (desktopScreen.matches) return;

            const differenceX =
                event.changedTouches[0].clientX -
                touchStartX;

            const differenceY =
                event.changedTouches[0].clientY -
                touchStartY;

            // Only respond to horizontal swipes

            if (
                Math.abs(differenceX) > 45 &&
                Math.abs(differenceX) >
                Math.abs(differenceY)
            ) {

                if (differenceX < 0) {

                    moveFood(currentFood + 1);

                } else {

                    moveFood(currentFood - 1);

                }

            }

            startFoodAutoSlide();

        },
        { passive: true }
    );


    foodSlider.addEventListener("touchcancel", () => {

        isTouching = false;

        startFoodAutoSlide();

    });


    /* RESPONSIVE SLIDER BEHAVIOUR */

    function updateSliderMode() {

        stopFoodAutoSlide();

        isTouching = false;

        finishFoodTransition();

        startFoodAutoSlide();

    }

    // Disable autoplay on laptop and desktop

    desktopScreen.addEventListener(
        "change",
        updateSliderMode
    );

    reducedMotion.addEventListener(
        "change",
        updateSliderMode
    );


    /* HANDLE BROWSER TAB SWITCHING */

    document.addEventListener(
        "visibilitychange",
        updateSliderMode
    );


    /* INITIALISE SLIDER */

    updateSliderMode();

})();


/* =========================================
   CELEBRATE WITH MIRCHI FORM
========================================= */

(() => {

    const celebrateForm =
        document.getElementById("celebrate-form");

    if (!celebrateForm) return;

    const nameInput =
        document.getElementById("customer-name");

    const mobileInput =
        document.getElementById("customer-mobile");

    const occasionSelect =
        document.getElementById("occasion");

    const otherOccasionGroup =
        document.getElementById("other-occasion-group");

    const otherOccasionInput =
        document.getElementById("other-occasion");

    const celebrationDate =
        document.getElementById("celebration-date");

    const guestInput =
        document.getElementById("guest-count");

    const dietaryInput =
        document.getElementById("dietary");

    const addressInput =
        document.getElementById("customer-address");

    if (
        !nameInput ||
        !mobileInput ||
        !occasionSelect ||
        !otherOccasionGroup ||
        !otherOccasionInput ||
        !celebrationDate ||
        !guestInput ||
        !dietaryInput ||
        !addressInput
    ) return;


    /* SET MINIMUM CELEBRATION DATE */

    function setMinimumDate() {

        const dateParts = new Intl.DateTimeFormat(
            "en-GB",
            {

                timeZone: restaurantTimeZone,
                year: "numeric",
                month: "2-digit",
                day: "2-digit"

            }
        ).formatToParts(new Date());

        const year = dateParts.find(
            part => part.type === "year"
        ).value;

        const month = dateParts.find(
            part => part.type === "month"
        ).value;

        const day = dateParts.find(
            part => part.type === "day"
        ).value;

        celebrationDate.min =
            `${year}-${month}-${day}`;

    }

    setMinimumDate();

    celebrationDate.addEventListener(
        "focus",
        setMinimumDate
    );


    /* CUSTOM OCCASION FIELD */

    function updateOccasionField() {

        const isOther =
            occasionSelect.value === "Others";

        otherOccasionGroup.hidden = !isOther;

        otherOccasionInput.required = isOther;

        otherOccasionInput.disabled = !isOther;

        otherOccasionInput.setCustomValidity("");

        if (!isOther) {

            otherOccasionInput.value = "";

        }

    }

    occasionSelect.addEventListener(
        "change",
        updateOccasionField
    );

    updateOccasionField();


    /* CLEAR VALIDATION ERRORS WHILE TYPING */

    [
        nameInput,
        mobileInput,
        otherOccasionInput,
        celebrationDate,
        guestInput
    ].forEach(input => {

        input.addEventListener("input", () => {

            input.setCustomValidity("");

        });

    });


    /* VALIDATION HELPER */

    function showValidationError(input, message) {

        input.setCustomValidity(message);

        input.reportValidity();

        input.focus();

    }


    /* WHATSAPP FORM SUBMISSION */

    celebrateForm.addEventListener("submit", event => {

        event.preventDefault();

        setMinimumDate();

        const name = nameInput.value.trim();

        const mobile = mobileInput.value.trim();

        const occasion = occasionSelect.value;

        const customOccasion =
            otherOccasionInput.value.trim();

        const date = celebrationDate.value;

        const guests = Number(guestInput.value);

        const dietary = dietaryInput.value;

        const address = addressInput.value.trim();


        /* VALIDATE CUSTOMER NAME */

        if (!name) {

            showValidationError(
                nameInput,
                "Please enter your name."
            );

            return;

        }


        /* VALIDATE MOBILE NUMBER */

        if (!/^[0-9]{10}$/.test(mobile)) {

            showValidationError(
                mobileInput,
                "Please enter a valid 10-digit mobile number."
            );

            return;

        }


        /* VALIDATE CUSTOM OCCASION */

        if (occasion === "Others" && !customOccasion) {

            showValidationError(
                otherOccasionInput,
                "Please enter your occasion."
            );

            return;

        }


        /* VALIDATE CELEBRATION DATE */

        if (!date || date < celebrationDate.min) {

            showValidationError(
                celebrationDate,
                "Please select today or a future date."
            );

            return;

        }


        /* VALIDATE NUMBER OF GUESTS */

        if (!Number.isInteger(guests) || guests < 1) {

            showValidationError(
                guestInput,
                "Please enter a valid number of guests."
            );

            return;

        }


        /* CHECK REMAINING HTML VALIDATION */

        if (!celebrateForm.reportValidity()) return;


        /* PREPARE OCCASION AND DATE */

        const finalOccasion =
            occasion === "Others"
                ? customOccasion
                : occasion;

        const formattedDate = new Date(
            date + "T00:00:00+05:30"
        ).toLocaleDateString("en-IN", {

            timeZone: restaurantTimeZone,
            day: "numeric",
            month: "long",
            year: "numeric"

        });


        /* BUILD WHATSAPP MESSAGE */

        const messageLines = [

            "Hello Mirchi!",
            "",
            "I'd like to enquire about celebrating at your restaurant.",
            "",
            "*CELEBRATION DETAILS*",
            "",
            `Name: ${name}`,
            `Mobile Number: ${mobile}`,
            `Occasion: ${finalOccasion}`,
            `Preferred Date: ${formattedDate}`,
            `Number of Guests: ${guests}`

        ];

        // Include optional details only when provided

        if (dietary) {

            messageLines.push(
                `Dietary Preference: ${dietary}`
            );

        }

        if (address) {

            messageLines.push(
                `Address: ${address}`
            );

        }

        messageLines.push(

            "",
            "Please get in touch with me regarding the arrangements.",
            "",
            "Thank you!"

        );

        const message = messageLines.join("\n");

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;


        /* OPEN WHATSAPP */

        window.open(
            whatsappURL,
            "_blank",
            "noopener,noreferrer"
        );

    });

})();


/* =========================================
   SCROLL TO CELEBRATE SECTION
========================================= */

const celebrateScrollButton = document.querySelector(
    '.hero-button[href="#celebrate"]'
);

const celebrateSection =
    document.getElementById("celebrate");

if (celebrateScrollButton && celebrateSection) {

    celebrateScrollButton.addEventListener(
        "click",
        event => {

            event.preventDefault();

            celebrateSection.scrollIntoView({

                behavior: reducedMotion.matches
                    ? "instant"
                    : "smooth",

                block: "start"

            });

        }
    );

}


/* =========================================
   FAQ ACCORDION
========================================= */

const faqItems =
    document.querySelectorAll(".faq-item");


function closeAllFAQs() {

    faqItems.forEach(item => {

        item.classList.remove("active");

        const question =
            item.querySelector(".faq-question");

        if (question) {

            question.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });

}


faqItems.forEach(item => {

    const question =
        item.querySelector(".faq-question");

    if (!question) return;

    question.setAttribute(
        "aria-expanded",
        String(item.classList.contains("active"))
    );

    question.addEventListener("click", () => {

        const isOpen =
            item.classList.contains("active");

        closeAllFAQs();

        // Only one question remains open at a time

        if (!isOpen) {

            item.classList.add("active");

            question.setAttribute(
                "aria-expanded",
                "true"
            );

        }

    });

});


/* =========================================
   FAQ SHOW MORE AND SHOW LESS
========================================= */

const faqMoreSection =
    document.getElementById("faq-more");

const faqMoreButton =
    document.getElementById("faq-more-button");

const faqLessButton =
    document.getElementById("faq-less-button");

const faqContactSection =
    document.getElementById("faq-contact");


if (
    faqMoreSection &&
    faqMoreButton &&
    faqLessButton &&
    faqContactSection
) {

    function setFAQVisibility(showMore) {

        faqMoreSection.hidden = !showMore;

        faqContactSection.hidden = !showMore;

        faqMoreButton.hidden = showMore;

        faqMoreButton.setAttribute(
            "aria-expanded",
            String(showMore)
        );

    }

    // Show additional questions

    faqMoreButton.addEventListener("click", () => {

        setFAQVisibility(true);

        const firstQuestion =
            faqMoreSection.querySelector(".faq-question");

        if (firstQuestion) {

            firstQuestion.focus({
                preventScroll: true
            });

        }

    });

    // Hide additional questions

    faqLessButton.addEventListener("click", () => {

        closeAllFAQs();

        setFAQVisibility(false);

        faqMoreButton.focus({

            preventScroll: true

        });

    });

}


/* =========================================
   COPY RESTAURANT LOCATION
========================================= */

const copyLocationButton =
    document.getElementById("copy-location");

const copyLocationText =
    document.getElementById("copy-location-text");

let copyLocationTimer = null;


/* CLIPBOARD FALLBACK */

function fallbackCopyText(text) {

    const textarea = document.createElement("textarea");

    const previousFocus = document.activeElement;

    textarea.value = text;

    textarea.setAttribute("readonly", "");

    textarea.style.position = "fixed";

    textarea.style.top = "0";

    textarea.style.left = "0";

    textarea.style.opacity = "0";

    textarea.style.pointerEvents = "none";

    document.body.appendChild(textarea);

    textarea.focus();

    textarea.select();

    textarea.setSelectionRange(
        0,
        textarea.value.length
    );

    let successful = false;

    try {

        successful = document.execCommand("copy");

    } catch (error) {

        successful = false;

    } finally {

        textarea.remove();

        if (
            previousFocus &&
            typeof previousFocus.focus === "function"
        ) {

            previousFocus.focus({
                preventScroll: true
            });

        }

    }

    return successful;

}


/* COPY LOCATION BUTTON */

if (copyLocationButton && copyLocationText) {

    copyLocationButton.addEventListener(
        "click",
        async () => {

            clearTimeout(copyLocationTimer);

            copyLocationButton.disabled = true;

            copyLocationButton.classList.remove("copied");

            let copied = false;

            // Try the modern clipboard API first

            if (
                navigator.clipboard &&
                window.isSecureContext
            ) {

                try {

                    await navigator.clipboard.writeText(
                        restaurantLocation
                    );

                    copied = true;

                } catch (error) {

                    copied = fallbackCopyText(
                        restaurantLocation
                    );

                }

            } else {

                // Compatibility with local HTML files

                copied = fallbackCopyText(
                    restaurantLocation
                );

            }

            copyLocationText.textContent = copied
                ? "Copied!"
                : "Copy failed";

            copyLocationButton.classList.toggle(
                "copied",
                copied
            );

            copyLocationButton.disabled = false;

            // Restore original button appearance

            copyLocationTimer = setTimeout(() => {

                copyLocationText.textContent =
                    "Copy Location";

                copyLocationButton.classList.remove(
                    "copied"
                );

            }, 2000);

        }
    );

}


/* =========================================
   FOOTER ORNAMENT SCROLL ANIMATION
========================================= */

(() => {

    const ornaments = document.querySelectorAll(
        ".footer-ornament"
    );

    const decoration = document.querySelector(
        ".footer-decoration"
    );

    if (!ornaments.length || !decoration) return;


    /* ANIMATION STATE */

    let lastScrollPosition = window.scrollY;

    let scrollForce = 0;

    let animationFrame = null;


    /* INDIVIDUAL ORNAMENT MOVEMENT */

    const ornamentStates = Array.from(

        ornaments,

        (_, index) => ({

            angle: 0,

            velocity: 0,

            spring: 0.035 + index * 0.003,

            damping: 0.92,

            strength: 0.85 + index * 0.04

        })

    );


    /* RESET ORNAMENTS */

    function resetOrnaments() {

        if (animationFrame !== null) {

            cancelAnimationFrame(animationFrame);

        }

        ornaments.forEach((ornament, index) => {

            ornament.style.transform = "";

            ornamentStates[index].angle = 0;

            ornamentStates[index].velocity = 0;

        });

        scrollForce = 0;

        animationFrame = null;

    }


    /* CHECK FOOTER VISIBILITY */

    function isDecorationVisible() {

        const position =
            decoration.getBoundingClientRect();

        return (

            position.top < window.innerHeight &&
            position.bottom > 0

        );

    }


    /* NATURAL PENDULUM MOVEMENT */

    function animateOrnaments() {

        if (
            reducedMotion.matches ||
            document.hidden ||
            !isDecorationVisible()
        ) {

            resetOrnaments();

            return;

        }

        scrollForce *= 0.88;

        let isMoving =
            Math.abs(scrollForce) > 0.05;

        ornaments.forEach((ornament, index) => {

            const state = ornamentStates[index];

            const targetAngle =
                scrollForce * state.strength;

            state.velocity +=
                (targetAngle - state.angle) *
                state.spring;

            state.velocity *= state.damping;

            state.angle += state.velocity;

            // Prevent excessive swinging

            state.angle = Math.max(

                -20,

                Math.min(20, state.angle)

            );

            ornament.style.transform =
                `rotate(${state.angle}deg)`;

            if (

                Math.abs(state.angle) > 0.05 ||

                Math.abs(state.velocity) > 0.05

            ) {

                isMoving = true;

            }

        });

        // Continue only while ornaments are moving

        if (isMoving) {

            animationFrame = requestAnimationFrame(
                animateOrnaments
            );

        } else {

            resetOrnaments();

        }

    }


    /* DETECT SCROLL MOVEMENT */

    window.addEventListener(

        "scroll",

        () => {

            const currentScrollPosition =
                window.scrollY;

            const scrollDifference =
                currentScrollPosition -
                lastScrollPosition;

            lastScrollPosition =
                currentScrollPosition;

            if (

                reducedMotion.matches ||

                document.hidden ||

                !isDecorationVisible()

            ) {

                if (animationFrame !== null) {

                    resetOrnaments();

                }

                return;

            }

            // Convert scrolling into swinging force

            scrollForce = Math.max(

                -20,

                Math.min(

                    20,

                    scrollForce +
                    scrollDifference * 0.35

                )

            );

            if (animationFrame === null) {

                animationFrame = requestAnimationFrame(
                    animateOrnaments
                );

            }

        },

        { passive: true }

    );


    /* HANDLE REDUCED MOTION */

    reducedMotion.addEventListener("change", () => {

        resetOrnaments();

        lastScrollPosition = window.scrollY;

    });


    /* PAUSE WHEN BROWSER TAB IS HIDDEN */

    document.addEventListener(
        "visibilitychange",
        () => {

            resetOrnaments();

            lastScrollPosition = window.scrollY;

        }
    );

})();


/* =========================================
   REFRESH RESTAURANT STATUS ON TAB RETURN
========================================= */

document.addEventListener(
    "visibilitychange",
    () => {

        if (!document.hidden) {

            updateRestaurantStatus();

        }

    }
);
/* FOOTER PIXEL MOSAIC */

(() => {
    const mosaic = document.getElementById("footer-pixels");

    if (!mosaic) return;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    canvas.setAttribute("aria-hidden", "true");
    mosaic.replaceChildren(canvas);

    const styles = getComputedStyle(mosaic);

    const colors = [
        styles.getPropertyValue("--burgundy").trim(),
        styles.getPropertyValue("--burgundy").trim(),
        styles.getPropertyValue("--crimson").trim(),
        styles.getPropertyValue("--crimson").trim(),
        styles.getPropertyValue("--bronze").trim(),
        styles.getPropertyValue("--sand").trim(),
        styles.getPropertyValue("--ivory").trim()
    ];

    let pixels = [];
    let width = 0;
    let height = 0;
    let pixelSize = 7;

    let animationFrame = null;
    let lastFrame = 0;
    let isVisible = false;

    function createPixels() {
        width = mosaic.clientWidth;
        height = mosaic.clientHeight;

        const desktop = desktopScreen.matches;
        const size = desktop ? 11 : 9;

        pixelSize = desktop ? 9 : 7;

        const dpr = Math.min(
            window.devicePixelRatio || 1,
            2
        );

        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const columns = Math.floor(width / size);
        const rows = Math.floor(height / size);

        pixels = [];

        for (let x = 0; x < columns; x++) {

            const columnHeight = Math.min(
                rows,
                Math.floor(
                    3 + Math.random() * 5 +
                    (Math.sin(x * 0.45) + 1) * 3
                )
            );

            for (let y = 0; y < columnHeight; y++) {

                if (y > 2 && Math.random() < 0.28) {
                    continue;
                }

                pixels.push({
                    x: x * size,
                    y: height - y * size - pixelSize,

                    color: colors[
                        Math.floor(Math.random() * colors.length)
                    ],

                    duration: 3000 + Math.random() * 5000,
                    delay: Math.random() * 8000
                });
            }
        }

        drawPixels(performance.now());
    }

    function drawPixels(time) {
        ctx.clearRect(0, 0, width, height);

        for (const pixel of pixels) {

            const phase =
                ((time + pixel.delay) / pixel.duration) *
                Math.PI;

            const glow =
                (1 - Math.cos(phase)) / 2;

            ctx.globalAlpha = reducedMotion.matches
                ? 0.6
                : 0.15 + glow * 0.7;

            ctx.fillStyle = pixel.color;

            ctx.fillRect(
                pixel.x,
                pixel.y,
                pixelSize,
                pixelSize
            );
        }

        ctx.globalAlpha = 1;
    }

    function animate(time) {

        if (
            !isVisible ||
            document.hidden ||
            reducedMotion.matches
        ) {
            animationFrame = null;
            return;
        }

        // Limit animation to approximately 30 FPS

        if (time - lastFrame >= 1000 / 30) {
            drawPixels(time);
            lastFrame = time;
        }

        animationFrame = requestAnimationFrame(animate);
    }

    function updateAnimation() {

        if (animationFrame !== null) {
            cancelAnimationFrame(animationFrame);
            animationFrame = null;
        }

        if (
            isVisible &&
            !document.hidden &&
            !reducedMotion.matches
        ) {
            lastFrame = 0;
            animationFrame = requestAnimationFrame(animate);
        } else {
            drawPixels(performance.now());
        }
    }

    const visibilityObserver = new IntersectionObserver(
        entries => {
            isVisible = entries[0].isIntersecting;
            updateAnimation();
        }
    );

    visibilityObserver.observe(mosaic);

    const resizeObserver = new ResizeObserver(() => {
        createPixels();
    });

    resizeObserver.observe(mosaic);

    document.addEventListener(
        "visibilitychange",
        updateAnimation
    );

    reducedMotion.addEventListener(
        "change",
        updateAnimation
    );

    createPixels();

})();

/* ========================================
   MIRCHI CONTACT RECEIPT
======================================== */

(function () {

    const machine = document.getElementById("receipt-machine");
    const feed = document.getElementById("receipt-feed");
    const paper = document.getElementById("receipt-paper");
    const hint = document.getElementById("receipt-hint");

    if (!machine || !feed || !paper || !hint) return;

    const paperEdge = machine.querySelector(".receipt-paper-edge");

    let printing = false;
    let printed = false;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


/* Print the receipt downwards */

machine.addEventListener("click", () => {

    if (printing || printed) return;

    printing = true;

    machine.classList.add("printing");

    hint.textContent = "PRINTING YOUR RECEIPT…";

    const paperHeight = paper.getBoundingClientRect().height;

    const duration = reducedMotion.matches ? 0 : 1600;

    let startTime;


    function printFrame(currentTime) {

        if (startTime === undefined) {
            startTime = currentTime;
        }

        const elapsed = currentTime - startTime;

        const progress = duration
            ? Math.min(elapsed / duration, 1)
            : 1;


        /* Realistic thermal printer feeding */

        const pulses = 24;

        const cycle = progress * pulses;

        const completedCycles = Math.floor(cycle);

        const currentCycle = cycle - completedCycles;

        const movement = currentCycle;

        const smoothMovement =
            movement * movement * (3 - 2 * movement);

        const feedProgress = Math.min(
            (completedCycles + smoothMovement) / pulses,
            1
        );


        /* Move paper downwards */

        const visibleHeight = paperHeight * feedProgress;

        feed.style.height = visibleHeight + "px";

        paper.style.transform =
            `translateY(${visibleHeight - paperHeight}px)`;


        /* Show paper inside the printing slot */

        if (paperEdge && visibleHeight > 5) {

            paperEdge.setAttribute("opacity", "1");

        }


        /* Continue printing */

        if (progress < 1) {

            requestAnimationFrame(printFrame);

        } else {

            printing = false;
            printed = true;

            feed.style.height = paperHeight + "px";

            paper.style.transform = "translateY(0)";

            machine.classList.remove("printing");

            machine.setAttribute("aria-expanded", "true");

            feed.removeAttribute("inert");

            hint.textContent =
                "A LITTLE SOMETHING, JUST FOR YOU";

        }

    }

    requestAnimationFrame(printFrame);

});    /* Keep receipt height correct after resizing */

    if ("ResizeObserver" in window) {

        const receiptObserver = new ResizeObserver(() => {

            if (printed) {

                feed.style.height =
                    paper.getBoundingClientRect().height + "px";

            }

        });

        receiptObserver.observe(paper);

    }


    /* Call selection panel */

    const callButton = document.getElementById("receipt-call");

    const callDialog = document.getElementById(
        "receipt-call-dialog"
    );

    const closeDialog = document.getElementById(
        "receipt-dialog-close"
    );

    callButton.addEventListener("click", () => {

        callDialog.showModal();

    });

    closeDialog.addEventListener("click", () => {

        callDialog.close();

    });

    callDialog.addEventListener("click", (event) => {

        if (event.target === callDialog) {

            callDialog.close();

        }

    });


    /* Save Mirchi as a phone contact */

    const saveButton = document.getElementById("receipt-save");

    saveButton.addEventListener("click", () => {

        const contact = [

            "BEGIN:VCARD",
            "VERSION:3.0",
            "N:Mirchi;;;;",
            "FN:Mirchi - Taste of Bihar",
            "ORG:Mirchi - Taste of Bihar",
            "TEL;TYPE=WORK,VOICE:+919931981948",
            "TEL;TYPE=WORK,VOICE:+918340716685",
            "URL:https://its-ashworks.github.io/mirchii/",
            "END:VCARD"

        ].join("\r\n") + "\r\n";

        const file = new Blob(
            [contact],
            { type: "text/vcard;charset=utf-8" }
        );

        const fileURL = URL.createObjectURL(file);

        const downloadLink = document.createElement("a");

        downloadLink.href = fileURL;

        downloadLink.download = "Mirchi-Contact.vcf";

        document.body.appendChild(downloadLink);

        downloadLink.click();

        downloadLink.remove();

        setTimeout(() => {

            URL.revokeObjectURL(fileURL);

        }, 1000);

    });

})();

/* GOOGLE MAPS - OPTIMIZED LAZY LOADING */

(function () {

    const map = document.querySelector(".visit-map iframe");

    if (!map || !map.dataset.src) return;

    function loadMap() {
        map.src = map.dataset.src;
        map.removeAttribute("data-src");
    }

    if (!("IntersectionObserver" in window)) {
        loadMap();
        return;
    }

    const mapObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                loadMap();
                mapObserver.disconnect();

            }

        });

    }, {
        rootMargin: "200px",
        threshold: 0
    });

    mapObserver.observe(map);

})();