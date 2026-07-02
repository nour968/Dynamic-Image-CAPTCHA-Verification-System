// Images categorized by label
const images = [
    { file: "cat1.jpg", label: "cat" },
    { file: "cat2.jpg", label: "cat" },
    { file: "car1.jpg", label: "car" },
    { file: "car2.jpg", label: "car" },
    { file: "tree1.jpg", label: "tree" },
    { file: "tree2.jpg", label: "tree" },
    { file: "cat3.jpg", label: "cat" },
    { file: "car3.jpg", label: "car" },
    { file: "tree3.jpg", label: "tree" },
];

// Function to shuffle an array (for randomizing grid)
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Global variable to track the current target category
let targetCategory = "";

// Function to set up the CAPTCHA grid
function setupCaptcha() {
    // Clear previous grid
    const captchaGrid = document.getElementById("captcha-grid");
    captchaGrid.innerHTML = "";

    // Randomly pick a new target category
    const categories = ["cat", "car", "tree"];
    targetCategory = categories[Math.floor(Math.random() * categories.length)];

    // Update the category instruction
    document.getElementById("category").textContent = targetCategory;

    // Shuffle and populate the grid
    shuffle(images);
    images.forEach((image) => {
        const gridItem = document.createElement("div");
        gridItem.classList.add("grid-item");
        gridItem.innerHTML = `<img src="images/${image.file}" alt="CAPTCHA Image" data-label="${image.label}">`;
        gridItem.addEventListener("click", () => {
            gridItem.classList.toggle("selected");
        });
        captchaGrid.appendChild(gridItem);
    });
}

// Function to verify the CAPTCHA selection
function verifyCaptcha() {
    const selectedItems = document.querySelectorAll(".grid-item.selected");
    const selectedLabels = Array.from(selectedItems).map((item) =>
        item.querySelector("img").getAttribute("data-label")
    );

    // Check if the selected images match the target category
    if (
        selectedLabels.every((label) => label === targetCategory) &&
        selectedLabels.length > 0
    ) {
        document.getElementById("result-message").textContent = "CAPTCHA Solved Successfully!";
        document.getElementById("result-message").style.color = "green";
    } else {
        document.getElementById("result-message").textContent = "Wrong Answer! Try Again with a New Challenge.";
        document.getElementById("result-message").style.color = "red";

        // Reset the CAPTCHA with a new challenge
        setupCaptcha();
    }
}

// Initialize the CAPTCHA on page load
document.addEventListener("DOMContentLoaded", setupCaptcha);
