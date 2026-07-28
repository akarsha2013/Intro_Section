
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

// ============================
// ELEMENTS
// ============================

const openMenu = document.querySelector(".open-menu");
const closeMenu = document.querySelector(".close-menu");
const mobileMenu = document.querySelector(".mobile-ul");
const overlay = document.querySelector(".overlay");

const desktopButtons = document.querySelectorAll(".nav .dropbtn");
const mobileButtons = document.querySelectorAll(".mobile-dropbtn");

// ============================
// OPEN MOBILE MENU
// ============================

if (openMenu && mobileMenu && overlay && closeMenu) {
  openMenu.addEventListener("click", () => {
    mobileMenu.classList.add("active");
    overlay.classList.add("active");

    openMenu.style.display = "none";
    closeMenu.classList.remove("hidden");
    closeMenu.classList.add("active");
  });
}

// ============================
// CLOSE MOBILE MENU
// ============================

function closeNavigation() {
  if (mobileMenu) {
    mobileMenu.classList.remove("active");
  }

  if (overlay) {
    overlay.classList.remove("active");
  }

  if (closeMenu) {
    closeMenu.classList.remove("active");
    closeMenu.classList.add("hidden");
  }

  if (openMenu) {
    openMenu.style.display = "block";
  }
}

if (closeMenu) {
  closeMenu.addEventListener("click", closeNavigation);
}

if (overlay) {
  overlay.addEventListener("click", closeNavigation);
}

// ============================
// DESKTOP DROPDOWN
// ============================

desktopButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    e.preventDefault();

    const parent = button.closest(".nav-link");
    const dropdown = parent.querySelector(".dropdown-list");

    // Close other dropdowns
    document.querySelectorAll(".nav-link").forEach((item) => {
      if (item !== parent) {
        item.classList.remove("link-open");

        const menu = item.querySelector(".dropdown-list");
        if (menu) {
          menu.classList.remove("show");
        }
      }
    });

    parent.classList.toggle("link-open");

    if (dropdown) {
      dropdown.classList.toggle("show");
    }
  });
});

// ============================
// MOBILE DROPDOWN
// ============================

mobileButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    e.preventDefault();

    const dropdown = button.nextElementSibling;

    document.querySelectorAll(".mobile-dropdown-content").forEach((menu) => {
      if (menu !== dropdown) {
        menu.classList.remove("show");
      }
    });

    if (dropdown) {
      dropdown.classList.toggle("show");
    }
  });
});

// ============================
// OUTSIDE CLICK
// ============================

document.addEventListener("click", (e) => {

  if (!e.target.closest(".dropdown")) {

    document.querySelectorAll(".dropdown-list").forEach((menu) => {
      menu.classList.remove("show");
    });

    document.querySelectorAll(".nav-link").forEach((item) => {
      item.classList.remove("link-open");
    });

  }

});

// ============================
// ESC KEY
// ============================

document.addEventListener("keydown", (e) => {

  if (e.key === "Escape") {

    closeNavigation();

    document.querySelectorAll(".dropdown-list").forEach((menu) => {
      menu.classList.remove("show");
    });

    document.querySelectorAll(".nav-link").forEach((item) => {
      item.classList.remove("link-open");
    });

  }

});

// ============================
// WINDOW RESIZE
// ============================

window.addEventListener("resize", () => {

  if (!mobileMenu || !overlay || !openMenu || !closeMenu) {
    return;
  }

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

// ============================
// INITIAL STATE
// ============================

closeNavigation();