# BUILTATHON 2026 — ANIMATION SYSTEM

## 1. PURPOSE

This document defines the animation architecture for the website.

The animation system must reproduce the cinematic movement and transitions
shown in the reference.

Primary animation technology:

GSAP
GSAP ScrollTrigger

Optional:

Lenis

---

# 2. CORE ANIMATION PRINCIPLES

Animations must:

- guide attention
- establish hierarchy
- connect sections
- create depth
- reproduce the reference's cinematic feeling

Do not animate elements simply because they can be animated.

Every animation must have a visual purpose.

---

# 3. ANIMATION LIBRARIES

Required:

GSAP

Required plugin:

ScrollTrigger

Optional:

Lenis

Optional:

GSAP SplitText if available.

Do not introduce multiple competing animation libraries.

---

# 4. GSAP ARCHITECTURE

Animations must be separated from React components.

Recommended structure:

src/
└── animations/
    ├── intro.js
    ├── hero.js
    ├── mission.js
    ├── spiderSense.js
    ├── powers.js
    ├── earth001.js
    ├── timeline.js
    ├── judges.js
    └── final.js

Each animation module should export an initialization function.

Example:

initHeroAnimation()

The function should return a cleanup function where appropriate.

---

# 5. REACT CLEANUP

GSAP animations must be cleaned up when components unmount.

Use GSAP context or an equivalent cleanup mechanism.

Do not leave orphaned:

ScrollTriggers
timelines
event listeners
requestAnimationFrame loops

---

# 6. EASING

Preferred:

power2.out
power3.out
power4.out
expo.out
circ.out

For cinematic movement:

power3.out
power4.out

For subtle UI:

power2.out

Avoid excessive:

bounce
elastic

unless specifically required.

---

# 7. GLOBAL MOTION SPEED

Large cinematic transitions:

0.8–1.8 seconds

UI transitions:

0.25–0.6 seconds

Micro interactions:

0.15–0.4 seconds

Web drawing:

0.8–2 seconds

Do not make every animation the same duration.

---

# 8. INTRO ANIMATION

## Initial state

Viewport:

black

Spider visual:

opacity: 0
scale: 0.7
filter: blur(12px)

Web:

opacity: 0

---

## Timeline

### Step 1

Spider visual:

opacity:
0 → 1

scale:
0.7 → 1

blur:
12px → 0

---

### Step 2

Subtle red glow:

opacity:
0 → 1

---

### Step 3

Web paths:

strokeDashoffset:
full length → 0

---

### Step 4

Hero transition begins.

Spider visual moves toward its final hero position.

---

# 9. INTRO EXIT

Do not simply fade to black.

The intro should transform into the Hero.

Preferred:

scale
position
opacity
web expansion

The final frame of the intro should visually connect with the first frame
of the Hero.

---

# 10. HERO ENTRANCE

Hero background:

opacity:
0 → 1

Duration:
1s

---

## Character

Initial:

opacity:
0
scale:
1.08
x:
30px
y:
20px

Final:

opacity:
1
scale:
1
x:
0
y:
0

Use:

power3.out

---

# 11. HERO WEB

Initial:

opacity:
0

SVG paths:

strokeDashoffset:
full → 0

The web should draw around/behind the character.

Add subtle red glow after the primary path becomes visible.

---

# 12. HERO TYPOGRAPHY

Main title:

BUILTATHON

Initial:

opacity:
0
y:
80px
clip-path / mask:
hidden

Final:

opacity:
1
y:
0

If SplitText is available:

animate lines/characters with a small stagger.

Do not over-animate every letter.

---

# 13. HERO METADATA

E-CELL BIET

2026

BUILD. CONNECT. IMPACT.

Each element should appear sequentially.

Suggested:

E-CELL BIET:
delay 0.1

BUILTATHON:
delay 0.2

2026:
delay 0.3

tagline:
delay 0.4

CTA:
delay 0.5

---

# 14. HERO CTA

Initial:

opacity:
0
y:
20px

Final:

opacity:
1
y:
0

Hover:

scale:
1 → 1.03

Arrow:

x:
0 → 5px

---

# 15. HERO NAVIGATION

Navigation appears after the primary hero composition.

Initial:

opacity:
0
y:
-15px

Final:

opacity:
1
y:
0

Keep navigation animation subtle.

---

# 16. HERO PARALLAX

Use separate movement speeds.

Background:

x:
small

Character:

x/y:
medium

Web:

x/y:
slightly greater

Typography:

very subtle opposing movement

Do not create extreme parallax.

---

# 17. HERO SCROLLTRIGGER

Hero should be pinned on desktop.

Recommended starting structure:

trigger:
hero section

start:
top top

end:
+=250% to +=350%

scrub:
1

pin:
true

The exact duration must be tuned visually.

---

# 18. HERO SCROLL SEQUENCE

At scroll progress 0:

Hero fully visible.

At approximately 20%:

Character begins moving.

At approximately 30%:

BUILTATHON begins scaling.

At approximately 40%:

Web becomes more visible.

At approximately 55%:

Character shifts.

At approximately 65%:

Typography becomes oversized.

At approximately 75%:

Web expands.

At approximately 85%:

Hero UI begins disappearing.

At approximately 95%:

Web dominates viewport.

At 100%:

Mission transition completes.

---

# 19. HERO TRANSITION

The transition must feel like entering the web.

Use:

web scale
web opacity
character opacity
typography scale
background darkening

Avoid a simple:

opacity: 0

transition.

---

# 20. MISSION ENTRANCE

Initial:

background:
opacity 0

decorative number:
opacity 0
scale 0.8

title:
opacity 0
y 80

statement:
opacity 0
y 40

CTA:
opacity 0
y 30

---

# 21. MISSION SCROLLTRIGGER

Recommended:

pin:
true

scrub:
1

duration:
approximately 200–300vh

---

# 22. MISSION SEQUENCE

0–15%:

background reveal.

15–30%:

large decorative number appears.

30–45%:

THE MISSION enters.

45–60%:

first statement appears.

60–70%:

second statement appears.

70–82%:

CTA appears.

82–100%:

web/network transition.

---

# 23. MISSION NUMBER

Large decorative number should move slowly.

Example:

scale:
0.8 → 1.1

opacity:
0 → low visible opacity

x:
small movement

It must remain behind the content.

---

# 24. SPIDER-SENSE ENTRANCE

The section should feel like switching into a technical system.

Background:

opacity:
0 → 1

Grid:

scale:
0.9 → 1

HUD:

opacity:
0 → 1

Radar:

scale:
0.5 → 1

Crosshair:

scale:
0 → 1

---

# 25. SPIDER-SENSE HUD

HUD elements should animate independently.

Radar:

continuous slow rotation.

Scanline:

vertical movement.

Nodes:

subtle pulse.

Crosshair:

small scale pulse.

Warning:

controlled opacity pulse.

---

# 26. SPIDER-SENSE DATA

Data values may animate numerically.

Example:

0 → 90

Do not animate every number simultaneously.

Use stagger.

Technical labels should appear first.

Values should appear second.

---

# 27. SPIDER-SENSE PROBLEM CARD

Initial:

x:
100px

opacity:
0

Final:

x:
0

opacity:
1

Use:

power3.out

---

# 28. POWER SECTION ENTRANCE

Power cards enter with stagger.

Initial:

opacity:
0
y:
80px
scale:
0.94

Final:

opacity:
1
y:
0
scale:
1

Suggested stagger:

0.08–0.15s

---

# 29. POWER CARD HOVER

Use GSAP for richer hover behavior.

Card:

scale:
1 → 1.04

Image:

scale:
1 → 1.08

Image position:

small movement

Border:

opacity increases

CTA:

opacity:
0 → 1

Duration:

0.3–0.5s

---

# 30. POWER CARD EXIT

When another card becomes active:

Inactive cards:

scale down slightly

opacity slightly reduced

Active card:

scale up

image zoom

content becomes prominent

Avoid removing cards completely.

---

# 31. COMIC TRANSITION

When entering a power detail:

Background artwork:

opacity:
0 → 1

scale:
1.05 → 1

Active card:

scale:
1 → 1.1

Other cards:

scale:
1 → 0.95

Use a short cinematic timeline.

---

# 32. EARTH-001 TRANSITION

Use a deep visual transition.

Preferred:

darkness
→
environment
→
neon atmosphere
→
EARTH-001 typography
→
team network

Do not use a generic fade.

---

# 33. EARTH-001 PARALLAX

Background:

very slow

Environment:

slow

Foreground:

medium

HUD:

slightly faster

Typography:

very slow

This creates depth.

---

# 34. TEAM CARD ANIMATION

Cards should enter from different directions.

Example:

Card 1:
x -100

Card 2:
x 100

Card 3:
y 100

Card 4:
scale 0.8

All settle into their network positions.

---

# 35. TEAM NETWORK

SVG paths should be hidden initially.

Use:

strokeDashoffset

to draw connections.

Sequence:

node appears

→ path draws

→ card appears

→ metadata appears

---

# 36. TIMELINE

The timeline path begins hidden.

On scroll:

path draws progressively.

Registration node activates.

Build node activates.

Pitch node activates.

---

# 37. TIMELINE NODE

Inactive:

scale:
1

opacity:
0.5

Active:

scale:
1.2

opacity:
1

glow:
increased

Use:

power2.out

---

# 38. COUNTDOWN

Countdown must be functional.

Do not animate the displayed time with GSAP alone.

Use JavaScript time calculations.

GSAP may animate:

- container entrance
- digit transitions
- glow
- surrounding HUD

But the actual remaining time must come from the event target date.

---

# 39. JUDGE CAROUSEL

Cards enter with stagger.

Active:

scale:
1.05

Inactive:

scale:
0.95

Inactive opacity:

approximately 0.7–0.9

Use horizontal movement.

Desktop:

cinematic carousel.

Mobile:

touch-friendly horizontal scrolling.

---

# 40. FINAL CTA ENTRANCE

Existing UI gradually disappears.

Background becomes darker.

Final web begins drawing.

Text enters sequentially.

---

# 41. FINAL TYPOGRAPHY

Sequence:

EVERY HERO

then:

STARTS WITH

then:

AN IDEA.

then:

BUILD YOURS.

then:

BUILTATHON

then:

E-CELL BIET

then:

ENTER THE WEB →

---

# 42. FINAL WEB

Web:

opacity:
0 → 1

Paths:

draw progressively.

Nodes:

appear after their connected paths.

Red glow:

increases subtly.

Do not make the entire web bright red.

---

# 43. FINAL CTA BUTTON

Initial:

opacity:
0
y:
30

Final:

opacity:
1
y:
0

Hover:

scale:
1.03

Arrow:

x:
0 → 6px

---

# 44. CUSTOM CURSOR

Desktop only.

Default cursor:

small visual indicator.

Hovering buttons:

cursor expands slightly.

Hovering images/cards:

cursor changes state.

Do not interfere with native pointer behavior.

Disable for touch devices.

---

# 45. SCROLL SMOOTHING

If Lenis is used:

Integrate with GSAP ticker.

GSAP ScrollTrigger must remain synchronized with the smooth scrolling system.

Do not introduce noticeable scroll lag.

---

# 46. PERFORMANCE

Animations should primarily use:

transform
opacity

Avoid animating:

width
height
top
left

unless necessary.

Use:

x
y
scale
rotation
opacity

for GSAP animation.

---

# 47. VIDEO ANIMATION

Background videos should:

autoplay
muted
loop
playsinline

Use:

object-fit: cover

Do not place essential text inside video.

If video cannot autoplay:

provide a static poster image.

---

# 48. MOBILE ANIMATION

Mobile should use shorter and simpler animations.

Reduce:

parallax distance
particle count
HUD movement
pinned duration
large-scale transformations

Keep:

section reveals
important transitions
web animation
CTA animation

---

# 49. REDUCED MOTION

When:

prefers-reduced-motion: reduce

Disable or greatly reduce:

- parallax
- continuous radar rotation
- particle movement
- large zoom effects
- long pinned sequences

Keep:

- content visibility
- navigation
- basic fades
- basic slide transitions
- functional interactions

---

# 50. ANIMATION QUALITY CHECK

Before accepting an animation:

1. Does it match the reference?
2. Does it have a clear purpose?
3. Does it guide attention?
4. Is the timing cinematic?
5. Does it avoid visual noise?
6. Is it smooth at 60 FPS?
7. Does it work on different screen sizes?
8. Does it respect reduced-motion preferences?

If not, revise it.

---

# 51. IMPLEMENTATION RULE

Do not create the entire animation system before the section exists.

Build:

INTRO animation

then:

HERO animation

then:

MISSION animation

then:

SPIDER-SENSE animation

and continue sequentially.

The first development milestone is:

INTRO + HERO

Only move forward after these are visually close to the reference.