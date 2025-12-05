// Select main navigation menu container
const navbarMenu = document.querySelector(".navbar .links");

// Select hamburger button (opens mobile menu)
const hamburgerBtn = document.querySelector(".hamburger-btn");

// Select close button inside the mobile menu
const hideMenuBtn = navbarMenu.querySelector(".close-btn");

// Select login button (opens popup form)
const showPopupBtn = document.querySelector(".login-btn");

// Select the popup container for login/signup
const formPopup = document.querySelector(".form-popup");

// Select close button inside popup
const hidePopupBtn = formPopup.querySelector(".close-btn");

// Select links that switch between Login and Signup forms
const signupLoginLink = formPopup.querySelectorAll(".bottom-link a");

// Open or close mobile navigation menu
hamburgerBtn.addEventListener("click", () => {
  navbarMenu.classList.toggle("show-menu");
});

// Hide mobile navigation menu
hideMenuBtn.addEventListener("click", () => hamburgerBtn.click());

// Show login/signup popup overlay
showPopupBtn.addEventListener("click", () => {
  document.body.classList.toggle("show-popup");
});

// Hide login/signup popup
hidePopupBtn.addEventListener("click", () => showPopupBtn.click());

// Toggle between Login and Signup form views
signupLoginLink.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    // Add "show-signup" when clicking Signup, remove it when clicking Login
    formPopup.classList[link.id === "signup-link" ? "add" : "remove"](
      "show-signup"
    );
  });
});
