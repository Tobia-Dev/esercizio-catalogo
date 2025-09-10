
const cartLink = document.getElementById("cart");
const cartContainer = document.getElementById("cartDropdown");

var carrello=[];

cartLink.addEventListener("mouseenter", () => {
    cartContainer.style.display = "block";
});


cartContainer.addEventListener("mouseleave", () => {
    cartContainer.style.display = "none";
});


buttonplus = document.getElementsByClassName("piu");
buttonminus = document.getElementsByClassName("meno");

buttonplus[0].addEventListener("click", function() {
    let quantita = document.getElementById("quantita1").innerText;
    quantita = parseInt(quantita) + 1;
    carrello.push()
});


localStorage.setItem("carrello", JSON.stringify(carrelloArray));

// Recupero
let carrello = JSON.parse(localStorage.getItem("carrello")) || [];

