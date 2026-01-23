function color(event) {
    const target = event.target;
    
    // Get current opacity from data attribute or default to 0.1 (start slightly visible)
    let currentOpacity = parseFloat(target.dataset.opacity) || 0.1;
    
    console.log('Current opacity from data:', currentOpacity);
    
    // Get the base RGB color (without opacity)
    const computedStyle = window.getComputedStyle(target);
    let backgroundColor = computedStyle.backgroundColor;
    
    console.log('Base background:', backgroundColor);
    
    if (backgroundColor && backgroundColor !== 'rgba(0, 0, 0, 0)' && backgroundColor !== 'transparent') {
        // Extract RGB values - this will give us the base color
        const numbers = backgroundColor.match(/\d+(?:\.\d+)?/g);
        
        if (numbers && numbers.length >= 3) {
            const r = numbers;
            const g = numbers;
            const b = numbers;
            
            // Increase the stored opacity, but cap at 1
            const newOpacity = Math.min(1, currentOpacity + 0.1);
            
            console.log('Setting opacity to:', newOpacity);
            
            // Set the base color first (without opacity)
            target.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
            
            // Then set the CSS opacity property separately
            target.style.opacity = newOpacity;
            
            // Store the new opacity for next time
            target.dataset.opacity = newOpacity;
            
            console.log('Set background:', target.style.backgroundColor);
            console.log('Set opacity:', target.style.opacity);
            console.log('Stored opacity:', newOpacity);
            
            // REMOVED the reset logic - now it stays at 1 once reached
        }
    } else {
        // For transparent elements, set random color and start from 0.1
        target.style.backgroundColor = randomRGBColor();
        target.style.opacity = 0.1;
        target.dataset.opacity = 0.1;
        console.log('Set random color, start opacity at 0.1');
    }
}


function getRGBValues(color) {
    // Create a temporary element to get computed color
    const temp = document.createElement('div');
    temp.style.color = 'transparent';
    document.body.appendChild(temp);
    
    // Set the color and get computed RGB values
    temp.style.color = color;
    const computedColor = window.getComputedStyle(temp).color;
    
    document.body.removeChild(temp);
    
    // Parse RGB values
    const match = computedColor.match(/\d+/g);
    return match ? match.slice(0, 3).map(Number) : '';
}

function darkenColor(rgb, amount) {
    // Extract RGB values from the input
    const rgbValues = rgb.match(/\d+/g);
    
    if (!rgbValues || rgbValues.length < 3) {
        console.log('Invalid RGB format:', rgb);
        return rgb; // Return original if invalid format
    }
    
    // Convert to numbers and ensure they're valid
    const r = parseInt(rgbValues);
    const g = parseInt(rgbValues);
    const b = parseInt(rgbValues);
    
    // Check if we got valid numbers
    if (isNaN(r) || isNaN(g) || isNaN(b)) {
        console.log('Invalid RGB values:', rgbValues);
        return rgb;
    }
    
    // Darken the RGB values
    const darkenedR = Math.max(0, Math.floor(r * (1 - amount)));
    const darkenedG = Math.max(0, Math.floor(g * (1 - amount)));
    const darkenedB = Math.max(0, Math.floor(b * (1 - amount)));
    
    // Handle opacity - be more careful here
    let opacity = 1;
    if (rgbValues.length > 3) {
        const opacityValue = parseFloat(rgbValues);
        if (!isNaN(opacityValue)) {
            opacity = opacityValue;
        }
    }
    
    // Calculate new opacity (decrease it)
    const newOpacity = Math.max(0, opacity - amount);
    
    console.log(`Original: rgb(${r}, ${g}, ${b}) / ${opacity}, Darkened: rgb(${darkenedR}, ${darkenedG}, ${darkenedB}) / ${newOpacity}`);
    
    return `rgb(${darkenedR}, ${darkenedG}, ${darkenedB} / ${newOpacity})`;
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
