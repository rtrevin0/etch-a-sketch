function color(event) {
    const target = event.target;
    
    // Get current opacity from data attribute or default to 0.1 (start slightly visible)
    let currentOpacity = parseFloat(target.dataset.opacity) || 0.1;
    
    // Get the base RGB color (without opacity)
    const computedStyle = window.getComputedStyle(target);
    let backgroundColor = computedStyle.backgroundColor;
    
    if (backgroundColor && backgroundColor !== 'rgba(0, 0, 0, 0)' && backgroundColor !== 'transparent') {
        // Extract RGB values - this will give us the base color

        const numbers = backgroundColor.match(/\d+(?:\.\d+)?/g);
        
        if (numbers && numbers.length >= 3) {
            const r = numbers;
            const g = numbers;
            const b = numbers;
            
            // Increase the stored opacity, but cap at 1
            const newOpacity = Math.min(1, currentOpacity + 0.1);
            
            target.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
            
            // Set the CSS opacity property separately
            target.style.opacity = newOpacity;
            
            // Store the new opacity for next time
            target.dataset.opacity = newOpacity;
        }
    } else {
        // For transparent elements, set random color and start from 0.1
        target.style.backgroundColor = randomRGBColor();
        target.style.opacity = 0.1;
        target.dataset.opacity = 0.1;
    }
}

function randomRGBColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

function createGrid(size) {
    const container = document.getElementById('container');
    for (let i = 0; i < size; i++) {
        let gridRow = document.createElement('div');
        gridRow.classList.add('grid-row');
        container.appendChild(gridRow);
        for (let j = 0; j < size; j++) {
            let gridCell = document.createElement('div');
            gridCell.classList.add('grid-cell');
            gridCell.addEventListener('mouseover', color);
            gridRow.appendChild(gridCell);
        }
    }
}

createGrid(16);
document.getElementById('change-size').addEventListener('click', () => {
    let newSize = prompt("Enter new grid size (max 100):");
    newSize = Math.min(Math.max(parseInt(newSize), 1), 100);
    const container = document.getElementById('container');
    while (container.firstChild) {
        container.removeChild(container.firstChild);
    }
    createGrid(newSize);
});
