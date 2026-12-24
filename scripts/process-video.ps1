param(
  [string]$Source = "source-assets/video/brand-film-original.mp4",
  [double]$PosterAt = 2.0
)

$ErrorActionPreference = "Stop"
$ffmpeg = (Get-Command ffmpeg -ErrorAction Stop).Source
$projectRoot = Split-Path -Parent $PSScriptRoot
$sourcePath = Join-Path $projectRoot $Source
$mediaDir = Join-Path $projectRoot "public\media"
$mp4 = Join-Path $mediaDir "zhuxiaojia-store-tour.mp4"
$poster = Join-Path $mediaDir "zhuxiaojia-store-tour-poster.jpg"

if (-not (Test-Path -LiteralPath $sourcePath)) {
  throw "Original video not found: $sourcePath"
}

New-Item -ItemType Directory -Force -Path $mediaDir | Out-Null

# H.264 + AAC in MP4 gives the broadest browser support (including iOS Safari).
& $ffmpeg -hide_banner -loglevel error -y -i $sourcePath `
  -map 0:v:0 -map 0:a:0? -map_metadata -1 `
  -c:v libx264 -preset slow -crf 25 -pix_fmt yuv420p -profile:v high -level 4.0 `
  -c:a aac -b:a 80k -ac 1 -movflags +faststart $mp4
if ($LASTEXITCODE -ne 0) { throw "ffmpeg MP4 transcode failed" }

& $ffmpeg -hide_banner -loglevel error -y -ss $PosterAt -i $sourcePath `
  -frames:v 1 -q:v 2 -update 1 $poster
if ($LASTEXITCODE -ne 0) { throw "ffmpeg poster extraction failed" }

Write-Host "Created $mp4"
Write-Host "Created $poster"
