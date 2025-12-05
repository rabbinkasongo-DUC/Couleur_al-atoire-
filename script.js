// Attendre que le DOM soit chargé
document.addEventListener("DOMContentLoaded", function () {

    const colorBox = document.getElementById("color-box");
    const changeColorBtn = document.getElementById("change-color-btn");

    // Fonction pour générer une couleur hexadécimale aléatoire
    function getRandomColor() {
        let hex = "#";
        const characters = "0123456789ABCDEF";
        for (let i = 0; i < 6; i++) {
            hex += characters[Math.floor(Math.random() * 16)];
        }
        return hex;
    }

    // Changer la couleur de la boîte au clic
    changeColorBtn.addEventListener("click", function () {
        colorBox.style.backgroundColor = getRandomColor();
    });

});
