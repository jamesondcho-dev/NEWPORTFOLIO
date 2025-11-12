//Title: Homework 1 - Landscape of Code
//Author: Jameson Cho
//Date: AU 2025
//Simple Description: sunset over mountains and a lake

function setup() {
  createCanvas(400, 400);
}

function draw() {
//sunset gradient
  background(79,85,97,255);
  fill(244,163,74,255);
  rect(0,250,1000,1000);
  fill(243,177,99,255);
  rect(0,210,1000,60);
  fill(209,172,128,255);
  rect(0,195,1000,60);
  fill(167,151,136,255);
  rect(0,175,1000,60);
  fill(138,130,130,255);
  rect(0,125,1000,80);
  
//sunset reflection
   fill(1000,1000,180);
  strokeWeight(0)
ellipse(250,305,110,50); 
  fill(1000,1000,250)
  ellipse (250,305,100,40);
  
//sun and stars
  fill(1000,1000,180);
  strokeWeight(0)
ellipse(250,255,72,72); 
  fill(1000,1000,1000)
  ellipse (250,255,63,63);
  ellipse(60,30,5,5);
  ellipse(140,80,3,3)
  
//hills, foreground and background
  fill(23,8,1,255);
  triangle(0,280,0,250,300,280);
  triangle(0,300,0,270,400,280);
  rect(0,350,1000,1000);
  triangle(0,320,0,350,150,350)
  triangle(500,500,50,390,400,270)
  triangle(900,400,600,300,20,350)
  
}

