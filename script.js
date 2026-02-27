const Game = document.getElementById("canvas-game");
const score = document.getElementById("score");
const highscore = document.getElementById("highscore");
const level = document.getElementById("level");
const ctx = Game.getContext("2d");
let img = document.getElementById("food");
let food;
const Rows = 25;
const Height = 25;
const Cell = 20;
Game.width = Rows * Cell;
Game.height = Height * Cell;

function FoodGenerator() {
  food = {
    x: Math.floor(Math.random() * Rows),
    y: Math.floor(Math.random() * Height),
  };
  ctx.drawImage(img, food.x * Cell, food.y * Cell, Cell, Cell);
}
FoodGenerator();
