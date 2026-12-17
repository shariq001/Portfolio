const { sin, cos, PI } = Math;
const bits = Array.from({ length: 145 }, (_, i) => [
  sin(i * 566) * 292,
  cos(i * 39) * 232,
  2 + (i % 11),
  i * 0.32,
]);
export function render(
  c: CanvasRenderingContext2D,
  t: number,
  ax: number,
  ay: number,
  lightMode: boolean,
) {
  const k = c.canvas.width / 680;
  c.setTransform(k, 0, 0, k, c.canvas.width / 2, c.canvas.height / 2);
  c.clearRect(-340, -310, 680, 620);
  const a = "#55ffed",
    b = "#52bbff",
    d = "#956aff",
    white = "#eaffff";
  function line(pts: [number, number][], col: string, w = 1, blur = 0) {
    c.beginPath();
    pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.strokeStyle = col;
    c.lineWidth = w;
    c.shadowColor = col;
    c.shadowBlur = blur * k;
    c.stroke();
    c.shadowBlur = 0;
  }
  function glow(x: number, y: number, r: number, col: string) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, col);
    g.addColorStop(1, col.slice(0, 7) + "00");
    c.fillStyle = g;
    c.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  function dot(x: number, y: number, r: number, col: string) {
    c.beginPath();
    c.arc(x, y, r, 0, PI * 2);
    c.fillStyle = col;
    c.fill();
  }
  function pulse(x: number, y: number, r: number, col: string) {
    glow(x, y, r * 6, col + "8a");
    dot(x, y, r, col);
    dot(x, y, r * 0.56, white);
  }
  glow(0, -80, 270, "#00c9ff24");
  glow(55, 108, 245, "#6634ff38");
  c.save();
  c.translate(ax * 9, ay * 9);
  for (const [x, y, s, m] of bits) {
    c.globalAlpha = 0.46 + 0.41 * sin(t * 1.2 + m);
    dot(
      x + sin(t * 0.46 + m) * 12,
      y + cos(t * 0.5 + m) * 16,
      s / 10,
      y < 0 ? a : b,
    );
  }
  c.globalAlpha = 1;
  for (const sign of [-1, 1])
    for (let i = -6; i <= 6; i++) {
      const x = sign * (150 - Math.abs(i) * 9),
        y = 86 + i * 14,
        xx = x + sign * 94,
        yy = y + (i < 0 ? -1 : 1) * 47,
        end = xx + sign * (44 + 19 * cos(i)),
        col = i < -2 ? b : i < 2 ? "#728dff" : d;
      line(
        [
          [x, y],
          [xx, yy],
          [end, yy],
        ],
        col + "4d",
        1.15,
      );
      dot(end, yy, 2, col + "ad");
      const u = (t * 0.28 + i * 3.27 + 20) % 1;
      pulse(
        x + (end - x) * u,
        y + (yy - y) * Math.min(1, (u * (end - x)) / (xx - x)),
        1.7,
        col,
      );
    }
  c.translate(ax * 7, ay * 7 + sin(t * 1.1) * 6);
  function plane(
    y: number,
    size: number,
    h: number,
    color: string,
    level: number,
  ) {
    const sy = 0.526 + ay * 0.027,
      sz = size / Math.SQRT2;
    function face(
      offset: number,
      fill: string | CanvasGradient,
      edge: string,
      width: number,
      blur = 0,
    ) {
      c.save();
      c.translate(0, y + offset);
      c.scale(1, sy);
      c.rotate(PI / 4);
      c.beginPath();
      c.roundRect(-sz, -sz, sz * 2, sz * 2, 21);
      c.fillStyle = fill;
      c.fill();
      c.shadowBlur = blur * k;
      c.shadowColor = color;
      c.strokeStyle = edge;
      c.lineWidth = width;
      c.stroke();
      c.restore();
    }
    glow(0, y, size * 0.96, color + "42");
    for (let i = h; i > 0; i -= 2)
      face(
        i,
        "#080e23",
        i === h ? color : color + (i % 6 === 0 ? "53" : "26"),
        i === h ? 2 : 1,
        i === h ? 12 : 0,
      );
    const g = c.createLinearGradient(-size, y + 18, size, y - 35);
    g.addColorStop(0, color + "ac");
    g.addColorStop(0.18, "#101c38");
    g.addColorStop(0.55, level === 0 ? "#0b2740" : "#101430");
    g.addColorStop(0.84, "#101832");
    g.addColorStop(1, color + "aa");
    face(0, g, color, 2.8, 12);
    face(-2, "#00000000", white + "af", 1.1);
    c.save();
    c.translate(0, y);
    c.scale(1, sy);
    c.rotate(PI / 4);
    for (const off of [8, 13, 26, 31]) {
      c.beginPath();
      c.roundRect(-sz + off, -sz + off, 2 * (sz - off), 2 * (sz - off), 13);
      c.strokeStyle = color + (off === 8 ? "ab" : "48");
      c.lineWidth = 1.3;
      c.stroke();
    }
    for (let j = -10; j <= 10; j++) {
      for (const s of [-1, 1]) {
        const u = j * sz * 0.079;
        line(
          [
            [u, s * (sz - 15)],
            [u, s * (sz - 22)],
          ],
          color + "9b",
          2,
        );
        line(
          [
            [s * (sz - 15), u],
            [s * (sz - 22), u],
          ],
          color + "9b",
          2,
        );
      }
    }
    for (let i = -6; i <= 6; i++)
      for (let j = -6; j <= 6; j++) dot(i * 13, j * 13, 1, color + "68");
    c.restore();
    for (const s of [-1, 1])
      for (let j = 0; j < 20; j++) {
        const u = 23 + (j * (size - 46)) / 20;
        const Y = y + sy * (size - u);
        line(
          [
            [s * u, Y + 4],
            [s * u, Y + h - 2],
          ],
          color + (j % 3 ? "67" : "be"),
          1.5,
        );
      }
    for (const s of [-1, 1]) {
      const u = 0.5 + 0.43 * sin(t * 1.8 + s * 1.5 + level);
      pulse(s * u * size, y + sy * size * (1 - u), 3, color);
    }
    if (level === 0) {
      glow(0, y, 98, "#02e2ff55");
      for (let i = 2; i >= 0; i--) {
        const Y = y - 20 + i * 21;
        line(
          [
            [-53, Y],
            [0, Y + 27],
            [53, Y],
          ],
          i === 0 ? white : i === 1 ? a : b,
          8,
          14,
        );
        if (!i)
          line(
            [
              [-55, Y + 1],
              [0, Y - 27],
              [55, Y + 1],
            ],
            white,
            8,
            12,
          );
      }
    }
  }
  const gap = 95 + sin(t) * 5;
  for (let n = 2; n >= 0; n--) {
    const y = gap * n - 112,
      col = [a, b, d][n];
    plane(y, 170 + n * 16, 18, col, n);
    if (n)
      for (let j = -7; j <= 7; j++) {
        const x = j * 17,
          Y = y + 70 - Math.abs(x) * 0.53;
        line(
          [
            [x, Y],
            [x, Y - gap],
          ],
          col + "45",
          1,
        );
        const u = (t * 0.6 + j * 0.385 + 10) % 1;
        line(
          [
            [x, Y - u * gap],
            [x, Y - u * gap + 9],
          ],
          col + "a0",
          1.5,
          4,
        );
        dot(x, Y - u * gap, 1.5, white);
      }
  }
  c.restore();
  for (const [i, s, x, y, txt, col] of [
    [0, 1, 194, -186, "AI agents", a],
    [1, -1, -191, -69, "MCP", b],
    [2, 1, 204, 218, "Data", d],
  ] as const) {
    const X = s * (116 + ax * 4),
      Y = [-105, -3, 110][i] + sin(t * 1.1) * 6;
    line(
      [
        [X, Y],
        [x, y],
        [x + s * 16, y],
      ],
      lightMode ? "#45658a" : col + "99",
      1.1,
    );
    pulse(X, Y, 3, col);
    c.font = "15px Mono, monospace";
    c.textAlign = s > 0 ? "left" : "right";
    c.fillStyle = lightMode ? "#192946" : "#c6ddf9";
    c.fillText(txt, x + s * 22, y + 5);
  }
}
