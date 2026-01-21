let boxes = document.querySelectorAll('.btn');
let resetga = document.querySelector('.reset');
let msgc = document.querySelector('.msg-cont');
let msg = document.querySelector('#msg');
let newgame = document.querySelector('.new-game');

let turnO = true;
const winn = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

const resetg = () => {
    turnO = true;
    enablebox();
    msgc.classList.add("hide");
}

boxes.forEach((btn) => {
    btn.addEventListener("click", () => {
        if (turnO) {
            btn.innerHTML = 'O'
            turnO = false;
        } else {
            btn.innerHTML = 'X'
            turnO = true;
        }
        btn.disabled = true;
        checkwin();
    })
})


const disabledbox = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
}

const enablebox = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
}

const showWinner = (WINNER) => {
    msg.innerText = ` Congratulation winner is ${WINNER}`;
    msgc.classList.remove("hide");
    disabledbox();
}



const checkwin = () => {
    for (let pattern of winn) {
        // console.log(pattern[0],pattern[1],pattern[2]);
        // console.log(boxes[pattern[0]].innerHTML,boxes[pattern[1]].innerHTML,boxes[pattern[2]].innerHTML)
        let pos1val = boxes[pattern[0]].innerHTML;
        let pos2val = boxes[pattern[1]].innerHTML;
        let pos3val = boxes[pattern[2]].innerHTML;
        if (pos1val != "" && pos2val != "" && pos3val != "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                console.log('WINNER', pos1val);
                showWinner(pos1val);
            }
        }
    }
}


newgame.addEventListener("click", () => {
    resetg();
})

resetga.addEventListener("click", resetg)
