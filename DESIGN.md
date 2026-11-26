---
name: Picks
description: A night-sea tide room for three local-first native iOS products, built around the breaking-wave company mark.
colors:
  void: "#050B12"
  fog: "#08121C"
  tower-glass: "#A7B2C2"
  core-light: "#E6EBF2"
  muted-light: "#A9B4C2"
  phosphor: "#7FE3D2"
  bank-blue: "#667DFF"
  pickup-red: "#F46862"
  plan-white: "#F5F4EF"
  hairline: "rgba(230, 235, 242, 0.16)"
typography:
  display:
    fontFamily: "Songti SC, Noto Serif CJK SC, Source Han Serif SC, SimSun, serif"
    fontSize: "clamp(3rem, 9vw, 7.5rem)"
    fontWeight: 600
    lineHeight: 0.96
    letterSpacing: "-0.035em"
  latin-display:
    fontFamily: "Avenir Next, Futura, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2rem, 6vw, 5.8rem)"
    fontWeight: 300
    lineHeight: 0.95
    letterSpacing: "0.08em"
  body:
    fontFamily: "Avenir Next, PingFang SC, Hiragino Sans GB, Microsoft YaHei, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.72
    letterSpacing: "0.01em"
  instrument:
    fontFamily: "Fusion Pixel, Avenir Next, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "0.12em"
rounded:
  object: "28px"
  control: "999px"
spacing:
  gutter: "clamp(20px, 4vw, 64px)"
  section: "clamp(96px, 14vw, 190px)"
components:
  button-primary:
    backgroundColor: "{colors.core-light}"
    textColor: "{colors.void}"
    rounded: "{rounded.control}"
    padding: "14px 22px"
  button-ghost:
    backgroundColor: "rgba(230, 235, 242, 0.06)"
    textColor: "{colors.core-light}"
    rounded: "{rounded.control}"
    padding: "14px 22px"
---

# Design System: Picks

## Overview

**Creative North Star: "Night Tide"**

Picks presents its products as three small instruments afloat on a night sea. The company mark is a breaking wave; the site is the water it rides: abyssal blue-black, long luminous swell lines, drifting foam, and one phosphor-cyan glint. Typography is confident modern sans — heavy Chinese and uppercase grotesque Latin — with little copy and no literary ornament. It refuses SaaS bento grids, serif-poetry clichés, and decorative glassmorphism.

**Key Characteristics:**
- Deep-sea ground with animated layered swell lines and foam drift (canvas, scroll-parallaxed).
- The breaking-wave mark recurs: header tile, hero watermark, closing seal.
- Product icons float and bob like buoys; product films wake on inspection.
- Copy is minimal and concrete; the work itself carries the proof.
- Bilingual by structure: `/` (zh) and `/en/` share one skeleton.

## Colors

The palette is restrained: one dark field, one ivory light, one amber state, and product-local accents.

### Primary
- **Core Light** (#E6EBF2): primary foreground, luminous typography, primary button fill.
- **Selected Amber** (#FFC47A): current object/focus glow, small keylines, active states; never a large background wash.

### Product Accents
- **Bank Blue** (#667DFF): PickBank moments, thread glints, small data details.
- **Plan White** (#F5F4EF): Pickplan emphasis, inheriting its monochrome purity.
- **Pickup Red** (#F46862): Pickup memory/revisit details, used sparingly.

### Neutral
- **Void** (#05070D): page ground and primary-button text.
- **Fog** (#0D1420): elevated translucent surfaces and depth gradients.
- **Tower Glass** (#A7B2C2): translucent object edges and supporting diagrams.
- **Muted Light** (#A9B4C2): secondary copy on dark surfaces.
- **Hairline** (rgba(230,235,242,.16)): measurement rules, object borders, separators.

**The Small Flame Rule.** Amber is a focus state, not a brand wash. It should occupy only a few percent of any viewport.

## Typography

**Display Font:** Songti SC / Noto Serif CJK SC / Source Han Serif SC fallback serif  
**Body Font:** Avenir Next / PingFang SC / Hiragino Sans GB / Microsoft YaHei  
**Instrument Font:** Fusion Pixel for tiny measurements, coordinates, and product telemetry

**Character:** literary Chinese mass cut by precise, wide-tracked instrument labels. The serif carries emotion; the instrument type carries measurement. Never use monospace as a costume for every sentence.

### Hierarchy
- **Display** (600, clamp(3rem, 9vw, 7.5rem), 0.96): short Chinese thesis lines only.
- **Latin Display** (300, clamp(2rem, 6vw, 5.8rem), 0.95, +0.08em): PICKS or product names as spatial typography.
- **Headline** (600, clamp(2rem, 4.4vw, 4.4rem), 1.05): section titles, usually Chinese serif.
- **Body** (400, 1rem, 1.72): 60–70ch maximum measure.
- **Instrument** (400, .72–.82rem, +0.12em): coordinates, indices, technical captions.

## Layout

The homepage alternates open void with controlled horizontal instruments. The first viewport is asymmetric: large thesis text on the left, floating product objects on the right. The product sequence is a sideways rail inside a vertical page: scroll enters the room, moves across three chapters, then returns to vertical gravity. Compact screens flatten the rail into a vertical sequence.

Spacing is generous. Sections separate by `clamp(96px, 14vw, 190px)`; content gutters use `clamp(20px, 4vw, 64px)`. Alignment should feel measured but not rigidly corporate.

## Elevation & Depth

Depth is spatial, not card-like. Use translucency, blur only where it simulates glass, long soft shadows below objects, reflection/floor fade, and parallax. Avoid zero-offset colored halos and repeated shadowed rounded rectangles.

### Shadow Vocabulary
- **Object umbra** (`0 34px 90px rgba(0,0,0,.58)`): floating product monoliths.
- **Focus bloom** (`0 0 44px rgba(255,196,122,.24)`): active object state only.

## Shapes

The recurring silhouette is the rounded-square app object scaled into a monolith. Controls are pills. Panels are not cards: they are translucent glass planes with hairline edges, generous internal negative space, and occasional clipped media apertures.

## Components

### Buttons
- **Shape:** pill (`999px`).
- **Primary:** Core Light fill, Void text, compact horizontal padding.
- **Ghost:** translucent light fill or hairline border, Core Light text.
- **Hover / Focus:** immediate press scale `.98`; hover lift and slight bloom; visible amber or ivory focus ring. Transitions 160–260ms.

### Product Objects
- Black rounded-square icons sit inside or before glass monoliths.
- Hover/focus makes the object rise, brighten, and reveal a real video/screen artifact.
- Product accents appear inside the object's own chapter.

### Navigation
- Minimal top navigation over the void.
- Product pages share a floating Picks constellation orb that links home and sibling products without obscuring their incumbent interfaces.

## Do's and Don'ts

**Do**
- Use real product videos, screenshots, logos, repository facts, and slogans.
- Keep copy short and specific.
- Let motion communicate spatial continuity and focus.
- Respect reduced motion and pause intensive canvas work when hidden.

**Don't**
- Invent customer counts, ratings, pricing, or App Store availability.
- Use generic purple gradients, stock illustrations, emoji icons, or repetitive feature cards.
- Turn every section into the same card grid.
- Overuse amber, blue, or red as decorative fills.
- Let atmosphere reduce contrast or readability.
