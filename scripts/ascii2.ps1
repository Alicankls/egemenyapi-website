param([Parameter(ValueFromRemainingArguments=$true)][string[]]$Files)
Add-Type -AssemblyName System.Drawing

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
  Write-Output "`n==== $f"
  try {
    $img = New-Object System.Drawing.Bitmap($f)
    $W = 130
    $ratio = [double]$img.Height / [double]$img.Width
    $H = [Math]::Max(10, [Math]::Min(44, [int]($ratio * $W * 0.5)))
    Write-Output ("size: " + $img.Width + "x" + $img.Height)
    for ($y = 0; $y -lt $H; $y++) {
      $line = ''
      for ($x = 0; $x -lt $W; $x++) {
        $sx = [int]($x * $img.Width / $W)
        $sy = [int]($y * $img.Height / $H)
        $c = $img.GetPixel($sx, $sy)
        $line += Classify $c.R $c.G $c.B $c.A
      }
      Write-Output $line
    }
    $img.Dispose()
  } catch {
    Write-Output ("ERR: " + $_.Exception.Message)
  }
}
