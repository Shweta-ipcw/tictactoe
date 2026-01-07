let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let newgamebtn = document.querySelector("#newgamebtn");
let msgbox = document.querySelector(".msgbox");
let msg = document.querySelector("#msg");

let count = 0;
let turnO = true; //playerO turn
let winpattern = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];

function enableBoxes() {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
        box.style.backgroundColor = "";
    }
}

function resetGame() {
    enableBoxes();
    turnO = true;
    count = 0;
    msgbox.classList.add("hide");
}

function disableBoxes() {
    for (let box of boxes) {
        box.disabled = true;
    }
}

function gameDraw() {
    msg.innerText = "Game is Draw! Play Again.";
    msgbox.classList.remove("hide");
    disableBoxes();
}

function showWinner(winner) {
    msg.innerText = `Congratulations! Winner is ${winner}`;
    msgbox.classList.remove("hide");
    disableBoxes();
}

function checkWinner() {
    for (let patterns of winpattern) {
        let pos1val = boxes[patterns[0]].innerText;
        let pos2val = boxes[patterns[1]].innerText;
        let pos3val = boxes[patterns[2]].innerText;

        if (pos1val !== "" && pos2val !== "" && pos3val !== "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                showWinner(pos1val);
                return true;
            }
        }
    }
    return false;
}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O";
            box.style.backgroundColor = "#F48498";
            turnO = false;
        } else {
            box.innerText = "X";
            box.style.backgroundColor = "#ACD8AA";
            turnO = true;
        }
        box.disabled = true;
        count++;
        let isWinner = checkWinner();

        if (count === 9 && !isWinner) {
            gameDraw();
        }
    });
});

newgamebtn.addEventListener("click", resetGame);
resetbtn.addEventListener("click", resetGame);
