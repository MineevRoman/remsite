# Деплой РемСайта в Yandex Object Storage (статический сайт).
# Нужен авторизованный `yc` (yc init) с правами на каталог.
# Запуск: pwsh scripts/deploy-yc.ps1 [-Bucket remsite-site]
param([string]$Bucket = 'remsite-site')
$ErrorActionPreference = 'Stop'
Set-Location (Split-Path $PSScriptRoot -Parent)

# Сайт живёт в корне бакета, поэтому base = '/'
$env:BASE_PATH = '/'
npm run build
if ($LASTEXITCODE) { throw 'build failed' }

# Хостинг: index.html на главной и на любом неизвестном адресе (SPA-маршруты /work, /services …)
yc storage bucket update --name $Bucket --public-read --website-settings '{"index":"index.html","error":"index.html"}' | Out-Null
if ($LASTEXITCODE) { throw 'bucket update failed' }

# Убираем старые объекты, затем льём по одному: `cp --recursive` на Windows пишет ключи с «\»
# и не всегда угадывает Content-Type
yc storage s3 rm --recursive "s3://$Bucket/" | Out-Null

$types = @{
  '.html' = 'text/html; charset=utf-8'; '.js' = 'text/javascript; charset=utf-8'; '.css' = 'text/css; charset=utf-8'
  '.svg' = 'image/svg+xml'; '.webp' = 'image/webp'; '.png' = 'image/png'; '.jpg' = 'image/jpeg'
  '.woff2' = 'font/woff2'; '.woff' = 'font/woff'; '.json' = 'application/json'; '.txt' = 'text/plain; charset=utf-8'
}
$dist = (Resolve-Path dist).Path
$files = Get-ChildItem $dist -Recurse -File
foreach ($f in $files) {
  $key = $f.FullName.Substring($dist.Length + 1).Replace('\', '/')
  $type = $types[$f.Extension.ToLower()] ?? 'application/octet-stream'
  # Файлы с хэшем в имени (assets/) можно кэшировать надолго, остальное — проверять каждый раз
  $cache = $key.StartsWith('assets/') ? 'public, max-age=31536000, immutable' : 'no-cache'
  yc storage s3 cp $f.FullName "s3://$Bucket/$key" --content-type $type --cache-control $cache | Out-Null
  if ($LASTEXITCODE) { throw "upload failed: $key" }
}
# Страницы приложения — копии index.html под ключами без расширения, чтобы /work и др. отдавались с кодом 200
# (иначе срабатывает error-документ с кодом 404 и поисковики не индексируют страницу). Держать в синхроне с маршрутами в src/App.jsx
$routes = 'work', 'services', 'process', 'contacts'
foreach ($r in $routes) {
  yc storage s3 cp (Join-Path $dist 'index.html') "s3://$Bucket/$r" --content-type 'text/html; charset=utf-8' --cache-control 'no-cache' | Out-Null
  if ($LASTEXITCODE) { throw "upload failed: $r" }
}
Write-Host "Загружено файлов: $($files.Count)"
Write-Host "Готово: https://$Bucket.website.yandexcloud.net/"
