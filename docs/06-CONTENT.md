# BUILTATHON 2026 — CONTENT & EVENT DATA

## 1. PURPOSE

This file contains all event-specific content used by the website.

Keep content separate from:

- React components
- CSS
- GSAP animations
- visual assets
- layout logic

Components should consume data from this file rather than hardcoding event
information throughout JSX.

---

# 2. BRAND

eventName:

BUILTATHON

year:

2026

organization:

E-CELL BIET

tagline:

BUILD. CONNECT. IMPACT.

---

# 3. HERO

eyebrow:

E-CELL BIET

title:

BUILTATHON

year:

2026

tagline:

BUILD. CONNECT. IMPACT.

primaryCTA:

REGISTER

---

# 4. NAVIGATION

Navigation items:

MISSION

TRACKS

PRIZES

ABOUT

LOGIN

Primary action:

REGISTER

These labels can be updated later if the official event navigation differs.

---

# 5. MISSION

title:

THE MISSION

statement:

You saw the problem.

Now build the solution.

CTA:

ACCEPT MISSION

---

# 6. SPIDER-SENSE

title:

SPIDER-SENSE

problemCategory:

URBAN MOBILITY

status:

THREAT DETECTED

problemId:

PROBLEM 001

metrics:

impact:
90%

time:
48 HOURS

difficulty:
TBD

CTA:

ACCEPT MISSION

IMPORTANT:

The values above should only remain if they match the approved event content.

Do not present placeholder information as official event data.

---

# 7. POWER / TRACKS

title:

WHAT'S YOUR POWER?

The final track names must come from the official Builtathon information.

Do not invent official tracks based solely on text that is difficult to read
in the reference video.

Data structure:

tracks = [
  {
    id: "",
    title: "",
    category: "",
    description: "",
    image: "",
    details: ""
  }
]

Until the official information is supplied:

tracks = []

Do not create fake track names.

---

# 8. POWER CARD

Each track should support:

title

category

description

image

details

CTA:

READ MORE

---

# 9. TEAM

headline:

NO HERO BUILDS ALONE.

subheadline:

ASSEMBLE YOUR TEAM.

The team/member information must be supplied by the event organizers.

Data structure:

team = [
  {
    id: "",
    name: "",
    role: "",
    image: "",
    skills: []
  }
]

Do not invent team members.

---

# 10. EARTH-001

title:

EARTH-001

headline:

NO HERO BUILDS ALONE.

subheadline:

ASSEMBLE YOUR TEAM.

Additional Earth-001 copy:

TBD

Do not invent additional lore or event information.

---

# 11. TIMELINE

Primary stages:

REGISTRATION

BUILD

PITCH

Data structure:

timeline = [
  {
    id: "",
    title: "REGISTRATION",
    date: "",
    description: "",
    status: ""
  },
  {
    id: "",
    title: "BUILD",
    date: "",
    description: "",
    status: ""
  },
  {
    id: "",
    title: "PITCH",
    date: "",
    description: "",
    status: ""
  }
]

Dates must be replaced with official event dates.

---

# 12. COUNTDOWN

The countdown must use an actual event target date/time.

Do not hardcode a fake countdown.

Configuration:

countdownTarget:

TBD

Timezone:

TBD

The implementation should handle:

days

hours

minutes

seconds

When the countdown reaches zero:

display the appropriate event state.

---

# 13. JUDGES

Title:

JUDGE SELECTION

Judge data:

judges = [
  {
    id: "",
    name: "",
    role: "",
    organization: "",
    image: "",
    bio: ""
  }
]

Do not invent judge names or organizations.

---

# 14. PRIZES

Prize information must be official.

Data structure:

prizes = [
  {
    id: "",
    position: "",
    title: "",
    amount: "",
    description: "",
    benefits: []
  }
]

Until official information is available:

prizes = []

Do not invent prize amounts.

---

# 15. ABOUT

About section content:

TBD

Do not create generic filler text.

Use official Builtathon/E-CELL BIET copy when supplied.

---

# 16. REGISTRATION

Primary CTA:

REGISTER

Registration URL:

TBD

The actual registration URL must be supplied before deployment.

Do not create a fake URL.

---

# 17. SOCIAL LINKS

Instagram:

TBD

LinkedIn:

TBD

GitHub:

TBD

Other:

TBD

Only add verified official links.

---

# 18. CONTACT

Email:

TBD

Phone:

TBD

Location:

TBD

Do not invent contact information.

---

# 19. FOOTER

Required:

BUILTATHON

E-CELL BIET

2026

Navigation links

Social links

Contact information

Copyright information

Exact final footer copy:

TBD

---

# 20. CONTENT RULES

Event-specific content must always come from this file or another approved
data source.

Do not hardcode:

- judge names
- team names
- sponsor names
- prize amounts
- dates
- registration URLs
- contact details
- statistics
- track names

inside visual components.

---

# 21. PLACEHOLDER RULE

Use:

TBD

when information is unavailable.

Do NOT use:

Lorem ipsum

Fake names

Fake statistics

Fake dates

Fake URLs

Fake prizes

Fake sponsors

Fake testimonials

---

# 22. COMPONENT DATA FLOW

Recommended:

event.js
    ↓
React components
    ↓
UI

For example:

event.tracks
    ↓
PowersSection
    ↓
PowerCard

event.judges
    ↓
JudgesSection
    ↓
JudgeCard

event.timeline
    ↓
TimelineSection
    ↓
TimelineNode

---

# 23. CONTENT VS DESIGN

Content files define:

WHAT is displayed.

Design files define:

HOW it looks.

Animation files define:

HOW it moves.

Components define:

HOW it is structured.

Do not mix these responsibilities.

---

# 24. FIRST IMPLEMENTATION CONTENT

For the first milestone, only the following content is required:

E-CELL BIET

BUILTATHON

2026

BUILD. CONNECT. IMPACT.

REGISTER

Navigation labels

No other official event information is required to complete the Hero.

---

# 25. FINAL CONTENT VERIFICATION

Before deployment, verify:

[ ] event name
[ ] year
[ ] organization
[ ] tagline
[ ] registration URL
[ ] event dates
[ ] countdown target
[ ] tracks
[ ] prizes
[ ] judges
[ ] team information
[ ] sponsors
[ ] social links
[ ] contact details

Everything must be verified against the official event information before
being presented as factual.