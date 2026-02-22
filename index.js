const tiles = document.querySelectorAll('.tile');
const announcer = document.querySelector('.announcer');
const resetButton = document.getElementById('reset');
const displayPlayer = document.querySelector('.display-player');

let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let isGameActive = true;

const WINNING_CONDITIONS = [
    [0, 1, 2], 
    [3, 4, 5], 
    [6, 7, 8], 
    [0, 3, 6], 
    [1, 4, 7], 
    [2, 5, 8], 
    [0, 4, 8], 
    [2, 4, 6]  
];

function handleTileClick(e) {
    const tile = e.target;
    const index = tile.getAttribute('data-index');

    if (board[index] !== '' || !isGameActive) return;

    board[index] = currentPlayer;
    tile.textContent = currentPlayer;
    tile.classList.add(currentPlayer === 'X' ? 'playerX' : 'player0');

    if (checkWin()) {
        announcer.textContent = `Player ${currentPlayer} Wins! `;
        announcer.classList.remove('hide');
        isGameActive = false;
        return;
    }

    if (checkDraw()) {
        announcer.textContent = `It's a Draw! `;
        announcer.classList.remove('hide');
        isGameActive = false;
        return;
    }

    switchPlayer();
}

function checkWin() {
    for (let condition of WINNING_CONDITIONS) {
        const [a, b, c] = condition;
        if (board[a] !== '' && board[a] === board[b] && board[b] === board[c]) {
            // Highlight winning tiles
            tiles[a].classList.add('winning');
            tiles[b].classList.add('winning');
            tiles[c].classList.add('winning');
            return true;
        }
    }
    return false;
}

function checkDraw() {
    return board.every(cell => cell !== '');
}

function switchPlayer() {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    displayPlayer.textContent = currentPlayer;
    displayPlayer.className = 'display-player ' + (currentPlayer === 'X' ? 'playerX' : 'player0');
}

function resetGame() {
    tiles.forEach(tile => {
    tile.textContent = '';
    tile.classList.remove('playerX', 'player0', 'winning');
});
    board = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = 'X';
    isGameActive = true;

    tiles.forEach(tile => {
        tile.textContent = '';
        tile.classList.remove('playerX', 'player0');
    });

    announcer.classList.add('hide');
    announcer.textContent = '';
    displayPlayer.textContent = 'X';
    displayPlayer.className = 'display-player playerX';
}

tiles.forEach((tile, index) => {
    tile.setAttribute('data-index', index);
    tile.addEventListener('click', handleTileClick);
});

resetButton.addEventListener('click', resetGame);