# Portfolio Story Layer v4

### Memorability System for Aaryan's Portfolio

---

# IMPORTANT

This document is NOT a redesign.

The existing portfolio architecture remains:

```text
Hero
About
Projects
Hackathons
Creative
Contact
```

Those sections stay.

The purpose of this document is to add:

```text
Emotion
Memorability
Story
Personality
Visual Peaks
```

without reducing professionalism.

---

# PRIMARY GOAL

A recruiter should remember:

```text
Aaryan
The mindset
The projects
The chai poster
The story
```

24 hours later.

If they only remember animations:

Implementation failed.

If they remember the person:

Implementation succeeded.

---

# DESIGN PRINCIPLE

Current portfolio says:

"Look at my projects."

New portfolio should say:

"Here's how I think."

Projects prove capability.

Story creates memory.

---

# VISUAL HIERARCHY

Priority order:

```text
1. Projects
2. Story
3. Design
4. Animation
```

Animation must NEVER overpower content.

---

# ASSETS

Already available:

```text
/public/PosterV01.png
/public/chai.png
```

Use these exact assets.

Do NOT generate new ones.

---

# ANIMATION SYSTEM

Allowed:

```text
Framer Motion
Lenis
Intersection Observer
Scroll Progress
```

Forbidden:

```text
Remotion
GSAP
Particles
ThreeJS
Fake hacker effects
Typing walls
Background videos
```

---

# GLOBAL MOTION RULES

Every card should feel alive.

Currently cards feel dead.

Implement:

### Hover

```text
translateY(-4px)
200ms
ease-out
```

### Border

```text
border color transitions
```

### Shadow

```text
subtle purple glow
```

### Scale

```text
1.01
max 1.02
```

Never more.

---

# DOCK IMPROVEMENTS

Current dock feels static.

Implement:

### Apple-style Magnification

When hovering dock:

```text
Hovered item:
1.25x

Adjacent:
1.12x

Next adjacent:
1.05x
```

Smooth spring.

### Active State

Current active state is wrong.

Fix using:

```text
Intersection Observer
60% viewport threshold
```

Current section should always highlight correctly.

---

# OPENING STORY POSTER

Place BEFORE Hero.

---

Full viewport.

Black background.

---

Headline:

```text
THE INTERNET
DOESN'T NEED
ANOTHER PORTFOLIO.
```

Large.

Massive typography.

---

Subheadline:

```text
So I built a record of experiments.
```

---

Small text:

```text
Scroll to inspect.
```

---

Animation:

```text
opacity
translateY
```

only.

No cinematic effects.

---

Purpose:

Makes user pause before entering portfolio.

---

# ABOUT REDESIGN

Current About:

Facts.

Need:

Story.

---

DO NOT USE:

```text
2023
2024
2025
```

timeline style.

---

USE CHAPTERS.

---

# Chapter 01

## Curiosity

Before college.

Before hackathons.

Before startups.

I was fascinated by systems.

Not just software.

Everything.

Why some things scaled.

Why others broke.

Why some people built things while everyone else consumed them.

---

# Chapter 02

## Discovery

The AI & ML diploma changed everything.

It was the first time I looked behind the interface.

Models.

Data.

Logic.

Systems.

It also taught me something important:

Using technology and building technology are completely different skills.

---

# Chapter 03

## Responsibility

My family invested heavily in my education.

That changed how I viewed learning.

Education stopped feeling optional.

Every year represented sacrifice.

The question became:

"What am I building with this opportunity?"

---

# Chapter 04

## Building

Projects.

Hackathons.

Leadership.

Research.

Startup experiments.

Client work.

Less collecting.

More shipping.

Less tutorials.

More reality.

---

# Chapter 05

## Commit Pending...

Still under active development.

---

# ABOUT VISUAL STRUCTURE

Left side:

```text
PosterV01.png
```

sticky

---

Right side:

story chapters

---

Scroll reveal:

each chapter fades in

---

Final chapter:

blinking cursor

```text
Future Commit Pending...
_
```

---

# LIVE STATUS STRIP

Add below About.

Small.

Feels alive.

---

Example:

```text
OPERATING MODE

Building:
SPARK

Learning:
System Design

Current Obsession:
AI Agents

Status:
Shipping

Last Updated:
Auto-generated
```

Data source:

```text
src/data/status.js
```

Easy to update.

---

# PROJECTS TRIGGER POSTER

Place between:

```text
About
Projects
```

---

Headline:

```text
MOST IDEAS
DIE HERE.
```

---

Subheadline:

```text
The ones below didn't.
```

---

Purpose:

Creates transition.

---

Animation:

Scale:

```text
1 → 1.05
```

during scroll.

Nothing more.

---

# PROJECTS

Projects remain hero section of portfolio.

Do NOT over-animate.

Improve:

```text
Hover
Hierarchy
Spacing
Glow
Microinteractions
```

Only.

---

# CREATIVE SECTION

BIGGEST REDESIGN PRIORITY.

Current version looks like:

```text
Project cards pretending to be creative work.
```

Not acceptable.

---

Goal:

Feel like a design studio.

---

References:

```text
Behance
Awwwards
Studio Freight
Locomotive
```

---

Layout:

Row 1

Featured Work

Large.

Befit Behit.

---

Row 2

Two medium showcases.

---

Row 3

Full-width visual showcase.

---

Row 4

Masonry gallery.

---

Creative must NOT use project card layouts.

---

Different visual language.

Different rhythm.

Different sizing.

---

Hover:

```text
Image zoom
1.03
```

Overlay fade.

---

Cards should feel like artwork.

Not software.

---

# CHAI POSTER

Place between:

```text
Creative
Contact
```

---

Full viewport.

---

Use:

```text
/public/chai.png
```

---

Text:

```text
Primary fuel source.

Administered daily.
```

---

Footer:

```text
Current Status:

Still Running.
```

---

Subtle floating animation.

Very subtle.

---

Purpose:

Memory anchor.

---

# CONTACT

Keep existing redesign.

Already good.

No changes.

---

# GLOBAL HOVER SYSTEM

Every clickable thing should feel alive.

---

Buttons:

```text
translateY(-2px)
```

---

Cards:

```text
translateY(-4px)
scale(1.01)
```

---

Images:

```text
scale(1.03)
```

---

Dock:

```text
magnification
```

---

Links:

```text
color transitions
```

---

# PERFORMANCE RULES

Must maintain:

```text
Lighthouse > 90
```

---

Avoid:

```text
heavy blur
multiple parallax layers
video backgrounds
canvas rendering
```

---

# IMPLEMENTATION ORDER

Phase 1

```text
Dock fixes
Magnification
Active section fix
```

---

Phase 2

```text
Creative redesign
```

---

Phase 3

```text
About story redesign
Portrait integration
Status strip
```

---

Phase 4

```text
Opening poster
Projects poster
```

---

Phase 5

```text
Chai poster
```

---

Phase 6

```text
Motion polish
Hover polish
Responsive polish
```

---

# FINAL RULE

Before adding anything ask:

```text
Will this help someone remember Aaryan?
```

If yes:

```text
Keep it.
```

If no:

```text
Remove it.
```
