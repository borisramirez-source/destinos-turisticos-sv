// MENÚ HAMBURGUESA

const hamburguesa = document.getElementById("hamburguesa");
const menu = document.getElementById("menu");

hamburguesa.addEventListener("click", () => {

    menu.classList.toggle("active");

});


// BOTÓN INTERACTIVO

const boton = document.getElementById("btnMensaje");

if(boton){

    boton.addEventListener("click", () => {

        alert("¡Bienvenido a Turismo en El Salvador!");

    });

}


// SLIDER AUTOMÁTICO

const slides = document.querySelectorAll(".slide");

let indice = 0;

function cambiarSlide(){

    slides[indice].classList.remove("active");

    indice++;

    if(indice >= slides.length){
        indice = 0;
    }

    slides[indice].classList.add("active");

}

setInterval(cambiarSlide, 4000);
