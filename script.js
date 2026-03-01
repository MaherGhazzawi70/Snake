const gameBoard = document.getElementById('GameBoard');
const ctx = gameBoard.getContext("2d");
const scoreText = document.getElementById("score");
const resetBtn = document.getElementById("resetBtn");
const gamewidth = gameBoard.width;
const gameHeight = gameBoard.height;
const boardBackground = "white";
const snakeColor = "lightgreen";
const foodColor = "red";
const snakeBorder = "purple";
const unitSize = 25;
let running = false;
let xVelocity = unitSize;
let yVelocity = 0;
let foodX;
let foodY;




let score = 0;
let snake = [{x:unitSize * 4,y:0},
  {x:unitSize * 3,y:0},
  {x:unitSize * 2,y:0},
  {x:unitSize,y:0},
  {x:0,y:0}
]


window.addEventListener("keydown",changeDirection);
resetBtn.addEventListener("click",resetGame);
gameStart();
function gameStart(){
running = true;
scoreText.textContent = score;
createFood();
drawFood();
nextTick();

}
function nextTick(){
 if(running){
   setTimeout(() =>{
    clearBoard();
    drawFood();
    moveSnake();
    drawSnake();
    checkGameOver();
    nextTick();
   },100);
 }
}
function clearBoard(){
  ctx.fillStyle = boardBackground;
  ctx.fillRect(0,0,gamewidth,gameHeight);
}

function createFood(){
 function randomFood(min,max){
  randNum = Math.round((Math.random() * (max - min) + min) / unitSize) * unitSize;
  return randNum;
 }
 foodX = randomFood(0,gamewidth - unitSize);
 foodY = randomFood(0,gamewidth - unitSize);
}
function drawFood(){
 ctx.fillStyle = foodColor;
 ctx.fillRect(foodX,foodY,unitSize,unitSize);
}

function drawSnake(){
ctx.fillStyle = snakeColor;
ctx.strokeStyle = snakeBorder;
snake.forEach(snakePart =>{
  ctx.fillRect(snakePart.x,snakePart.y, unitSize, unitSize);
  ctx.strokeRect(snakePart.x,snakePart.y, unitSize, unitSize);
})
}
function moveSnake(){
 const head = {
  x:snake[0].x + xVelocity,
  y:snake[0].y + yVelocity};

  snake.unshift(head);
  if(snake[0].x == foodX && snake[0].y == foodY){
    score += 1;
    scoreText.textContent = score;
    createFood();
  }else{
    snake.pop();
  }
}
function changeDirection(event){
const keyPressed = event.keyCode;
const Left = 37;
const Up = 38;
const Right = 39;
const Down = 40;
const goingUp = (yVelocity == -unitSize);
const goingDown = (yVelocity == unitSize);
const goingRight = (xVelocity == unitSize);
const goingLeft = (xVelocity == -unitSize);
switch(true){
  case(keyPressed == Left && !goingRight):
     xVelocity = -unitSize;
     yVelocity = 0;
     break;
  case(keyPressed == Up && !goingDown):
     xVelocity = 0;
     yVelocity = -unitSize;
     break;
  case(keyPressed == Right && !goingLeft):
     xVelocity = unitSize;
     yVelocity = 0;
     break;
  case(keyPressed == Down && !goingUp):
     xVelocity = 0;
     yVelocity = unitSize;
     break; 
}
}
function checkGameOver(){
  switch(true){
    case (snake[0].x < 0):
      running = false;
      break;
    case (snake[0].x >= gamewidth):
      running = false;
      break;
    case (snake[0].y < 0):
      running = false;
      break;
    case (snake[0].y >= gameHeight):
      running = false;
      break;  
  }
  for(let i = 1; i < snake.length; i+= 1){
    if(snake[i].x == snake[0].x && snake[i].y == snake[0].y){
      running = false;
    }
  }
  if(!running){
    displayGameOver();
  }
}
function displayGameOver(){
 ctx.font = "50px MV Boli";
 ctx.fillStyle = "black";
 ctx.textAlign = "center";
 ctx.fillText("GAME OVER!",gamewidth / 2, gameHeight / 2);
 running = false;
}
function resetGame(){
  score = 0;
  xVelocity = unitSize;
  yVelocity = 0;
  
  snake = [
    {x:unitSize * 4, y:0},
    {x:unitSize * 3, y:0},
    {x:unitSize * 2, y:0},
    {x:unitSize,     y:0},
    {x:0,            y:0}
  ];

  scoreText.textContent = score;
  running = true;
  createFood();
  nextTick();
}



