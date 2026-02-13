// 1. Theme Logic
const themeToggle = document.getElementById("themeToggle");
const html = document.documentElement;
const body = document.body;
const currentTheme = localStorage.getItem("theme") || "light";

if (currentTheme === "dark") {
  html.classList.add("dark");
} else {
  html.classList.remove("dark");
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    html.classList.toggle("dark");
    localStorage.setItem(
      "theme",
      html.classList.contains("dark") ? "dark" : "light",
    );
  });
}

// 2. Navigation & Section Switcher
const sections = {
  home: document.getElementById("home"),
  contact: document.getElementById("contact"),
  about: document.getElementById("about"),
  projects: document.getElementById("projects"),
  skills: document.getElementById("skills"),
};

const navButtons = document.querySelectorAll(".nav-link");

function showSection(sectionName) {
  const currentSection = Object.values(sections).find(
    (s) => !s.classList.contains("hidden"),
  );
  const targetSection = sections[sectionName];

  if (currentSection === targetSection || !targetSection) return;

  if (currentSection) {
    currentSection.classList.add("opacity-0");
    setTimeout(() => {
      currentSection.classList.add("hidden");
      targetSection.classList.remove("hidden");
      setTimeout(() => targetSection.classList.remove("opacity-0"), 50);
    }, 300);
  }
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const section = btn.getAttribute("data-section");
    showSection(section);
    if (window.innerWidth < 768) toggleMenu(false); // Close menu on click for mobile
  });
});

// 3. Mobile Menu Logic (Sticky Arrow/Button)
const mobileBtn = document.getElementById("mobileMenuBtn");
const mobileIcon = document.getElementById("mobileMenuIcon");
const navContent = document.getElementById("navContent");
let isMenuOpen = false;

function toggleMenu(forceClose = null) {
  isMenuOpen = forceClose !== null ? forceClose : !isMenuOpen;

  if (isMenuOpen) {
    navContent.classList.remove(
      "opacity-0",
      "translate-y-10",
      "pointer-events-none",
      "invisible",
    );
    mobileIcon.classList.replace("fa-bars", "fa-xmark");
    mobileBtn.classList.add("rotate-90");
  } else {
    navContent.classList.add(
      "opacity-0",
      "translate-y-10",
      "pointer-events-none",
      "invisible",
    );
    mobileIcon.classList.replace("fa-xmark", "fa-bars");
    mobileBtn.classList.remove("rotate-90");
  }
}

mobileBtn.addEventListener("click", () => toggleMenu());
