$BASE = "http://localhost:4000"

# Login first
$loginBody = @{ email = "tester@careroute.com"; password = "SecurePass123" } | ConvertTo-Json
$login = Invoke-RestMethod -Uri "$BASE/api/auth/login" -Method POST -ContentType "application/json" -Body $loginBody
$TOKEN = $login.token
Write-Host "Token: $($TOKEN.Substring(0,30))..."

# Build intake body and print it for debugging
$intakeBody = @{
    patient_name  = "Jane Doe"
    email         = "jane@example.com"
    raw_responses = @{
        "Q1" = "Feeling anxious for months, affecting work"
        "Q2" = "No thoughts of self harm"
    }
} | ConvertTo-Json -Depth 5
Write-Host "`nSending body:`n$intakeBody`n"

# POST intake
try {
    $intake = Invoke-RestMethod -Uri "$BASE/api/intake" -Method POST `
        -ContentType "application/json" `
        -Headers @{ Authorization = "Bearer $TOKEN" } `
        -Body $intakeBody `
        -TimeoutSec 60
    Write-Host "SUCCESS:"
    Write-Host ($intake | ConvertTo-Json -Depth 10)
} catch {
    Write-Host "FAILED: $($_.ErrorDetails.Message)"
    Write-Host "Status: $($_.Exception.Response.StatusCode.value__)"
}
