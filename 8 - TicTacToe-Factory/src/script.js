// Objects && Itens Functions
function createBoard() {
    const gameboard = [
        "", "", "", 
        "", "", "", 
        "", "", ""];
    
    return {
        markPosition: (pos, value) => gameboard[pos] = value,
        validatePosition: (pos) => gameboard[pos] === '' ? true : false,
        getPositionValue : (pos) => gameboard[pos],
        getBoard : () => gameboard
    }
}
function createPlayer({name = "AcessPlayer", marker = "X"}) {
    return { name, marker, score: 0}
}

// Controller && UI
const GameController = (() => {
    let turnsTaken = 0;
    let isGameover = false;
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
        for (c of winConditions) {
            if (board.getPositionValue(c[0]) === player.marker 
            && board.getPositionValue(c[1]) === player.marker 
            && board.getPositionValue(c[2]) === player.marker) {
                isGameover = true;
                return true;
            }
        }
    }

    const playTurn = (player, pos) => {
        if (board.validatePosition(pos) && !isGameover) { 
            turnsTaken++;
            board.markPosition(pos, player.marker);
            if (validateWinner(player)) {
                console.log(`${player.name} wins!`);
            } else {
                switchActivePlayer()
            }
        }
    }

    return {
        playTurn: playTurn,
        getActivePlayer: getActivePlayer,
        returnBoard: board.getBoard()
    }
})

const ScreenController = (() => {
    const game = GameController();
    const sectionBoard = document.querySelector("section.gameboard");

    const updateScreen = () => {
        sectionBoard.textContent = "";
        const board = game.returnBoard
        const activePlayer = game.getActivePlayer();

        board.forEach((posValue, index) => {
            const cellDiv = document.createElement("div");
            cellDiv.classList.add("cell");

            cellDiv.dataset.pos = index;
            cellDiv.textContent = posValue;
            
            cellDiv.addEventListener("click", () => {
                game.playTurn(activePlayer, cellDiv.dataset.pos);
                updateScreen()
            });

            sectionBoard.appendChild(cellDiv);
        })
    }

    const resetBoard = () => {
        
    }

    updateScreen()
})()