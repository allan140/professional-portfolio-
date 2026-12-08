document.addEventListener("DOMContentLoaded", function () {
  // 1. Mobile navigation menu
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector("nav ul");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function () {
      navMenu.classList.toggle("active");

      const icon = menuToggle.querySelector("i");

      if (icon) {
        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-times");
      }
    });

    // Close menu when a navigation link is clicked
    document.querySelectorAll("nav a").forEach((link) => {
      link.addEventListener("click", function () {
        navMenu.classList.remove("active");

        const icon = menuToggle.querySelector("i");

        if (icon) {
          icon.classList.remove("fa-times");
          icon.classList.add("fa-bars");
        }
      });
    });
  }

  // 2. Typewriter animation
  const texts = [
    "Networking Administrator",
    "Customer Support",
    "Graphic & Web Design",
  ];

  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingDelay = 100;

  const typingElement = document.querySelector(".typing-text");

  function type() {
    if (!typingElement) return;

    const currentText = texts[textIndex];

    if (isDeleting) {
      typingElement.textContent = currentText.substring(0, charIndex - 1);

      charIndex--;
      typingDelay = 50;
    } else {
      typingElement.textContent = currentText.substring(0, charIndex + 1);

      charIndex++;
      typingDelay = 100;
    }

    if (!isDeleting && charIndex === currentText.length) {
      isDeleting = true;
      typingDelay = 1400;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      typingDelay = 500;
    }

    setTimeout(type, typingDelay);
  }

  type();

  // 3. Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");

      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: "smooth",
        });
      }
    });
  });
});
