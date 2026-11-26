const pageIdHeaderLen = 5;
const navBtnsList = document.querySelectorAll("header button");
const DisplayModes = Object.freeze({
    BLOCK: "block",
    NONE: "none",
});

const hidePreviousShowNew = (e) => {
    const curId = e.target.id;

    for (const button of navBtnsList) {
        const curButtonId = button.getAttribute("id");
        const pageId = curButtonId.slice(pageIdHeaderLen);
        const matchingElement = document.getElementById(pageId);
        matchingElement.style.display = curButtonId === curId ? DisplayModes.BLOCK : DisplayModes.NONE;
    }
};

for (const button of navBtnsList) {
    button.addEventListener("click", hidePreviousShowNew);
}
