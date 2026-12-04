



// ELEMENTEN OPHALEN
const slideshow = document.getElementById("slideshow");

const slides = document.querySelectorAll("#slideshow figure");

const vorigeKnop = document.getElementById("vorige");
const volgendeKnop = document.getElementById("volgende");

const diaKnoppen = document.querySelectorAll(".dia-knop");


// HUIDIGE SLIDE
let huidigeDia = 0;


// FUNCTIE OM NAAR EEN SLIDE TE GAAN
function toonDia(index) {

    // Als we voor de eerste slide gaan
    if (index < 0) {
        index = slides.length - 1;
    }

    // Als we voorbij de laatste slide gaan
    if (index >= slides.length) {
        index = 0;
    }

    // Huidige slide aanpassen
    huidigeDia = index;


    // Naar de juiste slide scrollen
    slideshow.scrollTo({
        left: slides[index].offsetLeft,
        behavior: "smooth"
    });


    // Juiste nummer aanduiden
    diaKnoppen.forEach((knop, i) => {

        if (i === huidigeDia) {

            knop.classList.add("actieve-dia");

            knop.setAttribute("aria-current", "true");

        } else {

            knop.classList.remove("actieve-dia");

            knop.removeAttribute("aria-current");

        }

    });

}


// VORIGE KNOP
vorigeKnop.addEventListener("click", function() {

    toonDia(huidigeDia - 1);

});


// VOLGENDE KNOP
volgendeKnop.addEventListener("click", function() {

    toonDia(huidigeDia + 1);

});


// RECHTSTREEKS EEN SLIDE KIEZEN
diaKnoppen.forEach((knop, index) => {

    knop.addEventListener("click", function() {

        toonDia(index);

    });

});


// NAVIGEREN MET PIJLTJESTOETSEN
slideshow.addEventListener("keydown", function(event) {

    if (event.key === "ArrowRight") {

        toonDia(huidigeDia + 1);

    }

    if (event.key === "ArrowLeft") {

        toonDia(huidigeDia - 1);

    }

});


// STARTEN OP DE EERSTE SLIDE
toonDia(0);
