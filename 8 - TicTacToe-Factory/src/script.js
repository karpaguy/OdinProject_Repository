function createBoard() {
    const gameboard = [
        "", "", "", 
        "", "", "", 
        "", "", ""];
    
    return {
        markPosition: (pos, value) => gameboard[pos] = value,
        validatePosition: (pos) => gameboard[pos] == '' ? true : false,
        viewBoard : () => gameboard /*Temporary Func */,
        viewBoardPos : (pos) => gameboard[pos] 
    }
}

const GameController = (() => {
    const board = createBoard();
    const players = [
        {
            name: 'Player 1',
            marker: 'X',
            score: 0
        },
        {
            name: 'Player 2',
            marker: '0',
            score: 0
        }
    ]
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

    const playTurn = (marker, pos) => {
        if (board.validatePosition(pos)) board.markPosition(pos, marker);
        GameController.validateWinner()
    }

    playTurn(activePlayer.marker);
    console.log(board.viewBoard());
})()