//Title: HW3: The Graph
//Author: Jameson Cho
//Date: 9/22/25
//Simple Description: generates a graph

let endPointY = 350;

function setup() {
  createCanvas(400, 400);

//draw background with grid
  background(225);
    noLoop()


  }   
function draw() {  
  background(255);
  grid();
  lines();
  stocks();
  
  //triangle(350,mouseY,340,mouseY,360,mouseY)
  //line(350,mouseY,340,abs(mouseY))
  //line(350,mouseY,360,(mouseY))
  

}


  function mouseClicked(){
    endPointY = mouseY;   
    redraw();

//let top = 35  
//let bottom = 350
//let constrain(mouseY, top, bottom)
    
}


function stocks() {
  
  //stock color
  if(mouseY > 260) {
    stroke(250,0,0)}
  else if(mouseY > 180) {stroke (250, 212, 0)}
else {stroke(0, 184, 107)} 
  
    
noFill();
  strokeWeight(5);
  
  r = random(346,100);
  x = random(300,50);
  a = random(300,50);
  b = random(330,100);
  c = random(330,100);
  d = random(330,100);
  z = random(300,150);
  f = random (200,250);
  
beginShape();
  
  vertex(54,r);
  vertex(70,d);
  vertex(100,f)
  vertex(150,c);
  vertex (175,z)
  vertex(200,b);
  vertex(250,a);
  vertex(300,x);
  vertex(350,endPointY);
  
  endShape();
  
}



//draw lines on background
function lines(){
      
        strokeWeight(3)
stroke(90)
      line(50, 350, 370, 350)
  line(50,350,50,35)
      }


    //GRID background
function grid(){
  strokeWeight(1);
    let n = 100;
  let m = 100;

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      stroke(230);
      rect(i * 25, j * 25, 25);
      //print(i+","+j);
}
} 
}
  

  


