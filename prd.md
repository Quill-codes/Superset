# PRD: AI Gym Progress Coach Web App

## Goal

Build a mobile-first AI fitness progress web app where users can track body weight, progress photos, measurements, workouts, and receive AI-generated progress reports.

The product should answer:

“Am I actually making progress?”

---

## App Type

Build a responsive **web app**, not a mobile app.

The app should include:

* Landing page
* Authentication
* User dashboard
* Progress tracking system
* AI analysis system

---

## Tech Stack

Frontend:

* Next.js
* TypeScript
* Tailwind CSS
* shadcn/ui

Backend:

* Next.js API Routes / Server Actions

Database:

* MongoDB
* Mongoose

Authentication:

* NextAuth.js

AI:

* Gemini API

Image Storage:

* Cloudinary

Charts:

* Recharts

Deployment:

* Vercel

---

## Core Pages

### 1. Landing Page

Sections:

* Hero section
* Problem statement
* Features
* How it works
* Call-to-action
* Footer

Main CTA:

“Start Tracking Progress”

---

### 2. Authentication Pages

Include:

* Sign Up
* Sign In
* Google Login
* Forgot Password

---

### 3. Onboarding Page

Collect:

* Name
* Age
* Gender
* Height
* Current Weight
* Goal Weight
* Fitness Goal

Fitness goals:

* Build Muscle
* Lose Fat
* Recomposition

---

### 4. Dashboard

Show:

* Current Weight
* Goal Weight
* Weight Change
* Current Streak
* Latest AI Report
* Recent Workouts
* Progress Summary

---

### 5. Weight Tracker

Users can:

* Add weight entry
* Edit entry
* Delete entry
* View progress graph

Graphs:

* 7 days
* 30 days
* 90 days
* All time

---

### 6. Progress Photos

Users can upload:

* Front photo
* Side photo
* Back photo

Each photo stores:

* Image URL
* Photo type
* Date
* Weight
* Notes

Features:

* Timeline view
* Before/after comparison
* Monthly comparison

---

### 7. Measurements

Track:

* Waist
* Chest
* Arms
* Shoulders
* Thighs

Users can:

* Add measurement
* Edit measurement
* Delete measurement
* View measurement trends

---

### 8. Workout Logger

Users can create workout sessions.

Each workout includes:

* Date
* Exercise name
* Sets
* Reps
* Weight used

Show:

* Recent workouts
* Exercise history
* Personal records
* Training volume

---

### 9. AI Progress Reports

Generate weekly/monthly reports using:

* Weight trend
* Measurement changes
* Workout performance
* Progress photo notes

AI report should include:

* Summary
* What is improving
* Possible issue
* Next recommendation
* Progress category

Categories:

* Excellent Progress
* Good Progress
* Plateau Detected
* Excess Fat Gain Risk
* Needs More Data

---

### 10. AI Coach Chat

Users can ask:

* Should I bulk or cut?
* Why is my weight stuck?
* Am I gaining fat too fast?
* How much protein should I eat?
* Why is my strength not increasing?

The AI should use user profile and tracking data for context.

---

## MongoDB Models

### User

Fields:

* name
* email
* password
* image
* age
* gender
* height
* currentWeight
* goalWeight
* goal
* onboardingCompleted
* createdAt
* updatedAt

---

### WeightEntry

Fields:

* userId
* weight
* notes
* date
* createdAt

---

### Measurement

Fields:

* userId
* waist
* chest
* arms
* shoulders
* thighs
* date
* createdAt

---

### ProgressPhoto

Fields:

* userId
* imageUrl
* photoType
* weight
* notes
* date
* createdAt

photoType options:

* front
* side
* back

---

### Workout

Fields:

* userId
* workoutDate
* exercises
* createdAt

Exercise object:

* exerciseName
* sets
* reps
* weight

---

### AIReport

Fields:

* userId
* reportType
* summary
* strengths
* issues
* recommendation
* category
* createdAt

---

### AIChat

Fields:

* userId
* messages
* createdAt
* updatedAt

Message object:

* role
* content
* timestamp

---

## Required Features

### Authentication

Use NextAuth.js with:

* Credentials login
* Google provider
* Protected dashboard routes

Unauthenticated users should be redirected to sign in.

---

### Image Upload

Use Cloudinary for progress photo uploads.

Rules:

* Only allow image files
* Compress images before upload if possible
* Store only Cloudinary URL in MongoDB

---

### AI Integration

Use Gemini API.

Create API endpoints for:

* Generate progress report
* Chat with AI coach

AI must not give dangerous medical advice.

For serious health concerns, tell users to consult a professional.

---

## UI Style

Design should feel:

* Clean
* Modern
* Fitness-focused
* Premium
* Mobile-first
* Gen Z friendly

Use:

* Cards
* Soft shadows
* Rounded corners
* Progress charts
* Transformation-focused layout

---

## MVP Build Priority

### P0

* Landing page
* Authentication
* Onboarding
* Dashboard
* Weight tracking
* Progress photo upload
* AI reports

### P1

* Measurements
* Workout logger
* AI coach chat

### P2

* Streaks
* Achievements
* Before/after comparison
* Advanced analytics

---

## Future Features

Do not build these in MVP:

* Subscription model
* Macro tracking
* Food photo calorie detection
* AI body fat estimation
* Coach marketplace
* Community feed
* Leaderboards
* Wearable integration
* Mobile app

---

## Final Differentiator

This should not feel like a normal workout logger.

The main focus is:

“Upload your progress and understand what it means.”

The AI report should be the core feature users come back for weekly.
