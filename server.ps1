param(
  [string]$Root = $PSScriptRoot,
  [int]$Port = 5500
)

$ErrorActionPreference = "Stop"

$rootPath = [System.IO.Path]::GetFullPath($Root)
if (-not (Test-Path -LiteralPath $rootPath -PathType Container)) {
  throw "Site root does not exist: $rootPath"
}

$listener = [System.Net.HttpListener]::new()
$prefix = "http://localhost:$Port/"
$listener.Prefixes.Add($prefix)
$listener.Start()
Write-Host "Serving $rootPath at $prefix"

$contentTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".css" = "text/css; charset=utf-8"
  ".js" = "application/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".png" = "image/png"
  ".jpg" = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".svg" = "image/svg+xml"
  ".ico" = "image/x-icon"
  ".mp4" = "video/mp4"
}

try {
  while ($listener.IsListening) {
    $context = $listener.GetContext()
    $requestPath = [Uri]::UnescapeDataString($context.Request.Url.AbsolutePath.TrimStart("/"))
    if ([string]::IsNullOrWhiteSpace($requestPath)) {
      $requestPath = "index.html"
    }

    $localPath = [System.IO.Path]::GetFullPath([System.IO.Path]::Combine($rootPath, $requestPath))
    if (-not $localPath.StartsWith($rootPath, [System.StringComparison]::OrdinalIgnoreCase)) {
      $context.Response.StatusCode = 403
      $context.Response.Close()
      continue
    }

    if (-not (Test-Path -LiteralPath $localPath -PathType Leaf)) {
      $localPath = [System.IO.Path]::Combine($rootPath, "index.html")
    }

    $extension = [System.IO.Path]::GetExtension($localPath).ToLowerInvariant()
    $context.Response.ContentType = if ($contentTypes.ContainsKey($extension)) {
      $contentTypes[$extension]
    } else {
      "application/octet-stream"
    }

    $bytes = [System.IO.File]::ReadAllBytes($localPath)
    $context.Response.ContentLength64 = $bytes.Length
    if ($context.Request.HttpMethod -ne "HEAD") {
      $context.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    }
    $context.Response.OutputStream.Close()
  }
}
finally {
  if ($listener.IsListening) {
    $listener.Stop()
  }
  $listener.Close()
}
