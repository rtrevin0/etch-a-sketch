const container = document.getElementById('container');
function createGrid(size) {
    for (let i = 0; i < size * size; i++) {
        let newSquare = document.createElement('div');
        newSquare.classList.add('square');
        container.appendChild(newSquare);
    }
}

createGrid(16);