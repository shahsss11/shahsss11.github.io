
const header = document.querySelector(".header");
const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll(".navigation a");
const scrollTopButton = document.querySelector("#scroll-top");
const typingText = document.querySelector("#typing-text");
const menuToggle = document.querySelector("#menu-toggle");
const navigation = document.querySelector("#navigation");
const year = document.querySelector("#year");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (!reducedMotion && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.1
        }
    );

    sections.forEach((section) => {
        if (section.id !== "home") {
            section.classList.add("reveal");
            revealObserver.observe(section);
        }
    });
}

function handleScroll() {
    let currentSection = "home";
    const headerHeight = header.offsetHeight;

    sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= headerHeight + 50) {
            currentSection = section.id;
        }
    });

    const isPageBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5;

    if (isPageBottom && sections.length > 0) {
        currentSection = sections[sections.length - 1].id;
    }

    navLinks.forEach((link) => {
        const isActive =
            link.getAttribute("href") === `#${currentSection}`;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    });

    scrollTopButton.classList.toggle("show", window.scrollY > 400);
}

let scrollScheduled = false;

window.addEventListener("scroll", () => {
    if (!scrollScheduled) {
        window.requestAnimationFrame(() => {
            handleScroll();
            scrollScheduled = false;
        });

        scrollScheduled = true;
    }
}, { passive: true });

scrollTopButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "auto" : "smooth"
    });
});

const text = typingText.textContent.trim();
let index = 0;

function typeText() {
    typingText.textContent = text.slice(0, index);

    if (index < text.length) {
        index++;
        setTimeout(typeText, 65);
    }
}

if (!reducedMotion) {
    typeText();
}

function setMenuState(isOpen) {
    navigation.classList.toggle("open", isOpen);
    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Закрыть меню" : "Открыть меню"
    );
}

function closeMenu() {
    setMenuState(false);
}

menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.contains("open");

    setMenuState(!isOpen);
});

navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("click", (event) => {
    const isOpen = navigation.classList.contains("open");

    if (
        isOpen &&
        !navigation.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        closeMenu();
    }
});

document.addEventListener("keydown", (event) => {
    if (
        event.key === "Escape" &&
        navigation.classList.contains("open")
    ) {
        closeMenu();
        menuToggle.focus();
    }
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
        closeMenu();
    }

    handleScroll();
});

year.textContent = new Date().getFullYear();

handleScroll();
