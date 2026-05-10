Behavioral Health AI Triage Platform — Frontend PRD
1. Product Overview
Objective

Build a responsive behavioral health intake and routing interface optimized for:

emotional safety
clarity
low cognitive load
operational efficiency
mobile accessibility
2. User Types
User	Purpose
Patient	Complete intake and booking
Admin	Review and manage routing
Provider	Review assigned bookings
3. Frontend Stack
Mobile Application Stack
Core Framework
React Native
Expo
TypeScript
UI Layer
NativeWind or Tamagui
React Native Reanimated
React Native Gesture Handler
Navigation
React Navigation
Forms
React Hook Form
Zod validation
State Management
Zustand
Data Fetching
React Query
Secure Storage
Expo SecureStore
Analytics
PostHog or Mixpanel
4. UX Principles
Product Experience Goals
Required UX Outcomes
low anxiety interaction
clear progression
mobile-first experience
psychologically safe design
accessible interface
Avoid
chatbot-heavy experiences
overly clinical visuals
AI-overhyped messaging
crowded layouts
long unstructured forms
5. Public User Flow
Landing Page
    ↓
Start Intake
    ↓
Multi-Step Intake
    ↓
AI Processing State
    ↓
Recommendation Result
    ↓
Booking Flow
    ↓
Confirmation
6. Admin Flow
Admin Login
    ↓
Dashboard
    ↓
Intake Queue
    ↓
Review Intake
    ↓
Override Routing
    ↓
Assign Provider
7. Core Pages
Public Pages
Home

Purpose:

establish trust
explain process
encourage intake completion
Intake Start

Purpose:

onboarding
expectation setting
estimated completion time
Multi-Step Intake

Purpose:

collect patient information
guide user progressively
Booking Page

Purpose:

appointment scheduling
Confirmation Page

Purpose:

reassure patient
explain next steps
Admin Pages
Dashboard
intake counts
triage summaries
escalation visibility
Intake Queue
sortable intake list
status visibility
urgency indicators
Intake Detail
raw intake
AI summary
structured fields
routing result
override controls
Provider Management
provider availability
specialties
booking links
8. Intake UX Structure
Step 1 — Welcome
Include
short intro
estimated completion time
privacy reassurance
Step 2 — Personal Information
Fields
name
age
email
location
Step 3 — Primary Concern
Examples
anxiety
depression
trauma
stress
ADHD
relationship concerns
Step 4 — Clinical Questions
Dynamic Follow-Ups

Conditional questions based on previous answers.

Example:

Selected: Anxiety
→ Ask about sleep
→ Ask about panic symptoms
Step 5 — Preferences
Examples
virtual/in-person
preferred language
provider gender
schedule availability
Step 6 — Review & Submit
Requirements
answer review
edit ability
clear next-step messaging
9. Triage UI System
START-Based Operational States
State	Usage
RED	Immediate review
YELLOW	Priority review
GREEN	Standard routing
BLACK	Escalated internal intervention
UI Requirements
RED
visible urgency
non-panic-inducing
clear escalation messaging
YELLOW
priority review indicators
moderate attention styling
GREEN
calm reassurance
standard progress flow
BLACK
internal/admin visibility only
10. Accessibility Requirements
Required Standards
WCAG AA contrast minimum
keyboard navigation
reduced motion support
screen reader support
large mobile tap targets
11. State Management
Use Zustand For
intake draft state
session persistence
UI state
progress tracking
12. Autosave Requirements
Intake Draft Saving
autosave every step
restore incomplete submissions
prevent accidental data loss
13. Component System
Core Components
Form Components
text input
textarea
multi-select chips
radio groups
severity indicators
Intake Components
progress tracker
step container
routing summary card
escalation notice
Admin Components
intake table
provider card
routing badge
override modal
14. Frontend Folder Structure
/src
  /app
  /components
  /features
    /intake
    /booking
    /triage
    /auth
    /dashboard
  /navigation
  /services
  /store
  /hooks
  /types
  /constants
  /utils
  /theme
15. React Native Mobile Architecture
Navigation Structure
Root Navigator
   ├── Auth Stack
   ├── Intake Stack
   ├── Booking Stack
   ├── Dashboard Stack
   └── Settings Stack
Required Native Features
Session Persistence
resume incomplete intake
recover interrupted sessions
persist draft state
Push Notifications
booking reminders
intake continuation reminders
admin escalation notifications
Offline Support
temporary local form persistence
retry submission handling
Device Handling
keyboard-safe layouts
safe area support
low-memory optimization
16. Mobile UX Requirements
Required
thumb-friendly spacing
sticky navigation controls
responsive layouts
large tap targets
minimal text overload
16. Animation Guidelines
Allowed
subtle transitions
progress animations
lightweight motion
Avoid
dramatic animations
flashing alerts
overstimulating effects
17. Mobile Design System Requirements
Required Components
Intake Components
mobile step cards
bottom action bar
floating progress indicator
conditional question renderer
severity state banner
Mobile Utility Components
keyboard-aware container
safe area wrapper
loading overlays
reconnect state handler
retry modal
Admin Components
triage cards
provider assignment sheet
escalation banner
booking status tracker
18. Frontend Development Phases
Phase 1
design system
layout system
routing setup
Phase 2
intake flow
validation
autosave
Phase 3
admin dashboard
provider views
Phase 4
booking integration
accessibility optimization
Phase 5
QA
responsiveness testing
production optimization