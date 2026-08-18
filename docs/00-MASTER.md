# BUILTATHON 2026 — MASTER SPECIFICATION

## 1. PROJECT

Project name:
BUILTATHON 2026

Organization:
E-CELL BIET

Project type:
Cinematic interactive hackathon website

Primary reference:
The supplied BUILTATHON reference video.

The website must recreate the visual experience shown in the reference as closely
as technically possible.

The reference is the source of truth for:
- visual direction
- composition
- animation style
- transitions
- typography hierarchy
- section sequencing
- interaction style
- visual density

Do not redesign the concept unless required for responsiveness,
accessibility, or technical implementation.

---

# 2. CORE EXPERIENCE

The website should feel like an interactive cinematic experience rather than
a conventional hackathon landing page.

Primary visual language:

- black
- dark red
- white
- cinematic Spider-Man imagery
- spider webs
- technical HUD interfaces
- large typography
- comic-book transitions
- futuristic interfaces
- dramatic lighting
- layered compositions
- smooth scrolling
- cinematic motion

The website should feel:

CINEMATIC
+
INTERACTIVE
+
FUTURISTIC
+
EDITORIAL
+
TECHNICAL

---

# 3. REFERENCE IMPLEMENTATION

Do NOT simply place the supplied reference video as the website.

Recreate the scenes using individual:

- images
- videos
- SVG graphics
- HTML
- CSS
- GSAP animations

The final result must be a real website.

Text must remain real HTML.

Buttons must be real interactive elements.

Countdowns must be real dynamic elements.

Navigation must be functional.

Cards must be interactive.

---

# 4. TECHNOLOGY

Framework:

React + Vite

Styling:

CSS

Animation:

GSAP
GSAP ScrollTrigger

Optional:

Lenis for smooth scrolling

SVG:

Use SVG for:
- spider webs
- HUD graphics
- technical lines
- timeline paths
- decorative elements

Canvas/WebGL:

Only use when it provides a clear visual benefit.

Do not unnecessarily convert the entire website into a WebGL scene.

---

# 5. WEBSITE STRUCTURE

The website will eventually contain:

01 — INTRO / PRELOADER

02 — HERO

03 — THE MISSION

04 — SPIDER-SENSE

05 — WHAT'S YOUR POWER?

06 — EARTH-001 / TEAM

07 — MISSION TIMELINE

08 — JUDGE SELECTION

09 — FINAL CTA

These sections must follow the visual progression established by the reference.

---

# 6. BUILD PHILOSOPHY

Build the website progressively.

Do NOT build the entire website in one implementation step.

Development order:

INTRO
↓
HERO
↓
MISSION
↓
SPIDER-SENSE
↓
POWER
↓
EARTH-001
↓
TIMELINE
↓
JUDGES
↓
FINAL CTA

Each section must be visually functional before moving to the next.

---

# 7. HERO PRIORITY

The Hero is the most important section.

It must establish:

- visual identity
- character imagery
- BUILTATHON branding
- web system
- typography
- navigation
- CTA
- cinematic animation

The Hero should not feel like a normal website hero.

It should feel like the opening sequence of an interactive cinematic experience.

---

# 8. ANIMATION PHILOSOPHY

Animations should be intentional.

Use:

- reveals
- scale transitions
- parallax
- masking
- SVG path drawing
- image movement
- typography movement
- staggered elements
- pinned scroll sections
- cinematic transitions

Avoid:

- random bouncing
- excessive rotation
- generic floating animations
- unnecessary 3D effects
- excessive particles
- animation on every element

Motion should guide attention.

---

# 9. TYPOGRAPHY

Typography is a major visual element.

Use a bold condensed display font for:

BUILTATHON
THE MISSION
SPIDER-SENSE
WHAT'S YOUR POWER?
EARTH-001
FINAL CTA

Use a clean sans-serif for normal content.

Use monospace for technical/HUD information.

Typography must remain readable.

---

# 10. COLOR SYSTEM

Primary:

BLACK

Secondary:

DARK CHARCOAL

Accent:

RED

Text:

WHITE

Secondary text:

MUTED GRAY

HUD:

SUBTLE RED / GRAY

Do not introduce random colors.

Any additional colors must have a specific visual purpose.

---

# 11. RESPONSIVENESS

Desktop is the primary reference.

The supplied reference is composed for a large cinematic viewport.

Desktop should reproduce the reference composition as closely as possible.

Tablet and mobile should preserve the same visual identity while being
recomposed for smaller screens.

Do NOT simply shrink the desktop layout.

---

# 12. PERFORMANCE

Target:

60 FPS on modern desktop devices.

Use:

transform
opacity

for most animations.

Avoid unnecessary layout-triggering animations.

Lazy-load non-critical assets.

Optimize images.

Optimize videos.

Pause off-screen videos.

Use responsive image sizes.

Respect:

prefers-reduced-motion

---

# 13. CODE ORGANIZATION

Keep these responsibilities separate:

Components:
structure and content.

Animations:
GSAP timelines and ScrollTrigger.

Data:
event information.

Styles:
visual styling.

Assets:
images, videos and SVG.

Do not put huge GSAP timelines directly inside every component.

---

# 14. CONTENT RULE

Do not invent official event information.

If information is not provided:

use a clearly marked placeholder.

Do not fabricate:

- judges
- dates
- prizes
- sponsors
- tracks
- statistics
- partners

The visual structure can be built first and real content can be inserted later.

---

# 15. REFERENCE FIDELITY

When implementing a section, compare it against the reference for:

- composition
- scale
- spacing
- typography
- image positioning
- color
- transitions
- animation timing
- visual hierarchy

Do not replace a reference element with a generic equivalent just because it is
easier to implement.

---

# 16. IMPORTANT RULE

DO NOT START BUILDING ALL SECTIONS AT ONCE.

For the first implementation:

BUILD ONLY:

INTRO + HERO

Do not implement:

Mission
Spider-Sense
Power
Earth-001
Timeline
Judges
Final CTA

until the Hero has been completed and visually checked.

---

# 17. SUCCESS CRITERIA

The finished website should not look like:

"a generic AI-generated hackathon website."

It should look like:

"an interactive website version of the supplied cinematic reference."

The reference determines the creative direction.

Technical implementation should support that goal rather than change it.