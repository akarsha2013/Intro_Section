
// const menu = document.getElementById("mobile-ul");
// const close = document.getElementById("close");
// const openbar = document.getElementById("openbar");


// openbar.addEventListener("click",()=>{
//     openbar.classList.toggle("hidden");
//     close.classList.toggle("hidden");
//     menu.style.display ="block";
//     document.body.style.backgroundColor="var(--clr-Medium-Gray)";
// });

// close.addEventListener("click",()=>{
//     openbar.classList.toggle("hidden");
//     close.classList.toggle("hidden");
//     menu.style.display ="none";
//     document.body.style.backgroundColor="var(--clr-Almost-White)";
// });
 


// const features= document.getElementById("features");
// const company= document.getElementById("company");

// const featuresContent= document.getElementById("features-content");
// const companyContent= document.getElementById("company-content");

// features.addEventListener("click",()=>{
//     featuresContent.style.display = featuresContent.style.display === 'none' ? 'block' : 'none';
// });
// company.addEventListener("click",()=>{
//     companyContent.style.display = companyContent.style.display === 'none' ? 'block' : 'none';
// });


// =======================
// Select Elements
// =======================

// ============================
// Elements
// ============================

const openMenu = document.querySelector(".open-menu");
const closeMenu = document.querySelector(".close-menu");
const mobileMenu = document.querySelector(".mobile-ul");
const overlay = document.querySelector(".overlay");

// ============================
// Open Mobile Menu
// ============================

if (openMenu) {
  openMenu.addEventListener("click", () => {
    mobileMenu.classList.add("active");
    overlay.classList.add("active");

    openMenu.style.display = "none";
    closeMenu.classList.remove("hidden");
    closeMenu.classList.add("active");
  });
}

// ============================
// Close Mobile Menu
// ============================

function closeNavigation() {
  mobileMenu.classList.remove("active");
  overlay.classList.remove("active");

  closeMenu.classList.remove("active");
  closeMenu.classList.add("hidden");

  openMenu.style.display = "block";
}

if (closeMenu) {
  closeMenu.addEventListener("click", closeNavigation);
}

if (overlay) {
  overlay.addEventListener("click", closeNavigation);
}

// ============================
// Desktop Dropdown
// ============================

const desktopButtons = document.querySelectorAll(".nav .dropbtn");

desktopButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    e.preventDefault();

    const dropdown = button.nextElementSibling;

    document.querySelectorAll(".nav .dropdown-list").forEach((menu) => {
      if (menu !== dropdown) {
        menu.classList.remove("show");
      }
    });

    dropdown.classList.toggle("show");
  });
});

// ============================
// Mobile Dropdown
// ============================

const mobileButtons = document.querySelectorAll(".mobile-dropbtn");

mobileButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    e.preventDefault();

    const dropdown = button.nextElementSibling;

    document
      .querySelectorAll(".mobile-dropdown-content")
      .forEach((menu) => {
        if (menu !== dropdown) {
          menu.classList.remove("show");
        }
      });

    dropdown.classList.toggle("show");
  });
});

// ============================
// Close Dropdown Outside Click
// ============================

document.addEventListener("click", (e) => {
  if (!e.target.closest(".dropdown")) {
    document.querySelectorAll(".dropdown-list").forEach((menu) => {
      menu.classList.remove("show");
    });
  }
});

// ============================
// Window Resize
// ============================

window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    mobileMenu.classList.remove("active");
    overlay.classList.remove("active");

    closeMenu.classList.remove("active");
    closeMenu.classList.add("hidden");

    openMenu.style.display = "none";
  } else {
    openMenu.style.display = "block";
  }
});