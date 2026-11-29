// node scripts/gen-regions-sql.mjs  -> supabase/migrations/0002_seed_regions.sql
import { writeFileSync, readFileSync } from "node:fs";
const src = readFileSync(new URL("../src/lib/data/regions.ts", import.meta.url), "utf8");
const grab = (name) => [...src.split(`const ${name} = [`)[1].split("];")[0].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
const rows = [
  ...grab("JAWA").map((p) => [p, "jawa"]),
  ...grab("LUAR_JAWA").map((p) => [p, "luar_jawa"]),
];
const sql =
  "-- Seed 38 provinsi (digenerate dari src/lib/data/regions.ts)\ninsert into regions (provinsi, pulau) values\n" +
  rows.map(([p, k]) => `  ('${p}', '${k}')`).join(",\n") +
  "\non conflict (provinsi) do update set pulau = excluded.pulau;\n";
writeFileSync(new URL("../supabase/migrations/0002_seed_regions.sql", import.meta.url), sql);
console.log(rows.length, "provinsi");
