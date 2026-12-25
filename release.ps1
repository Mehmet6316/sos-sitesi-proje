param(
    [Parameter(Mandatory = $true, Position = 0)]
    [string]$Version
)

$ErrorActionPreference = "Stop"

# Sürüm numarasını normalize et (başına 'v' ekle)
$Tag = if ($Version.StartsWith("v")) { $Version } else { "v$Version" }
$CleanVersion = $Tag.TrimStart("v")

# 1. change.md dosyasından ilgili sürüm notlarını çek
$ChangeFile = Join-Path $PSScriptRoot "change.md"
if (-not (Test-Path $ChangeFile)) {
    Write-Error "change.md dosyası bulunamadı!"
    exit 1
}

$Content = Get-Content -Path $ChangeFile -Raw -Encoding UTF8
$Pattern = "(?ms)^## \[(?:v)?$([regex]::Escape($CleanVersion))\].*?(?=^## \[|\z)"
$Match = [regex]::Match($Content, $Pattern)

if (-not $Match.Success) {
    Write-Error "change.md içinde '$Tag' sürümüne ait notlar bulunamadı."
    exit 1
}

$ReleaseNotes = $Match.Value.Trim()

# Geçici sürüm notları dosyası
$NotesFile = Join-Path $env:TEMP "release-notes-$Tag.md"
Set-Content -Path $NotesFile -Value $ReleaseNotes -Encoding UTF8

Write-Host "Sürüm: $Tag" -ForegroundColor Cyan
Write-Host "----------------------------------------" -ForegroundColor DarkGray
Write-Host $ReleaseNotes
Write-Host "----------------------------------------" -ForegroundColor DarkGray

# 2. GitHub CLI (gh) kontrolü
if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
    Write-Error "GitHub CLI (gh) yüklü değil. Kurmak için: winget install GitHub.cli"
    exit 1
}

# 3. Değişiklikleri commit ve push et
$Status = git status --porcelain
if ($Status) {
    Write-Host "Değişiklikler commit ediliyor..." -ForegroundColor Yellow
    git add .
    git commit -m "chore(release): $Tag"
}

Write-Host "GitHub'a push ediliyor..." -ForegroundColor Yellow
git push origin HEAD

# 4. Etiket (tag) oluştur ve push et (yoksa)
$ExistingTag = git tag -l $Tag
if (-not $ExistingTag) {
    git tag -a $Tag -m "Release $Tag"
    git push origin $Tag
} else {
    Write-Host "Etiket '$Tag' zaten mevcut, mevcut etiket kullanılacak." -ForegroundColor DarkYellow
}

# 5. GitHub Release oluştur
Write-Host "GitHub Release oluşturuluyor..." -ForegroundColor Green
gh release create $Tag --title $Tag --notes-file $NotesFile

Remove-Item $NotesFile -ErrorAction SilentlyContinue
Write-Host "Tamamlandı! $Tag sürümü GitHub Releases'a gönderildi." -ForegroundColor Green
