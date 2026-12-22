/* Tiny pixel-art stickers drawn from character grids. "#" = ink, "y" = yellow, "w" = white, "p" = pink, "." = empty. */

const palette: Record<string, string> = { "#": "#111111", y: "#ecd060", w: "#ffffff", p: "#ff8fb8", o: "#ff9461", g: "#7fd6a8", v: "#b9a6ff" };

function Pixels({ rows, className = "" }: { rows: string[]; className?: string }) {
  const w = rows[0].length;
  return (
    <svg viewBox={`0 0 ${w} ${rows.length}`} className={className} shapeRendering="crispEdges" aria-hidden>
      {rows.flatMap((row, y) =>
        [...row].map((c, x) => (c === "." ? null : <rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" fill={palette[c]} />)),
      )}
    </svg>
  );
}

export const PixelHeart = ({ className }: { className?: string }) => (
  <Pixels
    className={className}
    rows={[".##.##.", "#pp#pp#", "#pppwp#", "#ppppp#", ".#ppp#.", "..#p#..", "...#..."]}
  />
);

export const PixelSmiley = ({ className }: { className?: string }) => (
  <Pixels
    className={className}
    rows={["..####..", ".#yyyy#.", "#yy#y#y#", "#yyyyyy#", "#y#yy#y#", "#yy##yy#", ".#yyyy#.", "..####.."]}
  />
);

export const PixelStar = ({ className }: { className?: string }) => (
  <Pixels
    className={className}
    rows={["....#....", "...#y#...", "####y####", "#yyyyyyy#", ".#yyyyy#.", "..#yyy#..", ".#yy#yy#.", "#y#...#y#", "##.....##"]}
  />
);

export const PixelMail = ({ className }: { className?: string }) => (
  <Pixels
    className={className}
    rows={["##########", "#w#wwww#w#", "#ww#ww#ww#", "#www##www#", "#wwwwwwww#", "#wwwwwwww#", "##########"]}
  />
);

export const PixelArrowUp = ({ className }: { className?: string }) => (
  <Pixels className={className} rows={["..#..", ".###.", "#.#.#", "..#..", "..#..", "..#.."]} />
);

export const PixelMouse = ({ className }: { className?: string }) => (
  <Pixels className={className} rows={[".###.", "#.#.#", "#.#.#", "#...#", "#...#", ".###."]} />
);
