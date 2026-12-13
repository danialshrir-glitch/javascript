const MIN_PASSWORD_LENGTH = 8;
const MAX_CHAR = 256;
const ENGLISH_CHARS_NUMBER = 26;
const availableAlgorithms = document.getElementById("available-algorithms");
const userInput = document.getElementById("algorithm-input");
const firstUpperLetter = "A".charCodeAt(0);
const firstLowerLetter = "a".charCodeAt(0);
const encryptionButton = document.getElementById("encrypt");
const decryptionButton = document.getElementById("decrypt");
const errorLabel = document.getElementById("error-label");
const encryptionLabel = document.getElementById("encrypted-decrypted-data");
const userInputField = document.getElementById("encryption-decryption-input-string");
const shiftingsNumber = document.getElementById("number-of-shiftings");
const Algorithms = Object.freeze({
    Palindrome: "palindrome",
    Prime: "prime",
    Password: "password",
    Unique: "unique",
});
const Colors = Object.freeze({
    Red: "red",
    Green: "green",
});
const EncrtyptionDecryptionButtonsIds = Object.freeze({
    Encryption: "encrypt",
    Decryption: "decrypt",
});

const isPalindrome = (str) => {
    return str === str.split("").reverse().join("");
};

const isPrime = (num) => {
    const boundary = Math.floor(Math.sqrt(num));

    for (let i = 2; i <= boundary; i++) {
        if (num % i === 0) {
            return false;
        }
    }

    return num > 1;
};

const isValidPassword = (password) => {
    const oneUpperOneLowerOneDigitOneSpecial = /(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*\W)/;

    return password.length >= MIN_PASSWORD_LENGTH && password.match(oneUpperOneLowerOneDigitOneSpecial);
};

const isUnique = (str) => {
    if (str.length > MAX_CHAR) {
        return false;
    }

    const chars = new Array(MAX_CHAR);

    for (let i = 0; i < MAX_CHAR; i++) {
        chars[i] = false;
    }

    for (let i = 0; i < str.length; i++) {
        const index = str[i].charCodeAt();

        if (chars[index] === true) {
            return false;
        }

        chars[index] = true;
    }

    return true;
};

const isValid = (algorithm, input) => {
    switch (algorithm) {
        case Algorithms.Palindrome:
            return isPalindrome(input);
        case Algorithms.Prime:
            return !isNaN(Number(input)) && isPrime(Number(input));
        case Algorithms.Password:
            return isValidPassword(input);
        case Algorithms.Unique:
            return isUnique(input);
        default:
            return false;
    }
};

const checkAlgorithm = () => {
    const chosenAlgorithm = availableAlgorithms.value;
    const input = userInput.value;
    userInput.style.color = isValid(chosenAlgorithm, input) ? Colors.Green : Colors.Red;
};

const encryptString = (str, number) => {
    let res = "";

    for (const char of str) {
        if (char === char.toUpperCase()) {
            res += String.fromCharCode(
                ((char.charCodeAt(0) + number - firstUpperLetter) % ENGLISH_CHARS_NUMBER) + firstUpperLetter
            );
        } else {
            res += String.fromCharCode(
                ((char.charCodeAt(0) + number - firstLowerLetter) % ENGLISH_CHARS_NUMBER) + firstLowerLetter
            );
        }
    }

    return res;
};

const decryptString = (str, number) => {
    let shiftsNumber = ENGLISH_CHARS_NUMBER - number;

    if (shiftsNumber < 0) {
        shiftsNumber = (ENGLISH_CHARS_NUMBER - shiftsNumber) % ENGLISH_CHARS_NUMBER;
    }

    return encryptString(str, shiftsNumber);
};

const encryptDectryptInput = (btn) => {
    errorLabel.style.display = DisplayModes.None;
    errorLabel.textContent = "";

    if (encryptionLabel.style.display === DisplayModes.Block) {
        encryptionLabel.textContent = "";
        encryptionLabel.style.display = DisplayModes.None;
        userInputField.style.display = DisplayModes.Block;
        shiftingsNumber.style.display = DisplayModes.Block;
        
        return;
    }

    const inputString = userInputField.value;
    const shiftsNumber = Math.round(Number(shiftingsNumber.value));

    if (!shiftsNumber) {
        errorLabel.textContent = "No shifts number was entered.";
        errorLabel.style.display = DisplayModes.Block;

        return;
    }

    if (shiftsNumber < 0) {
        errorLabel.textContent = "Number should not be negative (smaller than 0).";
        errorLabel.style.display = DisplayModes.Block;

        return;
    }

    if (inputString === "") {
        errorLabel.textContent = "No text was entered to encrpt/decrypt.";
        errorLabel.style.display = DisplayModes.Block;

        return;
    }

    const btnId = btn.id;
    let res = "";

    if (btnId === EncrtyptionDecryptionButtonsIds.Encryption) {
        res = encryptString(inputString, shiftsNumber);
    } else {
        res = decryptString(inputString, shiftsNumber);
    }

    userInputField.style.display = DisplayModes.None;
    shiftingsNumber.style.display = DisplayModes.None;

    userInputField.value = "";
    shiftingsNumber.value = "";

    encryptionLabel.textContent = res;
    encryptionLabel.style.display = DisplayModes.Block;
};

availableAlgorithms.addEventListener("change", checkAlgorithm);
userInput.addEventListener("input", checkAlgorithm);

encryptionButton.addEventListener("click", () => encryptDectryptInput(encryptionButton));
decryptionButton.addEventListener("click", () => encryptDectryptInput(decryptionButton));
