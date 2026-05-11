
function setup() {
  createCanvas(400, 400);
}

let xJogador1 = 0;
let xJogador2 = 0;
let xJogador3 = 0;

function draw() {
  background(220);
  textSize(40);
  
  // Desenha os jogadores (emojis)
  text("😎", xJogador1, 100);
  text("👽", xJogador2, 200);
  text("🫠", xJogador3, 300);
  
  // Desenha a linha de chegada
  rect(350, 0, 10, 400);
  
  // Movimentação aleatória
  xJogador1 = xJogador1 + random(5);
  xJogador2 = xJogador2 + random(5);
  xJogador3 = xJogador3 + random(5);
}
