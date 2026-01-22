const container = document.getElementById('container');
function createGrid() {
    for (let i = 0; i < 16; i++) {
        let gridRow = document.createElement('div');
        gridRow.classList.add('grid-row');
        container.appendChild(gridRow);
        for (let j = 0; j < 16; j++) {
            let gridCell = document.createElement('div');
            gridCell.classList.add('grid-cell');
            gridRow.appendChild(gridCell);
        }
    }
}

createGrid();