let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset-btn");
let newgamebtn=document.querySelector("#newgamebtn");
let msgbox=document.querySelector(".msgbox");
let msg=document.querySelector("#msg");
// let draw=document.querySelector(".draw");
// let drawmsg=document.querySelector("#drawmsg");


let count=0;

let turnO= true; //playerO turn
let winpattern=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
let enablebox=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}

function resetgame() {
    boxes.forEach((box) => {
        box.innerText = "";  // Reset the text content
        box.style.backgroundColor = "";  // Reset the background color
        box.disabled = false;  // Enable the box
    });
    turnO = true;  // Reset the turn to O
    count = 0;  // Reset the count
    // Additional logic for resetting the game state if needed
}


// let resetgame=()=>{
//     turnO=true;
//     enablebox();
//     msgbox.classList.add("hide");
// }

let disablebox=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}

let GameDraw=()=>{
    msg.innerText=`Game is Draw! Play Again.`;
    msg.classList.remove("hide");
    disablebox();
    
}

let showWinner=(winner)=>{
    msg.innerText=`Congratulations! Winner is ${winner}`;
    msgbox.classList.remove("hide");
    disablebox();
}

let checkWinner=()=>{
    for(let patterns of winpattern){
        let pos1val=boxes[patterns[0]].innerText;
        let pos2val=boxes[patterns[1]].innerText;
        let pos3val=boxes[patterns[2]].innerText;
        
        if(pos1val !== "" && pos2val !== "" && pos3val !== ""){
            if(pos1val === pos2val && pos2val === pos3val){
                showWinner(pos1val);
            }
        }
    }
  }


boxes.forEach((box)=>{
    box.addEventListener("click", ()=>{
        if(turnO){
            box.innerText="O";
            box.style.backgroundColor="#F48498";
            turnO=false;
        }
        else{
            box.innerText="X";
            box.style.backgroundColor="#ACD8AA";
            turnO=true;
        }
        box.disabled=true;
        count++;
        let iswinner=checkWinner();

        if(count===9 && !iswinner){
            GameDraw();
            resetgame();
        }
    });
   
});

newgamebtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);



