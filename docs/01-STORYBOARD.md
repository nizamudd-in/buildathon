# BUILTATHON 2026 — VISUAL STORYBOARD

## PURPOSE

This document defines the visual sequence of the website.

The supplied reference video is the primary visual reference.

The goal is to recreate the reference as a real interactive website,
not to use the reference video as one large background.

Each scene should be built from independent layers so that text,
images, SVG graphics, UI and animation can be controlled separately.

---

# SCENE 01 — INTRO / SYSTEM START

## Visual

Start with an almost completely black viewport.

A small central spider/web visual appears.

The visual is initially subtle and partially hidden.

Red highlights gradually become visible.

The intro should feel like a system booting or a cinematic opening.

## Layers

- black background
- spider visual
- subtle red glow
- web/network lines
- tiny particles
- optional grain

## Animation

Initial:

opacity: 0
scale: 0.7

Then:

opacity: 1
scale: 1

Web/network:

stroke-dashoffset:
100% → 0%

Use a short cinematic reveal.

Do not use a generic fade-in only.

---

# SCENE 02 — HERO REVEAL

## Visual

The intro transitions into the main hero.

The hero is predominantly black and red.

A large Spider-Man character occupies the center/right portion
of the viewport.

The character should be an independent layer.

Behind the character:

- web structures
- red glow
- dark atmosphere
- subtle particles

The website UI appears progressively.

---

# HERO NAVIGATION

Navigation is positioned at the top.

Primary navigation:

MISSION
TRACKS
PRIZES
ABOUT

Additional action:

LOGIN

Keep navigation small and minimal.

Do not allow navigation to dominate the hero.

---

# HERO BRANDING

Main title:

BUILTATHON

Supporting:

E-CELL BIET

Year:

2026

Tagline:

BUILD. CONNECT. IMPACT.

Primary CTA:

REGISTER

The title must be significantly larger than all other text.

---

# HERO COMPOSITION

Desktop:

- character: center/right
- large title: left/center
- navigation: top
- CTA: near title/content
- web: behind and around character
- year: large supporting visual element

Allow typography and character to overlap.

Do not place everything inside conventional cards.

---

# HERO ANIMATION

Sequence:

1. Character begins partially hidden.
2. Character becomes visible.
3. Web begins drawing.
4. Main BUILTATHON typography appears.
5. E-CELL BIET appears.
6. 2026 appears.
7. Tagline appears.
8. REGISTER appears.
9. Navigation becomes fully visible.
10. Hero settles into final composition.

Use GSAP timeline.

Use staggered reveals.

---

# SCENE 03 — HERO / WEB TRANSITION

The hero should not simply disappear.

The web/network becomes increasingly dominant.

The web expands toward the viewport.

Typography begins scaling.

The character moves away or becomes obscured.

The web eventually becomes the transition surface.

Then reveal:

THE MISSION

The transition should feel continuous.

Avoid:

- simple black fade
- white flash
- generic page transition

---

# SCENE 04 — THE MISSION

## Visual

Dark black/red environment.

Large decorative geometry.

Large section number:

01

Main title:

THE MISSION

Main statement:

You saw the problem.

Now build the solution.

Primary CTA:

ACCEPT MISSION →

---

# MISSION LAYOUT

The section should feel oversized and cinematic.

Use large negative space.

The decorative number/geometry should remain behind the content.

Web/network elements should connect the composition.

Do not turn this into a conventional centered information section.

---

# MISSION ANIMATION

On entering:

1. Background appears.
2. Large decorative number fades in.
3. Number slowly scales.
4. THE MISSION rises into view.
5. First statement appears.
6. Second statement appears.
7. CTA enters.
8. Web lines draw around the content.
9. Section prepares for next transition.

---

# SCENE 05 — SPIDER-SENSE

## Visual

Transition from the cinematic Mission scene into a futuristic
technical interface.

The screen becomes a HUD.

Main title:

SPIDER-SENSE

Problem:

URBAN MOBILITY

Status:

THREAT DETECTED

Problem:

PROBLEM 001

Supporting metrics:

IMPACT
TIME
DIFFICULTY

CTA:

ACCEPT MISSION →

---

# SPIDER-SENSE VISUAL LAYERS

Build independently:

- background
- technical grid
- radar
- targeting circle
- crosshair
- corner brackets
- warning indicator
- spider/web icon
- data panels
- problem card
- CTA
- technical labels

Do NOT create the entire HUD as one flattened image.

---

# SPIDER-SENSE ANIMATION

Entry:

Background:
opacity 0 → 1

Grid:
scale 0.9 → 1

Radar:
scale 0 → 1

Crosshair:
scale 0.5 → 1

Problem panel:
x: 100 → 0

Data:
opacity 0 → 1

CTA:
y: 30 → 0

---

# SPIDER-SENSE CONTINUOUS MOTION

Radar rotates slowly.

Scanline moves vertically.

Small nodes pulse.

Technical indicators subtly flicker.

Warning indicator pulses.

Do not make the interface excessively noisy.

The main text must remain readable.

---

# SCENE 06 — WHAT'S YOUR POWER?

## Visual

The visual language changes into a more comic/editorial section.

Main title:

WHAT'S YOUR POWER?

The section should feel more energetic than the previous dark HUD scene.

Use:

- comic-style imagery
- strong red
- white
- dark backgrounds
- graphic shapes
- diagonal compositions
- power cards

---

# POWER GRID

Each track/power is represented by an interactive card.

Card structure:

IMAGE

CATEGORY / INDEX

TITLE

SHORT DESCRIPTION

READ MORE

---

# POWER CARD BEHAVIOR

Initial:

opacity: 0
y: 60
scale: 0.95

Enter:

opacity: 1
y: 0
scale: 1

Use stagger.

---

# POWER CARD HOVER

Card:

scale 1 → 1.04

Image:

scale 1 → 1.08

Border:

normal → red

Description:

small upward reveal

CTA:

fade in

Keep hover animation around 300–500ms.

---

# POWER ACTIVE STATE

When a card becomes active:

- active card becomes larger
- background visual becomes stronger
- other cards recede
- image zooms
- title becomes dominant
- comic/background transition appears

The active card should feel like entering a new panel.

---

# SCENE 07 — EARTH-001

## Visual

Transition into a large futuristic environment.

The environment should feel:

- cinematic
- futuristic
- technological
- neon
- dark
- large scale

Main label:

EARTH-001

Main message:

NO HERO BUILDS ALONE.

Supporting:

ASSEMBLE YOUR TEAM.

---

# EARTH-001 LAYERS

Use separate layers:

- background environment
- atmospheric video/image
- foreground architecture
- network
- UI panels
- Earth-001 typography
- team cards
- particles

---

# EARTH-001 ANIMATION

Background:

slow parallax.

Foreground:

slightly faster parallax.

Typography:

slow scale/position movement.

Team cards:

staggered entrance.

Network:

SVG paths draw between team members.

---

# SCENE 08 — TEAM

## Visual

Team/member information appears inside the Earth-001 environment.

Each member is represented by a card/node.

Card information:

NAME

ROLE

OPTIONAL SKILLS

IMAGE

Cards should feel integrated into the environment rather than
floating as generic website cards.

---

# TEAM NETWORK

Use SVG paths.

Connect members through nodes.

When a card enters:

1. node appears
2. path draws
3. card appears
4. small data label appears

---

# SCENE 09 — MISSION TIMELINE

## Visual

Dark technical interface.

Mission progression represented by connected nodes.

Primary stages:

REGISTRATION

BUILD

PITCH

Use the final event schedule from CONTENT.md when actual dates
are available.

---

# TIMELINE STRUCTURE

Registration:

node 01

Build:

node 02

Pitch:

node 03

Connect using a glowing red path.

---

# TIMELINE ANIMATION

Path begins hidden.

As the user scrolls:

Path draws progressively.

Registration activates.

Then Build activates.

Then Pitch activates.

Active node:

scale:
1 → 1.2 → 1

Glow:
increase → settle

---

# SCENE 10 — COUNTDOWN

## Visual

Large cinematic countdown.

Example structure:

48:00:00

The actual time must be generated dynamically.

Do NOT render the countdown as an image.

Use HTML/CSS.

---

# COUNTDOWN UI

Include:

- large timer
- technical labels
- subtle grid
- HUD corners
- red accent
- atmospheric background

The timer must remain readable.

---

# SCENE 11 — JUDGE SELECTION

## Visual

Title:

JUDGE SELECTION

Horizontal collection of judge cards.

Each card:

portrait
name
role

Use real judge information from CONTENT.md.

Do not invent names.

---

# JUDGE CAROUSEL

Desktop:

horizontal cinematic carousel.

Mobile:

touch-friendly horizontal scrolling.

Controls:

previous
next

Active card:

scale 1.05

Inactive cards:

scale 0.95

Inactive cards may have slightly reduced opacity.

---

# JUDGE ENTRY

Cards enter with stagger.

Use subtle vertical and horizontal movement.

Avoid excessive card rotation.

---

# SCENE 12 — FINAL CTA

## Visual

Return to an extremely dark environment.

A large web/network structure fills the viewport.

Red nodes glow subtly.

The previous UI disappears.

---

# FINAL MESSAGE

Large typography:

EVERY HERO
STARTS WITH
AN IDEA.

Then:

BUILD YOURS.

Then:

BUILTATHON

Then:

E-CELL BIET

Final CTA:

ENTER THE WEB →

---

# FINAL CTA ANIMATION

1. Existing UI fades away.
2. Background darkens.
3. Web begins drawing.
4. Web expands.
5. EVERY HERO appears.
6. STARTS WITH appears.
7. AN IDEA appears.
8. BUILD YOURS appears.
9. BUILTATHON appears.
10. E-CELL BIET appears.
11. ENTER THE WEB button appears last.

Hold the final composition.

Do not immediately transition away.

---

# GLOBAL TRANSITION RULES

Sections should feel connected.

Preferred transitions:

- web expansion
- image scaling
- masked reveals
- typography scaling
- SVG path drawing
- dark-to-dark transitions
- cinematic wipes

Avoid generic:

- fade between every section
- slide-left page transitions
- random zoom effects

---

# SCROLL EXPERIENCE

Desktop should use cinematic pinned sections where appropriate.

Suggested pinned sections:

Hero
Mission
Spider-Sense
Earth-001
Final CTA

Normal scrolling can be used for:

Power cards
Team cards
Timeline
Judges

---

# MOBILE

Do not attempt to preserve every desktop animation.

On mobile:

- reduce pinned duration
- reduce parallax
- reduce particle count
- simplify HUD
- preserve typography hierarchy
- preserve web motif
- preserve cinematic transitions

The mobile site must remain fast and usable.

---

# VISUAL CHECKPOINT

After each section is implemented, compare:

1. Overall composition
2. Character/image scale
3. Typography scale
4. Spacing
5. Web placement
6. Red/black balance
7. Animation timing
8. Transition behavior

Do not proceed to the next section until the current section is reasonably close
to the reference.