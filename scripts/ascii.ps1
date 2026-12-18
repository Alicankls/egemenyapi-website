param([Parameter(ValueFromRemainingArguments=$true)][string[]]$Files)
Add-Type -AssemblyName PresentationCore, WindowsBase

function Classify($r,$g,$b,$a) {
  $lum = (0.299*$r + 0.587*$g + 0.114*$b) * ($a/255.0) + 255 * (1 - $a/255.0)
  if ($a -gt 200) {
    if ($r -gt 150 -and $g -lt 120 -and $b -lt 120) { return 'R' }
    if ($b -gt 130 -and $r -lt 130 -and $g -lt 170) { return 'B' }
    if ($g -gt 120 -and $r -lt 130 -and $b -lt 130) { return 'G' }
    if ($r -gt 160 -and $g -gt 100 -and $b -lt 90) { return 'O' }
  }
  if ($lum -gt 235) { return ' ' }
  if ($lum -gt 190) { return '.' }
  if ($lum -gt 140) { return ':' }
  if ($lum -gt 90) { return '+' }
  if ($lum -gt 45) { return '#' }
  return '@'
}

foreach ($f in $Files) {
  $full = (Resolve-Path $f).Path
  Write-Output "`n==== $f"
  try {
    $src = New-Object System.Windows.Media.Imaging.BitmapImage
    $src.BeginInit()
    $src.CacheOption = [System.Windows.Media.Imaging.BitmapCacheOption]::OnLoad
    $src.UriSource = New-Object System.Uri($full)
    $src.EndInit()
    $W = 130
    $ratio = $src.PixelHeight / $src.PixelWidth
    $H = [Math]::Max(10, [Math]::Min(44, [int]($ratio * $W * 0.5)))
    $scale = New-Object System.Windows.Media.ScaleTransform($W / $src.PixelWidth, $H / $src.PixelHeight)
    $tb = New-Object System.Windows.Media.Imaging.TransformedBitmap($src, $scale)
    $conv = New-Object System.Windows.Media.Imaging.FormatConvertedBitmap($tb, [System.Windows.Media.PixelFormats]::Bgra32, $null, 0)
    $pw = $conv.PixelWidth; $ph = $conv.PixelHeight
    $pixels = New-Object byte[] ($pw * $ph * 4)
    $conv.CopyPixels($pixels, $pw * 4, 0)
    for ($y = 0; $y -lt $ph; $y++) {
      $line = ''
      for ($x = 0; $x -lt $pw; $x++) {
        $i = ($y * $pw + $x) * 4
        $b = $pixels[$i]; $g = $pixels[$i+1]; $r = $pixels[$i+2]; $a = $pixels[$i+3]
        $line += Classify $r $g $b $a
      }
      Write-Output $line
    }
  } catch {
    Write-Output ("ERR: " + $_.Exception.Message)
  }
}
