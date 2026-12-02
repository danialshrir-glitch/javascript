const MIN_NAME_LENGTH = 2;
const FILTERING_PAGE_CARDS_ITEM = "cards-filtering-page";
const CARDS_FILTERING_PAGE = [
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
const searchBarInput = document.getElementById("search-bar");
const findButton = document.getElementById("find");
const section = document.getElementById("filtered-cards");
const reverseButton = document.getElementById("reverse");
const sortButton = document.getElementById("sort");
const IsAdminOptions = Object.freeze({
    Yes: "Yes",
    No: "No",
});
const IsAdminRealValues = Object.freeze({
    True: "true",
    False: "false",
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
    City: "city",
    HouseNumber: "houseNumber",
});

const saveCardsData = () => {
    localStorage.setItem(FILTERING_PAGE_CARDS_ITEM, JSON.stringify(CARDS_FILTERING_PAGE));

    const cards = JSON.parse(localStorage.getItem(FILTERING_PAGE_CARDS_ITEM));
    showCardsData(cards);
};

const createFilteringPageCard = (card, section, id) => {
    const { age, name, admin, grades, address } = card;
    const { city, houseNumber } = address;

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
    findButton.disabled = true;
    filteringSelect.selectedIndex = 0;
    searchBar.value = "";

    const allDivs = section.querySelectorAll("div");

    for (const div of allDivs) {
        section.removeChild(div);
    }

    cards.forEach((card, index) => {
        createFilteringPageCard(card, section, index);
    });
};

const isAllowed = (chosenValue, userInput) => {
    const pattern = /^[a-zA-Z\s]+$/;

    switch (chosenValue) {
        case AvailableValues.Age:
            return userInput !== "" && !isNaN(Number(userInput));
        case AvailableValues.Name:
            return userInput.length >= MIN_NAME_LENGTH && userInput.match(pattern);
        case AvailableValues.Admin:
            return userInput === IsAdminRealValues.True || userInput === IsAdminRealValues.False;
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

const displayable = (filter, cardFilterValue, userInput) => {
    const loweredUserInput = userInput.toLowerCase();

    switch (filter) {
        case AvailableValues.Age:
            const inputAge = Number(loweredUserInput);
            const cardAge = cardFilterValue;

            return inputAge < cardAge;
        case AvailableValues.Grades:
            const inputAvg = Number(loweredUserInput);
            const cardAvg = cardFilterValue;

            return inputAvg < cardAvg;
        default:
            return String(cardFilterValue) === String(loweredUserInput);
    }
};

const filterValue = (card, filter, userInput) => {
    const initVal = card[filter];

    if (filter === AvailableValues.Grades) {
        return initVal.reduce((acc, a) => acc + a, 0) / initVal.length;
    }

    if (filter === AvailableValues.Address) {
        return isNaN(userInput) ? initVal.city : initVal.houseNumber;
    }

    return initVal;
};

const filterCards = () => {
    const cards = JSON.parse(localStorage.getItem(FILTERING_PAGE_CARDS_ITEM));

    if (!cards) {
        return;
    }

    const allDivs = section.querySelectorAll("div");

    for (const div of allDivs) {
        div.style.display = DisplayModes.None;
    }

    const filter = filteringSelect.value;
    const userInput = searchBarInput.value;

    const cardsAfterFilteringArray = [];

    cards.forEach((card, index) => {
        const cardFilterValue = filterValue(card, filter, userInput);

        const acceptedDisplay = displayable(filter, cardFilterValue, userInput);

        if (acceptedDisplay) {
            const cardId = `card-data-${index}`;
            const cardBox = document.getElementById(cardId);
            cardBox.style.display = DisplayModes.Block;
            cardsAfterFilteringArray.push(card);
        }
    });

    localStorage.setItem(FILTERING_PAGE_CARDS_ITEM, JSON.stringify(cardsAfterFilteringArray));
};

const reverseCards = () => {
    const cards = JSON.parse(localStorage.getItem(FILTERING_PAGE_CARDS_ITEM));

    if (!cards) {
        return;
    }

    const allDivs = section.querySelectorAll("div");

    for (const div of allDivs) {
        section.removeChild(div);
    }

    const reversed = cards.toReversed();
    localStorage.setItem(FILTERING_PAGE_CARDS_ITEM, JSON.stringify(reversed));

    showCardsData(reversed);
};

const sortCards = () => {
    const cards = JSON.parse(localStorage.getItem(FILTERING_PAGE_CARDS_ITEM));

    if (!cards) {
        return;
    }

    cards.sort((a, b) => a.name.localeCompare(b.name));

    localStorage.setItem(FILTERING_PAGE_CARDS_ITEM, JSON.stringify(cards));

    showCardsData(cards);
};

saveCardsData();
resetButton.addEventListener("click", saveCardsData);

enableButton();
filteringSelect.addEventListener("change", enableButton);
searchBarInput.addEventListener("input", enableButton);

findButton.addEventListener("click", filterCards);

reverseButton.addEventListener("click", reverseCards);

sortButton.addEventListener("click", sortCards);
