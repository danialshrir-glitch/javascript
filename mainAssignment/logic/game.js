const ROWS_NUM = 3;
const COLUMNS_NUM = 3;
const SQUARE_LINE_WIDTH = 2;
const DocumentElementsIds = Object.freeze({
    GameBoard: "game-board",
    CurPlayer: "cur-player",
    ResetGame: "reset-game",
});
const FillStyleColors = Object.freeze({
    Black: "black",
    Red: "red",
});
const StrokeStyleColors = Object.freeze({
    Black: "black",
});
const Players = Object.freeze({
    X: "X",
    O: "O",
});

class Square {
    constructor(xPos, yPos, width, height, ctx) {
        this.xPos = xPos;
        this.yPos = yPos;
        this.width = width;
        this.height = height;
        this.ctx = ctx;
        this.actor = null;
    }

    draw() {
        this.ctx.lineWidth = SQUARE_LINE_WIDTH;
        this.ctx.strokeStyle = StrokeStyleColors.Black;
        this.ctx.strokeRect(this.xPos, this.yPos, this.width, this.height);

        if (this.actor !== null) {
            this.ctx.beginPath();
            this.ctx.fillStyle = FillStyleColors.Black;
            this.ctx.font = "30px Arial";
            this.ctx.textAlign = "center";
            this.ctx.fillText(this.actor, this.xPos + this.width / 2, this.yPos + this.height / 2 + 10);
            this.ctx.closePath();
        }
    }
}

class TicTacToe {
    constructor(canvasId, labelId, btnId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext("2d");

        this.label = document.getElementById(labelId);
        this.resetButton = document.getElementById(btnId);

        this.squares = [];

        const squareWidth = this.canvas.width / COLUMNS_NUM;
        const squareHeight = this.canvas.height / ROWS_NUM;

        for (let x = 0; x < COLUMNS_NUM; x++) {
            for (let y = 0; y < ROWS_NUM; y++) {
                this.squares.push(new Square(x * squareWidth, y * squareHeight, squareWidth, squareHeight, this.ctx));
            }
        }

        this.actors = [Players.X, Players.O];

        this.turn = 0;

        this.gameOver = false;

        this.squares.forEach((square) => square.draw());

        this.label.textContent = `${this.actors[this.turn]}'s turn`;

        this.resetButton.style.display = DisplayModes.None;
        this.resetButton.addEventListener("click", () => this.reset());

        this.canvas.addEventListener("click", (event) => this.click(event));
    }

    click(event) {
        if (this.gameOver) {
            return;
        }

        const x = event.offsetX / 2;
        const y = event.offsetY / 2;

        for (const square of this.squares) {
            if (square.actor !== null) {
                continue;
            }

            if (
                x >= square.xPos &&
                x <= square.xPos + square.width &&
                y >= square.yPos &&
                y <= square.yPos + square.height
            ) {
                square.actor = this.actors[this.turn];
                square.draw();
                this.turn = (this.turn + 1) % this.actors.length;
                this.label.textContent = `${this.actors[this.turn]}'s turn`;
            }
        }

        this.checkForWinner();
    }

    checkForWinner() {
        const winCombinations = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6],
        ];

        for (const comb of winCombinations) {
            const s1 = this.squares[comb[0]];
            const s2 = this.squares[comb[1]];
            const s3 = this.squares[comb[2]];

            if (s1.actor !== null) {
                if (s1.actor === s2.actor && s1.actor === s3.actor) {
                    this.gameOver = true;

                    this.ctx.beginPath();
                    this.ctx.moveTo(s1.x + s1.width / 2, s1.y + s1.height / 2);
                    this.ctx.lineTo(s3.x + s3.width / 2, s3.y + s3.height / 2);
                    this.ctx.stroke();

                    this.ctx.fillStyle = FillStyleColors.Red;
                    this.ctx.font = "30px Arial";
                    this.ctx.textAlign = "center";
                    this.ctx.fillText(`${s1.actor} wins!`, this.canvas.width / 2, this.canvas.height / 2);
                    this.ctx.closePath();

                    this.label.style.display = DisplayModes.None;
                    this.resetButton.style.display = DisplayModes.Block;
                }
            }
        }

        if (!this.gameOver && this.squares.filter((square) => square.actor === null).length === 0) {
            this.gameOver = true;
            this.ctx.fillStyle = FillStyleColors.Red;
            this.ctx.font = "30px Arial";
            this.ctx.textAlign = "center";
            this.ctx.fillText("Draw!", this.canvas.width / 2, this.canvas.height / 2);
        }
    }

    reset() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.squares.forEach((square) => (square.actor = null));

        this.squares.forEach((square) => square.draw());

        this.turn = 0;
        this.gameOver = false;
        this.resetButton.style.display = DisplayModes.None;
        this.label.textContent = `${this.actors[this.turn]}'s turn`;
        this.label.style.display = DisplayModes.Block;
    }
}

const game = new TicTacToe(DocumentElementsIds.GameBoard, DocumentElementsIds.CurPlayer, DocumentElementsIds.ResetGame);
