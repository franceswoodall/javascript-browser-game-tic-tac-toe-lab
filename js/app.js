/*-------------------------------- Constants --------------------------------*/

const winningCombos = [
    [0, 1, 2], 
    [3, 4, 5], 
    [6, 7, 8], 
    [0, 3, 6], 
    [1, 4, 7], 
    [2, 5, 8], 
    [0, 4, 8], 
    [2, 4, 6], 
]


/*---------------------------- Variables (state) ----------------------------*/
let board; // state of the squares on the board 
let turn; // to track whose turn it is
let winner; // to present if anyone has won yet
let tie; // to present if the game has ended in a tie 


/*------------------------ Cached Element References ------------------------*/
const squareEls = document.querySelectorAll('.sqr'); 
// console.log(squareEls); 

const messageEl = document.querySelector('#message'); 
// console.log(messageEl); 

const resetBtnEl = document.querySelector('#reset-button'); 
// console.log(resetBtnEl); 

/*-------------------------------- Functions --------------------------------*/
const init = () => { 
    board = ['', '', '', '', '', '', '', '', '',]; 
    turn = 'X'; 
    winner = false; 
    tie = false; 
    render(); 
}

const updateBoard = () => {
    board.forEach((element, index) => {
        if (element === 'X') {
            squareEls[index].textContent = 'X'; 
        } else if (element === 'O') {
            squareEls[index].textContent = 'O'; 
        } else if (element === '') { 
            squareEls[index].textContent = ''; 
        }
    });
}; 
 
const updateMessage = () => {
    if (winner === false && tie === false)
        messageEl.textContent = `take your turn player ${turn}`; 
    else if (winner === false && tie === true)
        messageEl.textContent = 'This is a tie'; 
    else 
        messageEl.textContent = `Congratulations player ${winner} you have won`; 
}

const render = () => {
    updateBoard (); 
    updateMessage (); 
    if (winner || tie) {
        resetBtnEl.style.display = 'block'; 
    }
 }

const placePiece = (index) => {
    board[index] = `${turn}`; 
 // console.log(board); 
}

const checkForWinner = () => {
    winningCombos.some((combo) => { 
        const [pos0, pos1, pos2] = combo;

        if (board[pos0] !== '' && board[pos0] === board[pos1] && board[pos0] === board[pos2]) {
            winner = board[pos0]; 
            return true; 
        }
    });
};  

const checkForTie = () => {
    if (winner) {
        return;
    }
// combines: array.prototype.includes () method and the not (!) operator
    if (!board.includes('')) {
        tie = true; 
    }; 
}; 

const switchPlayerTurn = () => {
    if (winner || tie) {
        return; 
    } if (winner === false && turn === 'X') {
        turn = 'O'; 
    } else if (winner === false && turn == 'O') {
        turn = 'X'; 
    }
}; 
// console.log(switchPlayerTurn); 

// called functions are below 
init(); 
/*----------------------------- Event Listeners -----------------------------*/

const handleClick = (event) => {
    const squareIndex = event.target.id; 
    if (board[squareIndex] !== '' || winner || tie) {
        return; 
    }

    placePiece(squareIndex); 
    checkForWinner();
    checkForTie(); 
    switchPlayerTurn(); 
    render();
};

    // console.log(`Square index ${squareIndex} was clicked.`);

 squareEls.forEach((square) => {
    square.addEventListener('click', handleClick); 
});

resetBtnEl.addEventListener('click', init); 

