const figura = document.getElementById("figura");
const btnTransformar = document.getElementById("btnTransformar");
const btnColor = document.getElementById("btnColor");
let esCirculo = false;
let colorActual = 0;

btnTransformar.addEventListener("click", function () {

    if (esCirculo == false) {

        figura.style.borderRadius = "50%";
        esCirculo = true;

    } else {

        figura.style.borderRadius = "0%";
        esCirculo = false;

    }

});

btnColor.addEventListener("click", function () {

    if (colorActual == 0) {

        figura.style.backgroundColor = "purple";
        colorActual = 1;

    } else if (colorActual == 1) {

        figura.style.backgroundColor = "pink";
        colorActual = 2;

    } else {

        figura.style.backgroundColor = "black";
        colorActual = 0;

    }

});