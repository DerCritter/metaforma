---
target: Metaforma home page
total_score: 22
max_score: 32
na_heuristics: 7,10
p0_count: 1
p1_count: 2
target_identity: "file:/Volumes/MEMORIA 2/WORK_2/claude_code/metaforma_website/metaforma/components/Home.tsx"
target_fingerprint: "sha256:cd937f6496aee9df1087b876499f310ff0e2e12a90e4ec5e5b878147d680009e"
target_path: /Volumes/MEMORIA 2/WORK_2/claude_code/metaforma_website/metaforma/components/Home.tsx
timestamp: 2026-12-06T14-08-36Z
slug: components-home-tsx
closed: true
---
# Critique: Metaforma home page (components/Home.tsx, / and /de)
Method: dual-agent (A: design review · B: detector + browser)

## Design Health Score (22/32, n/a: 7, 10)
| # | Heuristic | Score | Key issue |
|---|---|---|---|
| 1 | Visibility of status | 3 | Story rail is tiny and unlabeled |
| 2 | Match real world | 3 | Sector vocabulary good; "ENHANCE" HUD reads as software |
| 3 | User control | 2 | Pinned story ~7 screens, no way to skip |
| 4 | Consistency | 2 | 3 typefaces, 3 button styles, 4 CTA wordings |
| 5 | Error prevention | 3 | Short form, segmented project type |
| 6 | Recognition | 3 | Nav "Process" lands mid pinned scene |
| 7 | Flexibility | n/a | landing page |
| 8 | Aesthetic & minimal | 3 | Strong images; text-only projects band, thin below story |
| 9 | Error recovery | 3 | Not exercised |
| 10 | Help | n/a | landing page |

## Design specificity
Story stage (photo/Google Earth → enhance → film, renovate sweep, footprint → furnish) is authored for this product. Everything below the story is category-generic luxury-studio pattern (caps label + serif headline, 4 numbered services, accordion FAQ, giant wordmark). Detector: CLI 0 findings; overlay 4 (tight leading .band__lead, kicker above heading in Growth, textarea low contrast — false positive on dark panel, cream palette + bounce easing on .story__dot — intentional).

## Priority issues
- [P0] Proof and offer arrive too late: client logos + "for owners and developers" at ~6,900px after the whole story. Fix: credibility line with the two logos in the hero foot; projects band with thumbnails directly after the story.
- [P1] Scroll story has no exit and mobile has no persistent CTA (~8–10 swipes before any contact link). Fix: compact "Start a project" in the mobile nav bar; "skip to services" affordance; consider shortening the story.
- [P1] Back-to-top button covers the statement text in the process scenes (bottom right). Fix: hide it while the story is pinned.
- [P2] Typography split three ways: brand tagline "Elevate listings. Define spaces." in 14px Share Tech Mono caps over video, hard to read. Fix: mono only inside process scenes; hero lead in Schibsted 18–20px.
- [P2] CTA hierarchy diluted: "Start strategy" competes with "Start a project"; "All projects" duplicated (König chapter + band). Fix: one primary verb; Growth link secondary; drop the duplicate.
- [P3] Layout/contrast slips: white nav logo over light König interior on mobile; Growth list runs under the hand on desktop; Growth photo vanishes on mobile leaving black block; 27 tap targets <44px on mobile (story dots 22×12, checkbox 16×16, film bars 23px tall); DE label "Growth" untranslated.

## Persona red flags
- Investor on phone: no CTA for ~8 swipes, no price/turnaround/deliverables, clients buried.
- Developer marketing lead on desktop: "(4)" projects, same factory shown 3 times in first 4 moments, no new-build example in the story, no process timeline.
- German user: "Growth" and English HUD words (ENHANCE) in otherwise native German.

## Minor
Hero crossfade double image on mobile ~1s; FAQ "What distinguishes Metaforma renders?" answer is vague; footer wordmark outsizes all headings; uneven service column heights; DESIGN.md outdated (Growth band, HUD mono, round button).

## Questions
1. Why does an investor sit through yoga before the Enhance scene?
2. What would an investor need to forward this page in 10 seconds, and is it above the fold?
3. Is "AI-driven" in the hero an asset or a risk for a Denkmal buyer?
