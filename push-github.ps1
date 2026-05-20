$ErrorActionPreference = "Stop"

$remoteUrl = "https://github.com/andertraderpro/hlproducciones.git"

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  Write-Host "Git no esta instalado o no esta en el PATH." -ForegroundColor Yellow
  Write-Host "Instala Git para Windows desde https://git-scm.com/download/win y vuelve a ejecutar este script."
  exit 1
}

if (-not (Test-Path ".git")) {
  git init
}

git branch -M main

$existingRemote = git remote get-url origin 2>$null
if ($LASTEXITCODE -ne 0) {
  git remote add origin $remoteUrl
} elseif ($existingRemote -ne $remoteUrl) {
  git remote set-url origin $remoteUrl
}

git add .
git commit -m "Crear web inicial HL Producciones"
git push -u origin main

Write-Host "Codigo subido a $remoteUrl" -ForegroundColor Green
