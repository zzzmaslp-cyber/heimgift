
const memoryCards = document.querySelectorAll(".memory-card");

const wallOverlay = document.getElementById("wall-overlay");
const wallClose = document.getElementById("wall-close");

const popupTitle = document.getElementById("popup-title");
const popupDescription = document.getElementById("popup-description");

// Abrir popup
memoryCards.forEach((card) => {
    card.addEventListener("click", () => {

        const title = card.getAttribute("data-title");
        const description = card.getAttribute("data-description");

        popupTitle.textContent = title;
        popupDescription.textContent = description;

        wallOverlay.hidden = false;
        document.body.style.overflow = "hidden";

    });
});

// Cerrar popup
function closePopup() {
    wallOverlay.hidden = true;
    document.body.style.overflow = "";
}

wallClose.addEventListener("click", closePopup);

// Cerrar al hacer clic fuera
wallOverlay.addEventListener("click", (event) => {
    if (event.target === wallOverlay) {
        closePopup();
    }
});

// Cerrar con Escape
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !wallOverlay.hidden) {
        closePopup();
    }
});
