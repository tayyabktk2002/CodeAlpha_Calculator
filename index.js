let display = document.getElementById("display");

function appendToDisplay(value) {
  if (display.value === "0" && value !== ".") {
    display.value = value;
  } else {
    display.value += value;
  }
}

function clearDisplay() {
  display.value = "0";
}

function backspace() {
  display.value = display.value.slice(0, -1);
  if (display.value === "") {
    display.value = "0";
  }
}

function calculate() {
  try {
    display.value = eval(display.value.replace("×", "*").replace("÷", "/"));
    if (display.value === "Infinity" || display.value === "-Infinity") {
      display.value = "Error";
    }
  } catch (e) {
    display.value = "Error";
  }
}
document.addEventListener("keydown", (event) => {
  const key = event.key;
  if (/\d/.test(key)) {
    appendToDisplay(key);
  } else if (key === "+" || key === "-" || key === "*" || key === "/") {
    appendToDisplay(key === "*" ? "×" : key === "/" ? "÷" : key);
  } else if (key === "Enter") {
    calculate();
  } else if (key === "Escape") {
    clearDisplay();
  } else if (key === "Backspace") {
    backspace();
  } else if (key === ".") {
    appendToDisplay(".");
  } else if (key === "(" || key === ")") {
    appendToDisplay(key);
  }
});
