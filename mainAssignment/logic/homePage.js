const MID_DAY_HOUR = 12;
const ZEROS_TO_FILL = 2;
const AmPmOptions = Object.freeze({
    AM: "AM",
    PM: "PM",
});

const updateClock = () => {
    const myDate = new Date();

    let [hours, minutes, seconds] = [myDate.getHours(), myDate.getMinutes(), myDate.getSeconds()];

    const ampm = hours >= MID_DAY_HOUR ? AmPmOptions.PM : AmPmOptions.AM;

    hours = hours < 10 ? `0${hours}` : hours;
    minutes = minutes < 10 ? String(minutes).padStart(ZEROS_TO_FILL, "0") : minutes;
    seconds = seconds < 10 ? String(seconds).padStart(ZEROS_TO_FILL, "0") : seconds;

    const currentTime = `${hours}:${minutes}:${seconds} ${ampm}`;
    document.getElementById("clock").textContent = currentTime;
};

const updateDate = () => {
    const myDate = new Date();

    let [day, month, year] = [myDate.getDate(), myDate.getMonth() + 1, myDate.getFullYear()];

    day = day < 10 ? String(day).padStart(ZEROS_TO_FILL, "0") : day;
    month = month < 10 ? String(month).padStart(ZEROS_TO_FILL, "0") : month;

    const curDate = `${day}/${month}/${year}`;
    
    const dateElement = document.getElementById("date");
    dateElement.textContent = curDate;
};

updateClock();
setInterval(updateClock, 1000);

updateDate();
setInterval(updateDate, 1000);
