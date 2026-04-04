let board = ['0','1','2','3','4','5','6','7','8','9'];
let player = 1;
let gameActive = true;
let vsComputer = false;

function setMode(useComputer){
    vsComputer = useComputer;
    restart();
    document.getElementById("modeText").innerText = vsComputer ? "Mode: Vs Computer" : "Mode: 2 Players";
}

function updateStatus(text){
    document.getElementById("status").innerText = text;
}

function placeMark(position, mark){
    board[position] = mark;
    document.getElementsByClassName("cell")[position-1].innerText = mark;
}

function move(position){
    if(!gameActive) return;

    if(board[position]=='X' || board[position]=='O'){
        alert("Already filled");
        return;
    }

    let mark = (player==1)?'X':'O';
    placeMark(position, mark);

    if(checkResult(mark)) return;

    if(vsComputer){
        updateStatus("Computer is thinking...");
        computerMove();
        return;
    }

    player = (player==1)?2:1;
    updateStatus("Player "+player+" turn");
}

function computerMove(){
    if(!gameActive) return;

    let position = getComputerMove();
    if(position === null) return;

    placeMark(position, 'O');
    if(checkResult('O')) return;

    updateStatus("Your turn");
}

function getComputerMove(){
    let available = [];
    for(let i=1;i<=9;i++){
        if(board[i] != 'X' && board[i] != 'O'){
            available.push(i);
        }
    }
    if(available.length === 0) return null;
    return available[Math.floor(Math.random() * available.length)];
}

function checkResult(lastMark){
    let result = checkwin();
    if(result == 1){
        let winner;
        if(vsComputer){
            winner = lastMark == 'X' ? 'You win!' : 'Computer wins!';
        } else {
            winner = 'Player '+player+' is Winner';
        }
        updateStatus(winner);
        gameActive = false;
        return true;
    }

    if(result == 0){
        updateStatus("Game Draw");
        gameActive = false;
        return true;
    }

    return false;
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

    let count = 0;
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
        cells[i].innerText = "";
    }
    gameActive = true;
    player = 1;
    updateStatus(vsComputer ? "Your turn" : "Player 1 turn");
}