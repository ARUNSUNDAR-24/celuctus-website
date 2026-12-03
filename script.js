
/* ==========================================
   CELUCTUS — WEBSITE JAVASCRIPT
========================================== */

document.documentElement.classList.add("js-enabled");

document.addEventListener("DOMContentLoaded", function () {

    /* ======================================
       SCROLL REVEAL ANIMATION
    ====================================== */

    const revealElements = document.querySelectorAll(
        ".reveal, .service-card"
    );

    const revealObserver = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(function (element) {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });


    /* ======================================
       3D SERVICE CARD TILT EFFECT
    ====================================== */

    const cards = document.querySelectorAll(".service-card");

    cards.forEach(function (card) {

        card.addEventListener("mousemove", function (event) {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((centerY - y) / centerY) * 5;
            const rotateY = ((x - centerX) / centerX) * 5;

            card.style.setProperty("--tilt-x", rotateX + "deg");
            card.style.setProperty("--tilt-y", rotateY + "deg");

        });

        card.addEventListener("mouseleave", function () {

            card.style.setProperty("--tilt-x", "0deg");
            card.style.setProperty("--tilt-y", "0deg");

        });

    });


    /* ======================================
       SLIDESHOW
    ====================================== */

    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");

    const previousButton = document.querySelector(".slide-button.prev");
    const nextButton = document.querySelector(".slide-button.next");

    let slideIndex = 0;
    let autoSlide = null;

    function showSlide(index) {

        if (slides.length === 0) {
            return;
        }

        if (index >= slides.length) {
            slideIndex = 0;
        } else if (index < 0) {
            slideIndex = slides.length - 1;
        } else {
            slideIndex = index;
        }

        slides.forEach(function (slide, i) {
            slide.classList.toggle("active", i === slideIndex);
        });

        dots.forEach(function (dot, i) {
            dot.classList.toggle("active", i === slideIndex);
        });

    }

    function changeSlide(direction) {
        showSlide(slideIndex + direction);
        resetAutoSlide();
    }

    function startAutoSlide() {
        stopAutoSlide();

        autoSlide = setInterval(function () {
            showSlide(slideIndex + 1);
        }, 4000);
    }

    function stopAutoSlide() {
        if (autoSlide !== null) {
            clearInterval(autoSlide);
            autoSlide = null;
        }
    }

    function resetAutoSlide() {
        stopAutoSlide();
        startAutoSlide();
    }

    if (previousButton) {
        previousButton.addEventListener("click", function () {
            changeSlide(-1);
        });
    }

    if (nextButton) {
        nextButton.addEventListener("click", function () {
            changeSlide(1);
        });
    }

    dots.forEach(function (dot, index) {
        dot.addEventListener("click", function () {
            showSlide(index);
            resetAutoSlide();
        });
    });

    const slideshow = document.querySelector(".slideshow");

    if (slideshow) {
        slideshow.addEventListener("mouseenter", stopAutoSlide);
        slideshow.addEventListener("mouseleave", startAutoSlide);
    }

    showSlide(0);
    startAutoSlide();


    /* ======================================
       SMOOTH NAVIGATION
    ====================================== */

    const navigationLinks = document.querySelectorAll(
        ".nav-links a, .brand, .home-buttons a"
    );

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetID = link.getAttribute("href");

            if (targetID && targetID.startsWith("#")) {

                const target = document.querySelector(targetID);

                if (target) {
                    event.preventDefault();

                    target.scrollIntoView({
                        behavior: "smooth"
                    });
                }

            }

        });

    });


    /* ======================================
       BUTTON CLICK FEEDBACK
    ====================================== */

    const buttons = document.querySelectorAll(
        ".button, .service-cta"
    );

    buttons.forEach(function (button) {

        button.addEventListener("mousedown", function () {
            button.style.transform = "scale(0.97)";
        });

        button.addEventListener("mouseup", function () {
            button.style.transform = "";
        });

        button.addEventListener("mouseleave", function () {
            button.style.transform = "";
        });

    });

});
