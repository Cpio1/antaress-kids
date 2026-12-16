/** Границы между секциями. У каждой пары секций своя линия. */
const paths = {
  wave: "M0 60C160 10 300 6 470 40S790 84 960 44S1270 4 1440 46V100H0Z",
  arc: "M0 100C360 18 1080 18 1440 100Z",
  hills: "M0 78C120 22 260 18 380 62C470 8 640 2 760 58C850 26 960 24 1060 66C1180 14 1330 18 1440 52V100H0Z",
  scallop: `M0 100V50${Array.from({ length: 16 }, () => "q45 -62 90 0").join("")}V100Z`,
  slope: "M0 30C220 96 420 92 640 66S1120 -14 1440 34V100H0Z",
  drips: "M0 44C90 44 90 84 170 84S250 30 350 30S470 74 560 74S660 22 780 22S900 88 1010 88S1120 36 1220 36S1340 66 1440 60V100H0Z",
} as const;

export function Divider({ kind, className }: { kind: keyof typeof paths; className: string }) {
  return (
    <svg
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      aria-hidden
      focusable="false"
      className={`pointer-events-none absolute inset-x-0 -bottom-px h-8 w-full desk:h-12 ${className}`}
    >
      <path d={paths[kind]} fill="currentColor" />
    </svg>
  );
}
