let boxes = document.querySelectorAll(".button");
let turnX= true;
const winningpatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];

boxes.forEach(( box ) => {
    box.addEventListener( "click", () =>{
        if(turnX){
            box.innerText ="X";
            turnX = false;
        }
        else{
            box.innerText ="O";
            turnX= true;
        }
        box.disabled = true;
        checkWinner();
    })
});
const disable =()=>{
    for( let box of boxes){
       box.disabled = true;
    }
}

const enable =()=>{
    for( let box of boxes){
       box.disabled = false;
       box.innerText="";
    }
}
const restartGame = ()=>{
    turnX= true;
    enable();
    won= document.querySelector(".winner");
    won.classList.add("hide");
    let newG =document.querySelector(".restartbutton0");
    newG.classList.add("hide");
}

const showWinner=(winner)=>{
   let won= document.querySelector(".winner");
   won.innerText = `The Winner is ${winner}`;
    won.classList.remove("hide");
    let newG =document.querySelector(".restartbutton0");
    newG.classList.remove("hide");
    disable();
}

const checkWinner =() =>{
    for(let pattern of winningpatterns){
      let pos1val=  boxes[pattern[0]].innerText;
      let pos2val=  boxes[pattern[1]].innerText;
      let pos3val=   boxes[pattern[2]].innerText;
      if(pos1val !=""&&pos2val !=""&&pos3val !=""){
        if(pos1val==pos2val && pos2val==pos1val && pos1val ==pos3val){
            console.log("WINNER");
            showWinner(pos1val);
        }
      }
    }
};
document.querySelector(".restartbutton1").addEventListener("click", restartGame);
document.querySelector(".restartbutton0").addEventListener("click", restartGame);