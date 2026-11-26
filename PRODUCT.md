# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary audience: Chinese-speaking iPhone/iPad users who care about personal order, memory, money, privacy, and well-crafted independent software. Secondary audience: technically confident users who are comfortable installing native iOS apps through SideStore, Sideloadly, AltStore, or Xcode. Inferred from the existing product repositories and the user's brief; not separately confirmed in an interview because the user explicitly requested autonomous execution.

## Product Purpose

Picks is the company/brand surface for three current products:

- **PickBank / 拾念记账**: native SwiftUI iOS/iPadOS ledger with local-first data sovereignty, natural-language multi-entry recording, category limits, statistics, encrypted backup, and an 8-species pixel companion habitat.
- **Pickplan**: native SwiftUI iOS/iPadOS planning app whose promise is “做计划，说大白话” — plain-language manual and AI-assisted planning, six smart time groups, local data vault, and offline parsing.
- **Pickup**: native SwiftUI iOS/iPadOS journal/memory app whose promise is “把日子，拾起来” — capture diary, media, timelines, revisits, AI hub, and robust local backup.

The company page must help a first-time visitor understand that these separate tools share one philosophy: small native software for picking up everyday life, with craft, privacy, and data ownership.

## Positioning

Picks is not a generic SaaS suite. Its products are 100% native iOS/iPadOS SwiftUI applications, local-first, free of ads and trackers, designed for zero-dollar Apple ID sideloading rather than App Store distribution, and visually unified by monochrome precision, liquid-glass material, and meticulous motion.

## Operating Context

Visitors may arrive from product-specific pages, GitHub repositories, or direct Cloudflare Pages links. They should be able to move organically among the company home page and the three product introduction sites, watch product films, inspect interactive demos, and continue to GitHub releases or installation guides.

## Capabilities and Constraints

- Cloudflare Pages static deployment is required.
- The three existing product websites are independent implementations and must remain usable; the new company surface should federate them rather than flatten their identities.
- Product facts must come from repository evidence; do not invent customer counts, pricing, revenue, ratings, or App Store availability.
- The apps are native deliverables, not web apps or PWAs; the websites are showcase/installation surfaces.
- Existing repositories provide real product videos, logos, screenshots, copy, and interactive demos.

## Brand Commitments

Confirmed brand/product assets already in repositories:

- Product names: PickBank, Pickplan, Pickup.
- Product marks are monochrome rounded-square black icons with white symbols.
- Shared product language emphasizes native iOS/iPadOS, SwiftUI, iOS 26 Liquid Glass, local data sovereignty, zero ads/tracking, and $0 Apple developer fee installation.
- Product slogans: Pickplan “做计划，说大白话”; Pickup “把日子，拾起来。”
- User-specified company name: **Picks**.
- User-specified direction: concise, premium, artistic, excellent frontend design and motion.

## Evidence on Hand

- `pickbank-ios-web/`: React/Vite interactive product specification and simulator, logo, font, video, export assets.
- `pickplan-ios-website/site/`: static Swiss-grid product showcase, logo, video, poster.
- `pickup-ios-website/site/`: bilingual static product showcase, icon, screenshots, video, poster.
- `*/README.md` files in the three app repositories: factual product capabilities and installation context.

## Product Principles

1. **Native over nominal** — the real deliverable is a native app; the web must prove the native craft rather than imitate it superficially.
2. **Local sovereignty** — personal memory, plans, and money belong first to the user's device and files.
3. **Small but complete** — each product may be focused, but its data lifecycle, backup, import/export, and edge cases are treated seriously.
4. **Motion as material** — animation should communicate physicality, continuity, and care, not decorate aimlessly.
5. **Independent software can be meticulous** — free distribution does not excuse rough craft or vague claims.

## Accessibility & Inclusion

The web surface must preserve keyboard navigation, visible focus, semantic structure, sufficient contrast, responsive text/layout, and `prefers-reduced-motion` behavior. Chinese is primary; concise English annotations may support the brand's bilingual product culture.
