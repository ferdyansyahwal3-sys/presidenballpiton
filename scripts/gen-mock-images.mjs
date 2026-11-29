// node scripts/gen-mock-images.mjs -> public/mock/<morph>-{1,2,3}.svg (placeholder ilustrasi, bukan foto asli)
import { writeFileSync } from "node:fs";
const P = {
  banana:  ["#F2D04A", "#FFF6D6", "#3A2A0C", "#EBD9B0"],
  pastel:  ["#E8B83C", "#C98E1F", "#FFF1C9", "#EBD9B0"],
  mojave:  ["#B98F4E", "#7A5A2A", "#E9D3A6", "#EBD9B0"],
  piebald: ["#F6EFE2", "#7A4A22", "#2B1608", "#E6D5B8"],
  clown:   ["#E07B2A", "#F6EFE2", "#4A2410", "#EBD9B0"],
  enchi:   ["#D98A2B", "#8A4B16", "#F3D9A4", "#EBD9B0"],
  normal:  ["#5A3A1E", "#C79A57", "#24140A", "#EBD9B0"],
  albino:  ["#F8E27A", "#FFFFFF", "#F2A6A0", "#EBD9B0"],
};
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
for (const [name, [a, b, c, bg]] of Object.entries(P)) {
  for (let v = 1; v <= 3; v++) {
    seed = name.length * 97 + v * 31;
    const cx = 400, cy = 400;
    let body = "", spots = "";
    const turns = 3.2 + v * 0.4;
    const pts = [];
    for (let t = 0; t <= turns * 2 * Math.PI; t += 0.08) {
      const r = 60 + t * 20 + Math.sin(t * 2 + v) * 6;
      pts.push([cx + Math.cos(t + v) * r, cy + Math.sin(t + v) * r * 0.82]);
    }
    const d = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
    body = `<path d="${d}" fill="none" stroke="${c}" stroke-width="58" stroke-linecap="round" stroke-linejoin="round" opacity=".28" transform="translate(6 10)"/>
<path d="${d}" fill="none" stroke="${a}" stroke-width="52" stroke-linecap="round" stroke-linejoin="round"/>`;
    pts.forEach((p, i) => {
      if (i % 5 === 0) spots += `<ellipse cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" rx="${10 + rnd() * 9}" ry="${8 + rnd() * 8}" fill="${i % 10 ? b : c}" opacity=".85"/>`;
    });
    const h = pts[pts.length - 1];
    const head = `<ellipse cx="${h[0].toFixed(1)}" cy="${h[1].toFixed(1)}" rx="38" ry="28" fill="${a}"/><circle cx="${(h[0] + 8).toFixed(1)}" cy="${(h[1] - 8).toFixed(1)}" r="5" fill="${c}"/>`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800"><defs><radialGradient id="g" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="${bg}"/><stop offset="1" stop-color="#C9AE84"/></radialGradient></defs><rect width="800" height="800" fill="url(#g)"/>${body}${spots}${head}</svg>`;
    writeFileSync(new URL(`../public/mock/${name}-${v}.svg`, import.meta.url), svg);
  }
}
console.log("ok");
