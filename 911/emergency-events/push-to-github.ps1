# push-to-github.ps1
# Ejecuta esto desde la carpeta del proyecto: c:\Users\yendr\OneDrive\Desktop\911\emergency-events
# Nota: puede pedir credenciales (GitHub username/password o token) según tu configuración.

$remoteUrl = "https://github.com/yendry311/911.git"

# Inicializar git si aún no existe
if (-not (Test-Path .git)) {
  git init
  Write-Host "Repositorio git inicializado."
} else {
  Write-Host ".git ya existe, usando repo actual."
}

# Añadir y commitear
git add .
git commit -m "Initial scaffold - emergency events app"
if ($LASTEXITCODE -ne 0) { Write-Host "No se creó commit (posiblemente no hay cambios). Continuando..." }

# Configurar remote origin (si ya existe, lo actualiza)
git remote get-url origin > $null 2>&1
if ($LASTEXITCODE -eq 0) {
  git remote set-url origin $remoteUrl
  Write-Host "Remote 'origin' actualizado a $remoteUrl"
} else {
  git remote add origin $remoteUrl
  Write-Host "Remote 'origin' añadido: $remoteUrl"
}

# Forzar rama main y push
git branch -M main
git push -u origin main

Write-Host "Push completado (si no hubo errores de autenticación)."