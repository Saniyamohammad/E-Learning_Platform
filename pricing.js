document.addEventListener("DOMContentLoaded", () => {

  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
  }

  // Mobile Dropdown Toggle
  document.querySelectorAll(".dropdown").forEach(drop => {
    const link = drop.querySelector("a"); // only the parent link
    link.addEventListener("click", (e) => {
      e.preventDefault(); // prevent jump only on parent
      drop.classList.toggle("active");
    });
  });

});
