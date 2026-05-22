let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;//playerX, playerO

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

let isWinnerFound = false;

const resetGame = () => {
    turnO = true;
    isWinnerFound = false;
    enableBoxes();
    msg.innerText ="";
    msgContainer.classList.add("hide");
}

boxes.forEach((box)=> {
    box.addEventListener("click", () => {
        //playerO
        if(turnO)
        {
            box.innerText ="O";
            turnO = false;
        }
        else{
            //playerX
            box.innerText ="X";
            turnO=true;
        }
        box.disabled = true;

        checkWinner();
    });
});

const showWinner = (Winner) => {
    msg.innerText =`Congratulations, ${Winner} Wins!`;
    msgContainer.classList.remove("hide");
}

const showDraw = () => {
    msg.innerText = "It's a Draw! Play again?";
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const disableBoxes = () => {
    boxes.forEach(box => box.disabled = true);
};

const enableBoxes = () => {
    boxes.forEach(box => box.disabled = false);
    for(let box of boxes)
    {
        box.innerText="";
    }
};

const checkWinner = () => {
    let isWinnerFound = false;
    for(let pattern of winPatterns)
    {  
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if(pos1Val !== "" && pos2Val !== "" && pos3Val !== "")
        {
            if(pos1Val === pos2Val && pos2Val === pos3Val)
            {
                isWinnerFound = true;
                showWinner(pos1Val);
                disableBoxes();
                break;
            }
        }
    }

    if (!isWinnerFound) {
        let allFilled = [...boxes].every(box => box.innerText !== "");
        if (allFilled) {
            showDraw();
        }
    }

};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
