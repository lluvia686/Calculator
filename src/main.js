let display = document.querySelector(".display")

const buttons = document.querySelector(".buttons")

let firstNumber = ""
let operator = null
let secondNumber = ""

function updateDisplay() {
    if (firstNumber === "") {
        display.textContent = "0"
        return
    }

    if (operator !== null) {
        display.textContent = `${firstNumber} ${operator} ${secondNumber}`
    } else {
        display.textContent = firstNumber
    }
}

buttons.addEventListener("click", (event) => {
    const targetButton = event.target.closest("button")
    if (!targetButton) return

    const value = targetButton.textContent.trim()

    // 1. Cleaning
    if (value === "C") {
      firstNumber = "";
      secondNumber = "";
      operator = null;
      display.textContent = "0"
      return
    }

    // 2. Button "Delete"
    if (targetButton.dataset.action === "delete") {
        if (secondNumber !== "") {
            secondNumber = secondNumber.slice(0, -1)
        } else if (operator !== null) {
            operator = null
        } else if (firstNumber !== "") {
            firstNumber = firstNumber.slice(0, -1)
        }
        updateDisplay()
        return
    }

    // 3. Evaluation

    if (value === "=") {
        if (firstNumber !== "" && operator !== null && secondNumber !== "") {
            const num1 = Number(firstNumber)
            const num2 = Number(secondNumber)
            let result = 0

            switch (operator) {
                case "+": result = num1 + num2; break
                case "-": result = num1 - num2; break
                case "×": result = num1 * num2; break
                case "/": result = num2 === 0 ? "Error" : num1 / num2; break
            }

            firstNumber = result === "Error" ? "" : String(result)
            secondNumber = ""
            operator = null

            if (result === "Error") {
                display.textContent = "Error"
            } else {
                updateDisplay()
            }
        }
        return
    }

    // 4. Choose operator
    if (["+", "-", "×", "/"].includes(value)) {
        if (firstNumber !== "") {
            operator = value
            updateDisplay()
        }
        return
    }

    // Type numbers and dots
    if (operator === null) {
        if (value === "." && firstNumber.includes(".")) return
        if (value === "." && firstNumber === "") firstNumber = "0"
        firstNumber += value
    } else {
        if (value === "." && secondNumber.includes(".")) return
        if (value === "." && secondNumber === "") secondNumber = "0"
        secondNumber += value
    }

    updateDisplay()
})

