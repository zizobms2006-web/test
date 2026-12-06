---
name: design-inspiration
description: Look up real-world design references before designing or building a website, landing page, hero section, or UI animation. Use whenever the task is to design, redesign, or polish a site/page/component (e.g. "make a landing page", "صمم موقع", "improve the hero", "add smooth animations"), or when the user asks for design inspiration. Covers MotionSites (animated/3D site prompts), Land-book (landing page gallery), 60fps (UI motion breakdowns), and Recent Design (formerly Godly).
---

# Design inspiration sources

Before writing layout or animation code, spend a few minutes pulling 2–4 concrete
references from the galleries below, then design from what you learned. Do not
copy a site wholesale: borrow patterns (structure, spacing, type scale, motion
timing), not brand assets, copy, logos, or images.

| # | Source | URL | Best for |
|---|--------|-----|----------|
| 1 | **MotionSites** | https://motionsites.ai/ | Ready-made prompts for animated / 3D websites, video backgrounds, hero sections built for AI coding tools |
| 2 | **Land-book** | https://land-book.com/ | Landing page gallery filterable by type: SaaS, Portfolio, Agency, Startup |
| 3 | **60fps** | https://60fps.design/ | Real app UI animations recorded frame by frame (onboarding, gestures, transitions, empty states) — use for motion timing and easing |
| 5 | **Recent Design** (formerly Godly) | https://recent.design/ | Curated, award-level web design inspiration |

Extra (has structured access through Firecrawl's `curated-design` provider):
**Curated** — https://curated.design/ — web design gallery filterable by industry and style.

## How to use them

1. **Pick the source by need**
   - Whole landing page structure → Land-book (choose the matching category).
   - Bold, motion-heavy hero / 3D feel → MotionSites, then Recent Design.
   - Micro-interactions, transitions, "make it feel smooth" → 60fps.
   - Overall visual direction / taste check → Recent Design.
2. **Fetch references** with the tools available in the session, in this order:
   - `mcp__Firecrawl__firecrawl_scrape` on the gallery URL (use `formats: ["markdown", "links"]`,
     or `["screenshot"]` to see the visuals). For a category, scrape the filtered page.
   - For Curated, call `mcp__Firecrawl__alexandria_library_read` with provider
     `curated-design` (`web-design-inspiration/list_filters`, then `list_sites` /
     `list_shelf_sites` / `search_sites`).
   - Otherwise use the `web-fetch` agent or WebSearch with `site:<domain>`.
3. **Extract a short brief** (keep it in your working notes, not in the deliverable):
   section order, grid/spacing, type pairing and scale, color approach, and for
   motion: what animates, duration (~150–400 ms for UI), easing, stagger.
4. **Build**, applying the brief. Target 60 fps: animate only `transform` and
   `opacity`, prefer CSS transitions / `requestAnimationFrame`, respect
   `prefers-reduced-motion`.
5. **Mention** to the user which references inspired the design (name + link).

## Notes

- Source #4 from the original list was not captured; add it to the table when known.
- Some galleries gate content behind sign-in or Pro plans; if a page is locked,
  move to the next source instead of trying to bypass it.
