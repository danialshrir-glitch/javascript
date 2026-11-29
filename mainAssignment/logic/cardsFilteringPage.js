const MIN_NAME_LENGTH = 2;
const tenCards = [
    {
        age: 16,
        name: "yossi",
        admin: true,
        grades: [20, 23, 50, 30],
        address: {
            city: "ashdod",
            houseNumber: 12,
        },
    },
    {
        age: 25,
        name: "yael",
        admin: false,
        grades: [50, 16, 100, 78],
        address: {
            city: "ashdod",
            houseNumber: 8,
        },
    },
    {
        age: 22,
        name: "idan",
        admin: false,
        grades: [100, 100, 100, 30],
        address: {
            city: "tel aviv",
            houseNumber: 40,
        },
    },
    {
        age: 29,
        name: "yarden king",
        admin: true,
        grades: [99, 99, 99, 99],
        address: {
            city: "kfar bialik",
            houseNumber: 1,
        },
    },
    {
        age: 34,
        name: "banu",
        admin: true,
        grades: [100, 100, 100, 100],
        address: {
            city: "ashdod",
            houseNumber: 16,
        },
    },
    {
        age: 57,
        name: "nabetjs",
        admin: false,
        grades: [3, 16, 0, 30],
        address: {
            city: "tel aviv",
            houseNumber: 12,
        },
    },
    {
        age: 15,
        name: "rongular",
        admin: true,
        grades: [92, 87, 69, 84],
        address: {
            city: "yafo",
            houseNumber: 12,
        },
    },
    {
        age: 10,
        name: "david",
        admin: false,
        grades: [20, 23, 50, 30],
        address: {
            city: "ashdod",
            houseNumber: 12,
        },
    },
    {
        age: 66,
        name: "liad",
        admin: false,
        grades: [92, 76, 77, 82],
        address: {
            city: "beit dagan",
            houseNumber: 112,
        },
    },
    {
        age: 34,
        name: "happy",
        admin: true,
        grades: [54, 23, 100, 30],
        address: {
            city: "beit dagan",
            houseNumber: 112,
        },
    },
];
const page = document.getElementById("cards-filtering-page");
const form = document.getElementById("filtering-menu");
const resetButton = document.getElementById("reset");
const filteringSelect = document.getElementById("filter-select");
const searchBar = document.getElementById("search-bar");
const tenCardsString = JSON.stringify(tenCards);
const searchBarInput = document.getElementById("search-bar");
const findButton = document.getElementById("find");
const section = document.getElementById("ten-cards");
const reverseButton = document.getElementById("reverse");
const sortButton = document.getElementById("sort");
const IsAdminOptions = Object.freeze({
    Yes: "Yes",
    No: "No",
});
const AvailableValues = Object.freeze({
    Age: "age",
    Name: "name",
    Admin: "admin",
    Grades: "grades",
    Address: "address",
});
const IsAdminValues = Object.freeze({
    True: "true",
    False: "false",
});
const AddressFilters = Object.freeze({
    Address: "address",
    Grades: "grades",
});

const createFilteringPageCard = (card, section, id) => {
    const { age, name, admin, grades, address } = card;
    const city = address.city;
    const houseNumber = address.houseNumber;

    const cardBox = document.createElement("div");
    cardBox.classList.add("card-data");
    cardBox.id = `card-data-${id}`;

    const ageField = document.createElement("p");
    const nameField = document.createElement("p");
    const adminField = document.createElement("p");
    const gradesField = document.createElement("p");
    const cityField = document.createElement("p");
    const houseNumberField = document.createElement("p");

    ageField.textContent = `Age: ${age}`;

    const displayName = `${name[0].toUpperCase()}${name.slice(1)}`;
    nameField.textContent = `Name: ${displayName}`;

    const isAdmin = admin ? IsAdminOptions.Yes : IsAdminOptions.No;
    adminField.textContent = `Is an admin? ${isAdmin}`;

    const displayGrades = grades.join(", ");
    gradesField.textContent = `Grades: ${displayGrades}`;

    const cityParts = city.split(" ");

    cityParts.forEach((part, index) => {
        const displayPart = `${part[0].toUpperCase()}${part.slice(1)}`;
        cityParts[index] = displayPart;
    });

    const displayCity = cityParts.join(" ");
    cityField.textContent = `City: ${displayCity}`;

    houseNumberField.textContent = `House Number: ${houseNumber}`;

    cardBox.appendChild(ageField);
    cardBox.appendChild(nameField);
    cardBox.appendChild(adminField);
    cardBox.appendChild(gradesField);
    cardBox.appendChild(cityField);
    cardBox.appendChild(houseNumberField);

    section.appendChild(cardBox);
};

const showCardsData = (cards) => {
    let count = 0;
    const findButton = document.getElementById("find");
    findButton.disabled = true;

    filteringSelect.selectedIndex = 0;
    searchBar.value = "";

    const allDivs = section.querySelectorAll("div");

    for (const div of allDivs) {
        section.removeChild(div);
    }

    for (const card of cards) {
        createFilteringPageCard(card, section, count);
        count++;
    }
};

const isAllowed = (chosenValue, userInput) => {
    const pattern = /[a-zA-Z\s]+$/;

    switch (chosenValue) {
        case AvailableValues.Age:
            return userInput !== "" && !isNaN(Number(userInput));
        case AvailableValues.Name:
            return userInput.length >= MIN_NAME_LENGTH && userInput.match(pattern);
        case AvailableValues.Admin:
            return userInput === IsAdminOptions.TRUE || userInput === IsAdminOptions.FALSE;
        case AvailableValues.Grades:
            return userInput !== "" && !isNaN(Number(userInput));
        case AvailableValues.Address:
            return (userInput !== "" && userInput.match(pattern)) || (userInput !== "" && !isNaN(Number(userInput)));
        default:
            return false;
    }
};

const enableButton = () => {
    const chosenValue = filteringSelect.value;
    const userInput = searchBarInput.value;

    const allowed = isAllowed(chosenValue, userInput);
    findButton.disabled = !allowed;
};

const filterCards = () => {
    const tenCardsString = localStorage.getItem("ten-cards");
    const tenCards = JSON.parse(tenCardsString);

    if (!tenCards) {
        return;
    }

    const allDivs = section.querySelectorAll("div");

    for (const div of allDivs) {
        div.style.display = DisplayModes.None;
    }

    let filter = filteringSelect.value;
    const userInput = searchBarInput.value;

    tenCards.forEach((card, index) => {
        let cardFilterValue = card[filter];

        if (filter === AddressFilters.Grades) {
            cardFilterValue = cardFilterValue.reduce((acc, a) => acc + a, 0) / card[filter].length;
        }

        if (filter === AddressFilters.Address) {
            cardFilterValue = isNaN(userInput) ? cardFilterValue.city : cardFilterValue.houseNumber;
        }

        const userInputLower = userInput.toLowerCase();
        const avgSmallerThanInput = Number(userInput) < cardFilterValue;

        if (cardFilterValue === userInputLower || avgSmallerThanInput) {
            const cardId = `card-data-${index}`;
            const cardBox = document.getElementById(cardId);
            cardBox.style.display = DisplayModes.Block;
        }
    });
};

const reverseCards = () => {
    const tenCardsString = localStorage.getItem("ten-cards");
    const tenCards = JSON.parse(tenCardsString);

    if (!tenCards) {
        return;
    }

    const allDivs = section.querySelectorAll("div");

    for (const div of allDivs) {
        section.removeChild(div);
    }

    const reversedTenCards = tenCards.toReversed();
    let count = 0;

    for (const card of reversedTenCards) {
        createFilteringPageCard(card, section, count);
    }
};

const sortCards = () => {
    const tenCardsString = localStorage.getItem("ten-cards");
    const tenCards = JSON.parse(tenCardsString);

    if (!tenCards) {
        return;
    }

    const namesAndIds = [];

    tenCards.forEach((card, index) => {
        const cardNameAndId = {
            name: card.name,
            id: index,
        };
        namesAndIds.push(cardNameAndId);
    });

    namesAndIds.sort((a, b) => a.name.localeCompare(b.name));

    const allDivs = section.querySelectorAll("div");

    for (const div of allDivs) {
        section.removeChild(div);
    }

    for (const nameAndId of namesAndIds) {
        const cardId = nameAndId.id;
        const card = tenCards[cardId];
        createFilteringPageCard(card, section, cardId);
    }
};

localStorage.setItem("ten-cards", tenCardsString);
showCardsData(tenCards);
resetButton.addEventListener("click", () => showCardsData(tenCards));

enableButton();
filteringSelect.addEventListener("change", enableButton);
searchBarInput.addEventListener("input", enableButton);

findButton.addEventListener("click", filterCards);

reverseButton.addEventListener("click", reverseCards);

sortButton.addEventListener("click", sortCards);
