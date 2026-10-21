param([int]$Port = 4173)
$ErrorActionPreference = 'Stop'
$siteRoot = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$listener = New-Object System.Net.Sockets.TcpListener ([System.Net.IPAddress]::Loopback), $Port
$listener.Start()
Write-Output "Kincito disponible en http://127.0.0.1:$Port/ (Ctrl+C para detener)"
$types = @{'.html'='text/html; charset=utf-8';'.css'='text/css; charset=utf-8';'.js'='text/javascript; charset=utf-8';'.md'='text/plain; charset=utf-8';'.svg'='image/svg+xml';'.png'='image/png';'.webp'='image/webp';'.jpg'='image/jpeg';'.jpeg'='image/jpeg';'.ico'='image/x-icon';'.woff2'='font/woff2';'.pdf'='application/pdf';'.txt'='text/plain; charset=utf-8'}
try {
  while ($true) {
    $client = $listener.AcceptTcpClient()
    try {
      $stream = $client.GetStream()
      $client.ReceiveTimeout = 3000
      $reader = New-Object System.IO.StreamReader $stream, ([System.Text.Encoding]::ASCII), $false, 1024, $true
      $request = $reader.ReadLine()
      if (-not $request) { continue }
      while ($reader.ReadLine()) { }
      $parts = $request.Split(' ')
      $relative = [System.Uri]::UnescapeDataString(($parts[1].Split('?')[0])).TrimStart('/').Replace('/', [System.IO.Path]::DirectorySeparatorChar)
      $target = [System.IO.Path]::GetFullPath((Join-Path $siteRoot $relative))
      if (-not ($target -eq $siteRoot -or $target.StartsWith($siteRoot + [System.IO.Path]::DirectorySeparatorChar, [System.StringComparison]::OrdinalIgnoreCase))) { $target = '' }
      if ($target -and [System.IO.Directory]::Exists($target)) { $target = Join-Path $target 'index.html' }
      $status = '200 OK'; $contentType = 'text/plain; charset=utf-8'
      if ($parts[0] -notin @('GET','HEAD')) { $status='405 Method Not Allowed'; $body=[System.Text.Encoding]::UTF8.GetBytes('Method not allowed') }
      elseif ($target -and [System.IO.File]::Exists($target)) { $body=[System.IO.File]::ReadAllBytes($target);$ext=[System.IO.Path]::GetExtension($target).ToLowerInvariant();if($types.ContainsKey($ext)){$contentType=$types[$ext]} }
      else { $status='404 Not Found';$body=[System.Text.Encoding]::UTF8.GetBytes('404 - Recurso no encontrado') }
      $headers = [System.Text.Encoding]::ASCII.GetBytes("HTTP/1.1 $status`r`nContent-Type: $contentType`r`nContent-Length: $($body.Length)`r`nConnection: close`r`nX-Content-Type-Options: nosniff`r`n`r`n")
      $stream.Write($headers,0,$headers.Length)
      if($parts[0] -ne 'HEAD'){$stream.Write($body,0,$body.Length)}
      $stream.Flush()
    } catch { Write-Warning $_.Exception.Message }
    finally { $client.Dispose() }
  }
} finally { $listener.Stop() }
