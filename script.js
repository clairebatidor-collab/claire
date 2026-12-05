
// =====================================
// CLAIRE'S PORTFOLIO INTERACTIONS
// =====================================


// 01. MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


// 02. CLOSE MENU AFTER CLICKING A LINK

const navLinks = document.querySelectorAll("#nav-menu a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// 03. AUTOMATIC FOOTER YEAR

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// 04. SCROLL REVEAL ANIMATION

const animatedSections = document.querySelectorAll(
    ".section-heading, .about-layout, .timeline-item, " +
    ".leadership-card, .skill-card, .project-card, " +
    ".certificate-item, .gallery-item, .contact-inner"
);

animatedSections.forEach(function (element) {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver(
    function (entries, observer) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);

animatedSections.forEach(function (element) {
    observer.observe(element);
});


// 05. ACTIVE NAVIGATION LINK

const sections = document.querySelectorAll("main section[id]");

const navigationObserver = new IntersectionObserver(
    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                const currentId = entry.target.id;

                navLinks.forEach(function (link) {

                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === "#" + currentId
                    );

                });

            }

        });

    },
    {
        rootMargin: "-30% 0px -60% 0px"
    }
);

sections.forEach(function (section) {
    navigationObserver.observe(section);
});


// 06. IMAGE FALLBACK

document.querySelectorAll("img").forEach(function (image) {

    image.addEventListener("error", function () {

        console.warn(
            "Image could not be loaded:",
            image.getAttribute("src")
        );

    });

});
