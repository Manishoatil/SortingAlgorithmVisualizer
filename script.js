// Get the HTML element that will contain the bars representing the array
const arrayContainer = document.getElementById('array-container');

// Initialize an empty array to store the values
let array = [];

// Set the initial delay for sorting animations
let delay = 100;

// Get references to the input elements for array size and sorting speed   
const arraySizeInput = document.getElementById('arraySize'); // For adjusting the size of the array
const speedInput = document.getElementById('speed'); // For adjusting the speed of sorting
const sizeValue = document.getElementById('sizeValue'); // Displays the current size of the array
const speedValue = document.getElementById('speedValue'); // Displays the current sorting speed

// Set the initial display values for size and speed
sizeValue.textContent = arraySizeInput.value; // Show the initial size value
speedValue.textContent = speedInput.value; // Show the initial speed value

// Update the delay based on the speed input slider's value
speedInput.addEventListener('input', () => {
    delay = parseInt(speedInput.value); // Convert the speed input value to an integer
    speedValue.textContent = speedInput.value; // Update the displayed speed value
});

// Update the displayed size value and generate a new array when the array size input changes
arraySizeInput.addEventListener('input', () => {
    sizeValue.textContent = arraySizeInput.value; // Update the displayed size value
    generateArray(parseInt(arraySizeInput.value)); // Generate a new array of the specified size
});

// Function to generate an array of random heights
function generateArray(size = 50) {
    array = []; // Reset the array to empty
    arrayContainer.innerHTML = ''; // Clear the existing bars in the container

    // Create the bars based on the specified size
    for (let i = 0; i < size; i++) {
        // Generate a random height between 10 and 300 pixels
        const height = Math.floor(Math.random() * 300) + 10;
        array.push(height); // Add the height to the array

        // Create a new div element to represent the bar
        const bar = document.createElement('div');
        bar.style.height = `${height}px`; // Set the height of the bar
        bar.classList.add('bar'); // Add a class to the bar for styling
        arrayContainer.appendChild(bar); // Add the bar to the container
    }
}

// Function to pause execution for a specified number of milliseconds
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms)); // Return a Promise that resolves after the specified time
}

// Function to swap two bars' heights
async function swap(el1, el2) {
    let temp = el1.style.height; // Store the height of the first element
    el1.style.height = el2.style.height; // Set the height of the first element to the height of the second element
    el2.style.height = temp; // Set the height of the second element to the stored height
}

// Bubble Sort algorithm implementation
async function bubbleSort() {
    const bars = document.querySelectorAll('.bar'); // Select all bars in the container

    for (let i = 0; i < bars.length - 1; i++) {
        for (let j = 0; j < bars.length - i - 1; j++) {
            bars[j].classList.add('bar-comparing');
            bars[j + 1].classList.add('bar-comparing');
            await sleep(delay);

            if (parseInt(bars[j].style.height) > parseInt(bars[j + 1].style.height)) {
                await swap(bars[j], bars[j + 1]);
            }

            bars[j].classList.remove('bar-comparing');
            bars[j + 1].classList.remove('bar-comparing');
        }
        bars[bars.length - i - 1].classList.add('bar-sorted');
    }
    bars[0].classList.add('bar-sorted');
}

// Insertion Sort algorithm implementation
async function insertionSort() {
    const bars = document.querySelectorAll('.bar');

    for (let i = 1; i < bars.length; i++) {
        let key = parseInt(bars[i].style.height);
        let j = i - 1;

        while (j >= 0 && parseInt(bars[j].style.height) > key) {
            bars[j + 1].style.height = bars[j].style.height;
            j = j - 1;
            await sleep(delay);
        }
        bars[j + 1].style.height = `${key}px`;
    }
}

// Selection Sort algorithm implementation
async function selectionSort() {
    const bars = document.querySelectorAll('.bar');

    for (let i = 0; i < bars.length; i++) {
        let minIndex = i;
        bars[minIndex].classList.add('bar-comparing');

        for (let j = i + 1; j < bars.length; j++) {
            bars[j].classList.add('bar-comparing');
            await sleep(delay);

            if (parseInt(bars[j].style.height) < parseInt(bars[minIndex].style.height)) {
                bars[minIndex].classList.remove('bar-comparing');
                minIndex = j;
                bars[minIndex].classList.add('bar-comparing');
            }
            bars[j].classList.remove('bar-comparing');
        }
        await swap(bars[i], bars[minIndex]);
        bars[i].classList.add('bar-sorted');
    }
}


// Event Listeners to handle button clicks
document.getElementById('generateArray').addEventListener('click', () => generateArray(parseInt(arraySizeInput.value)));
document.getElementById('bubbleSort').addEventListener('click', bubbleSort);
document.getElementById('insertionSort').addEventListener('click', insertionSort);
document.getElementById('selectionSort').addEventListener('click', selectionSort);

// Generate the initial array when the page loads
generateArray();
