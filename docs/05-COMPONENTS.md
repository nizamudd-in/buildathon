# BUILTATHON 2026 — COMPONENT ARCHITECTURE

## 1. PURPOSE

This document defines the React component architecture.

The project must remain modular.

Do not create one giant App.jsx containing the entire website.

Each major visual section should have its own component.

Complex GSAP logic should be separated from presentation wherever practical.

---

# 2. PROJECT STRUCTURE

Recommended structure:

src/
│
├── components/
│   ├── global/
│   ├── navigation/
│   ├── hero/
│   ├── mission/
│   ├── spiderSense/
│   ├── powers/
│   ├── earth001/
│   ├── timeline/
│   ├── judges/
│   └── final/
│
├── sections/
│   ├── Intro/
│   ├── Hero/
│   ├── Mission/
│   ├── SpiderSense/
│   ├── Powers/
│   ├── Earth001/
│   ├── Timeline/
│   ├── Judges/
│   └── FinalCTA/
│
├── animations/
│   ├── intro.js
│   ├── hero.js
│   ├── mission.js
│   ├── spiderSense.js
│   ├── powers.js
│   ├── earth001.js
│   ├── timeline.js
│   ├── judges.js
│   └── final.js
│
├── data/
│   └── event.js
│
├── hooks/
│   ├── useGSAP.js
│   ├── useMediaQuery.js
│   └── useReducedMotion.js
│
├── styles/
│   ├── globals.css
│   ├── variables.css
│   ├── typography.css
│   ├── navigation.css
│   └── sections.css
│
├── App.jsx
└── main.jsx

---

# 3. APP ARCHITECTURE

App.jsx should remain simple.

Conceptually:

App
│
├── Preloader
├── Navigation
├── Main
│   ├── IntroSection
│   ├── HeroSection
│   ├── MissionSection
│   ├── SpiderSenseSection
│   ├── PowersSection
│   ├── Earth001Section
│   ├── TimelineSection
│   ├── JudgesSection
│   └── FinalCTASection
└── Footer

Do not place large animation timelines directly inside App.jsx.

---

# 4. GLOBAL COMPONENTS

## Preloader

Responsible for:

- initial loading state
- intro visual
- loading transition
- revealing the website

Component:

Preloader.jsx

Animation:

animations/intro.js

---

## CustomCursor

Desktop-only cursor system.

States:

default
hover
button
card
image

Disable on:

touch devices

Component:

CustomCursor.jsx

---

## PageNoise

Optional subtle grain overlay.

Should be purely visual.

Do not interfere with pointer events.

Example:

pointer-events: none;

---

## BackgroundAtmosphere

Reusable background visual layer.

Can render:

- image
- video
- atmospheric effects

Props:

src
type
opacity
className

---

# 5. NAVIGATION

Directory:

components/navigation/

Recommended:

Navigation.jsx
NavItem.jsx
MobileMenu.jsx

---

## Navigation

Responsibilities:

- fixed positioning
- desktop navigation
- mobile menu
- active section state
- CTA

Navigation should not contain section-specific animation logic.

---

## NavItem

Props:

label
href
active

---

## MobileMenu

Responsibilities:

- mobile navigation
- open/close state
- keyboard accessibility
- section navigation

---

# 6. HERO

Directory:

components/hero/

Recommended:

HeroSection.jsx
HeroBackground.jsx
HeroCharacter.jsx
HeroWeb.jsx
HeroContent.jsx
HeroMeta.jsx
HeroCTA.jsx

---

## HeroSection

Parent component.

Responsible for:

- section structure
- refs
- animation initialization
- responsive behavior

---

## HeroBackground

Renders:

hero-background.webp

Optional:

atmospheric video

---

## HeroCharacter

Renders the approved character asset.

Must remain independently controllable.

Possible props:

src
className
priority

---

## HeroWeb

Renders:

hero-web.svg

Should expose a ref so GSAP can animate SVG paths.

---

## HeroContent

Contains:

BUILTATHON
2026
E-CELL BIET
BUILD. CONNECT. IMPACT.

---

## HeroCTA

Primary:

REGISTER

Props:

label
href
onClick

---

# 7. HERO DATA

Do not hardcode event content unnecessarily.

Example:

const heroContent = {
  title: "BUILTATHON",
  year: "2026",
  organization: "E-CELL BIET",
  tagline: "BUILD. CONNECT. IMPACT."
};

---

# 8. MISSION

Directory:

components/mission/

Recommended:

MissionSection.jsx
MissionBackground.jsx
MissionDecoration.jsx
MissionContent.jsx
MissionCTA.jsx

---

## MissionSection

Responsible for:

- section structure
- refs
- GSAP initialization

---

## MissionDecoration

Contains:

- large decorative number
- geometric lines
- web elements

---

## MissionContent

Contains:

THE MISSION

You saw the problem.

Now build the solution.

---

# 9. SPIDER-SENSE

Directory:

components/spiderSense/

Recommended:

SpiderSenseSection.jsx
SpiderSenseBackground.jsx
HUDGrid.jsx
HUDRadar.jsx
HUDCrosshair.jsx
HUDCorners.jsx
HUDWarning.jsx
HUDProblemCard.jsx
HUDStats.jsx

---

## SpiderSenseSection

Parent component.

---

## HUDGrid

Renders technical grid.

---

## HUDRadar

Must expose a ref for rotation animation.

---

## HUDCrosshair

Targeting graphic.

Props:

active
size

---

## HUDWarning

Displays:

THREAT DETECTED

and other status information.

---

## HUDProblemCard

Displays:

URBAN MOBILITY

PROBLEM 001

Supporting information.

---

## HUDStats

Displays:

IMPACT
TIME
DIFFICULTY

Values must come from data.

---

# 10. POWERS

Directory:

components/powers/

Recommended:

PowersSection.jsx
PowerHeader.jsx
PowerGrid.jsx
PowerCard.jsx
PowerDetail.jsx

---

## PowersSection

Parent section.

Responsible for:

- selected power
- card interaction
- section animation

---

## PowerGrid

Maps through the track data.

---

## PowerCard

Props:

id
title
category
description
image
index
active

Responsibilities:

- display artwork
- hover interaction
- active state
- click interaction

---

## PowerDetail

Optional expanded state.

Displays selected track information.

Do not create fake track data.

---

# 11. POWER DATA

Use:

src/data/event.js

Example:

const tracks = [
  {
    id: "track-01",
    title: "TRACK NAME",
    category: "CATEGORY",
    description: "DESCRIPTION",
    image: "/images/powers/power-01.webp"
  }
];

Replace placeholders when official content is available.

---

# 12. EARTH-001

Directory:

components/earth001/

Recommended:

Earth001Section.jsx
EarthBackground.jsx
EarthOverlay.jsx
EarthTitle.jsx
TeamNetwork.jsx
TeamNode.jsx
TeamCard.jsx

---

## Earth001Section

Parent component.

---

## EarthBackground

Supports:

image

or:

video

Props:

src
poster
video

---

## EarthTitle

Displays:

EARTH-001

NO HERO BUILDS ALONE.

ASSEMBLE YOUR TEAM.

---

## TeamNetwork

Responsible for:

- team nodes
- connecting paths
- network layout

---

## TeamNode

Small visual node associated with a team member.

---

## TeamCard

Props:

name
role
image
skills

Keep content outside image assets.

---

# 13. TIMELINE

Directory:

components/timeline/

Recommended:

TimelineSection.jsx
TimelinePath.jsx
TimelineNode.jsx
TimelineLabel.jsx

---

## TimelineSection

Parent component.

---

## TimelinePath

SVG connection line.

Must expose refs for GSAP.

---

## TimelineNode

Props:

index
title
date
status

---

## TimelineLabel

Displays:

REGISTRATION

BUILD

PITCH

---

# 14. COUNTDOWN

Countdown should be a reusable component.

Component:

Countdown.jsx

Props:

targetDate

Responsibilities:

- calculate remaining time
- update display
- handle completion
- cleanup timer

Do NOT use GSAP as the actual time source.

GSAP is only for visual animation.

---

# 15. JUDGES

Directory:

components/judges/

Recommended:

JudgesSection.jsx
JudgeCarousel.jsx
JudgeCard.jsx
CarouselControls.jsx

---

## JudgesSection

Parent.

---

## JudgeCarousel

Responsibilities:

- horizontal card layout
- active index
- navigation
- responsive behavior

---

## JudgeCard

Props:

name
role
image
index
active

---

## CarouselControls

Contains:

previous
next

Must be keyboard accessible.

---

# 16. FINAL CTA

Directory:

components/final/

Recommended:

FinalCTASection.jsx
FinalWeb.jsx
FinalStatement.jsx
FinalBrand.jsx
FinalButton.jsx

---

## FinalCTASection

Parent.

---

## FinalWeb

Renders:

final-web.svg

Must expose SVG paths for animation.

---

## FinalStatement

Contains:

EVERY HERO

STARTS WITH

AN IDEA.

BUILD YOURS.

---

## FinalBrand

Contains:

BUILTATHON

E-CELL BIET

---

## FinalButton

Contains:

ENTER THE WEB →

---

# 17. SECTION COMPONENT RULE

Every major section should follow the same basic architecture:

Section
│
├── Background
├── Decorative layers
├── Main content
├── Interactive elements
└── Animation hook/setup

Do not mix all responsibilities into one file.

---

# 18. COMPONENT RESPONSIBILITY

Components handle:

- markup
- props
- state
- semantic structure
- refs

Animation modules handle:

- GSAP timelines
- ScrollTrigger
- SVG animation
- transitions
- parallax

Data modules handle:

- tracks
- team
- judges
- timeline
- event information

---

# 19. STATE MANAGEMENT

Do not introduce Redux or another global state library unless genuinely required.

For this website, local React state should be sufficient initially.

Examples:

PowerSection:

selectedPower

JudgeCarousel:

activeIndex

MobileMenu:

isOpen

---

# 20. REFS

Use refs for:

- section containers
- hero character
- web SVG
- HUD radar
- timeline path
- final web
- animation targets

Avoid querying the entire document with:

document.querySelector()

inside React animation code when refs can be used.

---

# 21. GSAP + REACT

Preferred approach:

useGSAP()

or:

useLayoutEffect()

with GSAP context.

Every section must clean up its animations.

---

# 22. RESPONSIVE ARCHITECTURE

Use CSS media queries for layout.

Use GSAP matchMedia for animation differences.

Example:

desktop:

pinned cinematic animation

mobile:

shorter reveal animation

Do not duplicate entire components just for mobile unless necessary.

---

# 23. ACCESSIBILITY

Use semantic HTML.

Examples:

navigation:

<nav>

main content:

<main>

sections:

<section>

buttons:

<button>

links:

<a>

Images:

meaningful alt text

Decorative images:

alt=""

---

# 24. INTERACTIVE ELEMENTS

Every interactive element must have:

- hover state
- focus state
- keyboard behavior
- accessible label

Do not use:

<div onClick>

when a button or link is appropriate.

---

# 25. PERFORMANCE

Avoid rendering unnecessary components.

Lazy-load:

- below-fold images
- judge images
- team images
- background videos

Prioritize:

hero assets

---

# 26. VIDEO COMPONENT

If multiple sections use video, create:

BackgroundVideo.jsx

Props:

src
poster
className
autoPlay
loop
muted

It should handle:

- mobile fallback
- loading
- visibility
- cleanup

---

# 27. IMAGE COMPONENT

If required, create:

OptimizedImage.jsx

Responsibilities:

- responsive src
- lazy loading
- alt text
- loading state

Do not over-engineer this before it is necessary.

---

# 28. SECTION IDs

Use stable IDs.

Hero:

#hero

Mission:

#mission

Spider-Sense:

#spider-sense

Powers:

#powers

Earth-001:

#earth-001

Timeline:

#timeline

Judges:

#judges

Final:

#final

Navigation links should use these IDs.

---

# 29. DATA ARCHITECTURE

Create:

src/data/event.js

Suggested structure:

export const event = {
  name: "BUILTATHON",
  year: "2026",
  organization: "E-CELL BIET",
  tagline: "BUILD. CONNECT. IMPACT."
};

export const tracks = [];

export const team = [];

export const judges = [];

export const timeline = [];

export const prizes = [];

Do not populate unknown information with invented data.

---

# 30. ANIMATION ARCHITECTURE

Animation modules:

animations/intro.js
animations/hero.js
animations/mission.js
animations/spiderSense.js
animations/powers.js
animations/earth001.js
animations/timeline.js
animations/judges.js
animations/final.js

Each module should focus only on its corresponding section.

---

# 31. ANIMATION INITIALIZATION

Preferred pattern:

initHeroAnimation({
  section,
  character,
  web,
  title
});

The function should return cleanup information when needed.

---

# 32. CSS ARCHITECTURE

Use:

variables.css

for:

colors
spacing
z-index
breakpoints
typography variables

Use:

typography.css

for font declarations and type styles.

Use:

sections.css

for common section behavior.

Keep section-specific CSS close to the component when practical.

---

# 33. Z-INDEX SYSTEM

Use a controlled z-index scale.

Example:

background:
0

atmosphere:
1

environment:
2

web:
3

character:
4

decoration:
5

content:
10

HUD:
15

navigation:
50

modal/menu:
100

Do not randomly use:

z-index: 999999;

---

# 34. FIRST IMPLEMENTATION

The first implementation should contain ONLY:

Preloader
Navigation
HeroSection

Hero components:

HeroBackground
HeroCharacter
HeroWeb
HeroContent
HeroCTA

Animation:

intro.js
hero.js

Do NOT implement:

Mission
Spider-Sense
Powers
Earth-001
Timeline
Judges
Final CTA

until the Hero is approved.

---

# 35. FIRST MILESTONE

The first completed build should achieve:

black cinematic intro

→

Spider-Man visual reveal

→

web animation

→

BUILTATHON title reveal

→

2026

→

E-CELL BIET

→

BUILD. CONNECT. IMPACT.

→

REGISTER

→

navigation

→

hero settles into final composition

The result must be visually compared with the supplied reference before
continuing to the next section.