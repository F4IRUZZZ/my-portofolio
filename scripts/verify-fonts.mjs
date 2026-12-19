// Verifikasi anggaran font (PRD §13) — gagal bila berkas hilang/melebihi batas.
// Jalankan: node scripts/verify-fonts.mjs   (setelah scripts/subset-font.ps1)
import { existsSync, statSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const KiB = 1024;
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dirFont = join(root, "public", "fonts");

const anggaran = {
  "mono-400.woff2": 36 * KiB,
  "serif-400.woff2": 24 * KiB,
  "serif-400-italic.woff2": 24 * KiB,
  "sans-var.woff2": 48 * KiB,
};
const TOTAL_MAKS = 140 * KiB;

let gagal = 0;
let total = 0;

if (!existsSync(dirFont)) {
  console.log("GAGAL: folder public/fonts belum ada — jalankan scripts/subset-font.ps1 dulu.");
  process.exit(1);
}

for (const [berkas, batas] of Object.entries(anggaran)) {
  const path = join(dirFont, berkas);
  if (!existsSync(path)) {
    console.log(`HILANG  ${berkas}`);
    gagal += 1;
    continue;
  }
  const ukuran = statSync(path).size;
  total += ukuran;
  const ok = ukuran <= batas;
  if (!ok) gagal += 1;
  console.log(
    `${ok ? "OK     " : "LEBIH  "} ${berkas.padEnd(24)} ${(ukuran / KiB).toFixed(1)} KiB (batas ${batas / KiB} KiB)`,
  );
}

const ekstra = readdirSync(dirFont).filter(
  (f) => f.endsWith(".woff2") && !(f in anggaran),
);
if (ekstra.length > 0) {
  console.log(`CATATAN berkas woff2 tak terdaftar di anggaran: ${ekstra.join(", ")}`);
  for (const f of ekstra) total += statSync(join(dirFont, f)).size;
}

const totalOk = total <= TOTAL_MAKS;
if (!totalOk) gagal += 1;
console.log(
  `${totalOk ? "OK     " : "LEBIH  "} TOTAL                    ${(total / KiB).toFixed(1)} KiB (batas 140 KiB)`,
);

if (gagal > 0) {
  console.log(`FONT-CEK: GAGAL (${gagal} masalah)`);
  process.exit(1);
}
console.log("FONT-CEK: ALL-OK");
