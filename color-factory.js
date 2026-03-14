//selecting elements from the page
const generateBtn = document.querySelector("#generate-button");
const saveBtn = document.querySelector("#save-button");
const colors = document.querySelectorAll(".colors");
const previewBox = document.querySelector("#color-preview");
const sliders = document.querySelectorAll("input");

start();

//event listeners
function start() {
generateBtn.addEventListener("click", generateNewColors);
saveBtn.addEventListener("click", saveColors);

for (const color of colors) {
    color.addEventListener("dblclick", saveColors);
}

for (const slider of sliders) {
    slider.addEventListener("input", createColor);
}
}


//functions
function createColor() {
    const redSlide = document.querySelector("#red");
    const greenSlide = document.querySelector("#green");
    const blueSlide = document.querySelector("#blue");

    const rgbArray = ["Red", "Green", "Blue"];
    for (let i = 0; i < rgbArray.length; i++) {
        updateLabels(rgbArray[i]);
    }

    const color = `rgb(${redSlide.value}, ${greenSlide.value}, ${blueSlide.value})`;
    previewBox.style.backgroundColor = color;
}

//when the sliders are moved, the labels will change value accordingly
function updateLabels(color) {
    const slider = document.querySelector(`#${color.toLowerCase()}`)
    const label = document.querySelector(`#${color.toLowerCase()}-label`);
    label.textContent = `${color} (${slider.value})`;
}

//adds saved colors to the table
function saveColors(event) {
    //selecting body and creating elements
    const tbody = document.querySelector("tbody");
    const row = document.createElement("tr");

    //adding rows to the table
    tbody.appendChild(row);
    addRow(row);

    //adding rgb value to the value cell
    const valueCell = row.firstElementChild;
    valueCell.textContent = readBackgroundColor(event);

    //adding class & background color to the color cell
    const colorCell = valueCell.nextElementSibling;
    colorCell.style.backgroundColor = readBackgroundColor(event);
    colorCell.classList.add("color-cell");
}

//adds two cells per row
function addRow(row) {
    for (let i = 1; i <= 2; i++) {
        const cell = document.createElement("td");
        row.appendChild(cell);
    }
}

//returns the background color of the targeted element
function readBackgroundColor(event) {
    let rgbValue = event.target.style.backgroundColor;

    //if we click the save button,
    // save the background color of the previewBox
    if (event.target === saveBtn) {
        rgbValue = previewBox.style.backgroundColor;
    }
    //if the backgroundColor reads no rgb Value, return black
    if (rgbValue === "") {
        rgbValue = "rgb(0, 0, 0)";
    }
    console.log(rgbValue);
    return rgbValue;
}

//randomly generates an rgb value
function generateNewColors() {
    const divs = document.querySelectorAll(".colors");
    //loop that goes through all 8 divs and changes backgroundColor
    for (const div of divs) {
        let red = randomNum();
        let green = randomNum();
        let blue = randomNum();

        div.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
    }
}

//generates random number 0-255 for an rgb value
function randomNum() {
    let num = Math.floor(Math.random() * 255) + 1;
    return num;
}