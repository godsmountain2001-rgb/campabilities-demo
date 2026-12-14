# Downloads every file the site uses from the old Weebly site into .\uploads
Set-Location $PSScriptRoot
Get-Content files-to-save.txt | Where-Object { $_ } | ForEach-Object {
  $url = $_
  $path = $url -replace '^https://www.campabilities.org/', ''
  New-Item -ItemType Directory -Force -Path (Split-Path $path) | Out-Null
  Write-Host "Saving $path"
  try { Invoke-WebRequest -Uri $url -OutFile $path -UseBasicParsing } catch { Write-Host "  Could not save $url" }
}
Write-Host "Done."
