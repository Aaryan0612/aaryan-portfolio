# PROJECT_UNDERSTANDING.md

## Phase 0 Scope

This document captures the project understanding before any repository scaffolding or production code begins.

It is based on:
- Portfolio PRD
- Design Freeze
- Content Bible
- Codex Handoff
- Stitch `DESIGN.md`
- prior source audit content from this thread
- all available Stitch PNG exports in `/Users/aaryan_kuchekar/Portfolio/stitch_UI/`
- `/Users/aaryan_kuchekar/Portfolio/stitch_UI/Universal_DockStyle/FinalDockStyle.png`

No implementation alternatives are proposed here. Finalized decisions are recorded as-is.

---

## Source Of Truth Hierarchy

When conflicts exist, resolve in this order:

1. Product decisions  
   `Portfolio PRD`

2. Content  
   `Content Bible`

3. Design tokens  
   `Design Freeze`

4. Architecture  
   `Codex Brief` + `Codex Handoff`

5. Visual layout  
   Stitch PNGs

6. Dock styling  
   `FinalDockStyle.png` overrides every other dock reference

Additional active instruction for this audit:
- Use `Geist Sans` and `Geist Mono`
- Do not use `JetBrains Mono`
- Stitch may guide hierarchy, sizing, and spacing, but not font-family choice

---

## Resolved Source Notes

### Dock Source

The local final dock asset that exists is:
- `/Users/aaryan_kuchekar/Portfolio/stitch_UI/Universal_DockStyle/FinalDockStyle.png`

The path mentioned later in instructions does not exist locally:
- `/Users/aaryan_kuchekar/Portfolio/stitch_UI/hero_universal_navigation_refinement/FinalDockStyle.png`

For Phase 0, the existing local final dock PNG is treated as the dock source of truth.

### Source Audit File

`SOURCE_AUDIT.md` is not present as a local file in the repository root.

For this phase, the prior source-audit content produced in this thread is treated as the audit reference.

---

## Product Understanding

This project is a premium single-page portfolio presented as an AI-native personal operating system rather than a normal student portfolio. The PRD’s north star is to communicate calm, precision, technical credibility, and high-agency early-career potential without overstating seniority.

The intended public signal is:
- multidisciplinary builder
- AI-native workflow fluency
- strong product instincts
- clear design sensitivity
- real-world execution

The portfolio must not feel like:
- a template portfolio
- a neon cyberpunk experiment
- a fake founder landing page
- a dashboard full of invented metrics
- a generic resume site

The emotional outcome should be:
- this person is early
- this person is serious
- this person ships
- this person is worth talking to

---

## Experience Model

The portfolio is a single scrolling page composed of product-like modules.

Global interaction principles:
- command-first navigation
- keyboard awareness
- premium dark product surfaces
- restrained motion
- high information clarity
- trust through specificity

Core V1 sections:
- Hero / Command Center
- About / Operating Profile
- Projects / Build Modules
- Hackathons / Proof of Work
- Creative / Visual Systems
- Contact / Collaboration Console

The PRD references broader future surfaces like project detail pages, skills capability maps, experiments, and CMS-backed architecture, but the Design Freeze and implementation documents turn those off for V1 unless explicitly preserved inside the single page.

---

## Content Understanding

The Content Bible is the content source of truth.

Confirmed stable content areas:
- Hero identity and positioning
- About narrative
- skills clusters
- hackathon entries
- contact values supplied by user in-thread

Newly confirmed contact values:
- Email: `aaryankuchekar06@gmail.com`
- GitHub: `https://github.com/Aaryan0612`
- LinkedIn: `https://www.linkedin.com/in/aaryan-kuchekar-184086323/`
- X: `https://x.com/Aaryan_Dev_Logs`

Still intentionally unavailable:
- Resume file

Creative source status:
- user created a local `Creative_Works` folder with work PDFs
- those PDFs are source assets, not yet final web-ready gallery exports
- Creative section still needs explicit mapping from PDFs to final image files for web usage

---

## Design System Understanding

Design tokens come from Design Freeze, not Stitch `DESIGN.md`, when values conflict.

Frozen token principles:
- one dark canvas
- surface ladder instead of shadow-heavy depth
- one accent only
- hairline borders
- typography-first hierarchy
- restrained radius system
- minimal motion

Frozen typography decision:
- `Geist Sans`
- `Geist Mono`

Stitch can influence:
- hierarchy
- visual scale
- spacing proportions

Stitch cannot override:
- font-family
- content
- architecture
- final design tokens

---

## Architecture Understanding

V1 architecture is single-page and intentionally narrow.

Allowed:
- React 18
- Vite
- Tailwind CSS v4
- Framer Motion
- cmdk
- Lenis
- Lucide React
- shadcn/ui Button + Badge only

Disallowed:
- Next.js
- TypeScript
- Redux
- React Router
- SSR
- multi-route architecture
- theme toggle
- Sanity in V1
- Supabase integration in V1

Navigation model:
- one global dock
- one global command palette
- anchor-scroll section navigation

State model:
- lightweight React local state
- one `CommandContext`

Token model:
- `index.css` as the only token source

---

## Visual Layout Understanding

Visual layout comes from Stitch PNGs.

Interpretation rules:
- Stitch controls layout
- Stitch controls proportions
- Stitch controls spacing relationships
- Stitch does not control content
- Stitch does not control architecture
- Stitch does not control final token selection

Section-level visual conclusions:

### Dock
- final dock is horizontal and pill-shaped
- left brand lockup is part of the dock
- full text navigation is inline
- single search affordance at the far right
- older icon-grid dock concepts are obsolete

### Command Palette
- centered overlay surface
- single input row at top
- grouped results
- active row in accent treatment
- footer hint strip for keyboard guidance

### About
- two-column layout
- narrative left
- skill cards right
- context chips below narrative

### Projects
- strong featured-first hierarchy
- SPARK and Befit-Behit receive highest visual weight
- filter bar present
- grid of secondary projects below
- expandable detail exists within section scope
- lab strip appears at bottom for upcoming/in-progress work

### Hackathons
- three vertically stacked proof cards
- trust-first, data-forward layout
- win states use stronger visual emphasis than participation

### Creative
- one featured case-study card first
- supporting gallery grid after it
- featured work proves real client design execution

### Contact
- long conversion-oriented closing section
- status strip
- opportunity cards
- current-building cards
- trust/profile chips
- final CTA climax

---

## Projects Section Clarification

There is a conflict between the earlier Content Bible project list and the current project instruction in this phase request.

Earlier Content Bible order:
1. Befit-Behit
2. SPARK
3. GlucoTrack
4. Jarvis
5. AQUILA
6. MicroVest
7. Garmin

Current phase instruction for Projects section:
1. Befit Behit
2. SPARK
3. HyperMind
4. AQUILA
5. Jarvis
6. MicroVest

Upcoming:
- BreakDustin
- KiraayaShield
- KheetiBaadi

Phase 0 interpretation:
- Product-level project presentation for the Projects section now uses the current explicit list from this phase request
- SPARK and Befit Behit receive highest visual priority
- HyperMind is treated as a promoted project in the section build plan
- BreakDustin, KiraayaShield, and KheetiBaadi belong in upcoming/lab treatment rather than the main six-card order

This should be treated as an active project decision for implementation planning and called out in later task tracking as a decision taken.

---

## V1 Scope Understanding

What V1 must include:
- final dock
- real command palette
- single-page section navigation
- content-driven hero/about/projects/hackathons/creative/contact
- responsive behavior
- keyboard support
- accessibility pass
- performance pass
- deployment pass

What V1 must not include:
- route-based project pages
- theme toggle
- CMS integration
- Redux
- fake metrics
- placeholder claims
- decorative experiments that were frozen off

---

## Phase Structure Understanding

The requested phase structure is now:

1. Phase 0  
   Project Audit

2. Phase 1  
   Foundation / Setup

3. Phase 2  
   Dock Navigation

4. Phase 3  
   Command Palette

5. Phase 4  
   Hero

6. Phase 5  
   About

7. Phase 6  
   Projects

8. Phase 7  
   Hackathons

9. Phase 8  
   Creative

10. Phase 9  
    Responsive Pass

11. Phase 10  
    Accessibility + Keyboard Navigation

12. Phase 11  
    Performance Optimization

13. Phase 12  
    Deployment

This split is correct because keyboard navigation is critical to the command-first experience and should be treated as its own explicit phase before deployment.

---

## Project State Maintenance Requirement

After each completed phase, project state must be updated in:
- Portfolio OS — Tasks
- Portfolio OS — Milestones
- Implementation Gap Log

Each update must include:
- phase name
- completion percentage
- files created
- files modified
- blockers
- decisions taken
- next phase

Current limitation:
- the currently available Notion tools in this environment allow search/fetch, but no create/update tools are exposed in this session
- therefore project-state updates are required by process, but cannot be executed directly from this phase with the currently available toolset

This should be treated as an execution constraint, not a product ambiguity.

---

## Final Phase 0 Understanding

The project is ready to move from audit into controlled scaffolding, with these active constraints locked:
- single-page only
- final dock from `Universal_DockStyle/FinalDockStyle.png`
- content from Content Bible plus newly supplied contact values
- tokens from Design Freeze
- architecture from Brief/Handoff, except where later user directives narrowed it further
- layout from Stitch PNGs
- `Geist Sans` and `Geist Mono` only

The main open execution issues remaining before later phases are:
- resume file not yet available
- creative PDFs still need explicit web-asset export mapping
- Notion update tools are not exposed in this session even though phase logging is required

No code should be written from this document alone. This is the audit baseline for Phase 0.
