<#
Script de ayuda para inicializar la base de datos en Supabase (usando cadena de conexión Postgres) y desplegar en Vercel.
Requisitos previos:
- Tener instalados y autenticados: `supabase` CLI (opcional) y `vercel` CLI.
- Tener `node` y `npm` instalados.
Uso:
1. Ejecutar PowerShell y ejecutar este script:
   ./scripts/deploy_vercel_and_supabase.ps1
2. El script pedirá la cadena de conexión Postgres (PG_CONNECTION) para ejecutar el SQL de inicialización.
3. También pedirá las variables `SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY` para agregarlas a Vercel.
#>

function Read-Secret($prompt) {
    Write-Host -NoNewline "$prompt: " -ForegroundColor Yellow
    $sec = Read-Host -AsSecureString
    return [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($sec))
}

Write-Host "Este script automatiza: 1) ejecutar SQL de inicialización en Supabase (Postgres), 2) agregar vars en Vercel y desplegar." -ForegroundColor Cyan

$pg = Read-Host "Introduce la cadena de conexión Postgres (PG_CONNECTION) para Supabase (ej: postgres://user:pass@host:5432/postgres)"
if (-not $pg) { Write-Host "PG_CONNECTION requerida. Abortando." -ForegroundColor Red; exit 1 }

# Ejecutar SQL usando npm script
Write-Host "Instalando dependencias (si es necesario) y ejecutando script de inicialización de DB..." -ForegroundColor Green
npm install --prefix .
$env:PG_CONNECTION = $pg
npm run db:init --prefix .
if ($LASTEXITCODE -ne 0) { Write-Host "Fallo inicializando la base de datos." -ForegroundColor Red; exit 1 }

# Pedir supabase url y service role key para Vercel
$supabaseUrl = Read-Host "Introduce SUPABASE_URL (p.ej. https://xyz.supabase.co)"
if (-not $supabaseUrl) { Write-Host "SUPABASE_URL requerida. Abortando." -ForegroundColor Red; exit 1 }

$serviceKey = Read-Secret "Introduce SUPABASE_SERVICE_ROLE_KEY (se ocultará al escribir)"
if (-not $serviceKey) { Write-Host "SERVICE_ROLE_KEY requerida. Abortando." -ForegroundColor Red; exit 1 }

# Añadir variables a Vercel (requiere vercel CLI autenticado y proyecto linkeado)
Write-Host "Añadiendo variables de entorno a Vercel (producción)..." -ForegroundColor Green
vercel env add SUPABASE_URL production <<< $supabaseUrl
vercel env add SUPABASE_SERVICE_ROLE_KEY production <<< $serviceKey

Write-Host "Desplegando en Vercel (asegúrate de haber hecho 'vercel login' y 'vercel link' previamente)." -ForegroundColor Green
vercel --prod

Write-Host "Hecho. Revisa el dashboard de Vercel y Supabase para confirmar." -ForegroundColor Cyan
