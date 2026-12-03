// Get calculator display
const display = document.getElementById("display");

// Get all buttons
const buttons = document.querySelectorAll("button");

// Function to calculate result
function calculate() {
    const expression = display.value;

    if (!expression.trim()) return;

    try {
        // Allow only calculator characters
        if (!/^[0-9+\-*/().\s]+$/.test(expression)) {
            throw new Error("Invalid input");
        }

        const result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        display.value = result;

    } catch {
        display.value = "Error";
    }
}

// Handle button clicks
buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.innerText;

        if (value === "C") {
            display.value = "";
        }

        else if (value === "DEL") {
            display.value = display.value.slice(0, -1);
        }

        else if (value === "=") {
            calculate();
        }

        else {
            if (display.value === "Error") {
                display.value = "";
            }

            display.value += value;
        }

    });

});

// Handle keyboard input
document.addEventListener("keydown", (event) => {

    const key = event.key;

    if (/^[0-9+\-*/().]$/.test(key)) {
        if (display.value === "Error") {
            display.value = "";
        }

        display.value += key;
    }

    else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    }

    else if (key === "Backspace") {
        display.value = display.value.slice(0, -1);
    }

    else if (key === "Escape") {
        display.value = "";
    }

});