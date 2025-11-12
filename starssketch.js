
function setup() {
  createCanvas(500,500);
  frameRate(13);
  noStroke()
}

  function draw() {
    background(0,200,250);
    let n = random(100,1000)
  for (var i=0; i<n; i++){
    fill(255)
    let xPos = random(0, 500);
    let yPos = random(0, 500);
    circle(xPos, yPos, random(0,2.5));

    
    
  }
        

}