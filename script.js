
// "Events" (hendelser) og "Event-listeners" (lyttere)
// - Enkelt forklart:
// Element e.l. roper "Clicked!", lyttere hører dette og kjører deretter funksjonen
// som vi ga som argument til `addEventListener`.
//
// - Litt mindre enkelt forklart:
// "Event-emitter" sender ut en "event" av en spesifikk "type", i dette eksempelet, "click" ->
// alle "event-listeners" som lytter etter "event" av type "click" fra "event-emitter" (f.eks. et element)
// "hører" dette og kjører derfor funksjonen "listener", som vi gir som argument til
// `listener`-parameteret i signaturen til `addEventListener`-metoden til elementet/"event-emitter"-en
// vi ønsker å lytte til.


// # Hent referanser til HTML-elementer

/** @type {HTMLButtonElement} */ // <-- Tvinger type ved bruk av JSDoc for å få oversikt over tilgjengelige event-er via Intellisense
const counterBtnElement = document.querySelector("#counter-button");

/** @type {HTMLSpanElement} */
const counterElement = document.querySelector("#counter");

/** @type {HTMLInputElement} */
const inputElement = document.querySelector("#blur-focus-input");

/** @type {HTMLFormElement} */
const formElement = document.querySelector("#login-form");
const emailInputElement = document.querySelector("#email-input");
const passwordInputElement = document.querySelector("#password-input");


// Vi lager et array med alle elementene...
const allElements = [
    counterBtnElement,
    counterElement,
    inputElement,
    formElement
];

// ...slik at vi enkelt kan sjekke om de alle er blitt funnet, slik at konstantene inneholder en gyldig referanse.
if (allElements.includes(null)) {
    throw new Error("Kunne ikke hente referanse til ett eller flere elementer!");
}



// # "No, we have `cookie-clicker` at home..." eksempel:
let counter = 0;

// (frivillig) Utfordring 1 til torsdag:
// Prøv å forandre `++counter` til `counter++`, og finn ut hva som skjer, og hvorfor det skjer?
const incrementCounter = () => counterElement.textContent = ++counter;
counterBtnElement.addEventListener("click", incrementCounter);




// # "Blur/Focus" eksempel:

// (frivillig) Utfordring 2 til torsdag:
// Vi ser at "event-listener" for "blur" bruker en standard anonym funksjon (i.e. `function () { ... }`) `this.value = ...`.
// "Event-listener" for "focus" bruker derimot `event.target.value`, og "Arrow function"-notasjon (i.e. `() => { ... }`)
//
// "blur"-lytteren *kan* bruke `event.target.value`, men kan også bruke `this.value`.
// ...men hvis vi forsøker å bruke `this.value` med "focus"-lytteren, så fungerer det ikke.
//
// Hvorfor kan ikke "focus"-lytteren bruke `this.value`, slik koden er skrevet?

inputElement.addEventListener("blur", function (event) {
    this.value = "I got blurred!";
});

inputElement.addEventListener("focus", (event) => {
    event.target.value = "I got focused!";
});




// # Form eksempel
formElement.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(formElement);
    const email = formData.get("email");
    const password = formData.get("password");
    
    // Reset verdier
    emailInputElement.value = "";
    passwordInputElement.value = "";

    const message = `E-mail "${email}" logged in with password "${password}"`;
    console.log(message);
    alert(message);
});