<#
.SYNOPSIS
  Subset font lokal portofolio menjadi woff2 kecil (PRD §5.2.1 + §13).

.DESCRIPTION
  Sumber (TIDAK ikut repo, di-gitignore di assets/fonts/src/):
  - JetBrainsMonoNerdFont-Regular.ttf : dari rilis Nerd Fonts v3.5.1
    aset "JetBrainsMono.tar.xz" (7,3 MB) — ekstrak hanya berkas Regular:
    https://github.com/ryanoasis/nerd-fonts/releases/download/v3.5.1/JetBrainsMono.tar.xz
  - InstrumentSerif-Regular.ttf / -Italic.ttf dan InterVar.ttf (Inter variable):
    https://github.com/google/fonts/raw/main/ofl/instrumentserif/InstrumentSerif-Regular.ttf
    https://github.com/google/fonts/raw/main/ofl/instrumentserif/InstrumentSerif-Italic.ttf
    https://github.com/google/fonts/raw/main/ofl/inter/Inter%5Bopsz%2Cwght%5D.ttf

  Hasil di public/fonts/: mono-400.woff2 (latin + 6 ikon di unicodes.txt),
  serif-400.woff2, serif-400-italic.woff2, sans-var.woff2 (variabel 400-600).

  Inter variable di-pin opsz=14 sebelum subset: sumbu opsz 14-32 membuat
  berkas 63 KiB (> batas 48 KiB PRD §13); setelah pin menjadi 40,4 KiB
  dengan sumbu wght tetap variabel penuh. Ukuran teks situs memakai
  optical size 14pt, jadi tidak ada perubahan visual yang berarti.

  Prasyarat Python:  python -m pip install fonttools brotli

  Catatan: nama family internal JetBrainsMono NF berkas resmi adalah
  "JetBrainsMono NF" (tanpa spasi) — berbeda dari tulisan PRD §5.2.1.
  Tidak berpengaruh karena next/font/local memberi nama keluarga sendiri.
#>
[CmdletBinding()]
param()
$ErrorActionPreference = 'Stop'

$root      = Split-Path -Parent $PSScriptRoot
$srcDir    = Join-Path $root 'assets\fonts\src'
$outDir    = Join-Path $root 'public\fonts'
$unicodes  = Join-Path $root 'assets\fonts\unicodes.txt'
$latin     = 'U+0000-00FF,U+2000-206F,U+2190-21FF'
$KiB       = 1024

function Unduh-Bantuan {
  Write-Output ''
  Write-Output 'BERKAS SUMBER BELUM ADA. Unduh dari rilis resmi lalu ekstrak ke assets\fonts\src\ :'
  Write-Output '  1) JetBrains Mono Nerd Font (hanya Regular):'
  Write-Output '     https://github.com/ryanoasis/nerd-fonts/releases/download/v3.5.1/JetBrainsMono.tar.xz'
  Write-Output '     tar -xf JetBrainsMono.tar.xz JetBrainsMonoNerdFont-Regular.ttf'
  Write-Output '  2) Instrument Serif + Inter variable:'
  Write-Output '     https://github.com/google/fonts/raw/main/ofl/instrumentserif/InstrumentSerif-Regular.ttf'
  Write-Output '     https://github.com/google/fonts/raw/main/ofl/instrumentserif/InstrumentSerif-Italic.ttf'
  Write-Output '     https://github.com/google/fonts/raw/main/ofl/inter/Inter%5Bopsz%2Cwght%5D.ttf  (simpan sebagai InterVar.ttf)'
}

# --- prasyarat Python -------------------------------------------------------
$py = Get-Command python -ErrorAction SilentlyContinue
if (-not $py) {
  Write-Output 'Python tidak ditemukan di PATH. Pasang lebih dulu: https://www.python.org/downloads/'
  exit 2
}
python -c "import fontTools, brotli" 2>$null
if ($LASTEXITCODE -ne 0) {
  Write-Output 'Modul fonttools/brotli belum ada. Pasang dengan:'
  Write-Output '  python -m pip install fonttools brotli'
  exit 2
}

# --- cek sumber -------------------------------------------------------------
$sumber = @(
  'JetBrainsMonoNerdFont-Regular.ttf',
  'InstrumentSerif-Regular.ttf',
  'InstrumentSerif-Italic.ttf',
  'InterVar.ttf'
)
$kurang = $sumber | Where-Object { -not (Test-Path (Join-Path $srcDir $_)) }
if ($kurang) {
  Write-Output "Kurang di assets\fonts\src\ : $($kurang -join ', ')"
  Unduh-Bantuan
  exit 2
}
if (-not (Test-Path $unicodes)) {
  Write-Output "Tidak ada $unicodes (daftar putih glyph). Buat dulu dari wireframe:"
  Write-Output '  entitas PUA di wireframe-portofolio-v2.html (&#xE0B0; dst) + rentang latin/panah.'
  exit 2
}

New-Item -ItemType Directory -Force -Path $outDir | Out-Null

function Subset([string]$masuk, [string]$keluarNama, [string[]]$argsSubset) {
  $keluar = Join-Path $outDir $keluarNama
  Write-Output "subset $(Split-Path -Leaf $masuk) -> $keluarNama"
  & python -m fontTools.subset $masuk @argsSubset "--flavor=woff2" "--output-file=$keluar"
  if ($LASTEXITCODE -ne 0) { throw "pyftsubset gagal untuk $masuk" }
}

Subset (Join-Path $srcDir 'JetBrainsMonoNerdFont-Regular.ttf') 'mono-400.woff2' @(
  "--unicodes-file=$unicodes", '--layout-features=kern,liga,calt,tnum'
)
Subset (Join-Path $srcDir 'InstrumentSerif-Regular.ttf') 'serif-400.woff2' @(
  "--unicodes=$latin", '--layout-features=kern,liga,calt'
)
Subset (Join-Path $srcDir 'InstrumentSerif-Italic.ttf') 'serif-400-italic.woff2' @(
  "--unicodes=$latin", '--layout-features=kern,liga,calt'
)

# Pin opsz Inter ke 14 dulu (lihat catatan di header), baru subset.
$interPin = Join-Path ([System.IO.Path]::GetTempPath()) 'myportofolio-InterVar-opsz14.ttf'
$interSrc = Join-Path $srcDir 'InterVar.ttf'
$pinCode  = "from fontTools import ttLib; from fontTools.varLib import instancer; f=ttLib.TTFont(r'$interSrc'); instancer.instantiateVariableFont(f, {'opsz': 14}, inplace=True); f.save(r'$interPin')"
& python -c $pinCode
if ($LASTEXITCODE -ne 0) { throw 'Gagal mem-pin opsz InterVar.ttf' }
Subset $interPin 'sans-var.woff2' @(
  "--unicodes=$latin", '--layout-features=kern,liga,calt'
)

# --- verifikasi glyph ikon di hasil mono ------------------------------------
$monoOut = Join-Path $outDir 'mono-400.woff2'
$cekIkon = "from fontTools.ttLib import TTFont; t=TTFont(r'$monoOut'); c=t.getBestCmap(); ikon=[0xE0B0,0xE0B1,0xE0B3,0xF003,0xF00C,0xF00F]; ada=[hex(x) for x in ikon if x in c]; print(f'ikon mono terdeteksi: {len(ada)}/6 {ada}')"
$hasilIkon = & python -c $cekIkon
Write-Output $hasilIkon
if ($hasilIkon -notmatch '6/6') { Write-Output 'PERINGATAN: glyph ikon tidak lengkap di mono-400.woff2 — periksa unicodes.txt.' }

# --- laporan ukuran + anggaran (PRD §13) ------------------------------------
$anggaran = [ordered]@{
  'mono-400.woff2'        = 36 * $KiB
  'serif-400.woff2'       = 24 * $KiB
  'serif-400-italic.woff2' = 24 * $KiB
  'sans-var.woff2'        = 48 * $KiB
}
$total = 0; $gagal = $false
Write-Output ''
Write-Output '--- ukuran hasil (KiB) ---'
foreach ($berkas in $anggaran.Keys) {
  $f = Get-Item (Join-Path $outDir $berkas)
  $total += $f.Length
  $ok = $f.Length -le $anggaran[$berkas]
  if (-not $ok) { $gagal = $true }
  Write-Output ('{0,-24} {1,7:N1} KiB  batas {2,3} KiB  {3}' -f $berkas, ($f.Length / $KiB), ($anggaran[$berkas] / $KiB), $(if ($ok) { 'OK' } else { 'LEBIH' }))
}
Write-Output ('{0,-24} {1,7:N1} KiB  batas 140 KiB  {2}' -f 'TOTAL', ($total / $KiB), $(if ($total -le 140 * $KiB) { 'OK' } else { 'LEBIH' }))
if ($total -gt 140 * $KiB) { $gagal = $true }

if ($gagal) {
  Write-Output 'GAGAL: ada font melewati anggaran PRD §13.'
  exit 3
}
Write-Output 'SEMUA FONT DALAM ANGGARAN.'
