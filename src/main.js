let display = document.querySelector(".display")

const buttons = document.querySelector(".buttons")

let firstNumber = ""
let operator = null
let secondNumber = ""
let isError = false

function updateDisplay() {
    if (isError) {
        display.textContent = "Error"
        return
    }
    if (firstNumber === "") {
        display.textContent = "0"
        return
    }
    display.textContent = operator !== null
    ? `${firstNumber} ${operator} ${secondNumber}`
    : firstNumber
}

function resetCalculator() {
    firstNumber = ""
    secondNumber = ""
    operator = null
    isError = false
    updateDisplay()
}

function appendInput(current, value) {
    if (value === ".") {
        if (current.includes(".")) return current
        return current === "" ? "0." : current + "."
    }
    if (current === "0") return value
    return current + value
}

function calculate(num1, op, num2) {
    switch (op) {
        case "+": return num1 + num2
        case "-": return num1 - num2
        case "×": return num1 * num2
        case "/": return num2 === 0 ? null : num1 / num2
        default: return null
    }
}

buttons.addEventListener("click", (event) => {
    const targetButton = event.target.closest("button")
    if (!targetButton) return

    const value = targetButton.textContent.trim()

    if (value === "C") {
        resetCalculator()
        return
    }

    if (isError) {
        const isDigitOrDot = /^[0-9.]$/.test(value)
        resetCalculator()
        if (!isDigitOrDot) return
    }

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

    if (value === "%") {
        if (operator === null) {
            if (firstNumber !== "") {
                const percent = Number(firstNumber) / 100
                firstNumber = String(Number(percent.toFixed(10)))
                updateDisplay()
            }
            return
        }

        if (secondNumber !== "") {
            const num1 = Number(firstNumber)
            const num2 = Number(secondNumber)
            const percentValue = (operator === "+" || operator === "-")
                ? (num1 * num2) / 100
                : num2 / 100

            secondNumber = String(Number(percentValue.toFixed(10)))
            updateDisplay()
        }
        return
    }

    if (value === "=") {
        if (firstNumber !== "" && operator !== null && secondNumber !== "") {
            const raw = calculate(Number(firstNumber), operator, Number(secondNumber))
            if (raw === null || !Number.isFinite(raw)) {
                firstNumber = ""
                secondNumber = ""
                operator = null
                isError = true
            } else {
                firstNumber = String(Number(raw.toFixed(10)))
                secondNumber = ""
                operator = null
            }
            updateDisplay()
        }
        return
    }

    if (["+", "-", "×", "/"].includes(value)) {
        if (firstNumber !== "") {
            operator = value
            updateDisplay()
        }
        return
    }

    if (!/^[0-9.]$/.test(value)) return

    if (operator === null) {
        firstNumber = appendInput(firstNumber, value)
    } else {
        secondNumber = appendInput(secondNumber, value)
    }

    updateDisplay()
})