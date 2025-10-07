//
// Title: Landscape Of Code
// Author: Meredith Regal
// Date: Sept 8th 2025
// Simple Description: Simple landscape of a deserted island in the sea with a bright sun in the corner.
//Instructions: Click play to generate the landscape image! :)
// 

function setup() {
  createCanvas(400,400);
}

function draw() {
  background(132,221,250);
  
  /// sky
  
  fill(159,229,252);
  noStroke();
  rect(0,0,400,140);
  
  fill(189,238,255);
  noStroke();
  rect(0,0,400,50);
  
  ///sun
  
  fill(240,216,7);
  noStroke();
  ellipse(400,0,200,200);
  
  fill(242,204,7);
  noStroke();
  ellipse(400,0,130,130);

  /// sun lines
  
  stroke(237,135,9);
  strokeWeight(5);
  line(290,105,315,85);
  
  stroke(237,135,9);
  strokeWeight(5);
  line(350,143,360,115);
  
  stroke(237,135,9);
  strokeWeight(5);
  line(248,50,280,40);
  
  stroke(245,180,83);
  strokeWeight(3);
  line(259,15,275,13);

  stroke(245,180,83);
  strokeWeight(3);
  line(280,73,295,65);
  
  stroke(245,180,83);
  strokeWeight(3);
  line(327,113,337,100);

  stroke(245,180,83);
  strokeWeight(3);
  line(382,130,383,117);

  /// tree stem
  
  fill(125,47,5);
  noStroke();
  rect(143,90,15,100);
  
  /// leaves
  
  fill(120,204,37);
  noStroke();
  triangle(125,70,50,90,151,90);
  
  fill(120,204,37);
  noStroke();
  triangle(175,70,252,90,151,90);
  
  fill(73,176,25);
  noStroke();
  triangle(211,100,223,125,158,90);
  
  fill(73,176,25);
  noStroke();
  triangle(90,100,143,90,80,125);
  
  fill(165,225,137);
  noStroke();
  triangle(135,50,110,45,151,90);
  
  fill(165,225,137);
  noStroke();
  triangle(165,50,190,45,151,90);
  
  /// coconuts
  
  fill(138,88,30);
  noStroke();
  ellipse(157,96,15,15);
  
  fill(138,88,30);
  noStroke();
  ellipse(151,105,13,13);
  
  fill(138,88,30);
  noStroke();
  ellipse(161,105,13,13);
  
  /// sand + extra coconuts
  
  fill(232,199,121);
  noStroke();
  ellipse(150,275,200,200);
  
  fill(209,172,86);
  noStroke();
  ellipse(110,198,5,5);
  
  fill(209,172,86);
  noStroke();
  ellipse(103,192,5,5);
  
  fill(209,172,86);
  noStroke();
  ellipse(101,200,5,5);
  
  fill(138,88,30);
  noStroke();
  ellipse(170,180,13,13);
  
  fill(138,88,30);
  noStroke();
  ellipse(185,187,11,11);

  /// water
  
  fill(2,61,171);
  noStroke();
  rect(0,250,500,500);
  
  fill(23,96,232);
  noStroke();
  rect(0,250,500,25);
  
  fill(12,80,207);
  noStroke();
  rect(0,275,500,50);
  
  /// water waves
  
  fill(70,128,235);
  noStroke();
  triangle(25,235,30,250,0,250);
  
  fill(70,128,235);
  noStroke();
  triangle(55,235,60,250,30,250);
  
  fill(70,128,235);
  noStroke();
  triangle(85,235,90,250,60,250);
  
  fill(70,128,235);
  noStroke();
  triangle(115,235,120,250,90,250);
  
  fill(70,128,235);
  noStroke();
  triangle(145,235,150,250,120,250);
  
  fill(70,128,235);
  noStroke();
  triangle(175,235,180,250,150,250);
  
  fill(70,128,235);
  noStroke();
  triangle(205,235,210,250,180,250);
  
  fill(70,128,235);
  noStroke();
  triangle(235,235,240,250,210,250);
  
  fill(70,128,235);
  noStroke();
  triangle(265,235,270,250,240,250);
  
  fill(70,128,235);
  noStroke();
  triangle(295,235,300,250,270,250);
  
  fill(70,128,235);
  noStroke();
  triangle(325,235,330,250,300,250);
  
  fill(70,128,235);
  noStroke();
  triangle(355,235,360,250,330,250);
  
  fill(70,128,235);
  noStroke();
  triangle(385,235,390,250,360,250);
  
  fill(70,128,235);
  noStroke();
  triangle(415,235,420,250,390,250);
  
}