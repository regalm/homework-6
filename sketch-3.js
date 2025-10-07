function setup() {
  createCanvas(400, 400);
}

function draw() {
  let dayTime = color(141, 223, 252);
  let nightTime = color(125, 20, 117);
  let amt = map(mouseY, 0, width, 0, 1);
  let dayCycle = lerpColor(dayTime, nightTime, amt);

  background(dayCycle);

  var x2 = mouseX;
  var y2 = mouseY;
  var h2 = mouseY;

  let diameter = map(mouseX, mouseY, width, 0.25, 2.5, true);
  noStroke();

  // SUN RAYS

  let lightRays = color(141, 223, 252);
  let darkRays = color(145, 17, 65);
  let sunRays = lerpColor(lightRays, darkRays, amt);
  fill(sunRays);
  triangle(150, 0, 200, 400, 250, 0);
  triangle(50, -50, 200, 400, -50, 50);
  triangle(350, -50, 200, 400, 450, 50);

  // SUN

  let sunny = color(242, 190, 70);
  let dark = color(255, 243, 220);
  let sunColor = lerpColor(sunny, dark, amt);
  let growth = 100;
  fill(sunColor);
  ellipse(x2, y2, growth * diameter);

  // CLOUDS

  let day = color(255, 255, 255);
  let night = color(204, 73, 97);
  let cloudColor = lerpColor(day, night, amt);
  fill(cloudColor);
  noStroke();
  arc(mouseX - 200, 30, 35, 30, PI + TWO_PI, TWO_PI);
  arc(mouseX - 190, 30, 35, 55, PI + TWO_PI, TWO_PI);
  arc(mouseX - 175, 30, 35, 45, PI + TWO_PI, TWO_PI);
  arc(mouseX - 160, 30, 40, 30, PI + TWO_PI, TWO_PI);

  fill(cloudColor);
  noStroke();
  arc(mouseX - 275, 140, 35, 30, PI + TWO_PI, TWO_PI);
  arc(mouseX - 265, 140, 35, 55, PI + TWO_PI, TWO_PI);
  arc(mouseX - 250, 140, 35, 45, PI + TWO_PI, TWO_PI);
  arc(mouseX - 235, 140, 40, 30, PI + TWO_PI, TWO_PI);

  fill(cloudColor);
  noStroke();
  arc(mouseX, 100, 35, 30, PI + TWO_PI, TWO_PI);
  arc(mouseX + 10, 100, 35, 55, PI + TWO_PI, TWO_PI);
  arc(mouseX + 25, 100, 35, 45, PI + TWO_PI, TWO_PI);
  arc(mouseX + 40, 100, 40, 30, PI + TWO_PI, TWO_PI);

  fill(cloudColor);
  noStroke();
  arc(mouseX + 50, 200, 35, 30, PI + TWO_PI, TWO_PI);
  arc(mouseX + 60, 200, 35, 55, PI + TWO_PI, TWO_PI);
  arc(mouseX + 75, 200, 35, 45, PI + TWO_PI, TWO_PI);
  arc(mouseX + 90, 200, 40, 30, PI + TWO_PI, TWO_PI);

  fill(cloudColor);
  noStroke();
  arc(mouseX - 150, 220, 35, 30, PI + TWO_PI, TWO_PI);
  arc(mouseX - 140, 220, 35, 55, PI + TWO_PI, TWO_PI);
  arc(mouseX - 125, 220, 35, 45, PI + TWO_PI, TWO_PI);
  arc(mouseX - 110, 220, 40, 30, PI + TWO_PI, TWO_PI);

  fill(cloudColor);
  noStroke();
  arc(mouseX + 175, 65, 35, 30, PI + TWO_PI, TWO_PI);
  arc(mouseX + 185, 65, 35, 55, PI + TWO_PI, TWO_PI);
  arc(mouseX + 200, 65, 35, 45, PI + TWO_PI, TWO_PI);
  arc(mouseX + 215, 65, 40, 30, PI + TWO_PI, TWO_PI);

  // HILLS

  fill(54, 202, 125);
  ellipse(220, 308, 250, h2, 200);

  fill(66, 177, 117);
  ellipse(91, 340, 296, h2, 200);

  fill(61, 152, 97);
  ellipse(335, 400, 335, h2, 35);

  // MOUNTAINS

  fill(130, 133, 173);
  triangle(400, 400, 200, y2 + 20, 0, 400);

  fill(90, 98, 140);
  triangle(330, 400, 100, y2 + 65, -40, 400);

  fill(64, 66, 110);
  triangle(420, 400, 340, y2 + 100, 260, 400);
}
