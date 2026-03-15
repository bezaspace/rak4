# Mithra Transformation Overview

## Current State (Raksha MVP)
Raksha is a general healthcare voice assistant. It handles basic patient profiles, daily schedules, and adherence tracking through voice conversations.

## Target State (Mithra)
Mithra is a specialized neurosurgery recovery companion. It guides patients through their post-operative journey with personalized, voice-first interactions.

---

## Key Changes Required

### 1. Hospital Onboarding Flow
Currently, patient data is seeded via SQL files. We need a proper interface where hospital staff can upload complete patient information before discharge.

**What's needed:**
- Admin interface for hospital staff to add patients
- Upload surgery details, medical history, discharge plans
- Build personalized care profiles from this data
- System should calculate recovery timelines based on surgery date

### 2. Patient/Caretaker Onboarding
No onboarding exists currently. Users just connect and start talking.

**What's needed:**
- Language selection (English and Telugu to start)
- Role selection (patient vs caretaker)
- Warm voice introduction explaining what Mithra does
- Brief tutorial on how to use voice features
- Verification of patient surgery details

### 3. Recovery Context Awareness
Currently, the AI has no concept of where the patient is in their recovery journey.

**What's needed:**
- Track days since surgery (Recovery Day X of Y)
- Load surgery-specific discharge plans
- Understand current recovery stage when giving advice
- Reference expected milestones for that recovery day

### 4. Enhanced Daily Check-ins
Current adherence tracking is activity-based. We need comprehensive recovery tracking.

**What's needed:**
- Daily pain level assessment (0-10 scale)
- Mobility tracking (movement ability)
- Mood and anxiety check-ins
- Sleep quality logging
- Wound healing status
- Symptom reporting
- All via voice conversation

### 5. Adaptive AI Responses
Currently responses are generic. We need tiered response system.

**What's needed:**
- **On track:** Celebratory, milestone-focused, positive reinforcement
- **Needs attention:** Supportive tone, specific guidance adjustments, barrier identification
- **Concerning:** Serious tone, immediate alert generation, emergency contact guidance

AI should adapt its tone based on adherence patterns and recovery progress.

### 6. Alert System
No alerting exists currently.

**What's needed:**
- Automatic alerts for concerning symptoms (high pain, wound issues)
- Missed medication alerts
- Missed milestone alerts
- Low adherence pattern detection
- Alerts visible to admin dashboard
- Notifications to caretakers for critical issues

### 7. Progress Visualization
Only a basic schedule page exists currently.

**What's needed:**
- Visual recovery timeline showing where patient is
- Milestone completion tracker
- Adherence score over time
- Trend charts (pain, mobility, mood)
- Achievement badges for high adherence

### 8. Complete Journey Record
Conversations are not stored currently.

**What's needed:**
- Store all voice conversations
- Link adherence reports to conversation context
- Build structured recovery history
- Export capability for future doctor visits
- Full medical journey documentation

### 9. Admin Dashboard
No admin interface exists.

**What's needed:**
- View all patient recovery statuses
- Monitor alerts and take action
- Update care plans based on progress
- View adherence reports across patients
- Export patient data when needed

### 10. Multilingual Support
Currently English only.

**What's needed:**
- Telugu voice responses (Gemini supports this)
- Language switchable during conversation
- All UI elements translatable
- Voice introduction in selected language

---

## Core Workflows

### Pre-Discharge (Hospital Staff)
1. Upload patient surgery details
2. Set recovery timeline and milestones
3. Create personalized schedule
4. Set discharge date (becomes Day 0 of recovery)

### Patient Onboarding
1. Download app
2. Select language
3. Confirm surgery details
4. Hear Mithra's voice introduction
5. Learn how to interact

### Daily Recovery Loop
1. Patient opens app (or gets reminder)
2. Voice check-in about pain, mobility, mood, sleep
3. Review medications and activities
4. AI analyzes against recovery timeline
5. Response tailored to current status
6. Data logged to journey record
7. Dashboard updated

### Alert Handling
1. System detects concerning pattern
2. Alert generated with severity level
3. Patient receives guidance
4. Caretaker notified if critical
5. Admin dashboard shows alert
6. Staff takes action if needed

---

## Data We Need to Track

**Surgery Context:**
- Procedure type and date
- Expected recovery duration
- Discharge plan
- Assigned milestones

**Daily Recovery:**
- Pain levels and location
- Mobility scores
- Mood and anxiety ratings
- Sleep quality and duration
- Wound healing status
- Medications taken
- Symptoms reported

**Progress Tracking:**
- Days since surgery
- Milestones achieved
- Adherence trends
- Alert history
- All conversations

---

## Success Criteria

- Patients complete daily check-ins consistently
- Medication adherence above 85%
- Alerts trigger appropriately for concerning symptoms
- Hospital staff can monitor all patients from dashboard
- Full recovery journey is exportable for future care
- Voice interactions feel warm and personalized

---

## Notes for Implementation

- Keep voice-first approach - everything should work through speaking
- Make UI simple and accessible (patients may be elderly or non-tech-savvy)
- Ensure caretakers can use app on behalf of patients
- Alert thresholds should be configurable per surgery type
- Recovery milestones should be customizable per procedure
