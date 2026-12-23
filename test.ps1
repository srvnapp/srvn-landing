# PowerShell port of `npm test` for Windows, where npm can't run that script's
# VAR=value syntax. Keep the steps in step with "test" in package.json.
#
# Usage: .\test.ps1 [playwright test args...]

$ErrorActionPreference = 'Stop'

# Runs a native command and stops the script if it fails, like `&&`.
function Invoke-Native([string]$command, [object[]]$arguments) {
    # npm writes warnings to stderr; with 'Stop', redirected stderr would abort.
    $ErrorActionPreference = 'Continue'
    & $command @arguments
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}

$previousApiUrl = $env:NEXT_PUBLIC_API_BASE_URL
Push-Location -LiteralPath $PSScriptRoot
try {
    # A fake API address: the tests intercept these requests.
    $env:NEXT_PUBLIC_API_BASE_URL = 'http://127.0.0.1:3190'
    # The .cmd versions also run where PowerShell blocks npm's own .ps1 files.
    Invoke-Native 'npm.cmd' @('run', 'build')
    Invoke-Native 'npx.cmd' (@('playwright', 'test') + $args)
} finally {
    # Put the terminal back as it was, on pass, failure or Ctrl-C.
    $env:NEXT_PUBLIC_API_BASE_URL = $previousApiUrl
    Pop-Location
}
