//Title: Random Dots
//Author: Jameson Cho
//Date: 9/10/25
//Simple Description:

function setup() {
  createCanvas(500, 500);
  noStroke()
  frameRate(3)
}

function mousePressed() {
  frameRate(0)
}
  function mouseReleased(){
    frameRate(3)
}

  function draw() {
  background(random(1,10),random(150,200), random(150,200), random(150,255));
  
    let n = random(0,100)
  for (var i=0; i<n; i++){
    fill(random(255,255), random(255,255), random(255,255), random(0,255))
    let xPos = random(0, 500);
    let yPos = random(0, 500);
    circle(xPos, yPos, random(0,30));
  }
}
