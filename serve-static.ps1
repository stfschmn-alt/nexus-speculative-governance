param(
  [string]$Root = "C:\Users\Inscape\Documents\New Codex Project",
  [int]$Port = 8000
)

$ErrorActionPreference = "Stop"

$contentTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".css" = "text/css; charset=utf-8"
  ".js" = "application/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".svg" = "image/svg+xml"
  ".png" = "image/png"
  ".jpg" = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".gif" = "image/gif"
  ".ico" = "image/x-icon"
}

$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Parse("127.0.0.1"), $Port)
$listener.Start()

function Get-StatusText([int]$StatusCode) {
  switch ($StatusCode) {
    200 { return "OK" }
    404 { return "Not Found" }
    default { return "OK" }
  }
}

function Get-ResponseBytes([string]$RequestPath) {
  if ([string]::IsNullOrWhiteSpace($RequestPath) -or $RequestPath -eq "/") {
    $RequestPath = "/index.html"
  }

  $cleanPath = $RequestPath.Split("?")[0].TrimStart("/").Replace("/", "\")
  $filePath = Join-Path $Root $cleanPath

  if ((Test-Path $filePath) -and (Get-Item $filePath).PSIsContainer) {
    $filePath = Join-Path $filePath "index.html"
  }

  if (-not (Test-Path $filePath)) {
    $body = [System.Text.Encoding]::UTF8.GetBytes("Not Found")
    return @{
      StatusCode = 404
      ContentType = "text/plain; charset=utf-8"
      Body = $body
    }
  }

  $extension = [System.IO.Path]::GetExtension($filePath).ToLowerInvariant()
  $contentType = $contentTypes[$extension]
  if (-not $contentType) {
    $contentType = "application/octet-stream"
  }

  return @{
    StatusCode = 200
    ContentType = $contentType
    Body = [System.IO.File]::ReadAllBytes($filePath)
  }
}

try {
  while ($true) {
    $client = $listener.AcceptTcpClient()

    try {
      $stream = $client.GetStream()
      $reader = [System.IO.StreamReader]::new($stream, [System.Text.Encoding]::ASCII, $false, 1024, $true)

      $requestLine = $reader.ReadLine()
      if ([string]::IsNullOrWhiteSpace($requestLine)) {
        $client.Close()
        continue
      }

      while ($reader.ReadLine()) {}

      $parts = $requestLine.Split(" ")
      $path = if ($parts.Length -ge 2) { $parts[1] } else { "/" }
      $response = Get-ResponseBytes $path

      $statusText = Get-StatusText $response.StatusCode
      $header = "HTTP/1.1 $($response.StatusCode) $statusText`r`nContent-Type: $($response.ContentType)`r`nContent-Length: $($response.Body.Length)`r`nConnection: close`r`n`r`n"
      $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($header)

      $stream.Write($headerBytes, 0, $headerBytes.Length)
      $stream.Write($response.Body, 0, $response.Body.Length)
      $stream.Flush()
    }
    finally {
      $client.Close()
    }
  }
}
finally {
  $listener.Stop()
}
