# push-with-gh.ps1
# Requiere: GitHub CLI (gh) instalado y autenticado (gh auth login)
# Ejecuta desde: c:\Users\yendr\OneDrive\Desktop\911\emergency-events

$repo = "yendry311/911"

if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
  Write-Error "GitHub CLI (gh) no encontrado. Instálalo desde https://cli.github.com/ y ejecuta 'gh auth login' antes de usar este script."
  exit 1
}

# Inicializar git si no existe
if (-not (Test-Path .git)) {
  git init
  Write-Host "Repositorio git inicializado."
} else {
  Write-Host ".git ya existe."
}

# Añadir y commitear (si hay cambios)
git add .
# Ignoramos el fallo si no hay nada que commitear
git commit -m "Initial scaffold - emergency events app" 2>$null
if ($LASTEXITCODE -ne 0) { Write-Host "No se creó commit (posiblemente no hay cambios). Continuando..." }

# Verificar si el repo remoto ya existe en GitHub
gh repo view $repo > $null 2>&1
if ($LASTEXITCODE -eq 0) {
  Write-Host "El repositorio $repo ya existe en GitHub. Configurando remote origin..."
  git remote get-url origin > $null 2>&1
  if ($LASTEXITCODE -ne 0) {
    git remote add origin "https://github.com/$repo.git"
    Write-Host "Remote 'origin' añadido: https://github.com/$repo.git"
  } else {
    git remote set-url origin "https://github.com/$repo.git"
    Write-Host "Remote 'origin' actualizado a https://github.com/$repo.git"
  }
  git branch -M main
  git push -u origin main
  if ($LASTEXITCODE -ne 0) { Write-Error "Push falló. Revisa autenticación/permisos."; exit 1 }
} else {
  Write-Host "El repositorio $repo no existe. Creándolo y empujando con gh..."
  gh repo create $repo --public --source=. --remote=origin --push --confirm
  if ($LASTEXITCODE -ne 0) { Write-Error "gh repo create falló. Revisa 'gh auth login' y permisos."; exit 1 }
}

Write-Host "Operación completada. Verifica el repositorio en: https://github.com/$repo"
