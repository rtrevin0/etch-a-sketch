function addColor(event) {
    event.target.style.backgroundColor = 'black';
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
            gridCell.addEventListener('mouseover', addColor);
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
