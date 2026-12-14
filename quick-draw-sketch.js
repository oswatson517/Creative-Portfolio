let strokes = [];
let currentStroke = [];
let brushColor;
let brushSize = 5;
let drawing = false;
const colors = ['#ff6685', '#ffc66d', '#70e0c3', '#77bafc', '#c5a0ff', '#ffffff'];
let colorIndex = 0;

function setup() {
  const canvas = createCanvas(800, 500);
  canvas.parent('canvas-holder');
  brushColor = colors[colorIndex];

  document.getElementById('color').addEventListener('click', () => {
    colorIndex = (colorIndex + 1) % colors.length;
    brushColor = colors[colorIndex];
  });
  document.getElementById('smaller').addEventListener('click', () => brushSize = max(1, brushSize - 2));
  document.getElementById('bigger').addEventListener('click', () => brushSize = min(25, brushSize + 2));
  document.getElementById('clear').addEventListener('click', () => strokes = []);
}

function draw() {
  background(23, 26, 43);

  for (const savedStroke of strokes) drawStroke(savedStroke);
  if (currentStroke.length) drawStroke({ points: currentStroke, color: brushColor, size: brushSize });

  noStroke();
  fill(255);
  textSize(15);
  text('QUICK DRAW PLAYGROUND', 20, 28);
  fill(195, 201, 219);
  textSize(12);
  text('Drag to draw  •  1–6 colors  •  ↑/↓ size  •  C clear', 20, 48);
  fill(brushColor);
  circle(width - 30, 26, brushSize * 2 + 8);
}

function positionInCanvas() {
  return mouseX >= 0 && mouseX < width && mouseY >= 60 && mouseY < height;
}

function mousePressed() {
  if (positionInCanvas()) {
    currentStroke = [{ x: mouseX, y: mouseY }];
    drawing = true;
  }
}

function mouseDragged() {
  if (drawing) currentStroke.push({ x: mouseX, y: mouseY });
  return false;
}

function mouseReleased() {
  if (drawing) {
    strokes.push({ points: currentStroke, color: brushColor, size: brushSize });
    currentStroke = [];
    drawing = false;
  }
}

function touchStarted() {
  if (positionInCanvas()) {
    currentStroke = [{ x: mouseX, y: mouseY }];
    drawing = true;
  }
  return false;
}

function touchMoved() {
  if (drawing) currentStroke.push({ x: mouseX, y: mouseY });
  return false;
}

function touchEnded() {
  mouseReleased();
  return false;
}

function keyPressed() {
  if (key >= '1' && key <= '6') {
    colorIndex = Number(key) - 1;
    brushColor = colors[colorIndex];
  }
  if (keyCode === UP_ARROW) brushSize = min(25, brushSize + 2);
  if (keyCode === DOWN_ARROW) brushSize = max(1, brushSize - 2);
  if (key === 'c' || key === 'C') strokes = [];
}

function drawStroke(strokeData) {
  strokeWeight(strokeData.size);
  strokeJoin(ROUND);
  strokeCap(ROUND);
  stroke(strokeData.color);
  noFill();
  beginShape();
  for (const point of strokeData.points) vertex(point.x, point.y);
  endShape();
}
