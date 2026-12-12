function setup() {
  createCanvas(600, 400);
  pixelDensity(1);
  colorMode(HSB, 100);
  loadPixels();

  let maxsteps = 100;

  for (let x = 0; x < width; x++) {
    for (let y = 0; y < height; y++) {
      // 1. Map screen pixels directly to cx and cy (fixed -1.0 to 1.0)
      let cx = map(x, 0, width, -2.5, 1.0);
      let cy = map(y, 0, height, -1.0, 1.0);

      let zx = 0;
      let zy = 0;
      let i = 0;

      // 2. Run the fractal loop
      while (zx * zx + zy * zy <= 4 && i < maxsteps) {
        let zxNew = (zx * zx) - (zy * zy) + cx;
        let zyNew = (2 * zx * zy) + cy;
        zx = zxNew;
        zy = zyNew;
        i++;
      }

      // 3. Pick a color based on 'i' (how fast it escaped)
      if (i === maxsteps) {
        set(x, y, color(0, 0, 0)); // Trapped inside = Black
      } else {
        let hue = map(i, 0, maxsteps, 0, 100);
        set(x, y, color(hue, 100, 100)); // Escaped = Bright color
      }
    }
  }
  updatePixels();
}
