
// =================================
// LITTLE TREASURES — PROFILE STUDIO
// =================================

// EDITOR ELEMENTS

const editTab = document.getElementById("edit-tab");
const previewTab = document.getElementById("preview-tab");

const editorContent = document.getElementById("editor-content");
const profilePreview = document.getElementById("profile-preview");

const profileName = document.getElementById("profile-name");
const profileUsername = document.getElementById("profile-username");
const profileStatus = document.getElementById("profile-status");
const profileAbout = document.getElementById("profile-about");

const bannerTitle = document.getElementById("banner-title");
const customBanner = document.getElementById("custom-banner");

const previewName = document.getElementById("preview-name");
const previewUsername = document.getElementById("preview-username");
const previewStatus = document.getElementById("preview-status");
const previewAbout = document.getElementById("preview-about");
const previewBanner = document.getElementById("preview-banner");
const previewBannerTitle = document.getElementById("preview-banner-title");

const bannerOptions = document.getElementById("banner-options");
const stickerGallery = document.getElementById("sticker-gallery");
const stickerSlots = document.querySelectorAll(".sticker-slot");

const saveButton = document.getElementById("save-profile");


// PROFILE DATA

let selectedBanner = "";
let selectedStickers = {
    1: "",
    2: "",
    3: ""
};


// SWITCH BETWEEN EDIT AND PREVIEW

function showEditor() {
    editorContent.hidden = false;
    profilePreview.hidden = true;

    editTab.classList.add("active");
    previewTab.classList.remove("active");
}

function showPreview() {
    updatePreview();

    editorContent.hidden = true;
    profilePreview.hidden = false;

    editTab.classList.remove("active");
    previewTab.classList.add("active");
}

editTab.addEventListener("click", showEditor);
previewTab.addEventListener("click", showPreview);


// UPDATE PREVIEW

function updatePreview() {
    previewName.textContent = profileName.value || "Your name";
    previewUsername.textContent = profileUsername.value || "@yourusername";
    previewStatus.textContent = profileStatus.value || "● ONLINE";
    previewAbout.textContent = profileAbout.value || "Your about me will appear here...";
    previewBannerTitle.textContent = bannerTitle.value || "YOUR LITTLE SPACE";
}


// LIVE TEXT PREVIEW

[
    profileName,
    profileUsername,
    profileStatus,
    profileAbout,
    bannerTitle
].forEach(input => {
    input.addEventListener("input", updatePreview);
});


// CUSTOM BANNER UPLOAD

customBanner.addEventListener("change", () => {

    const file = customBanner.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select an image file.");
        customBanner.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = (event) => {
        selectedBanner = event.target.result;

        previewBanner.style.backgroundImage =
            `url("${selectedBanner}")`;

        previewBanner.style.backgroundSize = "cover";
        previewBanner.style.backgroundPosition = "center";
    };

    reader.readAsDataURL(file);
});


// STICKER SLOTS

let activeSticker = "";

stickerSlots.forEach(slot => {

    slot.addEventListener("click", () => {

        if (!activeSticker) {
            alert("Choose a sticker first!");
            return;
        }

        const slotNumber = slot.dataset.slot;

        selectedStickers[slotNumber] = activeSticker;

        slot.innerHTML = `
            <img src="${activeSticker}" alt="Selected sticker">
        `;

        updateStickerPreview();
    });

});


// UPDATE STICKER PREVIEW

function updateStickerPreview() {

    Object.keys(selectedStickers).forEach(number => {

        const previewSlot = document.querySelector(
            `[data-preview-slot="${number}"]`
        );

        if (selectedStickers[number]) {

            previewSlot.innerHTML = `
                <img src="${selectedStickers[number]}" alt="Profile sticker">
            `;

        } else {

            previewSlot.innerHTML = "";

        }

    });

}


// SAVE PROFILE

saveButton.addEventListener("click", () => {

    const profileData = {
        name: profileName.value,
        username: profileUsername.value,
        status: profileStatus.value,
        about: profileAbout.value,
        bannerTitle: bannerTitle.value,
        banner: selectedBanner,
        stickers: selectedStickers
    };

    try {
        localStorage.setItem(
            "heimProfile",
            JSON.stringify(profileData)
        );

        alert("Your profile has been saved! ♡");

    } catch (error) {
        alert("Something went wrong while saving your profile.");
        console.error(error);
    }

});


// LOAD SAVED PROFILE

function loadProfile() {

    const savedProfile = localStorage.getItem("heimProfile");

    if (!savedProfile) return;

    try {

        const data = JSON.parse(savedProfile);

        profileName.value = data.name || "";
        profileUsername.value = data.username || "";
        profileStatus.value = data.status || "";
        profileAbout.value = data.about || "";
        bannerTitle.value = data.bannerTitle || "";

        selectedBanner = data.banner || "";

        if (selectedBanner) {
            previewBanner.style.backgroundImage =
                `url("${selectedBanner}")`;

            previewBanner.style.backgroundSize = "cover";
            previewBanner.style.backgroundPosition = "center";
        }

        selectedStickers = data.stickers || {
            1: "",
            2: "",
            3: ""
        };

        stickerSlots.forEach(slot => {

            const number = slot.dataset.slot;
            const sticker = selectedStickers[number];

            if (sticker) {
                slot.innerHTML = `
                    <img src="${sticker}" alt="Selected sticker">
                `;
            }

        });

        updateStickerPreview();
        updatePreview();

    } catch (error) {
        console.error("Could not load saved profile:", error);
    }

}


// INITIALIZE

loadProfile();
updatePreview();
showEditor();
