
document.addEventListener("DOMContentLoaded", function () {

    // ELEMENTEN OPHALEN
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    // Controleren of de elementen bestaan
    if (!menuToggle || !navMenu) {
        console.error("Menu-elementen niet gevonden.");
        return;
    }

    // MENU OPENEN EN SLUITEN
    menuToggle.addEventListener("click", function () {

        navMenu.classList.toggle("active");

        const isOpen = navMenu.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Menu sluiten" : "Menu openen"
        );

    });


    // MENU SLUITEN WANNEER JE OP EEN LINK KLIKT
    navMenu.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navMenu.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Menu openen"
            );

        });

    });

});
