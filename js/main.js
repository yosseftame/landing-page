// ============================================
// ProsperWealth - Main JavaScript File
// ============================================

/**
 * Smooth scroll for anchor links
 */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    // Skip empty anchors
    if (href === "#") return;
    
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

/**
 * Intersection Observer for scroll animations
 */
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animate-fade-in");
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all sections for animation
document.querySelectorAll("section").forEach((section) => {
  observer.observe(section);
});

/**
 * Mobile Navigation Menu Handler (if needed in future)
 */
const initMobileMenu = () => {
  const menuButtons = document.querySelectorAll("[data-menu-toggle]");
  menuButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const menu = document.querySelector("[data-menu]");
      if (menu) {
        menu.classList.toggle("hidden");
      }
    });
  });
};

/**
 * Close mobile menu when link is clicked
 */
const closeMobileMenuOnNavigation = () => {
  document.querySelectorAll("a:not([href^='#'])").forEach((link) => {
    link.addEventListener("click", () => {
      const menu = document.querySelector("[data-menu]");
      if (menu) {
        menu.classList.add("hidden");
      }
    });
  });
};

/**
 * Initialize all features on page load
 */
document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  closeMobileMenuOnNavigation();
  console.log("✓ ProsperWealth initialized successfully");
});
