const board=document.getElementById('board');
const statusText=document.getElementById('status');

let currentPlayer='X';
let cells=['','','','','','','','',''];
let gameActive=true;

const winPatterns=[
[0,1,2],[3,4,5],[6,7,8],
[0,3,6],[1,4,7],[2,5,8],
[0,4,8],[2,4,6]
];

function createBoard(){
board.innerHTML='';
cells.forEach((cell,index)=>{
const div=document.createElement('div');
div.classList.add('cell');
div.textContent=cell;
div.addEventListener('click',()=>handleClick(index));
board.appendChild(div);
});
}

function handleClick(index){
if(cells[index]!=='' || !gameActive) return;

cells[index]=currentPlayer;
createBoard();

if(checkWinner()){
statusText.textContent=`Player ${currentPlayer} Wins!`;
gameActive=false;
return;
}

if(!cells.includes('')){
statusText.textContent='Draw!';
gameActive=false;
return;
}

currentPlayer=currentPlayer==='X'?'O':'X';
statusText.textContent=`Player ${currentPlayer}'s Turn`;
}

function checkWinner(){
return winPatterns.some(pattern=>
pattern.every(i=>cells[i]===currentPlayer)
);
}

function resetGame(){
cells=['','','','','','','','',''];
currentPlayer='X';
gameActive=true;
statusText.textContent="Player X's Turn";
createBoard();
}

createBoard();
