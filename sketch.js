let handPose;
let video;
let hands = [];

let shapes = []; 

let brightColors = [
  [255, 0, 150],  
  [0, 150, 255], 
  [255, 150, 0],  
  [0, 255, 100],    
  [255, 255, 0],   
  [150, 0, 255],    
];

function preload() {
  handPose = ml5.handPose();
}

function setup() {
  createCanvas(windowWidth, windowHeight);

  video = createCapture(VIDEO);
  video.size(windowWidth, windowHeight);
  video.hide();

  handPose.detectStart(video, gotHands);
}

function draw() {

    push();
    translate(width, 0);
    scale(-1, 1);
    image(video, 0, 0, width, height);
    pop();

  for (let i = shapes.length - 1; i >= 0; i--) {
    shapes[i].life--;
    if (shapes[i].life <= 0) {
      shapes.splice(i, 1);
      continue;
    }
    drawShape(shapes[i]);
  }

  if (hands.length > 0) {
    for (let h of hands) {
      let index = h.index_finger_tip;
      if (index === undefined) continue;

      if (h.handedness === 'Left') {
        shapes.push({
          type: 'circle',
          x: width - index.x,
          y: index.y,
          size: random(20, 40),
          color: random(brightColors),
          life: 30
        });
      } 
     
      else if (h.handedness === 'Right') {
        shapes.push({
          type: 'star',
          x: width - index.x,
          y: index.y,
          size: random(10, 20),
          color: random(brightColors),
          life: 30
        });
      }
    }
  }
}

function drawShape(s) {
  noStroke();
  fill(s.color[0], s.color[1], s.color[2], map(s.life, 0, 30, 50, 255));
  if (s.type === 'circle') {
    ellipse(s.x, s.y, s.size);
  } else if (s.type === 'star') {
    drawStar(s.x, s.y, s.size/2, s.size, 5);
  }
}

function drawStar(x, y, radius1, radius2, npoints) {
  let angle = TWO_PI / npoints;
  let halfAngle = angle / 2.0;
  beginShape();
  for (let a = 0; a < TWO_PI; a += angle) {
    let sx = x + cos(a) * radius2;
    let sy = y + sin(a) * radius2;
    vertex(sx, sy);
    sx = x + cos(a + halfAngle) * radius1;
    sy = y + sin(a + halfAngle) * radius1;
    vertex(sx, sy);
  }
  endShape(CLOSE);
}

function gotHands(results) {
  hands = results;
}
 function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  video.size(windowWidth, windowHeight);
}