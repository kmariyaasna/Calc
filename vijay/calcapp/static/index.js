let display = document.getElementById("display");

function append(value) {
    if (display.innerHTML === "0" &&
        !["+", "-", "*", "/", ".",].includes(value)) {
        display.innerHTML = value;
    }
    else {
        display.innerHTML += value;
    }
}


function clearDisplay() {
    display.innerHTML = "0";
}

function calculate() {
     try {
        let result = eval(display.innerHTML);
        display.innerHTML = result;
    }
    catch {
        display.innerHTML = "Error";
    }
}