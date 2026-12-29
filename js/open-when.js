
const letterOptions = document.getElementById("letter-options");
const letterOverlay = document.getElementById("letter-overlay");
const closeLetterButton = document.getElementById("close-letter");

const letterNumber = document.getElementById("letter-number");
const letterTitle = document.getElementById("letter-title");
const letterContent = document.getElementById("letter-content");

const letters = [
    {
        title: "Open when you're sad",
        subtitle: "For difficult days",
        message: `Holaaa, Heim ♡

Primero que nada, quiero recordarte que está bien tener días difíciles. No tienes que estar bien todo el tiempo ni fingir que nada pasa.

Espero que puedas darte un descansin, hacer algo que te guste y recordar que un día malo no significa que todo esté mal.

Eres una personita muy especial y mereces muchas cosas bonitas.

Te mando un montón de cariño. ♡`
    },

    {
        title: "Open when you need a laugh",
        subtitle: "Just because",
        message: `HOLA JAJAJA.

Si abriste esta carta, probablemente necesitas reírte un poquito.

Solo recuerda mi relacion con el señor diabolo, o los copys, tu sueño en que eras un transformer

Espero que encuentres algo que te haga reír hoy. Y si no, siempre podemos hablar.

No todo tiene que ser tan serio. :p`
    },

    {
        title: "Open when you feel lonely",
        subtitle: "A little reminder",
        message: `Holiii.

Quería recordarte que no tienes que hacer todo por tu cuenta.

A veces podemos sentirnos solas incluso cuando hay personas alrededor, y eso no significa que haya algo malo contigo.

Espero que recuerdes que mereces compañía, comprensión y personas con quienes puedas ser tú misma.

Siempre que quieras. hablame ♡`
    },

    {
        title: "Open when you need motivation",
        subtitle: "You can do it!",
        message: `HEY, YOU!

Sé que a veces las cosas pueden parecer demasiado complicadas, pero quiero recordarte que no necesitas resolverlo todo de una sola vez.

Ve a tu ritmo. Celebra tus pequeños avances y no te castigues por equivocarte.

Confío en que puedes seguir intentando, incluso cuando las cosas no salen como esperabas.

One step at a time. You got this! ♡`
    }
];


// CREATE LETTER CARDS

function createLetters() {

    letterOptions.innerHTML = "";

    letters.forEach((letter, index) => {

        const button = document.createElement("button");

        button.type = "button";
        button.classList.add("letter-option");

        const number = document.createElement("span");
        number.classList.add("option-number");
        number.textContent = `LETTER NO. 0${index + 1}`;

        const title = document.createElement("span");
        title.classList.add("option-title");
        title.textContent = letter.title;

        const decoration = document.createElement("span");
        decoration.classList.add("option-decoration");
        decoration.textContent = "✧ ♡ ✧";

        button.append(number, title, decoration);

        button.addEventListener("click", () => {
            openLetter(index);
        });

        letterOptions.appendChild(button);

    });

}


// OPEN LETTER

function openLetter(index) {

    const selectedLetter = letters[index];

    letterNumber.textContent = `A LITTLE LETTER — NO. 0${index + 1}`;

    letterTitle.textContent = selectedLetter.title;

    letterContent.textContent = selectedLetter.message;

    letterOverlay.hidden = false;

    document.body.style.overflow = "hidden";

}


// CLOSE LETTER

function closeLetter() {

    letterOverlay.hidden = true;

    document.body.style.overflow = "";

}

closeLetterButton.addEventListener("click", closeLetter);


// CLICK OUTSIDE THE LETTER

letterOverlay.addEventListener("click", (event) => {

    if (event.target === letterOverlay) {
        closeLetter();
    }

});


// ESCAPE KEY

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape" && !letterOverlay.hidden) {
        closeLetter();
    }

});


// START

createLetters();
