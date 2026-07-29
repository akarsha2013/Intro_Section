// const featuresMenu = document.getElementById("menu-title1");
// const companyMenu = document.getElementById("menu-title2");
// const dropdown1 = document.getElementById("dropdown-1");
// const dropdown2 = document.getElementById("dropdown-2");
// const dropdownMobile1 = document.getElementById("dropdown-1-mobile");
// const dropdownMobile2 = document.getElementById("dropdown-2-mobile");
// const featuresMenuMobile = document.getElementById("menu-title1-mobile");
// const companyMenuMobile = document.getElementById("menu-title2-mobile");
// const openMenuMobile = document.getElementById("open-menu-mobile-img");
// const closeMenuMobile = document.getElementById("close-menu-icon");
// const menuMobile = document.getElementById("menu-mobile");
// const darkEffectDiv = document.getElementById("dark-bg-div");

// featuresMenu.addEventListener("click", e => {
//     if(!dropdown1.classList.contains("opened-menu")){
//         openMenu(dropdown1, featuresMenu, "Features");
//     }else{
//         closeMenu(dropdown1, featuresMenu, "Features");
//     }; 
// });

// companyMenu.addEventListener("click", e => {
//     if(!dropdown2.classList.contains("opened-menu")){
//         openMenu(dropdown2, companyMenu, "Company");
//     }else{
//         closeMenu(dropdown2, companyMenu, "Company");
//     };
// });

// openMenuMobile.addEventListener("click", e => {
//     menuMobile.style.right = "0";
//     darkEffectDiv.style.display = "block";
// });

// closeMenuMobile.addEventListener("click", e=> {
//     menuMobile.style.right = "-300px";
//     darkEffectDiv.style.display = "none";
// });

// featuresMenuMobile.addEventListener("click", e => {
//     if(!dropdownMobile1.classList.contains("opened-menu")){
//         openMenu(dropdownMobile1, featuresMenuMobile, "Features");
//     }else{
//         closeMenu(dropdownMobile1, featuresMenuMobile, "Features");
//     };
// });

// companyMenuMobile.addEventListener("click", e => {
//     if(!dropdownMobile2.classList.contains("opened-menu")){
//         openMenu(dropdownMobile2, companyMenuMobile, "Company");
//     }else{
//         closeMenu(dropdownMobile2, companyMenuMobile, "Company");
//     };
// });


// function openMenu(dropdown, menuTitle, html){
//     dropdown.classList.add("opened-menu")
//     dropdown.style.display = "block";
//     menuTitle.innerHTML = `
//     ${html}
//     <img src="./assets/images/icon-arrow-up.svg" alt="">
//     `;
// };

// function closeMenu(dropdown, menuTitle, html){
//     dropdown.classList.remove("opened-menu")
//     dropdown.style.display = "none";
//     menuTitle.innerHTML = `
//     ${html}
//     <img src="./assets/images/icon-arrow-down.svg" alt="">
//     `;    
// };

// ==========================
// SELECT ELEMENTS
// ==========================

const openMenu = document.querySelector(".open-menu");
const closeMenu = document.querySelector(".close-menu");
const mobileMenu = document.querySelector(".mobile-ul");
const overlay = document.querySelector(".overlay");

const desktopButtons = document.querySelectorAll(".dropbtn");
const mobileButtons = document.querySelectorAll(".mobile-dropbtn");

// ==========================
// OPEN MOBILE MENU
// ==========================

if (openMenu) {
  openMenu.addEventListener("click", () => {
    mobileMenu.classList.add("active");
    overlay.classList.add("active");

    openMenu.style.display = "none";
    closeMenu.classList.remove("hidden");
    closeMenu.classList.add("active");
  });
}

// ==========================
// CLOSE MOBILE MENU
// ==========================

function closeNavigation() {

  mobileMenu.classList.remove("active");
  overlay.classList.remove("active");

  closeMenu.classList.remove("active");
  closeMenu.classList.add("hidden");

  if (window.innerWidth <= 768) {
    openMenu.style.display = "block";
  }

}

if (closeMenu) {
  closeMenu.addEventListener("click", closeNavigation);
}

if (overlay) {
  overlay.addEventListener("click", closeNavigation);
}

// ==========================
// DESKTOP DROPDOWN
// ==========================

desktopButtons.forEach((button) => {

  button.addEventListener("click", (e) => {

    e.preventDefault();

    const dropdown =
      button.parentElement.querySelector(".dropdown-list");

    const arrow = button.querySelector("img");

    document.querySelectorAll(".dropdown-list").forEach((menu) => {

      if (menu !== dropdown) {
        menu.classList.remove("show");
      }

    });

    document.querySelectorAll(".dropbtn img").forEach((img) => {
      img.src = "./assets/images/icon-arrow-down.svg";
    });

    dropdown.classList.toggle("show");

    if (dropdown.classList.contains("show")) {
      arrow.src = "./assets/images/icon-arrow-up.svg";
    } else {
      arrow.src = "./assets/images/icon-arrow-down.svg";
    }

  });

});

// ==========================
// MOBILE DROPDOWN
// ==========================

mobileButtons.forEach((button) => {

  button.addEventListener("click", (e) => {

    e.preventDefault();

    const dropdown = button.nextElementSibling;
    const arrow = button.querySelector("img");

    document
      .querySelectorAll(".mobile-dropdown-content")
      .forEach((menu) => {

        if (menu !== dropdown) {
          menu.classList.remove("show");
        }

      });

    document
      .querySelectorAll(".mobile-dropbtn img")
      .forEach((img) => {
        img.src = "./assets/images/icon-arrow-down.svg";
      });

    dropdown.classList.toggle("show");

    if (dropdown.classList.contains("show")) {
      arrow.src = "./assets/images/icon-arrow-up.svg";
    } else {
      arrow.src = "./assets/images/icon-arrow-down.svg";
    }

  });

});

// ==========================
// CLICK OUTSIDE
// ==========================

document.addEventListener("click", (e) => {

  if (
    !e.target.closest(".dropdown") &&
    !e.target.closest(".mobile-dropdown")
  ) {

    document.querySelectorAll(".dropdown-list").forEach((menu) => {
      menu.classList.remove("show");
    });

    document.querySelectorAll(".dropbtn img").forEach((img) => {
      img.src = "./assets/images/icon-arrow-down.svg";
    });

    document
      .querySelectorAll(".mobile-dropdown-content")
      .forEach((menu) => {
        menu.classList.remove("show");
      });

    document
      .querySelectorAll(".mobile-dropbtn img")
      .forEach((img) => {
        img.src = "./assets/images/icon-arrow-down.svg";
      });

  }

});

// ==========================
// ESC KEY SUPPORT
// ==========================

document.addEventListener("keydown", (e) => {

  if (e.key === "Escape") {

    closeNavigation();

    document.querySelectorAll(".dropdown-list").forEach((menu) => {
      menu.classList.remove("show");
    });

    document.querySelectorAll(".dropbtn img").forEach((img) => {
      img.src = "./assets/images/icon-arrow-down.svg";
    });

    document
      .querySelectorAll(".mobile-dropdown-content")
      .forEach((menu) => {
        menu.classList.remove("show");
      });

    document
      .querySelectorAll(".mobile-dropbtn img")
      .forEach((img) => {
        img.src = "./assets/images/icon-arrow-down.svg";
      });

  }

});

// ==========================
// WINDOW RESIZE
// ==========================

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

// ==========================
// INITIAL STATE
// ==========================

closeNavigation();