let board = ['0','1','2','3','4','5','6','7','8','9'];
let player = 1;
let gameActive = true;

function move(position){

    if(!gameActive) return;

    if(board[position]=='X' || board[position]=='O'){
        alert("Already filled");
        return;
    }

    let mark = (player==1)?'X':'O';

    board[position] = mark;

    document.getElementsByClassName("cell")[position-1].innerText = mark;

    let result = checkwin();

    if(result==1){
        document.getElementById("status").innerText =
        "Player "+player+" is Winner ";
        gameActive=false;
        return;
    }

    if(result==0){
        document.getElementById("status").innerText =
        "Game Draw ";
        gameActive=false;
        return;
    }

    player = (player==1)?2:1;
}


function checkwin(){

if(board[1]==board[2] && board[2]==board[3]) return 1;
if(board[1]==board[4] && board[4]==board[7]) return 1;
if(board[1]==board[5] && board[5]==board[9]) return 1;
if(board[2]==board[5] && board[5]==board[8]) return 1;
if(board[3]==board[6] && board[6]==board[9]) return 1;
if(board[3]==board[5] && board[5]==board[7]) return 1;
if(board[4]==board[5] && board[5]==board[6]) return 1;
if(board[7]==board[8] && board[8]==board[9]) return 1;

let count=0;

for(let i=1;i<=9;i++){
if(board[i]=='X' || board[i]=='O'){
count++;
}
}

if(count==9) return 0;

return -1;

}


function restart(){

board = ['0','1','2','3','4','5','6','7','8','9'];

let cells = document.getElementsByClassName("cell");

for(let i=0;i<9;i++){
cells[i].innerText="";
}

document.getElementById("status").innerText="";

player=1;
gameActive=true;

}