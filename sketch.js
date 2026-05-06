let colRojo, colAzul, colAmarillo, colNegro, colFondo, colSuelo;

let estados = []; 

function setup() {
  createCanvas(800, 800);
  noStroke();
  
  for (let i = 0; i < 18; i++) {
    estados[i] = false;
  }

  colRojo = color(220, 30, 30);
  colAzul = color(30, 70, 180);
  colAmarillo = color(240, 200, 30);
  colNegro = color(10, 10, 10);
  colFondo = color(245, 245, 240);
  colSuelo = color(60, 70, 20);
}

function draw() {
  
  fill(colSuelo);
  beginShape();
  vertex(-10, 760); 
  for (let x = 0; x <= 860; x += 30) {
    let y = (x % 60 === 0) ? 744 : 768;
    vertex(x, y);
  }
  vertex(860, 800); 
  vertex(-10, 800);
  endShape(CLOSE);

  fill(colNegro);
  rect(375, 560, 50, 240); 
  rect(80, 440, 640, 15);  
  rect(120, 320, 560, 10);  
  rect(200, 200, 400, 10);  
  rect(280, 80, 10, 400);   
  rect(520, 80, 15, 450);   

  gestionarBloque(375, 320, 50, 240, colAzul, 0);
  gestionarBloque(440, 336, 140, 70, colAzul, 1);
  gestionarBloque(560, 480, 70, 70, colAzul, 2); 
  gestionarBloque(120, 280, 30, 40, colAzul, 3);
  gestionarBloque(360, 40, 40, 60, colAzul, 4);

  gestionarBloque(160, 80, 190, 110, colRojo, 5);
  gestionarBloque(64, 160, 50, 80, colRojo, 6);
  gestionarBloque(400, 160, 160, 170, colRojo, 7);
  gestionarBloque(96, 384, 140, 70, colRojo, 8); 
  gestionarBloque(352, 400, 30, 50, colRojo, 9); 
  gestionarBloque(624, 320, 30, 50, colRojo, 10);

  gestionarBloque(176, 280, 140, 80, colAmarillo, 11);
  gestionarBloque(576, 80, 55, 75, colAmarillo, 12);
  gestionarBloque(160, 480, 90, 70, colAmarillo, 13); 
  gestionarBloque(650, 200, 110, 70, colAmarillo, 14);
  gestionarBloque(416, 400, 300, 30, colAmarillo, 15);

  fill(255);
  ellipse(520, 360, 120, 60);
  if (!estados[16] && mouseX > 464 && mouseX < 576 && mouseY > 320 && mouseY < 400) {
    estados[16] = true;
  }
  fill(estados[16] ? colAzul : 255);
  arc(520, 360, 120, 60, PI, 0, OPEN); 

  let d = dist(mouseX, mouseY, 560, 120);
  if (!estados[17] && d < 25) estados[17] = true;
  
  if (estados[17]) {
    fill(colAzul);
    ellipse(560, 120, 50, 50);
  } else {
    push(); 
    fill(255);
    stroke(220); 
    strokeWeight(1);
    ellipse(560, 120, 50, 50);
    pop(); 
  }
}


function gestionarBloque(x, y, w, h, c, indice) {
  
  if (!estados[indice] && mouseX > x && mouseX < x + w && mouseY > y && mouseY < y + h) {
    estados[indice] = true;
  }
  
  if (estados[indice]) {
    fill(c);
    rect(x, y, w, h);
  } else {
    push(); 
    fill(255);
    stroke(230);
    strokeWeight(1);
    rect(x, y, w, h);
    pop(); 
  }
}