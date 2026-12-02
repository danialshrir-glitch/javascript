const MIN_NAME_LEN = 2;
const CARDS_DATA_ITEM_NAME = "cards-data";
const PEOPLE_HONORIFICS = [
    "Mr.",
    "Mister",
    "Mrs.",
    "Miss",
    "Ms.",
    "Dr.",
    "Doctor",
    "Prof.",
    "Professor",
    "Esq.",
    "Esquire",
];
const allowedNameChars = /^[a-zA-Z0-9\s\.\']+$/;
const cardCreationButton = document.querySelector("#cards-creation-deletion-page button");
const creationDeletionForm = document.querySelector("#cards-creation-deletion-page form");
const boxesSection = document.getElementById("all-cards");
const allCards = boxesSection.querySelectorAll("div");
const CreationDeletionPageCardsFields = Object.freeze({
    Name: "name",
    Email: "email",
});
const StylingClasses = Object.freeze({
    Card: "card",
    Del: "del",
});

const displayCard = (cardData, cardId) => {
    let name = "",
        email = "";

    if (cardData.hasOwnProperty(CreationDeletionPageCardsFields.Name)) {
        name = cardData.name;
    }

    if (cardData.hasOwnProperty(CreationDeletionPageCardsFields.Email)) {
        email = cardData.email;
    }

    const section = document.getElementById("all-cards");
    const cardBox = document.createElement("div");
    cardBox.classList.add(StylingClasses.Card);
    cardBox.id = `${StylingClasses.Card}-${cardId}`;

    const nameField = document.createElement("p");
    const emailField = document.createElement("p");
    nameField.textContent = `Name: ${name}`;
    emailField.textContent = `Email: ${email}`;
    cardBox.appendChild(nameField);
    cardBox.appendChild(emailField);

    const delBtn = document.createElement("button");
    delBtn.classList.add(StylingClasses.Del);
    delBtn.textContent = "X";
    delBtn.addEventListener("click", () => deleteCard(cardBox.id));
    cardBox.appendChild(delBtn);

    cardBox.addEventListener("mouseleave", () => {
        delBtn.style.display = DisplayModes.None;
    });
    cardBox.addEventListener("mouseenter", () => {
        delBtn.style.display = DisplayModes.Block;
    });
    section.appendChild(cardBox);
};

const showAllCards = () => {
    const storedCardsDataString = localStorage.getItem(CARDS_DATA_ITEM_NAME);
    const cards = JSON.parse(storedCardsDataString);

    if (!cards) {
        return;
    }

    cards.forEach((card, index) => {
        displayCard(card, index);
    });
};

const validateEmail = (email) => {
    const pattern = /^[^\s@]+@[^\s@]+\.[^/s@]+$/;

    return pattern.test(String(email));
};

const startsWithATitle = (name) => {
    let honorific = String(name).split(" ")[0];
    const firstLetter = honorific[0];
    honorific = `${firstLetter.toUpperCase()}${honorific.slice(1)}`;

    return PEOPLE_HONORIFICS.some((title) => title === honorific);
};

const validateName = (name) => {
    const nameLen = String(name).length;

    return nameLen >= MIN_NAME_LEN && allowedNameChars.test(name);
};

const saveDataFromCards = (className) => {
    const cardsDataArray = [];
    const cards = document.getElementsByClassName(String(className));

    for (const card of cards) {
        const allParagraphs = card.querySelectorAll("p");
        const namePara = allParagraphs[0].textContent;
        const emailPara = allParagraphs[1].textContent;
        const colonNameIndex = namePara.indexOf(":");
        const name = namePara.slice(colonNameIndex + 2);
        const colonEmailIndex = emailPara.indexOf(":");
        const email = emailPara.slice(colonEmailIndex + 2);
        const cardData = {
            name: name,
            email: email,
        };
        cardsDataArray.push(cardData);
    }

    const cardsDataString = JSON.stringify(cardsDataArray);
    localStorage.setItem(CARDS_DATA_ITEM_NAME, cardsDataString);
};

const createCard = () => {
    let fullName = document.getElementById("full-name").value;
    const email = document.getElementById("email").value;
    const errorPara = document.getElementById("error-message-creation");

    if (fullName === "" || email === "") {
        errorPara.textContent = "Not all fields are filled. Please enter input to both fields.";
        errorPara.style.display = DisplayModes.Block;
        return;
    }

    if (startsWithATitle(fullName)) {
        const firstSpaceIndex = fullName.indexOf(" ");
        fullName = fullName.slice(firstSpaceIndex + 1);
    }

    if (!validateEmail(email)) {
        errorPara.textContent = "Email field is invalid. Please enter a valid email address.";
        errorPara.style.display = DisplayModes.Block;
        return;
    }

    if (!validateName(fullName)) {
        errorPara.textContent =
            "Name field is invalid. Name should be at least 2 characters long and contain only letters, spaces, dots and apostrophes.";
        errorPara.style.display = DisplayModes.Block;
        return;
    }

    let cardIdNum = 0;

    const prevCardsData = JSON.parse(localStorage.getItem(CARDS_DATA_ITEM_NAME));

    if (prevCardsData) {
        cardIdNum = prevCardsData[prevCardsData.length - 1] + 1;
    }

    errorPara.textContent = "";
    errorPara.style.display = DisplayModes.None;

    const cardData = {
        name: fullName,
        email: email,
    };

    displayCard(cardData, cardIdNum);

    const cardsClassName = StylingClasses.Card;
    saveDataFromCards(cardsClassName);
};

const deleteCard = (cardId) => {
    const requestedCard = document.getElementById(cardId);
    const cardClassName = requestedCard.className;
    requestedCard.remove();

    saveDataFromCards(cardClassName);
};

showAllCards();
cardCreationButton.addEventListener("click", createCard);
