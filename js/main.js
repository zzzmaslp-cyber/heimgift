
const openButton = document.getElementById("open-gift");
const giftContainer = document.querySelector(".gift-container");
const welcomeScreen = document.getElementById("welcome-screen");

openButton.addEventListener("click", () => {

    openButton.disabled = true;

    giftContainer.classList.add("opening");

    setTimeout(() => {
        welcomeScreen.classList.add("leaving");
    }, 500);

    setTimeout(() => {
        window.location.href = "menu.html";
    }, 1100);

});
