const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        alert("Prodotto aggiunto al carrello!");
    });
});


function caricaPagina(pagina) {
    fetch(pagine/${pagina}.html)
        .then(response => response.text())
        .then(data => {
            document.getElementById('contenuto').innerHTML = data;
            document.getElementById('page-style').setAttribute('href', style/${pagina}.css);
        });
}
