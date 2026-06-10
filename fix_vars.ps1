$files = Get-ChildItem -Path 'd:\TronicsHubProjects\CNC PCB Machine\presentation\src' -Recurse -Filter '*.tsx'

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw -Encoding UTF8
    if ($content -match '--color-') {
        $newContent = $content `
            -replace '--color-accent-glow\)', '--accent-glow)' `
            -replace '--color-accent\)', '--accent)' `
            -replace '--color-bg-surface\)', '--bg-glass)' `
            -replace '--color-bg-elevated\)', '--bg-card)' `
            -replace '--color-bg\)', '--bg-primary)' `
            -replace '--color-text-secondary\)', '--text-secondary)' `
            -replace '--color-text-muted\)', '--text-muted)' `
            -replace '--color-text\)', '--text-primary)' `
            -replace '--color-border\)', '--border)' `
            -replace '--color-secondary\)', '--accent-secondary)' `
            -replace '--color-green-light\)', '--success)' `
            -replace '--color-green\)', '--success)' `
            -replace '--color-danger-light\)', '--danger)' `
            -replace '--color-danger\)', '--danger)'
        Set-Content $file.FullName $newContent -Encoding UTF8 -NoNewline
        Write-Output "Updated: $($file.Name)"
    }
}

Write-Output "Done!"
