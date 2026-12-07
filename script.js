// script.js para la Actividad Práctica III - Por Juan Camilo Rubiano

// EVENTO 1: DOMContentLoaded (Se ejecuta cuando el documento HTML ha sido completamente cargado)
document.addEventListener("DOMContentLoaded", function() {
    console.log("¡La página de Coraje el Perro Cobarde ha cargado exitosamente!");
});

// EVENTO 2: mouseenter (Cuando el cursor del ratón pasa por encima del título)
const titulo = document.getElementById("titulo-principal");
titulo.addEventListener("mouseenter", function() {
    titulo.style.color = "#ffffff";
    titulo.style.textShadow = "2px 2px 5px #000000";
});

// EVENTO 3: mouseleave (Cuando el cursor del ratón sale del título)
titulo.addEventListener("mouseleave", function() {
    titulo.style.color = "#2b1b54"; // Vuelve a su color morado oscuro original
    titulo.style.textShadow = "none";
});

// EVENTO 4: click (Al hacer clic en la imagen principal)
const imagen = document.getElementById("imagen-coraje");
imagen.addEventListener("click", function() {
    alert("¡AAAHHH! ¡Un monstruo! (Has asustado a Coraje)");
    
    // Añadimos un pequeño efecto visual de sobresalto (escala)
    imagen.style.transform = "scale(1.1)";
    setTimeout(() => {
        imagen.style.transform = "scale(1)";
    }, 300);
});

// EVENTO 5: dblclick (Al hacer doble clic en el pie de página)
const footer = document.getElementById("pie-pagina");
footer.addEventListener("dblclick", function() {
    // Si tiene el fondo original oscuro, lo cambiamos a claro y viceversa
    if (footer.style.backgroundColor === "rgb(209, 167, 216)" || footer.style.backgroundColor === "#d1a7d8") {
        footer.style.backgroundColor = "#1a103c";
        footer.style.color = "#ffffff";
    } else {
        footer.style.backgroundColor = "#d1a7d8";
        footer.style.color = "#2b1b54";
    }
});
