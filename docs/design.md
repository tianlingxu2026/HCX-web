# HCX Design System

This document defines the visual and interaction principles for the HCX website.

All developers and AI coding agents should read this document before making
significant UI or UX changes.

The goal is not to enforce a rigid design system.

The goal is to preserve a consistent HCX visual language as the website evolves.

---

# 1. Brand Direction

HCX is a global exhibition, booth, conference, congress, and event services company.

The visual identity should communicate:

- premium
- international
- professional
- contemporary
- technological
- precise
- reliable
- design-driven

HCX should feel like a modern international service company rather than a
traditional exhibition contractor.

The website should create the impression that HCX can handle:

- small exhibition booths
- large custom booths
- international congresses
- global event execution
- pharmaceutical and biotechnology events
- complex cross-border projects

The visual language should feel scalable enough for both small projects and
large global clients.

---

# 2. Overall Visual Character

The website should feel:

- clean
- calm
- confident
- spacious
- editorial
- modern
- high-end

The experience should not feel overly decorative.

Use visual restraint.

A visitor should notice:

1. composition
2. typography
3. imagery
4. movement

before noticing UI decoration.

---

# 3. Visual References

The visual standard should feel closer to companies and products such as:

- Apple
- Linear
- Stripe
- Arc
- Vercel
- premium architecture studios
- international creative agencies
- premium exhibition design studios

These references are about quality and restraint.

Do NOT blindly copy their layouts.

HCX must retain its own identity.

---

# 4. What HCX Should NOT Look Like

Avoid the visual language commonly found on low-cost exhibition contractor websites.

Do not rely on:

- dense service grids
- excessive cards
- strong box shadows
- random gradients
- glowing neon everywhere
- excessive blue-purple gradients
- huge numbers of icons
- stock business photography
- generic handshake imagery
- overly corporate template layouts
- generic SaaS layouts
- decorative UI without purpose

Avoid making every section look like:

[icon]
title
description

inside a rounded card.

Not every piece of information needs a card.

---

# 5. Design Philosophy

## 5.1 Less UI, More Composition

Prefer composition over interface decoration.

A good section may only contain:

- one headline
- one paragraph
- one visual
- one subtle interaction

That is acceptable.

Do not add elements simply because a section feels empty.

Whitespace is part of the design.

---

## 5.2 Strong Hierarchy

Every section should immediately communicate:

- what is important
- what should be read first
- what action is available

Avoid giving all content equal visual weight.

Typical hierarchy:

Eyebrow

Headline

Supporting copy

Visual

CTA

Secondary information

---

## 5.3 International Feel

The design should not feel region-specific.

It should work naturally for audiences in:

- China
- Singapore
- Europe
- North America
- APAC

Avoid visual conventions that make the website feel like a domestic-only
exhibition company.

---

# 6. Typography

Typography is one of the most important components of the HCX identity.

Prefer:

- clean sans-serif typography
- modern grotesk / neo-grotesk characteristics
- highly legible text
- restrained use of font weight
- strong size contrast

Do not introduce multiple unrelated font families.

Prefer one primary typeface with a well-defined hierarchy.

---

## 6.1 Headlines

Headlines should feel:

- confident
- elegant
- editorial
- concise

Prefer shorter headlines over long marketing statements.

Large headlines should have intentional line breaks.

Avoid:

- overly bold text everywhere
- ultra-condensed novelty fonts
- sci-fi fonts
- decorative technology fonts
- excessive uppercase

Large typography should be used because the composition needs it,
not simply to make the page look modern.

---

## 6.2 Body Copy

Body text should be easy to read.

Recommended characteristics:

- comfortable line height
- moderate line length
- strong contrast
- relatively neutral weight

Long paragraphs should generally be avoided on marketing pages.

Prefer breaking information into:

- short paragraphs
- concise statements
- visual hierarchy

---

## 6.3 Labels and Eyebrows

Small labels may be used to introduce sections.

Examples:

SERVICES

GLOBAL DELIVERY

SELECTED WORK

OUR CAPABILITIES

Use these sparingly.

They should support hierarchy rather than become decoration.

---

# 7. Type Scale

Do not blindly hard-code these exact values if the existing project already has
a consistent responsive type system.

Use them as approximate guidance.

## Large Desktop

Hero headline:
64px–96px

Section headline:
44px–64px

Large supporting text:
20px–28px

Body:
16px–18px

Small labels:
12px–14px

---

## Laptop

Hero headline:
56px–80px

Section headline:
40px–56px

Body:
16px–18px

---

## Mobile

Hero headline:
40px–56px

Section headline:
32px–44px

Body:
15px–17px

Do not simply shrink desktop typography proportionally.

Re-compose the layout for mobile.

---

# 8. Spacing

HCX should use generous spacing.

Whitespace should feel intentional.

Prefer fewer sections with stronger visual separation over many compressed sections.

Recommended general rhythm:

Small:
8px

Medium:
16px

Content spacing:
24px–32px

Component spacing:
40px–64px

Section spacing:
96px–160px on desktop

Section spacing:
64px–96px on mobile

Exact values may vary based on the composition.

Avoid random spacing values unless necessary.

---

# 9. Grid

Use a consistent grid.

Desktop sections should generally align to the same content boundaries.

Prefer:

- strong left alignment
- predictable margins
- consistent max-width containers
- asymmetric layouts when intentional

Avoid centering everything.

Not every headline needs to be centered.

Editorial left-aligned layouts are preferred for many HCX sections.

---

# 10. Page Width

Avoid allowing content to stretch excessively on large displays.

Use an appropriate max-width container.

Large visual sections may extend beyond the standard text container.

Text content should remain readable.

Visual content may be wider.

---

# 11. Color

HCX should use a restrained color system.

The interface should primarily rely on:

- neutral backgrounds
- strong typography
- imagery
- limited accent colors

Do not create a rainbow-like interface.

---

## 11.1 Neutral Foundation

Prefer combinations such as:

- near-black
- off-white
- warm white
- cool grey
- dark charcoal
- subtle border grey

Avoid pure black and pure white everywhere if softer alternatives improve the
visual result.

---

## 11.2 Accent Color

Use the HCX brand accent color selectively.

Accent color should be used for:

- interactive states
- selected elements
- small highlights
- important visual emphasis

Do not make every button, icon, and heading use the accent color.

---

## 11.3 Gradients

Gradients may be used when they improve depth or atmosphere.

Use them subtly.

Avoid:

- neon gradients everywhere
- rainbow gradients
- exaggerated glowing backgrounds
- generic blue-purple AI styling

A gradient should feel intentional and integrated into the composition.

---

# 12. Dark Sections

Dark sections can be used to create contrast and visual rhythm.

They are particularly suitable for:

- technology-related sections
- global capability sections
- large visual showcases
- transitions between major page chapters

Do not alternate dark/light sections mechanically.

Use them when the content benefits from the contrast.

---

# 13. Cards

Cards should NOT be the default container.

Before using a card, ask:

Can this content be represented using typography and layout alone?

Use cards when they have a clear structural purpose.

If cards are used:

- keep borders subtle
- keep shadows restrained
- avoid excessive rounding
- use adequate padding
- avoid too many nested containers

---

# 14. Border Radius

Use rounded corners selectively.

Avoid the modern AI tendency to round every element excessively.

Recommended visual character:

Buttons:
moderate radius

Images:
small to moderate radius when appropriate

Large containers:
moderate radius only when composition benefits

Do not turn the entire website into floating rounded rectangles.

---

# 15. Shadows

Use shadows sparingly.

Prefer:

- subtle borders
- tonal separation
- background contrast

before introducing shadows.

Avoid heavy floating-card shadows.

---

# 16. Buttons

Buttons should feel simple and premium.

Primary CTA examples:

- Start a Project
- Talk to HCX
- Explore Our Work
- View Capabilities

Buttons should not dominate the interface.

Use:

- clear typography
- strong contrast
- comfortable hit area
- subtle hover feedback

Avoid:

- oversized pill buttons everywhere
- excessive glow
- animated gradients
- unnecessary icons

Icons such as arrows may be used when appropriate.

---

# 17. Navigation

Navigation should feel minimal and stable.

The header should remain visually lightweight.

Primary navigation should prioritize clarity.

Potential navigation structure:

- Work
- Services
- Global
- About
- Contact

Do not overcrowd the navigation.

On desktop:

- maintain generous horizontal spacing
- use subtle hover states
- preserve strong logo presence

On mobile:

- interaction must remain simple
- avoid overly complex menu animation
- ensure touch targets are comfortable

---

# 18. Hero Section

The homepage hero is one of the most important parts of the website.

It should quickly communicate that HCX is a global design and execution partner.

The hero should prioritize:

1. strong statement
2. clear positioning
3. premium visual
4. controlled movement
5. clear next action

Avoid turning the hero into a list of services.

Avoid excessive text.

---

## Hero Visual Direction

Good hero visuals may include:

- premium booth renders
- architectural structures
- exhibition environments
- abstract spatial compositions
- high-quality event photography
- subtle 3D elements
- controlled interactive visuals

Avoid:

- generic business stock photos
- random futuristic graphics
- meaningless floating 3D objects
- visuals unrelated to exhibitions or space

---

# 19. Booth Imagery

Booth imagery is extremely important.

Images should communicate:

- scale
- craftsmanship
- spatial design
- material quality
- lighting
- visitor experience

Prefer photographs or renders that:

- have strong composition
- show architectural quality
- feel premium
- contain limited visual clutter

Avoid low-resolution booth photography.

Avoid placing too many booth images simultaneously.

Large imagery is generally preferable to many small thumbnails.

---

# 20. Shapes / Graphic Language

The existing HCX Shapes concept should feel like part of the brand system rather
than decorative background art.

Shapes should communicate:

- spatial thinking
- modularity
- structure
- movement
- construction
- global connection

Use geometric forms with restraint.

Typography inside or near Shapes must remain premium and readable.

Avoid making Shapes feel:

- childish
- playful without purpose
- overly colorful
- like generic 3D SaaS decoration

Shapes should reinforce HCX's relationship with physical space and exhibition design.

---

# 21. Motion

Motion is an important component of the HCX experience.

Motion should feel:

- smooth
- subtle
- intentional
- controlled

Motion should never reduce usability.

---

## 21.1 Recommended Motion

Good uses of animation:

- subtle fade-in
- controlled slide movement
- image reveal
- section transition
- navigation interaction
- cursor interaction
- gentle parallax
- subtle scaling
- masked image transitions

---

## 21.2 Avoid

Avoid:

- constant movement
- excessive floating objects
- exaggerated spring effects
- large bouncing elements
- rapid animation
- excessive scroll hijacking
- animations that delay reading content

Users should never need to wait for an animation to finish before accessing
important information.

---

# 22. Hover States

Hover interactions should provide feedback without becoming distracting.

Examples:

- slight image scale
- arrow movement
- subtle opacity change
- border transition
- background shift
- text movement of only a few pixels

Avoid dramatic movement.

---

# 23. Scroll Experience

Scrolling should feel natural.

Do not introduce scroll-jacking unless explicitly approved.

Sticky sections may be used where they provide narrative value.

Examples:

- case study storytelling
- service progression
- process visualization
- selected work presentation

Do not use sticky layouts simply because they look impressive.

---

# 24. Imagery vs Text Balance

HCX is a visual business.

Images should play a major role in storytelling.

Do not make the site overly text-heavy.

Prefer:

strong headline

+

short explanation

+

strong visual

instead of several paragraphs of corporate copy.

---

# 25. Services Sections

Services should not simply appear as a standard grid of identical cards.

Explore layouts such as:

- large numbered sections
- editorial split layouts
- image + text sequences
- horizontal progression
- modular visual systems
- interactive service navigation

The service structure should reflect the range from:

small execution tasks

to

large global exhibition programs.

---

# 26. Case Studies / Work

Project work should feel image-first.

Recommended hierarchy:

Project name

Location / event

Short project context

Large visual

Supporting imagery

Capabilities delivered

Avoid long paragraphs before showing the work.

Whenever possible, let the project imagery demonstrate capability.

---

# 27. Global Presence

Global capability should feel meaningful.

Avoid simply showing a world map with many decorative dots.

Global sections should communicate:

- execution capability
- local coordination
- international reach
- consistency across regions

Maps and location visuals should be clean and restrained.

---

# 28. Pharmaceutical / Life Sciences Context

HCX serves professional clients including pharmaceutical and biotechnology companies.

The website should therefore maintain:

- credibility
- precision
- maturity
- professionalism

Avoid overly playful creative-agency language.

The site can be visually bold without appearing experimental or unreliable.

---

# 29. Mobile Design

Mobile should be treated as a first-class experience.

Do not simply stack every desktop element vertically.

Review each section individually.

On mobile:

- simplify layouts
- reduce decorative elements
- maintain strong typography
- preserve visual hierarchy
- avoid horizontal overflow
- ensure readable spacing
- keep buttons easy to tap
- reduce animation when necessary

Large images may use intentional cropping.

---

# 30. Responsive Behavior

Design should be checked at approximately:

- 1440px+
- 1280px
- 1024px
- 768px
- 390px

Do not optimize solely for one desktop resolution.

Layouts should degrade gracefully between breakpoints.

---

# 31. Accessibility

Design quality includes accessibility.

Maintain:

- readable contrast
- visible focus states
- semantic structure
- keyboard usability
- appropriate text sizes
- meaningful alt text
- adequate touch target sizes

Do not sacrifice accessibility for visual effects.

---

# 32. Performance

Visual sophistication should not cause unnecessary performance problems.

Be cautious with:

- large videos
- huge images
- excessive animation libraries
- unnecessary WebGL
- many simultaneous animated elements
- unoptimized assets

Prefer optimized assets and modern formats where appropriate.

---

# 33. Design Change Priority

When asked to make something:

"more premium"

"more modern"

"more technological"

"cleaner"

do NOT immediately redesign everything.

Evaluate improvements in this order:

1. typography
2. spacing
3. hierarchy
4. alignment
5. composition
6. imagery
7. color
8. micro-interactions
9. animation

Often the first five are enough.

---

# 34. Design Consistency

Before creating a new visual pattern:

Check whether an existing HCX pattern already solves the problem.

New pages should feel like extensions of the same website.

Do not make each page look like a separate design experiment.

Consistency matters more than novelty.

---

# 35. AI Agent Instructions

When an AI agent modifies the UI:

Do not assume that "more modern" means adding:

- gradients
- blur
- glow
- rounded cards
- animations

Do not assume that "more technological" means making the website look like an AI SaaS product.

HCX technology should be expressed through:

- precision
- structure
- motion
- typography
- visual systems
- spatial composition

not through generic futuristic decoration.

Before redesigning a section, inspect:

- neighboring sections
- existing typography
- existing spacing
- existing components
- existing motion patterns

Preserve what already works.

---

# 36. Preferred Decision Rule

When choosing between two designs:

Prefer the design that is:

- simpler
- clearer
- more intentional
- more timeless
- easier to maintain

unless the more complex solution clearly improves the user experience.

---

# 37. Final Design Test

Before considering a page complete, ask:

Does this look like an international premium company?

Does the page feel visually calm?

Is the hierarchy immediately clear?

Is there enough whitespace?

Is anything decorative without purpose?

Does the typography feel consistent?

Are the visuals strong enough?

Does the mobile experience still feel premium?

Does this still look like HCX?

If the answer to the last question is unclear, preserve and extend existing
HCX patterns rather than introducing a completely new visual language.