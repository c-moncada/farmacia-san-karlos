<#
  El proceso de la PC de la farmacia. Cómo se instala: LEEME.md, al lado.

  Cada hora copia las tablas de a2 que hacen falta, lee de la copia el nombre,
  el precio y las unidades de cada producto y se los manda a la base del sitio
  por la API (POST /api/a2). Salen esos tres campos y nada más: el costo y el
  resto de la ficha no salen de esta PC.

  Cómo no molesta a a2:
  - Nunca abre sus archivos para escribir. Los lee dejando que a2 siga
    leyendo, escribiendo y renombrando mientras tanto, y en un instante: son
    unos pocos MB.
  - Lee cada tabla dos veces seguidas y solo la usa si las dos lecturas salen
    iguales. Si a2 escribió en el medio, espera y prueba de nuevo; a la
    tercera, esa pasada se saltea y la próxima lo vuelve a intentar.
  - Trabaja sobre la copia, en una carpeta temporal que borra al terminar.

  El formato de las tablas (DBISAM 4) sale de las notas de pydbisam
  (github.com/linville/pydbisam, licencia ISC), que lo dedujeron mirando
  archivos: no hay documentación oficial. Por eso "reconocer" y "probar" van
  antes de programar nada.

    a2 respaldo         punto de restauración y copia de los datos de a2 (pide administrador)
    a2 autoprueba       prueba el lector con unas tablas inventadas, sin tocar a2
    a2 reconocer        dónde están las tablas y qué campos tiene cada una (reconocer.txt)
    a2 buscar <texto>   todos los campos de las fichas que dicen eso
    a2 probar [texto]   lo que se mandaría, sin mandar nada (con texto, solo esos productos)
    a2                  lee y manda: lo que corre cada hora
    a2 instalar         programa la tarea, cada hora de 8:00 a.m. a 8:00 p.m. (pide administrador)
    a2 quitar           la saca
#>
param(
  [string]$Accion = 'sincronizar',
  [string]$Texto = '',
  [string]$Tablas = 'Sinventario,Sfixed',
  [switch]$Pausa
)

$ErrorActionPreference = 'Stop'
$aqui = $PSScriptRoot
$rutaConfig = Join-Path $aqui 'config.json'
$registro = Join-Path $aqui 'registro.txt'
$ultimoEnvio = Join-Path $aqui 'ultimo-envio.txt'
$cp1252 = [Text.Encoding]::GetEncoding(1252)
$TAREA = 'Farmacia San Karlos - a2'

# Los tipos de campo de DBISAM: el byte bajo es el tipo y el alto, un subtipo
# (5383 es decimal con subtipo moneda; 7430, entero autonumérico).
$TIPOS = @{ 1 = 'texto'; 2 = 'fecha'; 3 = 'memo'; 4 = 'sí/no'; 5 = 'entero'; 6 = 'entero'; 7 = 'decimal'; 8 = 'BCD'; 10 = 'hora'; 11 = 'fecha y hora'; 12 = 'entero'; 18 = 'entero' }
$NUMEROS = @(5, 6, 7, 12, 18)

# ---------------------------------------------------------------------------
#  Leer sin molestar
# ---------------------------------------------------------------------------

# Solo lectura, y a2 puede seguir leyendo, escribiendo, renombrando y borrando
# el archivo mientras tanto. Con $hasta, solo el principio (el encabezado).
function Leer-Compartido([string]$ruta, [long]$hasta = -1) {
  $f = [IO.File]::Open($ruta, [IO.FileMode]::Open, [IO.FileAccess]::Read, [IO.FileShare]'ReadWrite, Delete')
  try {
    $largo = $f.Length
    if ($hasta -ge 0 -and $hasta -lt $largo) { $largo = $hasta }
    $bytes = New-Object byte[] $largo
    $leidos = 0
    while ($leidos -lt $largo) {
      $n = $f.Read($bytes, $leidos, $largo - $leidos)
      if ($n -le 0) { throw "$ruta se achicó mientras se leía." }
      $leidos += $n
    }
    return , $bytes
  } finally {
    $f.Dispose()
  }
}

function Huella([byte[]]$bytes) {
  $sha = [Security.Cryptography.SHA256]::Create()
  try { [BitConverter]::ToString($sha.ComputeHash($bytes)) } finally { $sha.Dispose() }
}

# La copia de una tabla: dos lecturas seguidas que tienen que salir iguales.
function Copiar-Tabla([string]$carpeta, [string]$tabla, [string]$destino) {
  $origen = Join-Path $carpeta "$tabla.dat"
  if (-not (Test-Path -LiteralPath $origen)) { throw "No está la tabla $tabla en $carpeta." }
  for ($intento = 1; $intento -le 3; $intento++) {
    $primera = Leer-Compartido $origen
    $segunda = Leer-Compartido $origen
    if ((Huella $primera) -eq (Huella $segunda)) {
      $copia = Join-Path $destino "$tabla.dat"
      [IO.File]::WriteAllBytes($copia, $primera)
      return $copia
    }
    Start-Sleep -Seconds 10
  }
  throw "a2 estuvo escribiendo $tabla en las tres lecturas: esta pasada se saltea y la próxima lo vuelve a intentar."
}

function Nueva-Temporal {
  $ruta = Join-Path ([IO.Path]::GetTempPath()) ('a2-' + [guid]::NewGuid().ToString('N'))
  New-Item -ItemType Directory $ruta | Out-Null
  $ruta
}

# ---------------------------------------------------------------------------
#  El formato de DBISAM 4
#
#  Un encabezado de 512 bytes con la cantidad de fichas (0x29), el largo de
#  cada ficha (0x2D) y la cantidad de campos (0x2F). Desde 0x200, 768 bytes por
#  campo: su número (0x00), el largo del nombre (0x02), el nombre (0x03), el
#  tipo (0xA4) y dónde empieza en la ficha (0xAC; el dato va un byte después,
#  el de la marca de vacío). Después, las fichas, todas del mismo largo, con un
#  byte adelante que dice si está borrada.
# ---------------------------------------------------------------------------
function Leer-Tabla([string]$nombre, [byte[]]$d, [long]$largoArchivo = -1) {
  if ($largoArchivo -lt 0) { $largoArchivo = $d.Length }
  $formato = "$nombre no tiene la forma de una tabla de DBISAM 4. Puede ser otra versión o una tabla cifrada: hace falta ver reconocer.txt."
  if ($d.Length -lt 0x200) { throw $formato }
  $declaradas = [BitConverter]::ToUInt32($d, 0x29)
  $largoFila = [int][BitConverter]::ToUInt16($d, 0x2D)
  $cantidad = [int][BitConverter]::ToUInt16($d, 0x2F)
  $inicio = 0x200 + $cantidad * 768
  if ($cantidad -eq 0 -or $largoFila -eq 0 -or $d.Length -lt $inicio) { throw $formato }
  $campos = @(for ($i = 0; $i -lt $cantidad; $i++) {
      $o = 0x200 + $i * 768
      if ([BitConverter]::ToUInt16($d, $o) -ne $i + 1) { throw $formato }
      [pscustomobject]@{
        Nombre   = $cp1252.GetString($d, $o + 3, [Math]::Min([int]$d[$o + 2], 160)).Split([char]0)[0]
        Tipo     = [int][BitConverter]::ToUInt16($d, $o + 0xA4)
        Posicion = [int][BitConverter]::ToUInt16($d, $o + 0xAC) + 1
        Largo    = 0
      }
    })
  # Lo que ocupa cada campo, hasta la marca de vacío del siguiente: así no hace
  # falta saber cuánto mide cada tipo para mostrarlo.
  $ordenados = @($campos | Sort-Object Posicion)
  for ($i = 0; $i -lt $ordenados.Count; $i++) {
    $fin = $largoFila
    if ($i + 1 -lt $ordenados.Count) { $fin = $ordenados[$i + 1].Posicion - 1 }
    $ordenados[$i].Largo = $fin - $ordenados[$i].Posicion
    if ($ordenados[$i].Largo -lt 1) { throw $formato }
  }
  $resto = $largoArchivo - $inicio
  if ($resto % $largoFila -ne 0) { throw $formato }
  $t = [pscustomobject]@{
    Nombre = $nombre; Datos = $d; Campos = $campos; Inicio = $inicio; LargoFila = $largoFila
    Lugares = [long]($resto / $largoFila); Declaradas = $declaradas; Activas = @()
  }
  if ($d.Length -eq $largoArchivo) {
    $t.Activas = @(for ($i = 0; $i -lt $t.Lugares; $i++) { if ($d[$inicio + $i * $largoFila] -eq 0) { $i } })
  }
  $t
}

function Valor($t, $campo, [long]$ficha) {
  $d = $t.Datos
  $p = $t.Inicio + $ficha * $t.LargoFila + $campo.Posicion
  switch ($campo.Tipo -band 0xFF) {
    1 {
      $fin = [Array]::IndexOf($d, [byte]0, [int]$p, [int]$campo.Largo)
      if ($fin -lt 0) { $fin = $p + $campo.Largo }
      return $cp1252.GetString($d, $p, $fin - $p).Trim()
    }
    2 {
      $dias = [BitConverter]::ToInt32($d, $p)
      if ($dias -le 0 -or $dias -gt 3652059) { return $null }
      return [datetime]::new(1, 1, 1).AddDays($dias - 1).ToString('yyyy-MM-dd')
    }
    4 { return [bool]$d[$p] }
    5 { return [BitConverter]::ToInt16($d, $p) }
    6 { return [BitConverter]::ToInt32($d, $p) }
    7 { return [BitConverter]::ToDouble($d, $p) }
    11 {
      $ms = [BitConverter]::ToDouble($d, $p)
      if (-not ($ms -ge 86400000 -and $ms -lt 3.1e14)) { return $null }
      return [datetime]::new(1, 1, 1).AddMilliseconds($ms).AddDays(-1).ToString('yyyy-MM-dd HH:mm')
    }
    12 { return [BitConverter]::ToUInt16($d, $p) }
    18 { return [BitConverter]::ToInt64($d, $p) }
  }
  $null
}

# Los bytes de un campo que no se sabe leer, para mostrarlos.
function Crudo($t, $campo, [long]$ficha) {
  [BitConverter]::ToString($t.Datos, $t.Inicio + $ficha * $t.LargoFila + $campo.Posicion, [Math]::Min($campo.Largo, 16))
}

function Campo($t, [string]$nombre) {
  $c = @($t.Campos | Where-Object { $_.Nombre -eq $nombre })
  if ($c.Count -eq 0) { throw "La tabla $($t.Nombre) no tiene el campo ""$nombre"". Los que tiene están en reconocer.txt." }
  $c[0]
}

function Tipo($campo) {
  $nombre = $TIPOS[$campo.Tipo -band 0xFF]
  if ($campo.Tipo -eq 5383) { $nombre = 'moneda' }
  if (-not $nombre) { $nombre = 'otro' }
  "$nombre ($($campo.Tipo))"
}

# ---------------------------------------------------------------------------
#  config.json y la carpeta de a2
# ---------------------------------------------------------------------------
function Leer-Config {
  if (-not (Test-Path $rutaConfig)) { Copy-Item (Join-Path $aqui 'config.ejemplo.json') $rutaConfig }
  Get-Content $rutaConfig -Raw -Encoding UTF8 | ConvertFrom-Json
}

function Carpeta-De-A2($config) {
  if ($config.carpeta) {
    if (-not (Test-Path -LiteralPath (Join-Path $config.carpeta 'Sinventario.dat'))) {
      throw "En $($config.carpeta) no está Sinventario.dat: corregí ""carpeta"" en config.json."
    }
    return $config.carpeta
  }
  Write-Host 'Buscando las tablas de a2 en los discos de esta PC (puede tardar unos minutos)...'
  $encontrados = foreach ($disco in [IO.DriveInfo]::GetDrives()) {
    if ($disco.DriveType -eq 'Fixed' -and $disco.IsReady) {
      cmd /c "dir /s /b /a-d `"$($disco.RootDirectory.FullName)Sinventario.dat`" 2>nul"
    }
  }
  # Sin el respaldo de esta misma carpeta, que también tiene un Sinventario.dat.
  $carpetas = @($encontrados | Where-Object { $_ -and -not $_.StartsWith($aqui, [StringComparison]::OrdinalIgnoreCase) } |
      ForEach-Object { Split-Path $_ -Parent } | Sort-Object -Unique)
  if ($carpetas.Count -eq 0) {
    throw 'No encontré Sinventario.dat en esta PC. Si a2 guarda los datos en otra PC de la red, escribí esa carpeta en "carpeta" de config.json.'
  }
  if ($carpetas.Count -gt 1) {
    Write-Host 'Las tablas de a2 están en más de una carpeta (una por empresa, o copias viejas):'
    foreach ($c in $carpetas) {
      Write-Host ('  {0}   (cambió el {1:yyyy-MM-dd HH:mm})' -f $c, (Get-Item -LiteralPath (Join-Path $c 'Sinventario.dat')).LastWriteTime)
    }
    throw 'Escribí en "carpeta" de config.json la que usa a2 hoy (casi siempre, la que cambió hace menos) y volvé a correr esto.'
  }
  $config | Add-Member -NotePropertyName carpeta -NotePropertyValue $carpetas[0] -Force
  $config | ConvertTo-Json -Depth 5 | Set-Content $rutaConfig -Encoding UTF8
  Write-Host "Las tablas de a2 están en $($carpetas[0]). Quedó anotado en config.json."
  $carpetas[0]
}

# ---------------------------------------------------------------------------
#  Los productos: nombre, precio y unidades
# ---------------------------------------------------------------------------
function Leer-Productos($config) {
  $carpeta = Carpeta-De-A2 $config
  $partes = @{}
  foreach ($que in 'nombre', 'precio', 'existencia') {
    if ([string]$config.$que -notmatch '^\s*([^.\s]+)\.(\S+)\s*$') {
      throw "Falta ""$que"" en config.json, escrito como Tabla.Campo (por ejemplo ""Sinventario.FI_DESCRIPCION""). Los campos de cada tabla están en reconocer.txt."
    }
    $partes[$que] = @{ Tabla = $Matches[1]; Campo = $Matches[2] }
  }
  $tablas = @{}
  $temporal = Nueva-Temporal
  try {
    foreach ($p in $partes.Values) {
      if (-not $tablas.ContainsKey($p.Tabla)) {
        $tablas[$p.Tabla] = Leer-Tabla $p.Tabla ([IO.File]::ReadAllBytes((Copiar-Tabla $carpeta $p.Tabla $temporal)))
      }
    }
  } finally {
    Remove-Item -LiteralPath $temporal -Recurse -Force -ErrorAction SilentlyContinue
  }

  $base = $tablas[$partes.nombre.Tabla]
  $cNombre = Campo $base $partes.nombre.Campo
  if (($cNombre.Tipo -band 0xFF) -ne 1) { throw "El nombre ($($config.nombre)) no es un campo de texto: es $(Tipo $cNombre)." }

  # El precio y las unidades salen de la misma ficha si están en la tabla del
  # nombre; si no, se cruzan por el código del producto. Si una tabla tiene
  # varias fichas por código, las unidades se suman (en esta farmacia, SinvDep
  # tiene una por lote y depósito) y el precio es el de la ficha más nueva (en
  # Sinvlote hay un lote por compra, y cada uno con su precio: el nuevo trae
  # el de hoy, que es el que muestra a2).
  $enBase = @{}
  $porCodigo = @{}
  $cCodigo = $null
  foreach ($que in 'precio', 'existencia') {
    $p = $partes[$que]
    $t = $tablas[$p.Tabla]
    $c = Campo $t $p.Campo
    if ($NUMEROS -notcontains ($c.Tipo -band 0xFF)) { throw "El campo de $que ($($config.$que)) no es de números: es $(Tipo $c)." }
    if ($p.Tabla -eq $partes.nombre.Tabla) {
      $enBase[$que] = $c
      continue
    }
    $codigoAca = [string]$config.codigo.($p.Tabla)
    $codigoBase = [string]$config.codigo.($partes.nombre.Tabla)
    if (-not $codigoAca -or -not $codigoBase) {
      throw "El campo de $que está en $($p.Tabla) y el nombre en $($partes.nombre.Tabla): falta en ""codigo"" de config.json el campo del código de cada una."
    }
    $cCodigo = Campo $base $codigoBase
    $cc = Campo $t $codigoAca
    # La ficha más nueva: la de BASE_AUTOINCREMENT más alto (el número que
    # DBISAM le pone a cada ficha al crearla) o, sin ese campo, la última.
    $cOrden = @($t.Campos | Where-Object { $_.Nombre -eq 'BASE_AUTOINCREMENT' })[0]
    $mapa = @{}
    $ordenDe = @{}
    foreach ($i in $t.Activas) {
      $codigo = [string](Valor $t $cc $i)
      $v = [double](Valor $t $c $i)
      if ($que -eq 'existencia') {
        $mapa[$codigo] = [double]$mapa[$codigo] + $v
        continue
      }
      $orden = [double]$i
      if ($cOrden) { $orden = [double](Valor $t $cOrden $i) }
      if (-not $mapa.ContainsKey($codigo) -or $orden -ge $ordenDe[$codigo]) {
        $mapa[$codigo] = $v
        $ordenDe[$codigo] = $orden
      }
    }
    $porCodigo[$que] = $mapa
  }

  $lista = New-Object Collections.Generic.List[object]
  $sinPrecio = 0
  foreach ($i in $base.Activas) {
    $nombre = Valor $base $cNombre $i
    if (-not $nombre) { continue }
    $codigo = ''
    if ($cCodigo) { $codigo = [string](Valor $base $cCodigo $i) }
    if ($enBase.precio) { $precio = [double](Valor $base $enBase.precio $i) }
    elseif ($porCodigo.precio.ContainsKey($codigo)) { $precio = $porCodigo.precio[$codigo] }
    else {
      # Sin ficha de precio va con 0, que para la base es "sin precio": las
      # unidades sirven igual.
      $precio = 0
      $sinPrecio++
    }
    # Sin fichas de existencia (una tabla por depósito sin ese código): 0.
    if ($enBase.existencia) { $existencia = [double](Valor $base $enBase.existencia $i) }
    else { $existencia = [double]$porCodigo.existencia[$codigo] }
    $lista.Add(@($nombre, [Math]::Round($precio, 2, [MidpointRounding]::AwayFromZero), [Math]::Round($existencia, 3, [MidpointRounding]::AwayFromZero)))
  }

  $avisos = @(foreach ($t in $tablas.Values) {
      if ($t.Activas.Count -ne $t.Declaradas) {
        '{0}: el encabezado dice {1:N0} fichas y se leyeron {2:N0}.' -f $t.Nombre, $t.Declaradas, $t.Activas.Count
      }
    })
  [pscustomobject]@{ Lista = $lista; SinPrecio = $sinPrecio; Avisos = $avisos }
}

# ---------------------------------------------------------------------------
#  Lo que corre cada hora
# ---------------------------------------------------------------------------
function Anotar([string]$texto) {
  $linea = '{0:yyyy-MM-dd HH:mm}  {1}' -f (Get-Date), $texto
  Write-Host $linea
  if ((Test-Path $registro) -and (Get-Item $registro).Length -gt 200KB) {
    Set-Content $registro (Get-Content $registro -Tail 1000 -Encoding UTF8) -Encoding UTF8
  }
  Add-Content $registro $linea -Encoding UTF8
}

function Sincronizar {
  $config = Leer-Config
  if (-not $config.clave) { throw 'Falta "clave" en config.json (LEEME.md, paso 8).' }
  $r = Leer-Productos $config
  $json = @{ productos = $r.Lista } | ConvertTo-Json -Compress -Depth 4
  $cuerpo = [Text.Encoding]::UTF8.GetBytes($json)
  $huella = Huella $cuerpo
  # Si a2 no cambió desde la última vez, no hay nada que mandar: ni Render ni la
  # base se despiertan.
  if ((Test-Path $ultimoEnvio) -and (Get-Content $ultimoEnvio -Raw).Trim() -eq $huella) {
    Anotar ('a2 no cambió desde la última pasada (productos: {0:N0}): no se mandó nada.' -f $r.Lista.Count)
    return
  }
  [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
  $respuesta = $null
  for ($intento = 1; -not $respuesta; $intento++) {
    try {
      # Hasta 150 segundos: el plan gratis de Render tarda un minuto en despertar.
      $respuesta = Invoke-RestMethod -Uri $config.api -Method Post -Body $cuerpo -ContentType 'application/json; charset=utf-8' `
        -Headers @{ Authorization = "Bearer $($config.clave)" } -TimeoutSec 150 -UseBasicParsing
    } catch {
      $estado = 0
      if ($_.Exception.Response) { $estado = [int]$_.Exception.Response.StatusCode }
      # Una clave mal copiada no se arregla insistiendo; un Render dormido o un corte de internet, sí.
      if (($estado -ge 400 -and $estado -lt 500) -or $intento -ge 3) { throw "la API no recibió los datos: $($_.Exception.Message)" }
      Start-Sleep -Seconds 30
    }
  }
  Set-Content $ultimoEnvio $huella
  $ejemplos = ''
  if ($respuesta.ejemplos) { $ejemplos = ' Por ejemplo: ' + (@($respuesta.ejemplos | Select-Object -First 3) -join '; ') + '.' }
  # Si cambiaron unidades que la página muestra, el servidor pide publicar el sitio.
  $sitio = ''
  if ($respuesta.publicado -eq $true) { $sitio = ' Se pidió publicar el sitio con las unidades nuevas.' }
  elseif ($respuesta.publicado -eq $false) { $sitio = ' Vercel no aceptó el pedido de publicar el sitio: se intenta con el próximo cambio.' }
  Anotar ('leídos de a2: {0:N0}; cambiaron en la base: {1:N0}; no están en el catálogo del sitio: {2:N0}.{3}{4}' -f $r.Lista.Count, $respuesta.cambiados, $respuesta.sinProducto, $ejemplos, $sitio)
  foreach ($aviso in $r.Avisos) { Anotar "ojo: $aviso" }
}

# ---------------------------------------------------------------------------
#  Para instalarlo
# ---------------------------------------------------------------------------
function Como-Administrador {
  $yo = New-Object Security.Principal.WindowsPrincipal ([Security.Principal.WindowsIdentity]::GetCurrent())
  if ($yo.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) { return $true }
  Write-Host 'Esto necesita permiso de administrador: Windows lo va a pedir y sigue en otra ventana.'
  Start-Process powershell.exe -Verb RunAs -Wait -ArgumentList @('-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', "`"$PSCommandPath`"", $Accion, '-Pausa')
  $false
}

function Respaldo {
  # 1. El punto de restauración. Vuelve Windows a como estaba (la tarea
  #    programada y lo que se haya instalado); los datos de a2, no: para eso
  #    es la copia del paso 2.
  $descripcion = 'Antes del proceso de a2 (Farmacia San Karlos)'
  $antes = @(Get-ComputerRestorePoint -ErrorAction SilentlyContinue).Count
  Write-Host 'Creando el punto de restauración (puede tardar un par de minutos)...'
  try {
    Checkpoint-Computer -Description $descripcion -RestorePointType MODIFY_SETTINGS -WarningAction SilentlyContinue
  } catch {
    Write-Host "Windows no creó el punto de restauración: $($_.Exception.Message)"
  }
  $puntos = @(Get-ComputerRestorePoint -ErrorAction SilentlyContinue)
  $ultimo = $puntos | Select-Object -Last 1
  if ($puntos.Count -gt $antes) {
    Write-Host "Punto de restauración creado: ""$descripcion""." -ForegroundColor Green
  } elseif ($ultimo -and $ultimo.ConvertToDateTime($ultimo.CreationTime) -gt (Get-Date).AddDays(-1)) {
    Write-Host ('Windows no deja crear más de un punto por día y ya hay uno de hoy: "{0}", del {1:yyyy-MM-dd HH:mm}. Sirve igual para volver a como estaba antes de esto.' -f $ultimo.Description, $ultimo.ConvertToDateTime($ultimo.CreationTime)) -ForegroundColor Green
  } else {
    Write-Host 'La protección del sistema está apagada y, sin ella, Windows no guarda puntos de restauración.' -ForegroundColor Yellow
    Write-Host 'Se abre la ventana para prenderla: elegí el disco C:, "Configurar", "Activar protección del sistema" y "Aceptar". Después volvé a correr: a2 respaldo'
    Start-Process SystemPropertiesProtection.exe
    return
  }

  # 2. La copia de la carpeta de datos de a2, entera.
  $carpeta = Carpeta-De-A2 (Leer-Config)
  $archivos = @(Get-ChildItem -LiteralPath $carpeta -File -Recurse)
  $total = ($archivos | Measure-Object Length -Sum).Sum
  $libre = (New-Object IO.DriveInfo ([IO.Path]::GetPathRoot($aqui))).AvailableFreeSpace
  if ($total * 1.5 -gt $libre) {
    throw ('No hay lugar para la copia: los datos de a2 pesan {0:N0} MB y quedan {1:N0} MB libres.' -f ($total / 1MB), ($libre / 1MB))
  }
  Write-Host ('Ahora se copian los datos de a2: {0:N0} archivos, {1:N0} MB.' -f $archivos.Count, ($total / 1MB))
  Read-Host 'Si a2 está abierto, cerralo para que la copia salga entera, y presioná Enter' | Out-Null
  $destino = Join-Path $aqui ('respaldo-a2-{0:yyyy-MM-dd-HHmm}' -f (Get-Date))
  foreach ($archivo in $archivos) {
    $nuevo = Join-Path $destino $archivo.FullName.Substring($carpeta.TrimEnd('\').Length + 1)
    New-Item -ItemType Directory -Force (Split-Path $nuevo -Parent) | Out-Null
    $de = [IO.File]::Open($archivo.FullName, [IO.FileMode]::Open, [IO.FileAccess]::Read, [IO.FileShare]'ReadWrite, Delete')
    try {
      $a = [IO.File]::Create($nuevo)
      try { $de.CopyTo($a) } finally { $a.Dispose() }
    } finally {
      $de.Dispose()
    }
  }
  Write-Host "Copia de los datos de a2 en $destino" -ForegroundColor Green
}

function Pista($campo) {
  $tipo = $campo.Tipo -band 0xFF
  if ($tipo -eq 1 -and $campo.Nombre -match 'DESCRI|NOMBRE') { return '<- ¿el nombre?' }
  if ($tipo -eq 1 -and $campo.Nombre -match 'COD') { return '<- ¿el código?' }
  if ($NUMEROS -contains $tipo -and $campo.Nombre -match 'PRECIO|PVP|VENTA') { return '<- ¿un precio?' }
  if ($NUMEROS -contains $tipo -and $campo.Nombre -match 'EXIST|CANT|STOCK|DISPON') { return '<- ¿las unidades?' }
  ''
}

function Reconocer {
  $carpeta = Carpeta-De-A2 (Leer-Config)
  $informe = New-Object Collections.Generic.List[string]
  $informe.Add(('Las tablas de a2 en {0}, el {1:yyyy-MM-dd HH:mm}. Solo la estructura, ningún dato.' -f $carpeta, (Get-Date)))
  $archivos = @(Get-ChildItem -LiteralPath $carpeta -Filter *.dat -File | Sort-Object Name)
  foreach ($archivo in $archivos) {
    $lineas = New-Object Collections.Generic.List[string]
    try {
      # Solo el encabezado, que trae la estructura: hay tablas de movimientos de cientos de MB.
      $cabeza = Leer-Compartido $archivo.FullName 0x200
      $cabeza = Leer-Compartido $archivo.FullName (0x200 + [BitConverter]::ToUInt16($cabeza, 0x2F) * 768)
      $t = Leer-Tabla $archivo.BaseName $cabeza $archivo.Length
      $lineas.Add(('{0}: {1:N0} fichas, {2} campos, {3:N0} bytes por ficha' -f $t.Nombre, $t.Declaradas, $t.Campos.Count, $t.LargoFila))
      foreach ($c in $t.Campos) {
        $lineas.Add(('    {0,-24} {1,-16} {2,5} bytes  {3}' -f $c.Nombre, (Tipo $c), $c.Largo, (Pista $c)).TrimEnd())
      }
    } catch {
      $lineas.Add(('{0}: {1}' -f $archivo.BaseName, $_.Exception.Message))
      try { $lineas.Add('    primeros bytes: ' + [BitConverter]::ToString((Leer-Compartido $archivo.FullName 0x260))) } catch { }
    }
    $informe.Add('')
    $informe.AddRange($lineas)
    if ($archivo.BaseName -in 'Sinventario', 'Sfixed') {
      Write-Host ''
      foreach ($linea in $lineas) { Write-Host $linea }
    }
  }
  Set-Content (Join-Path $aqui 'reconocer.txt') $informe -Encoding UTF8
  Write-Host ''
  Write-Host ('Las {0} tablas, con todos sus campos, quedaron en reconocer.txt.' -f $archivos.Count)
  Write-Host 'Siguiente: a2 buscar "un producto cuyo precio y unidades sepas"'
}

function Buscar([string]$texto, [string[]]$nombres) {
  if (-not $texto) { throw 'Falta qué buscar, por ejemplo: a2 buscar "pedialyte"' }
  $carpeta = Carpeta-De-A2 (Leer-Config)
  $temporal = Nueva-Temporal
  try {
    foreach ($nombre in $nombres) {
      $t = Leer-Tabla $nombre ([IO.File]::ReadAllBytes((Copiar-Tabla $carpeta $nombre $temporal)))
      $textos = @($t.Campos | Where-Object { ($_.Tipo -band 0xFF) -eq 1 })
      $vistas = 0
      foreach ($i in $t.Activas) {
        $dice = $false
        foreach ($c in $textos) {
          if ((Valor $t $c $i).IndexOf($texto, [StringComparison]::OrdinalIgnoreCase) -ge 0) { $dice = $true; break }
        }
        if (-not $dice) { continue }
        $vistas++
        if ($vistas -gt 5) { Write-Host '  (hay más: escribí algo más preciso)'; break }
        Write-Host ''
        Write-Host ('{0}, ficha {1}' -f $nombre, $i) -ForegroundColor Cyan
        foreach ($c in $t.Campos) {
          $v = Valor $t $c $i
          if ($null -eq $v) { $v = '[{0}: {1}]' -f (Tipo $c), (Crudo $t $c $i) }
          Write-Host ('  {0,-24} {1}' -f $c.Nombre, $v)
        }
      }
      if ($vistas -eq 0) { Write-Host ('{0}: ninguna ficha dice "{1}".' -f $nombre, $texto) }
    }
  } finally {
    Remove-Item -LiteralPath $temporal -Recurse -Force -ErrorAction SilentlyContinue
  }
}

# Con texto, solo los productos cuyo nombre lo dice: para comparar con a2 los
# que uno conoce (a2 probar "acetaminofen asol").
function Probar([string]$texto) {
  $config = Leer-Config
  $r = Leer-Productos $config
  $ver = New-Object Collections.Generic.List[object]
  foreach ($fila in $r.Lista) {
    if (-not $texto -or $fila[0].IndexOf($texto, [StringComparison]::OrdinalIgnoreCase) -ge 0) { $ver.Add($fila) }
  }
  Write-Host ''
  Write-Host ('{0,-56} {1,10} {2,9}' -f 'Producto, como está en a2', 'Precio', 'Unidades')
  for ($i = 0; $i -lt [Math]::Min(15, $ver.Count); $i++) {
    $fila = $ver[$i]
    Write-Host ('{0,-56} {1,10:N2} {2,9:N0}' -f $fila[0], $fila[1], $fila[2])
  }
  if ($texto -and $ver.Count -eq 0) { Write-Host ('Ningún producto dice "{0}".' -f $texto) }
  $enCero = 0
  $sinUnidades = 0
  foreach ($fila in $r.Lista) {
    if ($fila[1] -eq 0) { $enCero++ }
    if ($fila[2] -le 0) { $sinUnidades++ }
  }
  Write-Host ''
  Write-Host ('{0:N0} productos para mandar: {1:N0} con precio 0 y {2:N0} sin unidades.' -f $r.Lista.Count, $enCero, $sinUnidades)
  if ($r.SinPrecio) { Write-Host ('Sin ficha en {1} (van con precio 0, que es "sin precio"): {0:N0}.' -f $r.SinPrecio, $config.precio) }
  foreach ($aviso in $r.Avisos) { Write-Host "Ojo: $aviso" -ForegroundColor Yellow }
  if (-not $config.clave) { Write-Host 'Para mandar, falta "clave" en config.json (LEEME.md, paso 8).' }
  Write-Host 'No se mandó nada: esto es para mirar. Compará unos cuantos con lo que dice a2.'
}

function Instalar {
  $config = Leer-Config
  if (-not $config.clave) { throw 'Falta "clave" en config.json: sin ella la tarea no puede mandar nada (LEEME.md, paso 8).' }
  $carpeta = Carpeta-De-A2 $config
  if ($carpeta.StartsWith('\\') -or (New-Object IO.DriveInfo ([IO.Path]::GetPathRoot($carpeta))).DriveType -ne 'Fixed') {
    throw "Los datos de a2 están en la red ($carpeta) y la tarea corre como SYSTEM, que no ve la red. Hay que programarla de otra manera: no se instaló nada."
  }
  # Que lea bien antes de dejarla programada.
  $r = Leer-Productos $config
  $accion = New-ScheduledTaskAction -Execute 'powershell.exe' -Argument ('-NoProfile -NonInteractive -ExecutionPolicy Bypass -File "{0}"' -f $PSCommandPath)
  $desde = [datetime]::Today.AddHours(8)
  $disparador = New-ScheduledTaskTrigger -Daily -At $desde
  $disparador.Repetition = (New-ScheduledTaskTrigger -Once -At $desde -RepetitionInterval (New-TimeSpan -Hours 1) -RepetitionDuration (New-TimeSpan -Hours 12 -Minutes 5)).Repetition
  $ajustes = New-ScheduledTaskSettingsSet -StartWhenAvailable -MultipleInstances IgnoreNew -ExecutionTimeLimit (New-TimeSpan -Minutes 15) -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries
  # Como SYSTEM: corre sin ventana (no aparece nada en la pantalla de a2) y sin guardar ninguna contraseña.
  $quien = New-ScheduledTaskPrincipal -UserId 'SYSTEM' -LogonType ServiceAccount
  Register-ScheduledTask -TaskName $TAREA -Action $accion -Trigger $disparador -Settings $ajustes -Principal $quien -Force `
    -Description "Lee los precios y las unidades de una copia de las tablas de a2 y los manda a la base del sitio. Ver $aqui\LEEME.md." | Out-Null
  Start-ScheduledTask -TaskName $TAREA
  Write-Host ('Listo: la tarea "{0}" corre cada hora de 8:00 a.m. a 8:00 p.m. (la prueba leyó {1:N0} productos). La primera ya arrancó: en un par de minutos, mirá registro.txt.' -f $TAREA, $r.Lista.Count) -ForegroundColor Green
}

function Quitar {
  if (Get-ScheduledTask -TaskName $TAREA -ErrorAction SilentlyContinue) {
    Unregister-ScheduledTask -TaskName $TAREA -Confirm:$false
    Write-Host "Tarea quitada: ya no corre nada. La carpeta $aqui se puede borrar." -ForegroundColor Green
  } else {
    Write-Host 'No había ninguna tarea programada.'
  }
}

# ---------------------------------------------------------------------------
#  La autoprueba: unas tablas inventadas con el mismo formato, y lo que tiene
#  que salir de ellas. No toca a2.
# ---------------------------------------------------------------------------
function Escribir-TablaDePrueba([string]$ruta, $campos, $fichas) {
  $posiciones = @()
  $posicion = 0x1F
  foreach ($c in $campos) {
    $posiciones += $posicion
    # La marca de vacío y el dato: el texto lleva su largo más el 0 del final;
    # el entero, 4; el decimal, 8.
    switch ($c[1] -band 0xFF) {
      1 { $posicion += $c[2] + 2 }
      6 { $posicion += 5 }
      default { $posicion += 9 }
    }
  }
  $largoFila = $posicion
  $inicio = 0x200 + $campos.Count * 768
  $d = New-Object byte[] ($inicio + $fichas.Count * $largoFila)
  $activas = 0
  foreach ($f in $fichas) { if (-not $f[0]) { $activas++ } }
  [BitConverter]::GetBytes([uint32]$activas).CopyTo($d, 0x29)
  [BitConverter]::GetBytes([uint16]$largoFila).CopyTo($d, 0x2D)
  [BitConverter]::GetBytes([uint16]$campos.Count).CopyTo($d, 0x2F)
  for ($i = 0; $i -lt $campos.Count; $i++) {
    $o = 0x200 + $i * 768
    $nombre = $cp1252.GetBytes($campos[$i][0])
    [BitConverter]::GetBytes([uint16]($i + 1)).CopyTo($d, $o)
    $d[$o + 2] = [byte]$nombre.Length
    $nombre.CopyTo($d, $o + 3)
    [BitConverter]::GetBytes([uint16]$campos[$i][1]).CopyTo($d, $o + 0xA4)
    [BitConverter]::GetBytes([uint16]$campos[$i][2]).CopyTo($d, $o + 0xA6)
    [BitConverter]::GetBytes([uint16]$posiciones[$i]).CopyTo($d, $o + 0xAC)
  }
  for ($f = 0; $f -lt $fichas.Count; $f++) {
    $base = $inicio + $f * $largoFila
    if ($fichas[$f][0]) { $d[$base] = 1 }
    for ($i = 0; $i -lt $campos.Count; $i++) {
      $p = $base + $posiciones[$i]
      $d[$p] = 1
      switch ($campos[$i][1] -band 0xFF) {
        1 { $cp1252.GetBytes([string]$fichas[$f][$i + 1]).CopyTo($d, $p + 1) }
        6 { [BitConverter]::GetBytes([int32]$fichas[$f][$i + 1]).CopyTo($d, $p + 1) }
        default { [BitConverter]::GetBytes([double]$fichas[$f][$i + 1]).CopyTo($d, $p + 1) }
      }
    }
  }
  [IO.File]::WriteAllBytes($ruta, $d)
}

function Autoprueba {
  $carpeta = Nueva-Temporal
  try {
    Escribir-TablaDePrueba (Join-Path $carpeta 'Sinventario.dat') @(
      @('FI_CODIGO', 1, 10), @('FI_DESCRIPCION', 1, 40), @('FI_COSTO', 5383, 0)
    ) @(
      @($false, '001', 'Pañal Niño "P" x 14', 50.25),
      @($true, '002', 'Ficha borrada', 1),
      @($false, '003', 'Gasa Esteril x 1', 0.5),
      @($false, '004', 'Sin ficha de precio', 3)
    )
    # Como en a2: un lote por compra, cada uno con su precio. El más nuevo
    # (BASE_AUTOINCREMENT más alto) va en el medio del archivo a propósito:
    # ni "el primero" ni "el último" darían 95.5.
    Escribir-TablaDePrueba (Join-Path $carpeta 'Sinvlote.dat') @(
      @('FL_CODIGO', 1, 10), @('FL_PRECIO', 5383, 0), @('BASE_AUTOINCREMENT', 7430, 0)
    ) @(
      @($false, '001', 1, 779), @($false, '001', 95.5, 10012), @($false, '001', 80, 900),
      @($false, '002', 7, 5), @($false, '003', 2.5, 500)
    )
    # Las unidades, una ficha por lote y depósito: se suman.
    Escribir-TablaDePrueba (Join-Path $carpeta 'SinvDep.dat') @(@('FT_CODIGOPRODUCTO', 1, 10), @('FT_EXISTENCIA', 5383, 0)) @(
      @($false, '001', 10), @($false, '003', 0), @($false, '001', 2)
    )
    $config = [pscustomobject]@{
      carpeta    = $carpeta
      nombre     = 'Sinventario.FI_DESCRIPCION'
      precio     = 'Sinvlote.FL_PRECIO'
      existencia = 'SinvDep.FT_EXISTENCIA'
      codigo     = [pscustomobject]@{ Sinventario = 'FI_CODIGO'; Sinvlote = 'FL_CODIGO'; SinvDep = 'FT_CODIGOPRODUCTO' }
    }
    $r = Leer-Productos $config
    $salio = @(foreach ($fila in $r.Lista) { '{0} | {1} | {2}' -f $fila[0], $fila[1].ToString([cultureinfo]::InvariantCulture), $fila[2] }) -join "`n"
    $esperado = "Pañal Niño ""P"" x 14 | 95.5 | 12`nGasa Esteril x 1 | 2.5 | 0`nSin ficha de precio | 0 | 0"
    if ($salio -ne $esperado -or $r.SinPrecio -ne 1 -or $r.Avisos.Count -ne 0) {
      throw "la autoprueba falló. Tenía que salir:`n$esperado`nY salió:`n$salio`n(sin precio: $($r.SinPrecio); avisos: $($r.Avisos -join '; '))"
    }
    Write-Host 'Autoprueba bien: el lector de tablas funciona en esta PC.' -ForegroundColor Green
  } finally {
    Remove-Item -LiteralPath $carpeta -Recurse -Force -ErrorAction SilentlyContinue
  }
}

# Cargado con un punto (. .\a2.ps1), solo define las funciones: para probarlas.
if ($MyInvocation.InvocationName -eq '.') { return }

$salida = 0
try {
  switch ($Accion) {
    'sincronizar' { Sincronizar }
    'respaldo' { if (Como-Administrador) { Respaldo } }
    'autoprueba' { Autoprueba }
    'reconocer' { Reconocer }
    'buscar' { Buscar $Texto @($Tablas -split ',' | ForEach-Object { $_.Trim() } | Where-Object { $_ }) }
    'probar' { Probar $Texto }
    'instalar' { if (Como-Administrador) { Instalar } }
    'quitar' { if (Como-Administrador) { Quitar } }
    default { throw "no conozco ""$Accion"". Se usa: a2 respaldo | autoprueba | reconocer | buscar <texto> | probar | instalar | quitar, o a2 solo, que lee y manda." }
  }
} catch {
  $salida = 1
  if ($Accion -eq 'sincronizar') { Anotar "ERROR: $($_.Exception.Message)" }
  else { Write-Host "ERROR: $($_.Exception.Message)" -ForegroundColor Red }
}
if ($Pausa) { Read-Host 'Enter para cerrar' | Out-Null }
exit $salida
