// Get the display element from the HTML
const displayElement = document.getElementById('display');

// Function to add a value to the display
function display(value) {
    displayElement.value += value;
}

// Function to clear the display
function clearDisplay() {
    displayElement.value = '';
}

// Function to remove the last character (backspace)
function backspace() {
    displayElement.value = displayElement.value.slice(0, -1);
}

// Function to calculate the result
function calculate() {
    try {
        // Use the built-in eval function to compute the result
        // Note: eval() can be a security risk in real web apps, but is fine for this simple project.
        const result = eval(displayElement.value);
        displayElement.value = result;
    } catch (error) {
        // If there's an error (e.g., "5 * * 3"), show "Error"
        displayElement.value = 'Error';
    }
}