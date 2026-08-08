AI-Usage Log: Vibe-Coding ABTalks

This file documents the key prompts used to direct the AI agent in designing, building, testing, and refining the ABTalks 60-Day Coding Challenge redesign. Routine conversational chats have been omitted to highlight the primary product, implementation, and design prompts.

1. Initial Product Architecture & Full MVP Specification

User Prompt:

BUILD THIS PROJECT: ABTALKS — 60-DAY CODING CHALLENGE

You are an expert product designer and frontend engineer.

Build a complete, polished, production-quality responsive web application for ABTalks, a 60-day coding challenge platform for Indian college students.

The goal is NOT to make a generic dashboard.

The goal is to create a product that feels like a real startup product designed specifically for students who use it primarily on their phones late at night after college.

The application must look excellent at:

390px mobile width

768px tablet

1024px laptop

1440px desktop

The SAME application must work across mobile and desktop. Do not create separate mobile and desktop designs. Use one responsive design system that intelligently adapts between breakpoints.

Core Product

ABTalks helps students complete a 60-day coding challenge.

Every day the student:

Learns/builds something

Makes a GitHub commit

Publishes a LinkedIn post

Maintains their public learning streak

The product should communicate:

"Build every day. Ship every day. Become impossible to ignore."

The experience should make students feel:

motivated

focused

proud of their progress

slightly challenged

excited to return tomorrow

Avoid making it feel like a boring LMS or college portal.

Required Routes

Create exactly these primary routes:

/

/dashboard

/day/12

These routes must work directly when entered into the browser.

The hackathon judges will open these routes at approximately 390px width, so make mobile the primary design target.

Tech Stack

Use:

React

TypeScript

Vite

Tailwind CSS

React Router

Lucide React icons

Use clean reusable components and local mocked JSON/TypeScript data.

Do NOT require:

authentication

real database

backend

real GitHub API

real LinkedIn API

payment system

Everything should work immediately after npm install and npm run dev.

Visual Direction

Create a premium modern developer-product aesthetic.

Design language:

clean

minimal

modern

youthful

slightly futuristic

developer-focused

high contrast

excellent typography

subtle gradients

rounded cards

strong spacing

tasteful micro-interactions

Use a dark-first visual identity with near-black backgrounds, lighter dark surfaces, white/soft-gray text, electric violet/indigo accents, cyan/blue secondary accents, green success states, and amber warnings.

Use gradients sparingly and avoid excessive glassmorphism or decorative elements that hurt usability.

Responsive Design

The application MUST be mobile-first.

At 390px:

no horizontal scrolling

no clipped content

no tiny text

buttons must be easy to tap

cards must fit naturally

navigation must be touch friendly

forms must be comfortable to use

content hierarchy must be obvious

At desktop:

use a centered max-width layout

increase whitespace

use multi-column layouts where appropriate

keep the same visual language

Mobile should feel intentionally designed, not like a compressed desktop page.

Required Product Areas

Build:

Premium ABTalks landing page

Student dashboard

Day 12 challenge page

Responsive navigation

Streak tracking UI

Challenge progress

Today's task

Achievements

Student standing

Momentum Meter

Next Best Action

First-day state

Missed-day state

Empty-profile state

GitHub proof submission

LinkedIn proof submission

Submission success state

Interactive task checklist

The landing page should explain what ABTalks is, why the challenge matters, how it works, and why students should join.

The dashboard should immediately answer:

What is my streak?

What should I do today?

How far am I?

Am I falling behind?

What have I achieved?

The Day 12 page should let students read the task, understand requirements, see learning objectives, use build tips, submit GitHub and LinkedIn proof, and complete the day.

Thoughtful Product Features

Implement a "Momentum Meter" based on:

current streak

recent completion consistency

completed tasks

proof submissions

Show states such as:

Strong Momentum

Building Momentum

Getting Started

Also implement "Next best action" so the application always tells the student what to do next.

Accessibility, Data, Errors & Performance

Use semantic HTML, accessible buttons, visible focus states, sufficient contrast, keyboard navigation, appropriate aria-labels, comfortable touch targets, and labeled forms.

Create realistic mock data. Do not use lorem ipsum.

Design proper states for invalid or missing GitHub/LinkedIn URLs, submission failure, empty achievements, first-day users, missed days, and completed days.

Keep the app lightweight, avoid unnecessary dependencies and huge images, and prefer CSS/SVG for decorative visuals.

Final QA & Hackathon Requirements

Before finishing, test:

/

/dashboard

/day/12

Test at:

390px

768px

1024px

1440px

Check:

no horizontal overflow

no broken layouts

no console errors

all buttons work

navigation works

forms work

submission state works

responsive navigation works

progress updates correctly

checkboxes work

edge states render correctly

direct route refresh works

Create:

README.md

PROMPTS.md

Do not fabricate a live URL.

Do NOT stop after creating the initial UI. Actually implement the complete working experience. Do not give pseudo-code, leave TODO comments for core functionality, or create fake buttons that do nothing.

Prioritize:

Mobile UX

Visual polish

Clear product hierarchy

Functional interactions

Responsive desktop experience

Thoughtful product details

The final result should feel like:

"Duolingo-level habit design + modern developer tooling + premium startup UI"

but must have its own original ABTalks identity.

Build the entire application now.

AI Action:

The AI agent was instructed to establish the complete ABTalks MVP around the three required routes, mocked student/challenge data, responsive navigation, dashboard, Day 12 challenge experience, proof submission flow, progress/streak systems, Momentum Meter, Next Best Action, edge states, accessibility, responsive behavior, README documentation, and final QA.

2. MVP Implementation & GitHub Repository Setup

User Prompt:

Approved. Start implementing the project now.

I have created the GitHub repository:abtalks-challenge

Build the complete ABTalks 60-Day Coding Challenge redesign from the approved plan.

IMPORTANT:

I only have 5–6 hours, so prioritize a polished working MVP.

Do not ask me unnecessary clarification questions.

Build all 3 required routes:

/

/dashboard

/day/12

Mobile-first design at exactly 390px.

The same responsive design must work on desktop.

No horizontal scrolling.

Use mocked data.

No authentication.

No database.

No backend unless absolutely necessary.

Implement:

Premium ABTalks landing page

Student dashboard

Day 12 challenge page

Responsive navigation

Streak tracking UI

Challenge progress

Today's task

Achievements

Student standing

Momentum Meter

Next Best Action

First-day state

Missed-day state

Empty-profile state

GitHub proof submission

LinkedIn proof submission

Submission success state

Interactive task checklist

Make the application feel like a real startup product, not a template.

Use a dark, premium developer aesthetic with excellent typography, spacing, cards, subtle gradients and tasteful animations.

MOST IMPORTANT:The judges will view the application at 390px width, so optimize the mobile experience first.

After building:

Run the application.

Test /.

Test /dashboard.

Test /day/12.

Test at 390px.

Test desktop responsiveness.

Fix all errors.

Remove broken buttons.

Create README.md.

Create PROMPTS.md documenting the AI-assisted development.

Initialize Git if necessary.

Prepare the project for the GitHub repository abtalks-challenge.

Do not stop at the planning stage. Start writing the actual code now.

AI Action:

The AI agent was directed to move immediately from the approved specification into implementation, prioritizing a polished 5–6 hour MVP, functional routes and interactions, 390px mobile UX, desktop responsiveness, repository documentation, testing, and GitHub readiness.

3. Live Demo & Verification

User Prompt:

run the live demo

AI Action:

The AI agent was instructed to run the application and verify the live/demo experience after implementation.

4. Emerald Green Brand Transformation

User Prompt:

do a thing, change the background purple tints to emerald gradients completely. Theme of the webpage to be emerald green (#00674F)

AI Action:

The AI agent was instructed to replace the existing purple-tinted visual treatment with an emerald-focused visual identity, using #00674F as the primary theme color and emerald gradients throughout the background treatment.

5. 3D Effects & Interactive Visual Layer

User Prompt:

add superb 3d effects to the webpage through any kind of JS library, you have the autonomy for that

AI Action:

The AI agent was given autonomy to introduce a suitable JavaScript/React library or implementation approach for adding polished 3D visual effects while maintaining the existing product experience.

6. Enhanced 3D Components & UI Reactivity

User Prompt:

add more 3d components, and more reactivity to the UI/UX

AI Action:

The AI agent was instructed to expand the 3D visual layer with additional components and make the interface feel more reactive through richer UI interactions and responsive visual feedback.

7. Emerald Background Splashes & Mobile-First Refinement

User Prompt:

add emerald green vage splashes in the background, and make the page mobile first and mobile responsive

AI Action:

The AI agent was instructed to add subtle/vague emerald-green background splash effects while reinforcing the mobile-first responsive design so the visual enhancements remained usable on small screens.

8. Final UI/UX, Pitch-Black Theme & Glowing Interactions

User Prompt:

Your task now is to generate a top class UI/UX, with all the required react and JS components you might need from web or anywhere, you'll have the autonomy for that, just change the background from dark blue to pitch black and make the buttons glow. Also add mobile responsiveness everytime u make changes

AI Action:

The AI agent was instructed to perform a final high-quality UI/UX refinement, replacing the dark-blue background with pitch black, adding glowing button interactions, using any appropriate React/JavaScript components or libraries where useful, and maintaining mobile responsiveness after every visual change.

AI-Assisted Development Summary

The ABTalks redesign was developed iteratively through AI-assisted vibe coding. The development process began with a complete product and technical specification, followed by rapid MVP implementation, live-demo verification, and successive visual refinements.

The major evolution was:

Product foundation → working MVP → live demo → emerald brand identity → 3D visual effects → increased UI reactivity → emerald background effects → pitch-black/glowing final UI

The prompts intentionally prioritized:

Mobile-first UX at 390px

Fast implementation for a 5–6 hour build window

Functional interactions over unnecessary backend complexity

Premium startup-level visual design

Responsive behavior throughout the iteration process

Distinctive ABTalks branding

A polished hackathon-ready result
