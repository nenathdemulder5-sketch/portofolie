
<script>
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    menuToggle.addEventListener("click", function () {

        // Menu openen of sluiten
        navMenu.classList.toggle("active");

        // Controleren of het menu openstaat
        const isOpen = navMenu.classList.contains("active");

        // Toegankelijkheid aanpassen
        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Menu sluiten" : "Menu openen"
        );

    });
</script>
