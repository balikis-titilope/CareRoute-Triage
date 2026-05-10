$BASE = "http://localhost:4000"
$PASS = 0
$FAIL = 0

function Check {
    param($Name, $Value, $Pattern)
    if ($Value -match $Pattern) {
        Write-Host "  [PASS] $Name" -ForegroundColor Green
        $script:PASS++
    } else {
        Write-Host "  [FAIL] $Name => $Value" -ForegroundColor Red
        $script:FAIL++
    }
}

Write-Host ""
Write-Host "======================================" -ForegroundColor Cyan
Write-Host "  CareRoute API Test Suite" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan

# 1. Health Check
Write-Host "`n[1] Health Check" -ForegroundColor Yellow
$h = Invoke-RestMethod -Uri "$BASE/health" -Method GET
Check "GET /health" $h.status "ok"

# 2. Register
Write-Host "`n[2] Register" -ForegroundColor Yellow
$regBody = @{ email = "tester@careroute.com"; password = "SecurePass123"; role = "admin" } | ConvertTo-Json
$TOKEN = $null
try {
    $reg = Invoke-RestMethod -Uri "$BASE/api/auth/register" -Method POST -ContentType "application/json" -Body $regBody
    Check "Register returns token" $reg.token "."
    Check "Register email" $reg.user.email "tester@careroute.com"
    $TOKEN = $reg.token
} catch {
    $msg = $_.ErrorDetails.Message
    if ($msg -match "already") {
        Write-Host "  [INFO] Already registered, will login" -ForegroundColor DarkYellow
    } else {
        Write-Host "  [FAIL] Register: $msg" -ForegroundColor Red
        $FAIL++
    }
}

# 3. Login
Write-Host "`n[3] Login" -ForegroundColor Yellow
$loginBody = @{ email = "tester@careroute.com"; password = "SecurePass123" } | ConvertTo-Json
$login = Invoke-RestMethod -Uri "$BASE/api/auth/login" -Method POST -ContentType "application/json" -Body $loginBody
$TOKEN = $login.token
Check "Login returns token" $TOKEN "."
Check "Login email" $login.user.email "tester@careroute.com"
Write-Host "  [INFO] JWT: $($TOKEN.Substring(0,50))..." -ForegroundColor DarkGray

# 4. /me
Write-Host "`n[4] Auth Me" -ForegroundColor Yellow
$me = Invoke-RestMethod -Uri "$BASE/api/auth/me" -Method GET -Headers @{ Authorization = "Bearer $TOKEN" }
Check "/me email" $me.user.email "tester@careroute.com"

# 5. Submit Intake
Write-Host "`n[5] Submit Intake (Gemini AI + Triage)" -ForegroundColor Yellow
Write-Host "  [INFO] Calling Gemini AI - may take 10-30s..." -ForegroundColor DarkGray
$intakeBody = [ordered]@{
    patient_name  = "Jane Doe"
    email         = "jane@example.com"
    raw_responses = [ordered]@{
        "What brings you here today" = "I have been feeling very anxious and overwhelmed for months. Cannot stop worrying, affecting my work."
        "How long have you felt this way" = "About 4 months now, getting worse each week."
        "Are you sleeping okay" = "No, I wake up at 3am every night with racing thoughts."
        "Have you ever had thoughts of harming yourself" = "No, never."
        "Are you interested in therapy or medication" = "I think therapy would help. Open to psychiatry if recommended."
    }
} | ConvertTo-Json -Depth 5

$intake = Invoke-RestMethod -Uri "$BASE/api/intake" -Method POST `
    -ContentType "application/json" `
    -Headers @{ Authorization = "Bearer $TOKEN" } `
    -Body $intakeBody `
    -TimeoutSec 60

Check "Intake returns intake_id" ($intake.intake_id) "."
Check "Intake has triage" ($intake.triage | ConvertTo-Json) "."
Check "Intake has structured_data" ($intake.structured_data | ConvertTo-Json) "."

Write-Host "`n  --- AI Extracted Data ---" -ForegroundColor Cyan
Write-Host ($intake.structured_data | ConvertTo-Json -Depth 5) -ForegroundColor White

Write-Host "`n  --- Triage Decision ---" -ForegroundColor Cyan
Write-Host ($intake.triage | ConvertTo-Json -Depth 5) -ForegroundColor White

# 6. List Intakes
Write-Host "`n[6] List Intakes" -ForegroundColor Yellow
$list = Invoke-RestMethod -Uri "$BASE/api/intakes" -Method GET -Headers @{ Authorization = "Bearer $TOKEN" }
Check "GET /api/intakes returns data" ($list.data | ConvertTo-Json) "."
Write-Host "  [INFO] Intakes in DB: $($list.meta.total)" -ForegroundColor DarkGray

# 7. Invalid Payload Guard
Write-Host "`n[7] Invalid Payload Guard" -ForegroundColor Yellow
try {
    Invoke-RestMethod -Uri "$BASE/api/intake" -Method POST -ContentType "application/json" -Body "{}" | Out-Null
    Write-Host "  [FAIL] Should have returned 400" -ForegroundColor Red
    $FAIL++
} catch {
    $code = $_.Exception.Response.StatusCode.value__
    Check "Empty payload blocked (400)" "$code" "400"
}

# Summary
Write-Host "`n======================================" -ForegroundColor Cyan
$color = if ($FAIL -eq 0) { "Green" } else { "Yellow" }
Write-Host "  PASSED: $PASS  |  FAILED: $FAIL" -ForegroundColor $color
Write-Host "======================================`n" -ForegroundColor Cyan
