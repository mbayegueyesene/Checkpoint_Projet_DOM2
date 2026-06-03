// Wait for the DOM content to fully load before running the script
document.addEventListener("DOMContentLoaded", () => {
    
    // Selecting the DOM elements using their IDs
    const colorBox = document.getElementById("color-box");
    const changeColorBtn = document.getElementById("change-color-btn");

    /**
     * Generates a random hexadecimal color code.
     * @returns {string} A valid hex color code (e.g., "#3A7F2D")
     */
    function getRandomColor() {
        const letters = "0123456789ABCDEF";
        let color = "#";
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    // Add an event listener to the button to trigger the change
    changeColorBtn.addEventListener("click", () => {
        // Generate a new color
        const newColor = getRandomColor();
        
        // Apply the new color to the background of the box
        colorBox.style.backgroundColor = newColor;
    });
});