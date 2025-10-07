function setup() {
  createCanvas(500, 500);
  frameRate(7);
  noLoop();
}

function draw() {
  r = random(1, 255);
  g = random(1, 255);
  b = random(1, 255);
  background(r, g, b, 175);

  let count = 25;

  for (let i = 0; i < count; i++) {
    r = random(1, 255);
    g = random(1, 255);
    b = random(1, 255);

    noStroke();
    fill(r, b, g, 20);

    //random position values:
    let x = int(random(0, 500));
    let y = int(random(0, 500));
    let bloom = int(random(5, 30));

    ellipse(x, y, bloom);
  }

  //FIRST SET OF CIRCLES
  let x = random(500);
  let y = random(500);
  r = random(1, 255);
  g = random(1, 255);
  b = random(1, 255);
  a = random(25, 255);
  let p = random(100, 250);

  let lizard = int(random(1, 5));
  noStroke();
  fill(r, g, b, a);

  let n = 10;

  for (var i = 0; i < n; i++) {
    ellipse(x + i * p, y + i * p, lizard * 25);
  }

  //SECOND SET OF CIRCLES
  let c = random(500);
  let q = random(500);
  r = random(1, 255);
  g = random(1, 255);
  b = random(1, 255);
  a = random(1, 255);
  let m = random(100, 250);

  let fish = int(random(1, 5));
  noStroke();
  fill(r, g, b, a);

  let t = 10;

  for (var i = 0; i < t; i++) {
    ellipse(c + i * m, q + i * m, fish * 50);
  }

  //THIRD SET OF CIRCLES
  let w = random(500);
  let u = random(500);
  r = random(1, 255);
  g = random(1, 255);
  b = random(1, 255);
  a = random(1, 255);
  let s = random(100, 250);

  let bird = int(random(1, 5));
  noStroke();
  fill(r, g, b, a);

  let o = 10;

  for (var i = 0; i < o; i++) {
    ellipse(w + i * s, u + i * s, bird * 75);
  }

  //FOURTH SET OF CIRCLES
  let f = random(500);
  let k = random(500);
  r = random(1, 255);
  g = random(1, 255);
  b = random(1, 255);
  a = random(1, 255);
  let v = random(100, 250);

  let cat = int(random(1, 5));
  noStroke();
  fill(r, g, b, a);

  let z = 10;

  for (var i = 0; i < z; i++) {
    ellipse(f + i * v, k + i * v, cat * 100);
  }

  //FIFTH SET OF CIRCLES
  let h = random(500);
  let j = random(500);
  r = random(1, 255);
  g = random(1, 255);
  b = random(1, 255);
  a = random(1, 255);
  let d = random(100, 250);

  let dog = int(random(1, 5));
  noStroke();
  fill(r, g, b, a);

  let l = 10;

  for (var i = 0; i < z; i++) {
    ellipse(h + i * d, j + i * d, dog * 125);
  }
}
function mousePressed() {
  redraw();
}
