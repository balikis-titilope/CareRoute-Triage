Full Product PRD — Behavioral Health AI Triage Platform
1. Product Scope
Primary Product

Mobile-first behavioral health intake and triage application.

Platform Objectives
collect behavioral health intake information
classify operational urgency
route users to appropriate providers
support internal review workflows
streamline booking and intake management
2. Core Product Modules
Module	Description
Mobile Intake App	Patient onboarding and intake
AI Extraction Engine	Structured data extraction
Triage Engine	Rule-based urgency routing
Provider Matching	Provider assignment logic
Booking System	Calendly/Calendar integration
Admin Dashboard	Operational review workflows
Notification System	Reminders and escalations
Analytics Layer	Intake and routing metrics
3. User Roles
Role	Access
Patient	Intake and booking
Admin	Full routing and override access
Provider	Assigned patient visibility
Supervisor	Escalation oversight
4. Functional Requirements
Patient Features
mobile onboarding
intake completion
draft autosave
booking flow
appointment confirmation
intake recovery
Admin Features
intake queue
urgency review
provider assignment
routing override
escalation handling
audit history
Provider Features
assigned intake review
schedule visibility
booking management
5. Non-Functional Requirements
Performance
app startup under 3 seconds
intake autosave under 1 second
API response under 500ms target
Security
JWT auth
encrypted secrets
RBAC
audit logging
secure local storage
HTTPS only
Accessibility
WCAG AA target
screen-reader support
reduced motion support
touch accessibility
6. Mobile Application Screens
Public Screens
Splash
Welcome
Login/Register
Intake Intro
Intake Steps
Review Submission
Processing State
Booking
Confirmation
Settings
Admin Screens
Dashboard
Intake Queue
Intake Detail
Routing Review
Escalation Review
Provider Assignment
Analytics
Provider Screens
Assigned Patients
Schedule
Booking Status
7. Intake Flow Architecture
Welcome
   ↓
Consent
   ↓
Personal Information
   ↓
Primary Concern
   ↓
Behavioral Questions
   ↓
Risk Screening
   ↓
Preferences
   ↓
Review
   ↓
Submit
8. Triage Categories
State	Meaning
RED	Immediate review required
YELLOW	Priority review
GREEN	Standard intake
BLACK	Escalated intervention
9. React Native Engineering Requirements
Required Packages
Navigation
@react-navigation/native
Forms
react-hook-form
zod
Networking
axios
react-query
State
zustand
UI
nativewind or tamagui
Device Support
expo-secure-store
expo-notifications
expo-router (optional)
10. Backend Requirements
Core Services
auth service
intake service
AI extraction service
triage engine
provider matching
booking service
notification service
Infrastructure
Node.js backend
PostgreSQL database
OpenAI integration
webhook processing
11. Design System Requirements
Design Principles
emotionally safe
operational clarity
low cognitive load
calm healthcare aesthetic
mobile-first spacing
Required Tokens
colors
spacing
typography
shadows
radius
motion
Required Components
buttons
cards
inputs
progress bars
triage banners
booking cards
provider cards
12. Analytics Requirements
Track
intake completion rate
abandonment rate
average intake duration
booking conversion
escalation frequency
provider assignment efficiency
13. Notifications
Push Notification Types
intake reminders
booking confirmations
admin escalations
provider assignment updates
14. Deployment Architecture
Mobile App
Expo EAS Build
App Store deployment
Google Play deployment
Backend
Railway or Render
Database
PostgreSQL
15. QA Requirements
Required Testing
intake flow testing
routing validation
API testing
mobile responsiveness
accessibility testing
session recovery testing
16. MVP Release Scope
Include
mobile intake flow
AI extraction
triage engine
provider matching
booking integration
admin dashboard
Exclude
video consultations
insurance claims
AI therapy chatbot
EHR integrations
advanced ML ranking
17. Future Expansion
Future Possibilities
multilingual intake
voice intake
AI summarization for providers
EHR integrations
predictive operational analytics