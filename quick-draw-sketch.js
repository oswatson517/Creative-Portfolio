let strokes = [];
let currentStroke = [];
let brushColor;
let brushSize = 5;
let drawing = false;
let showGrid = false;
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
  document.getElementById('grid').addEventListener('click', () => showGrid = !showGrid);
  document.getElementById('undo').addEventListener('click', () => strokes.pop());
  document.getElementById('clear').addEventListener('click', () => strokes = []);
  document.getElementById('save').addEventListener('click', () => saveCanvas('my-quick-draw', 'png'));
}

function draw() {
  background(23, 26, 43);
  if (showGrid) drawGrid();

  for (const savedStroke of strokes) drawStroke(savedStroke);
  if (currentStroke.length) drawStroke({ points: currentStroke, color: brushColor, size: brushSize });

  noStroke();
  fill(255);
  textSize(15);
  text('QUICK DRAW PLAYGROUND', 20, 28);
  fill(195, 201, 219);
  textSize(12);
  text('Drag to draw  •  1–6 colors  •  ↑/↓ size  •  G grid  •  U undo  •  C clear  •  S save', 20, 48);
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
  if (key === 'g' || key === 'G') showGrid = !showGrid;
  if (key === 'u' || key === 'U') strokes.pop();
  if (key === 'c' || key === 'C') strokes = [];
  if (key === 's' || key === 'S') saveCanvas('my-quick-draw', 'png');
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

function drawGrid() {
  stroke(57, 63, 81);
  strokeWeight(1);
  for (let x = 0; x < width; x += 25) line(x, 60, x, height);
  for (let y = 60; y < height; y += 25) line(0, y, width, y);
}
