// Objects && Itens Functions
function createBoard() {
    const gameboard = [
        "", "", "", 
        "", "", "", 
        "", "", ""];
    
    return {
        markPosition: (pos, value) => gameboard[pos] = value,
        validatePosition: (pos) => gameboard[pos] === '' ? true : false,
        viewBoardPos : (pos) => gameboard[pos] 
    }
}
function createPlayer({name = "AcessPlayer", marker = "X"}) {
    return { name, marker, score: 0}
}

// Controller && UI
const GameController = (() => {
    let turnsTaken = 0;
    const board = createBoard();
    const players = [createPlayer({name: "playerA", marker: "X"}), createPlayer({name: "playerB", marker: "O"})]
    const winConditions = [
        [0, 3, 6],
        [0, 4, 8],
        [1, 4, 7],
        [2, 5, 8],
        [2, 4, 6],
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8]
    ]

    let activePlayer = players[0];
    const switchActivePlayer = () => {
        activePlayer = activePlayer === players[0] ? players[1] : players[0];
    }
    const getActivePlayer = () => activePlayer;

    const validateWinner = (player) => {
        winConditions.forEach(c => {
            if (board.viewBoardPos(c[0]) === player.marker 
            && board.viewBoardPos(c[1]) === player.marker 
            && board.viewBoardPos(c[2]) === player.marker) {
                return true;
            }
        })
    }

    const playTurn = (player, pos) => {
        if (board.validatePosition(pos)) { 
            turnsTaken++;
            board.markPosition(pos, player.marker); 
            if (validateWinner(player)) {
                console.log(`${player.name} wins!`);
            } else {
                switchActivePlayer()
            }
        }
    }
})()