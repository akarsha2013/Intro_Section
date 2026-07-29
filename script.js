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
// MOBILE MENU
// ==========================

function openNavigation() {
    mobileMenu.classList.add("active");
    overlay.classList.add("active");

    openMenu.classList.add("hidden");
    closeMenu.classList.remove("hidden");
    closeMenu.classList.add("active");
}

function closeNavigation() {
    mobileMenu.classList.remove("active");
    overlay.classList.remove("active");

    closeMenu.classList.remove("active");
    closeMenu.classList.add("hidden");
    openMenu.classList.remove("hidden");
}

if (openMenu) {
    openMenu.addEventListener("click", openNavigation);
}

if (closeMenu) {
    closeMenu.addEventListener("click", closeNavigation);
}

if (overlay) {
    overlay.addEventListener("click", closeNavigation);
}

// ==========================
// DESKTOP DROPDOWNS
// ==========================

desktopButtons.forEach((button) => {

    button.addEventListener("click", function (e) {

        e.preventDefault();

        const parent = this.closest(".nav-link");
        const dropdown = parent.querySelector(".dropdown-list");
        const arrow = this.querySelector("img");

        document.querySelectorAll(".nav-link").forEach((item) => {

            if (item !== parent) {

                item.classList.remove("link-open");

                const menu = item.querySelector(".dropdown-list");

                if (menu) {
                    menu.classList.remove("show");
                }

                const img = item.querySelector(".dropbtn img");

                if (img) {
                    img.src = "./assets/images/icon-arrow-down.svg";
                }

            }

        });

        parent.classList.toggle("link-open");
        dropdown.classList.toggle("show");

        if (dropdown.classList.contains("show")) {
            arrow.src = "./assets/images/icon-arrow-up.svg";
        } else {
            arrow.src = "./assets/images/icon-arrow-down.svg";
        }

    });

});

// ==========================
// MOBILE DROPDOWNS
// ==========================

mobileButtons.forEach((button) => {

    button.addEventListener("click", function (e) {

        e.preventDefault();

        const dropdown = this.nextElementSibling;
        const arrow = this.querySelector("img");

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

document.addEventListener("click", function (e) {

    if (!e.target.closest(".dropdown")) {

        document.querySelectorAll(".nav-link").forEach((item) => {

            item.classList.remove("link-open");

            const menu = item.querySelector(".dropdown-list");

            if (menu) {
                menu.classList.remove("show");
            }

            const img = item.querySelector(".dropbtn img");

            if (img) {
                img.src = "./assets/images/icon-arrow-down.svg";
            }

        });

    }

});

// ==========================
// ESC KEY
// ==========================

document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {

        closeNavigation();

        document.querySelectorAll(".nav-link").forEach((item) => {

            item.classList.remove("link-open");

            const menu = item.querySelector(".dropdown-list");

            if (menu) {
                menu.classList.remove("show");
            }

            const img = item.querySelector(".dropbtn img");

            if (img) {
                img.src = "./assets/images/icon-arrow-down.svg";
            }

        });

        document.querySelectorAll(".mobile-dropdown-content").forEach((menu) => {
            menu.classList.remove("show");
        });

        document.querySelectorAll(".mobile-dropbtn img").forEach((img) => {
            img.src = "./assets/images/icon-arrow-down.svg";
        });

    }

});

// ==========================
// WINDOW RESIZE
// ==========================

window.addEventListener("resize", () => {

    if (window.innerWidth > 768) {
        closeNavigation();
    }

});

// ==========================
// INITIAL STATE
// ==========================

closeNavigation();