Behavioral Health AI Triage & Routing Engine — Backend PRD
1. Product Overview
Objective

Build a secure backend system for a behavioral health intake and triage platform that:

collects intake submissions
extracts structured behavioral health signals using AI
routes patients through rule-based triage logic
matches users with providers/services
supports scheduling and operational review workflows
2. Core Backend Responsibilities
Intake Processing
Receive intake submissions
Validate and sanitize data
Persist raw intake responses
Trigger AI extraction pipeline
AI Extraction
Convert natural-language intake responses into structured JSON
Normalize symptom and concern categories
Identify operational risk indicators
Triage Engine
Execute deterministic routing logic
Assign triage category
Flag escalation conditions
Provider Matching
Match users with providers based on:
specialty
state
insurance
availability
service type
Scheduling
Integrate with Calendly or Google Calendar
Sync booking state
Receive webhook updates
Admin Operations
Intake review
Manual overrides
Assignment tracking
Audit logging
3. Triage System
START-Based Operational Adaptation
Internal State	Priority	Meaning
RED	Immediate	Crisis/high-risk review
YELLOW	Delayed	Priority behavioral review
GREEN	Minor	Standard intake routing
BLACK	Escalated	Emergency intervention
Behavioral Health Routing Principles
AI DOES NOT:
diagnose
prescribe treatment
make autonomous medical decisions
AI DOES:
classify intake content
extract structured data
summarize responses
Routing Logic MUST:
remain deterministic
remain auditable
support human override
4. System Architecture
Stack
Backend
Node.js
Express.js or NestJS
Database
PostgreSQL
AI Layer
OpenAI API
Hosting
Railway / Render / Fly.io
5. High-Level Architecture
Frontend
   ↓
API Gateway
   ↓
Backend Services
   ├── Intake Service
   ├── AI Extraction Service
   ├── Triage Engine
   ├── Provider Matching Service
   ├── Booking Service
   └── Admin Service
   ↓
PostgreSQL Database
6. Database Schema
users
users
- id
- role
- email
- password_hash
- created_at
intakes
intakes
- id
- patient_name
- email
- raw_response_json
- structured_output_json
- triage_category
- triage_reason
- assigned_provider_id
- booking_status
- created_at
providers
providers
- id
- full_name
- specialties
- states_licensed
- insurance_supported
- service_types
- availability
- calendly_url
- active
bookings
bookings
- id
- intake_id
- provider_id
- booking_platform
- external_booking_id
- scheduled_time
- status
audit_logs
audit_logs
- id
- user_id
- action
- entity_type
- entity_id
- metadata
- created_at
7. AI Extraction Layer
Purpose

Transform free-text intake responses into structured operational data.

Example Structured Output
{
  "primary_concern": "anxiety",
  "severity": "moderate",
  "risk_level": "yellow",
  "therapy_interest": true,
  "psychiatry_interest": false,
  "substance_use": false,
  "sleep_issues": true
}
AI Prompt Requirements
Rules
Return strict JSON only
No diagnosis
No treatment suggestions
Low temperature
Retry on malformed JSON
AI Processing Flow
Patient submits intake
      ↓
Backend stores raw data
      ↓
OpenAI extraction
      ↓
Validate structured schema
      ↓
Run routing engine
      ↓
Assign provider
8. Triage Engine
Rules Engine Design
Example
if (riskLevel === 'red') {
  route = 'immediate_review'
}


else if (psychiatryInterest) {
  route = 'psychiatrist'
}


else {
  route = 'general_therapy'
}
Routing Requirements
Required Features
deterministic logic
auditable outputs
manual override support
escalation support
confidence tracking
9. Provider Matching Engine
Matching Inputs
Factor	Weight
Specialty Match	30
Insurance Match	20
Availability Match	15
Language Match	10
State Match	Required
Matching Output
{
  "provider_id": "prov_001",
  "match_score": 87,
  "reasons": [
    "specialty_match",
    "insurance_match"
  ]
}
10. Booking Integration
Recommended MVP

Calendly Integration

Booking Flow
Provider assigned
      ↓
Calendly link generated
      ↓
User books session
      ↓
Webhook updates booking status
11. API Endpoints
Intake
POST /api/intake
GET /api/intakes
GET /api/intakes/:id
AI
POST /api/triage/process
Providers
GET /api/providers
POST /api/providers
Bookings
POST /api/bookings
POST /api/webhooks/calendly
Admin
PATCH /api/intakes/:id/override
12. Security Requirements
Required
HTTPS
JWT authentication
Password hashing
RBAC permissions
Rate limiting
Input validation
Secure secrets management
Audit logging
Recommended
encrypted sensitive fields
webhook verification
automated backups
IP logging for admin actions
13. Folder Structure
/src
  /routes
  /controllers
  /services
  /triage
  /ai
  /db
  /middleware
  /utils
14. MVP Build Order
Phase 1
DB schema
auth
intake endpoints
Phase 2
AI extraction
structured validation
Phase 3
routing engine
provider matching
Phase 4
booking integration
admin workflows
Phase 5
testing
deployment
security hardening
