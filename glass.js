const box = document.querySelector(".glass-box");
const map = document.querySelector("#displacement-map");

function updateGlass() {
  const width = Math.ceil(box.clientWidth);
  const height = Math.ceil(box.clientHeight);

  if (!width || !height) return;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  const image = ctx.createImageData(width, height);

  const bezel = 35;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const distances = [
        { d: x, dx: 1, dy: 0 },
        { d: width - x, dx: -1, dy: 0 },
        { d: y, dx: 0, dy: 1 },
        { d: height - y, dx: 0, dy: -1 }
      ];

      const edge = distances.reduce((a, b) =>
        a.d < b.d ? a : b
      );

      const t = Math.min(edge.d / bezel, 1);
      const strength = Math.sin(t * Math.PI) * (1 - t);

      const i = (y * width + x) * 4;

      image.data[i] = 128 + edge.dx * strength * 127;
      image.data[i + 1] = 128 + edge.dy * strength * 127;
      image.data[i + 2] = 128;
      image.data[i + 3] = 255;
    }
  }

  ctx.putImageData(image, 0, 0);

  map.setAttribute("width", width);
  map.setAttribute("height", height);
  map.setAttribute("href", canvas.toDataURL());
}

new ResizeObserver(updateGlass).observe(box);
updateGlass();