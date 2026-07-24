/* 16-bit dithered Singapore night skyline, hand-built on a 192x72 pixel grid.
   Checkerboard dither bands between sky colors are done with SVG patterns so
   the markup stays small. Marina Bay Sands, the Flyer, the ArtScience lotus,
   and an SIA plane crossing the sky. */

const W = 192;
const H = 72;
const HORIZON = 52;

const C = {
  sky0: "#050505",
  sky1: "#140607",
  sky2: "#260a0c",
  sky3: "#3d0f10",
  glow: "#5a1512",
  far: "#2b0c11",
  near: "#0a0a0c",
  nearHi: "#17171c",
  mbs: "#181820",
  mbsHi: "#26262f",
  deck: "#30303c",
  deckHi: "#3d3d4a",
  ring: "#3b3b4e",
  water: "#0d0508",
  moon: "#e7e5e4",
  star: "#a8a29e",
  amber: "#f59e0b",
  red: "#ef4444",
  green: "#22c55e",
  amberDim: "#92580a",
  redDim: "#7f1d1d",
};

const px = [];
const put = (x, y, w, h, fill) => px.push({ x, y, w, h, fill });

/* ---- sky: solid bands + dithered transitions (patterns) ---- */
const bands = [
  [0, 16, C.sky0],
  [16, 18, "url(#d01)"],
  [18, 26, C.sky1],
  [26, 28, "url(#d12)"],
  [28, 36, C.sky2],
  [36, 38, "url(#d23)"],
  [38, 44, C.sky3],
  [44, 46, "url(#d3g)"],
  [46, HORIZON, C.glow],
];
bands.forEach(([y0, y1, fill]) => put(0, y0, W, y1 - y0, fill));

/* ---- moon + stars ---- */
[[33, 8, 4, 4], [32, 9, 6, 2], [34, 7, 2, 6]].forEach(([x, y, w, h]) =>
  put(x, y, w, h, C.moon)
);
[
  [8, 6], [20, 14], [45, 4], [70, 6], [83, 16], [95, 3],
  [108, 9], [121, 14], [133, 5], [148, 11], [160, 4], [172, 13],
  [183, 7], [14, 22], [140, 19], [188, 21],
].forEach(([x, y]) => put(x, y, 1, 1, C.star));

/* ---- far building layer ---- */
[
  [0, 34, 8], [10, 30, 9], [22, 36, 10], [34, 28, 7],
  [78, 31, 9], [88, 35, 7], [148, 30, 9], [160, 34, 10], [176, 28, 8],
].forEach(([x, top, w]) => put(x, top, w, HORIZON - top, C.far));

/* ---- near buildings: CBD cluster ---- */
const nearBlocks = [
  [4, 26, 8], [14, 20, 7], [24, 30, 5], [31, 16, 9],
  [80, 24, 6], [154, 24, 7], [163, 18, 9], [174, 27, 6], [182, 21, 8],
];
nearBlocks.forEach(([x, top, w]) => {
  put(x, top, w, HORIZON - top, C.near);
  put(x, top, 1, HORIZON - top, C.nearHi); /* 16-bit edge highlight */
});
/* antenna tips */
put(34, 13, 1, 3, C.near);
put(38, 14, 1, 2, C.near);
put(167, 15, 1, 3, C.near);

/* ---- Singapore Flyer: big bright wheel, spokes, pods, legs ---- */
const CX = 57;
const CY = 30;
const R = 13;
const ring = new Set();
for (let x = -R; x <= R; x++) {
  const y = Math.round(Math.sqrt(R * R - x * x));
  ring.add(`${CX + x},${CY + y}`);
  ring.add(`${CX + x},${CY - y}`);
  ring.add(`${CX + y},${CY + x}`);
  ring.add(`${CX - y},${CY + x}`);
}
ring.forEach((key) => {
  const [x, y] = key.split(",").map(Number);
  put(x, y, 1, 1, C.ring);
});
/* spokes: vertical, horizontal, diagonals */
put(CX, CY - R + 1, 1, 2 * R - 1, C.ring);
put(CX - R + 1, CY, 2 * R - 1, 1, C.ring);
for (let i = 1; i < 9; i++) {
  put(CX + i, CY + i, 1, 1, C.ring);
  put(CX - i, CY - i, 1, 1, C.ring);
  put(CX + i, CY - i, 1, 1, C.ring);
  put(CX - i, CY + i, 1, 1, C.ring);
}
put(CX - 1, CY - 1, 3, 3, C.deck); /* hub */
/* capsules: lit pods around the rim */
[
  [CX, CY - R], [CX + 9, CY - 9], [CX + R, CY], [CX + 9, CY + 9],
  [CX, CY + R], [CX - 9, CY + 9], [CX - R, CY], [CX - 9, CY - 9],
].forEach(([x, y], i) => {
  put(x - 1, y - 1, 3, 2, C.deck);
  put(x - 1, y, 2, 1, i % 2 === 0 ? C.amber : C.amberDim);
});
/* A-frame legs + terminal */
for (let i = 0; i < 9; i++) {
  put(CX - 1 - i, CY + R + i, 1, 1, C.near);
  put(CX + 1 + i, CY + R + i, 1, 1, C.near);
}
put(CX - 10, HORIZON - 1, 20, 1, C.near);
put(CX - 7, HORIZON - 3, 14, 2, C.near);

/* ---- Marina Bay Sands: three big towers + skypark with bow ---- */
const mbsTowers = [
  [96, 9],
  [109, 9],
  [122, 9],
];
mbsTowers.forEach(([x, w]) => {
  put(x, 18, w, HORIZON - 18, C.mbs);
  put(x, 18, 2, HORIZON - 18, C.mbsHi); /* lit face */
  put(x - 1, HORIZON - 4, 1, 4, C.mbs); /* splayed leg */
  put(x + w, HORIZON - 4, 1, 4, C.mbs);
});
/* skypark deck spanning all three towers */
put(92, 13, 43, 4, C.deck);
put(92, 13, 43, 1, C.deckHi);
/* bow overhang to the left with upturned tip */
put(86, 13, 6, 3, C.deck);
put(83, 12, 4, 3, C.deckHi);
/* lit deck edge */
for (let x = 84; x < 134; x += 3) put(x, 16, 1, 1, C.amberDim);
/* trees on the skypark */
[95, 102, 116, 128].forEach((x) => put(x, 11, 2, 2, C.green));

/* ---- ArtScience Museum: lotus fan ---- */
[4, 7, 10, 12, 10, 7, 4].forEach((h, i) =>
  put(139 + i, HORIZON - h, 1, h, C.near)
);

/* ---- lit windows on near towers + MBS ---- */
const windowRects = [
  ...nearBlocks,
  ...mbsTowers.map(([x, w]) => [x, 18, w]),
];
windowRects.forEach(([bx, top, w]) => {
  for (let x = bx + 1; x < bx + w - 1; x += 2) {
    for (let y = top + 2; y < HORIZON - 2; y += 3) {
      const hash = (x * 31 + y * 17) % 29;
      if (hash === 0) put(x, y, 1, 1, C.red);
      else if (hash < 5) put(x, y, 1, 1, C.amber);
      else if (hash === 7) put(x, y, 1, 1, C.green);
    }
  }
});

/* ---- water: dithered glow line + reflections ---- */
put(0, HORIZON, W, 2, "url(#dwg)");
put(0, HORIZON + 2, W, H - HORIZON - 2, C.water);
[
  [57, 4, C.redDim], [92, 3, C.amberDim], [100, 6, C.amberDim],
  [113, 5, C.redDim], [126, 6, C.amberDim], [142, 4, C.redDim],
  [33, 5, C.amberDim], [166, 4, C.redDim], [17, 3, C.redDim],
].forEach(([x, len, fill]) => {
  for (let y = HORIZON + 3; y < HORIZON + 3 + len * 2; y += 2) {
    put(x, y, 1, 1, fill);
  }
});
[[46, 58], [80, 62], [120, 66], [150, 60], [24, 64], [176, 63]].forEach(
  ([x, y]) => put(x, y, 2, 1, "#3f1216")
);

const dither = (id, a, b) => (
  <pattern id={id} width="2" height="2" patternUnits="userSpaceOnUse">
    <rect width="2" height="2" fill={a} />
    <rect x="0" y="0" width="1" height="1" fill={b} />
    <rect x="1" y="1" width="1" height="1" fill={b} />
  </pattern>
);

/* SIA-style plane: white fuselage, gold tail, blue cheatline */
function Plane() {
  return (
    <div className="absolute left-[-15%] top-[8%] h-5 w-[4.5rem] animate-[fly-across_55s_linear_infinite] sm:h-6 sm:w-[5.5rem]">
      <svg
        viewBox="0 0 16 6"
        shapeRendering="crispEdges"
        className="h-full w-full [image-rendering:pixelated]"
      >
        <rect x="1" y="2" width="13" height="2" fill="#d6d3d1" />
        <rect x="14" y="3" width="1" height="1" fill="#a8a29e" />
        <rect x="1" y="0" width="2" height="2" fill="#f59e0b" />
        <rect x="2" y="3" width="12" height="1" fill="#1d4ed8" />
        <rect x="6" y="4" width="4" height="1" fill="#a8a29e" />
        <rect x="7" y="1" width="3" height="1" fill="#a8a29e" />
        <rect x="0" y="2" width="1" height="1" fill="#ef4444">
          <animate
            attributeName="opacity"
            values="1;0;1"
            dur="1s"
            repeatCount="indefinite"
          />
        </rect>
      </svg>
    </div>
  );
}

function PixelSkyline() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 h-[60vh] overflow-hidden"
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMax slice"
        shapeRendering="crispEdges"
        className="h-full w-full [image-rendering:pixelated]"
      >
        <defs>
          {dither("d01", C.sky0, C.sky1)}
          {dither("d12", C.sky1, C.sky2)}
          {dither("d23", C.sky2, C.sky3)}
          {dither("d3g", C.sky3, C.glow)}
          {dither("dwg", C.glow, C.water)}
        </defs>
        {px.map((r, i) => (
          <rect
            key={i}
            x={r.x}
            y={r.y}
            width={r.w}
            height={r.h}
            fill={r.fill}
          />
        ))}
        {/* MBS aviation beacon */}
        <rect x="133" y="12" width="1" height="1" fill={C.red}>
          <animate
            attributeName="opacity"
            values="1;0.15;1"
            dur="2s"
            repeatCount="indefinite"
          />
        </rect>
      </svg>
      <Plane />
      {/* fade into the page */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-black" />
      <div className="absolute inset-0 bg-black/30" />
    </div>
  );
}

export default PixelSkyline;
