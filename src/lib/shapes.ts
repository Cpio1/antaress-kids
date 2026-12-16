/**
 * Формы для фотографий и фигур. Все пути заданы в координатах 0…1, поэтому одна и та же
 * форма работает и как SVG-фигура, и как clip-path с clipPathUnits="objectBoundingBox".
 */
type Polar = (angle: number) => number;

function polar(radius: Polar, steps = 96): string {
  const pts: string[] = [];
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2 - Math.PI / 2;
    const r = radius(a + Math.PI / 2);
    pts.push(`${(0.5 + r * Math.cos(a)).toFixed(3)} ${(0.5 + r * Math.sin(a)).toFixed(3)}`);
  }
  return `M${pts.join("L")}Z`;
}

export const shapes = {
  cloud:
    "M.2 .9C.08 .91 0 .8 .02 .67C0 .55 .06 .45 .15 .42C.14 .24 .27 .1 .42 .13C.52 -.02 .74 0 .81 .18C.93 .2 1 .33 .97 .46C1.02 .6 .97 .76 .85 .81C.79 .95 .64 1 .54 .91C.45 1.01 .28 1.01 .2 .9Z",
  arch: "M0 1V.4C0 .16 .2 0 .5 0S1 .16 1 .4V1Z",
  drop: "M.52 0C.6 .16 .98 .34 .98 .64C.98 .86 .78 1 .5 1S.02 .86 .02 .62C.02 .36 .42 .2 .52 0Z",
  bean: "M.3 .03C.5 -.04 .64 .1 .78 .1C.96 .12 1.03 .32 .98 .54C.93 .8 .74 1.02 .48 .98C.3 .95 .27 .84 .14 .76C-.02 .66 -.02 .42 .04 .28C.08 .14 .17 .07 .3 .03Z",
  wave: "M.02 .12C.16 -.03 .32 .02 .5 .07S.84 .06 .95 .02C1.02 .16 .95 .32 .96 .5S1.03 .82 .95 .93C.82 1.03 .67 .95 .5 .94S.18 1.03 .05 .96C-.03 .82 .04 .68 .04 .5S-.03 .26 .02 .12Z",
  leaf: "M.02 .02C.5 -.04 1 .12 .99 .55C.98 .84 .76 1 .5 .99C.16 .98 -.04 .62 .02 .02Z",
  egg: "M.5 0C.78 0 1 .3 1 .6C1 .86 .78 1 .5 1S0 .86 0 .6C0 .3 .22 0 .5 0Z",
  flower: polar((a) => 0.435 + 0.06 * Math.cos(6 * a)),
  petals5: polar((a) => 0.42 + 0.075 * Math.cos(5 * a)),
  sunburst: polar((a) => 0.465 + 0.03 * Math.cos(14 * a), 168),
  blob: polar((a) => 0.44 + 0.032 * Math.cos(2 * a + 0.8) + 0.026 * Math.cos(3 * a + 2)),
  circle: polar(() => 0.5),
  star: "M.5 .03C.55 .03 .59 .07 .62 .13L.69 .28C.7 .31 .73 .33 .77 .34L.92 .36C1 .37 1.02 .46 .97 .51L.85 .63C.82 .66 .81 .69 .82 .73L.85 .88C.86 .96 .79 1 .72 .97L.57 .89C.53 .87 .48 .87 .44 .89L.29 .97C.21 1 .14 .95 .16 .87L.19 .72C.2 .68 .19 .65 .16 .62L.04 .5C-.02 .45 .01 .37 .09 .36L.24 .34C.28 .33 .3 .31 .32 .28L.38 .13C.41 .07 .45 .03 .5 .03Z",
} as const;

export type ShapeName = keyof typeof shapes;
export const shapeNames = Object.keys(shapes) as ShapeName[];
