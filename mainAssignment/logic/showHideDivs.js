const PAGE_ID_HEADER_LEN = 5;
const navBtnsList = document.querySelectorAll("header button");
const DisplayModes = Object.freeze({
    Block: "block",
    None: "none",
});

const hidePreviousShowNew = (e) => {
    const curId = e.target.id;

    for (const button of navBtnsList) {
        const curButtonId = button.getAttribute("id");
        const pageId = curButtonId.slice(PAGE_ID_HEADER_LEN);
        const matchingElement = document.getElementById(pageId);
        matchingElement.style.display = curButtonId === curId ? DisplayModes.Block : DisplayModes.None;
    }
};

for (const button of navBtnsList) {
    button.addEventListener("click", hidePreviousShowNew);
}
