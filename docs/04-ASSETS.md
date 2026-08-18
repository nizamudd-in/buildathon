# BUILTATHON 2026 — ASSET SPECIFICATION

## 1. PURPOSE

This document defines every visual asset required to reproduce the supplied
reference website.

Assets must be created/collected before the corresponding section is finalized.

The reference video is the source for determining:

- image composition
- character placement
- visual style
- background treatment
- asset scale
- animation requirements

Do not flatten elements that need to be animated independently.

---

# 2. ASSET PRINCIPLE

Use the correct format for each type of asset.

Use:

WEBP / AVIF
→ photographic and rendered images

PNG
→ transparent assets when alpha quality requires it

SVG
→ webs, HUD, lines, icons, technical graphics

MP4
→ cinematic atmospheric motion

GLB
→ optional 3D objects

WOFF2
→ fonts

---

# 3. DIRECTORY STRUCTURE

Create:

public/
│
├── images/
│   ├── intro/
│   ├── hero/
│   ├── mission/
│   ├── spider-sense/
│   ├── powers/
│   ├── earth001/
│   ├── team/
│   ├── judges/
│   ├── countdown/
│   └── final/
│
├── videos/
│   ├── hero/
│   ├── spider-sense/
│   ├── earth001/
│   └── final/
│
├── svg/
│   ├── web/
│   ├── hud/
│   ├── timeline/
│   ├── icons/
│   └── logos/
│
├── fonts/
│
└── models/

---

# 4. INTRO ASSETS

## Required

intro-01.webp
intro-02.webp
intro-03.webp

Additional assets may be added if required to reproduce the reference.

---

## INTRO IMAGE REQUIREMENTS

Use the actual/reference-approved Spider-Man imagery where applicable.

Transparent background is preferred if the element moves independently.

Recommended:

2000px+ on the longest side.

Do not include:

- website text
- buttons
- navigation
- unrelated UI

unless the source asset itself contains those elements.

---

# 5. HERO ASSETS

## Required

hero-character.webp

hero-background.webp

hero-glow.webp

hero-web.svg

---

# 6. HERO CHARACTER

File:

images/hero/hero-character.webp

Preferred:

transparent background.

Minimum:

2000px height.

The character must be isolated from the website UI.

This allows independent:

- movement
- scale
- parallax
- opacity
- masking

---

# 7. HERO BACKGROUND

File:

images/hero/hero-background.webp

Recommended:

1920 × 1080 minimum.

Prefer 2560 × 1440 or larger for large desktop displays.

The background must not contain important website text.

---

# 8. HERO GLOW

File:

images/hero/hero-glow.webp

Optional transparent lighting layer.

Use only if the reference requires independent glow control.

Possible uses:

- red rim light
- atmospheric red light
- character edge glow

---

# 9. HERO WEB

File:

svg/web/hero-web.svg

This MUST remain an SVG.

Do not convert the main web into a flattened image.

The SVG should contain independently identifiable paths where practical.

Use for:

- drawing animation
- opacity animation
- glow
- movement
- transition

---

# 10. MISSION ASSETS

Required:

mission-background.webp

mission-web.svg

mission-decoration.svg

mission-number.svg

---

# 11. MISSION BACKGROUND

File:

images/mission/mission-background.webp

Recommended:

1920 × 1080 or larger.

Dark red/black cinematic environment.

No important text.

The background should remain subtle enough for HTML typography.

---

# 12. MISSION DECORATION

File:

svg/web/mission-decoration.svg

Can contain:

- geometric outlines
- technical lines
- large decorative number
- web fragments

Keep important elements as separate SVG paths when possible.

---

# 13. SPIDER-SENSE ASSETS

Required:

spider-sense-background.webp

hud-grid.svg

hud-radar.svg

hud-ring.svg

hud-crosshair.svg

hud-corners.svg

hud-warning.svg

hud-node.svg

hud-scanline.svg

---

# 14. SPIDER-SENSE BACKGROUND

File:

images/spider-sense/spider-sense-background.webp

Recommended:

1920 × 1080 or larger.

Visual:

- dark
- technical
- cinematic
- subtle red
- minimal background detail

The center must remain readable for the HUD and HTML content.

---

# 15. HUD GRID

File:

svg/hud/hud-grid.svg

Use thin lines.

Should support:

- opacity animation
- scale animation
- subtle movement

---

# 16. HUD RADAR

File:

svg/hud/hud-radar.svg

Must be independently rotatable.

Do not bake the rotation into a video.

---

# 17. HUD RING

File:

svg/hud/hud-ring.svg

Used for:

- targeting
- scanning
- technical decoration

Should support:

rotation
scale
opacity

---

# 18. HUD CROSSHAIR

File:

svg/hud/hud-crosshair.svg

Used around active problem/target areas.

Should support:

scale
rotation
opacity

---

# 19. HUD CORNERS

File:

svg/hud/hud-corners.svg

Technical frame/corner graphics.

Can be reused with different scales.

---

# 20. HUD WARNING

File:

svg/hud/hud-warning.svg

Used for:

THREAT DETECTED

PROBLEM 001

and similar status indicators.

---

# 21. HUD NODE

File:

svg/hud/hud-node.svg

Small glowing node.

Used for:

- problem systems
- team network
- timeline
- web connections

---

# 22. HUD SCANLINE

File:

svg/hud/hud-scanline.svg

Thin horizontal scanning element.

Animate vertically.

Do not make the scanline too bright.

---

# 23. POWER SECTION ASSETS

Required:

power-background.webp

Then one image for each actual track.

Example:

power-01.webp
power-02.webp
power-03.webp
power-04.webp
power-05.webp
power-06.webp
power-07.webp
power-08.webp

The number of assets must match the final number of tracks.

---

# 24. POWER IMAGE REQUIREMENTS

Recommended:

4:5 portrait

or

1:1 square

Minimum:

1000px on the longest side.

Images should have enough contrast to support white text overlays.

Do not bake card titles into the images.

Titles must remain HTML.

---

# 25. EARTH-001 ASSETS

Required:

earth001-background.webp

Preferred optional video:

videos/earth001/earth001.mp4

Additional:

earth001-grid.svg

earth001-overlay.svg

---

# 26. EARTH-001 VIDEO

If using video:

Resolution:

1920 × 1080 minimum.

Duration:

5–10 seconds.

Format:

H.264 MP4.

The video should loop smoothly.

It must not contain essential text.

---

# 27. EARTH-001 BACKGROUND

If no video is used:

images/earth001/earth001-background.webp

Use a high-resolution cinematic futuristic environment.

Keep enough negative space for:

EARTH-001

NO HERO BUILDS ALONE.

ASSEMBLE YOUR TEAM.

---

# 28. TEAM ASSETS

Use real approved team/member images.

Directory:

images/team/

Naming:

team-01.webp
team-02.webp
team-03.webp
team-04.webp

etc.

Recommended:

4:5 portrait.

Minimum:

800 × 1000.

Prefer consistent:

- crop
- lighting
- color grading
- background treatment

---

# 29. TEAM IMAGE RULE

Do not bake:

- name
- role
- skills
- UI

into the image.

Those must remain HTML so they can animate and remain responsive.

---

# 30. COUNTDOWN ASSETS

Required:

countdown-background.webp

countdown-grid.svg

countdown-hud.svg

The countdown numbers themselves MUST be HTML.

Never render the live countdown as an image.

---

# 31. TIMELINE ASSETS

Required:

mission-path.svg

mission-node.svg

mission-decoration.svg

The path must remain SVG so GSAP can animate:

strokeDashoffset

The nodes must remain separate where possible.

---

# 32. JUDGE ASSETS

Use real approved judge photographs.

Directory:

images/judges/

Naming:

judge-01.webp
judge-02.webp
judge-03.webp
judge-04.webp

etc.

Recommended:

3:4 or 4:5 portrait.

Minimum:

800px on the longest side.

---

# 33. JUDGE IMAGE RULE

Do not bake:

- names
- roles
- social links
- UI

into judge images.

Keep all information as HTML.

---

# 34. FINAL CTA ASSETS

Required:

final-web.svg

final-background.webp

final-glow.webp

---

# 35. FINAL WEB

File:

svg/web/final-web.svg

Large viewport-filling web.

It should support:

- path drawing
- opacity
- scale
- node animation
- subtle glow

The web must not block readability of the final CTA.

---

# 36. LOGOS

Required:

builtathon-logo.svg

ecell-biet.svg

Use SVG.

Do not use low-resolution raster logos.

Store:

svg/logos/

---

# 37. ICONS

Use SVG icons.

Store:

svg/icons/

Examples:

arrow-right.svg
menu.svg
close.svg
play.svg
chevron-left.svg
chevron-right.svg

Icons should remain visually consistent.

---

# 38. FONTS

Store:

fonts/

Preferred format:

WOFF2

Required font categories:

display
body
technical/monospace

Do not load unnecessary font families.

---

# 39. VIDEO RULES

Only use video where motion itself contributes to the visual experience.

Good uses:

- cinematic environment
- futuristic city
- atmospheric background
- Earth-001 environment

Bad uses:

- text
- buttons
- navigation
- countdown
- timeline
- cards

Those should remain HTML/SVG.

---

# 40. VIDEO OPTIMIZATION

All web videos must:

- autoplay
- muted
- loop
- playsinline

Use:

object-fit: cover

Provide a poster image.

Compress videos for web delivery.

Avoid massive source files.

---

# 41. IMAGE OPTIMIZATION

Prefer:

AVIF

then:

WebP

Use PNG only where necessary.

Transparent hero assets may use WebP or PNG depending on quality.

---

# 42. RESPONSIVE ASSETS

Where necessary provide:

desktop asset
mobile asset

Do not force a wide cinematic image into a narrow mobile crop if it destroys
the composition.

Use responsive art direction when necessary.

---

# 43. ASSET NAMING

Use lowercase kebab-case.

Correct:

hero-character.webp

Incorrect:

HeroCharacterFinalFinal2.png

---

# 44. NO DUPLICATE ASSETS

Before adding a new asset:

check whether an existing asset can be reused.

Do not create multiple copies of the same file.

---

# 45. ASSET METADATA

For important assets, maintain a small record:

asset name
source
dimensions
format
purpose
section

Do not store this metadata inside the image itself.

---

# 46. ASSET LOADING PRIORITY

HIGH PRIORITY:

hero character
hero background
hero web
logo
primary font

MEDIUM:

mission
spider-sense
power images

LOW:

Earth-001
team
judges
final assets

Load only what is required for the current experience.

---

# 47. HERO PRELOAD

The Hero assets should be prioritized.

Preload only critical assets:

hero character
hero background
hero web
logo
display font

Do not preload every website asset.

---

# 48. PLACEHOLDER RULE

If an actual event asset is not available yet:

use a clearly named placeholder.

Example:

team-placeholder.webp

Do not invent fake:

judges
team members
sponsors
event statistics

---

# 49. SOURCE-ASSET RULE

When an asset comes from the supplied reference or an approved source,
preserve the original visual quality as much as practical.

Do not unnecessarily:

- crop
- recolor
- distort
- add filters

unless the reference implementation requires it.

---

# 50. ASSET CHECKLIST

Before beginning a section, verify:

[ ] background available
[ ] main image available
[ ] web/SVG available
[ ] logos available
[ ] fonts available
[ ] required icons available
[ ] mobile treatment considered
[ ] image optimized
[ ] video optimized
[ ] transparent assets have correct alpha
[ ] filenames are correct

---

# 51. FIRST BUILD MILESTONE

For the first implementation, ONLY prepare:

INTRO + HERO assets.

Required:

intro-01.webp
intro-02.webp
intro-03.webp

hero-character.webp
hero-background.webp
hero-glow.webp
hero-web.svg

builtathon-logo.svg
ecell-biet.svg

display font
body font
technical font

Do not create all future assets before the Hero is working.

---

# 52. IMPORTANT

Do not generate placeholder graphics automatically if a real approved asset
will be supplied.

Do not create fake event information.

Do not flatten animated elements.

Keep every element that requires animation independently controllable.