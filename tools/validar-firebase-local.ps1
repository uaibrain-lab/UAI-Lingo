# Executar somente em Windows local; emulators:exec inicia e encerra os serviços.
# Requer Node 20+, Java 21 e firebase-tools instalado localmente (npm install --no-save firebase-tools@15).
$ErrorActionPreference = 'Stop'
Set-Location (Split-Path -Parent $PSScriptRoot)
if (-not (Test-Path './node_modules/.bin/firebase.cmd')) {
  Write-Error 'Firebase CLI local ausente. Instale conscientemente: npm install --no-save firebase-tools@15'
  exit 2
}
$javaVersion = (& java -version 2>&1 | Out-String)
if ($LASTEXITCODE -ne 0) { Write-Error 'Java 21 não encontrado'; exit 2 }
$version = & node -p 'process.versions.node'
if ([int]($version.Split('.')[0]) -lt 20) { Write-Error 'Node.js 20+ é necessário'; exit 2 }
& './node_modules/.bin/firebase.cmd' emulators:exec --project demo-uaibrain-linguas --only auth,firestore 'node tools/firebase-emulator-integration.mjs --run'
if ($LASTEXITCODE -ne 0) { Write-Error 'Emulators ou testes falharam. Não publique.'; exit 1 }
Write-Output 'Validação REAL dos Emulators concluída. Não foi feito deploy.'
