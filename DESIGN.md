---
name: Metaforma
description: Architectural visualisation shown as a lookbook — one image at a time on bone-white matte space, cut by a single red reveal line.
colors:
  accent: "#e2431b"
  accent-ink: "#b8320f"
  on-accent: "#ffffff"
  bone: "#f3f0ea"
  bone-deep: "#e9e4da"
  ink: "#151412"
  ink-2: "#4a4741"
  mute: "#6f6a61"
  rule: "rgba(21, 20, 18, 0.16)"
  rule-strong: "rgba(21, 20, 18, 0.55)"
typography:
  display:
    fontFamily: "'Noto Serif Display Variable', 'Times New Roman', serif"
    fontSize: "clamp(3rem, 7.6vw, 8.75rem)"
    fontWeight: 300
    lineHeight: 0.94
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "'Noto Serif Display Variable', 'Times New Roman', serif"
    fontSize: "clamp(2.4rem, 5.2vw, 5.75rem)"
    fontWeight: 300
    lineHeight: 0.98
    letterSpacing: "-0.02em"
  title:
    fontFamily: "'Noto Serif Display Variable', 'Times New Roman', serif"
    fontSize: "clamp(1.75rem, 2.6vw, 2.75rem)"
    fontWeight: 350
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  title-sm:
    fontFamily: "'Noto Serif Display Variable', 'Times New Roman', serif"
    fontSize: "clamp(1.35rem, 2vw, 1.9rem)"
    fontWeight: 300
    lineHeight: 1.2
  lede:
    fontFamily: "'Schibsted Grotesk Variable', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(1.05rem, 1.25vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "'Schibsted Grotesk Variable', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "'ss01'"
  body-prose:
    fontFamily: "'Schibsted Grotesk Variable', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "'Schibsted Grotesk Variable', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.55
    letterSpacing: "0.14em"
    fontFeature: "'tnum'"
rounded:
  none: "0px"
  full: "50%"
spacing:
  gutter: "clamp(16px, 3.2vw, 48px)"
  nav-h: "64px"
  section: "clamp(96px, 12vw, 200px)"
  tag-inset: "14px"
components:
  button-primary:
    backgroundColor: "{colors.accent-ink}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bone}"
  button-primary-compact:
    backgroundColor: "{colors.accent-ink}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "38px"
  button-inverse:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "52px"
  button-inverse-hover:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
  link-underline:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
  link-underline-hover:
    textColor: "{colors.accent-ink}"
  nav-bar:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink-2}"
    height: "{spacing.nav-h}"
  reveal-knob:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.full}"
    size: "44px"
  image-tag:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "7px 10px"
  chip:
    textColor: "{colors.bone}"
    rounded: "{rounded.none}"
    padding: "9px 14px"
  chip-selected:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
  input-underline:
    textColor: "{colors.bone}"
    rounded: "{rounded.none}"
    padding: "10px 0"
  inquiry-panel:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bone}"
---

# Design System: Metaforma

## Overview

**Creative North Star: "The Lookbook on Bone"**

Metaforma shows buildings the way a fashion house shows a collection: one image at a time, large, held long, on a warm bone-white matte ground. The page is quiet so the photograph can carry the argument. The one moment of colour is a single red-orange hairline that divides the existing building (Bestand) from what it becomes (Visualisierung); that line is the brand's mechanism made visible, and every other element defers to it.

The system is flat, square and linear. Depth comes from photography, never from the interface. Structure is drawn with 1px ink hairlines at two strengths, type does the hierarchy work, and a monumental light serif carries every heading while a spare grotesk handles navigation, labels, data and reading text. Density is low: sections are separated by a fluid 96–200px rhythm, and imagery runs edge-to-edge of the gutter.

The world deliberately rejects the category default for visualisation studios: dark video hero, orange buttons, stat counters. The site is light, still at rest, and moves only slowly (900ms crossfades, a 1.6s reveal sweep).

**Key Characteristics:**
- Bone ground, warm ink type, one red-orange accent.
- Monumental light serif headings (weight 300), sentence case, tight negative tracking.
- 1px hairline rules instead of boxes, cards or shadows.
- Square corners everywhere; the reveal knob is the only circle.
- Full-bleed photography inside a 12-column gutter grid; the before/after reveal line is the signature.
- Slow, eased motion; everything cuts directly under reduced motion.

## Colors

A warm, near-monochrome paper-and-ink palette with one hot accent kept rare.

### Primary
- **Metaforma Red** (accent): the reveal line, the reveal knob and its halo, the focus ring, text selection, the focused input underline, the "after" square on the reveal tag, the blockquote rule and prose-link underline colour, and hover colour on dark ground (inquiry email, footer links, the inverse button).
- **Fired Red** (accent-ink): the darker accent used when red must be *text* on bone — hover state for links, project and post titles, client names and the "next project" headline. It exists because Metaforma Red is not legible enough as small text on bone.
- The primary action button is filled with the darker red (accent-ink, white label ≈ 5.6:1) because white on Metaforma Red only reaches about 4.2:1.
- **Accent White** (on-accent): text and glyphs set on Metaforma Red (button label, knob chevrons).

### Neutral
- **Bone** (bone): the page ground, nav background (at 92% with blur), image tags, the mobile sheet; also the text colour on the ink inquiry panel and footer.
- **Bone Shadow** (bone-deep): the placeholder fill behind every image frame while it loads. Never used as a surface for content.
- **Ink** (ink): headings and primary text; the inquiry panel, footer-after-inquiry and cookie bar backgrounds; the primary button's hover fill.
- **Graphite** (ink-2): body copy, ledes, inactive nav links.
- **Warm Grey** (mute): captions, metadata, step numbers, breadcrumbs, secondary list values.
- **Hairline** (rule): the default 1px divider — nav bottom, list rows, FAQ rows, client band.
- **Strong Hairline** (rule-strong): the 1px rule that opens a block — tops of services, FAQ, facts table, journal index, next-project link.

On the ink panel, bone is applied at reduced opacity rather than as new tokens: 62% for secondary copy, 70% for form labels, 35% for input underlines, chip borders and placeholders, 14% for the footer's top rule.

### Named Rules
**The One Red Line Rule.** Metaforma Red marks the reveal mechanism and the single primary action. Never use it as a fill for sections, cards, icons or decoration; on any viewport, the red should be the line, the knob and at most one button.

**The Red-as-Text Rule.** When red appears as text on bone, use Fired Red, never Metaforma Red.

## Typography

**Display Font:** Noto Serif Display Variable (fallback Times New Roman, serif), weights 300–350, with italic for emphasis inside headlines.
**Body Font:** Schibsted Grotesk Variable (fallback Helvetica Neue, Arial), with stylistic set ss01 on body text.

**Character:** A high-contrast, light, monumental serif against a sober grotesk: the serif gives the gallery voice, the grotesk gives the precise, technical voice the investor and developer audience trusts.

### Hierarchy
- **Display** (300, clamp 3rem–8.75rem, line-height 0.94): the hero headline and page titles (project, legal). One per page.
- **Headline** (300, clamp 2.4rem–5.75rem, 0.98): section titles (Verfahren, Projekte, Leistungen, Journal, inquiry) and article titles.
- **Title** (350, clamp 1.75rem–2.75rem, 1.05): project names in the lookbook, process steps, services, journal posts. Prose and legal h2 use the same family at 350 in a smaller fixed size.
- **Title Small** (300, clamp 1.35rem–1.9rem, 1.2): serif used as list type — FAQ questions, client names, "uses" list, the direct email address.
- **Lede** (400, clamp 1.05rem–1.25rem, 1.5, max 34ch): the one-line subcopy beside a headline.
- **Body** (400, 17px, 1.55, max 58ch) and **Prose** (19px, 1.65, Graphite) for journal reading.
- **Label** (500, 12px, letter-spacing 0.14em, uppercase, tabular numerals): captions, image tags, metadata rows, form-direct labels, breadcrumbs, fact keys.

### Named Rules
**The Light Serif Rule.** Every serif heading sits at weight 300 (350 for titles). Never bold the serif; hierarchy comes from size and space.

**The Sentence-Case Rule.** Headlines are sentence case, never uppercase; uppercase belongs only to the 12px label.

**The Label-Is-Data Rule.** The uppercase label captions an image, names a field, or carries metadata (index, category, location, date). It is never an eyebrow or kicker stacked above a heading.

## Layout

A 12-column grid with a fluid gutter (16–48px) that also serves as the page's side margin. Headlines take columns 1–8 and their supporting text or action takes 9–12, aligned to the bottom edge. Sections are separated by a fluid section space (96–200px); the lookbook adds 88–180px between projects.

The hero is a full-width image stage sized to the viewport minus the nav and 270px, so the caption row, headline, lede and primary action all fit in the first viewport at 1440×900. The process section pairs a sticky image stage (columns 1–7) with scrolling steps (columns 9–12). Projects alternate three lookbook compositions: full-width 21:9 with text below, 16:9 offset right with text left, 16:9 left with text right.

Image aspect ratios are fixed per role: 21:9 and 16:9 for lead images, 4:3 for halves and mobile, 3:2 for journal thumbnails. Reading columns cap at 760px. Below 900px every composition collapses to a single column, the sticky stage gives way to inline step images, and the nav collapses to wordmark plus a "Menu" text button opening a full-screen bone sheet.

## Elevation & Depth

The interface is flat. There are no drop shadows, no gradients except image scrims, and no layered cards. Depth belongs to the photographs. The nav reads as a plane by translucency (bone at 92% with a 10px backdrop blur) and a hairline, not by shadow. The ink inquiry panel and cookie bar are tonal inversions, not raised surfaces.

### Shadow Vocabulary
- **Knob halo** (`box-shadow: 0 0 0 6px color-mix(in srgb, #e2431b 22%, transparent)`): a solid, unblurred ring around the reveal knob only, so the knob reads against any photograph.

### Named Rules
**The Flat Paper Rule.** Surfaces never cast shadows. The single exception is the reveal knob's tinted halo, which is a ring, not an elevation.

## Shapes

Square corners throughout: buttons, chips, inputs, image frames, tags and the cookie bar all sit at 0 radius. Edges are drawn with 1px lines; inputs are a single bottom hairline, chips a 1px outline. The only round shape in the system is the 44px reveal knob. Icons follow the rule system: 1px-stroke arrows and 1.25px chevrons drawn as inline SVG; the FAQ toggle is a 1px plus that rotates into a cross.

## Components

### Buttons
Quiet, flat and rectangular; a label followed by a hairline arrow that slides 4px on hover.
- **Shape:** square corners (0), 52px tall, 22px side padding, 28px gap between label and arrow; 1px border matching the fill.
- **Primary:** Metaforma Red fill, white label, 15px weight 500. Used once per view for "Projekt anfragen" / send inquiry.
- **Hover / Focus:** fill eases to Ink with Bone text (300ms); focus shows the 2px red outline offset 3px.
- **Compact (nav):** same button at 38px height, 16px padding, 14px text.
- **Inverse (on ink):** Bone fill with Ink text; hover turns Metaforma Red with white text.
- **Disabled / sending:** 55% opacity with a progress cursor.
- **Text link:** 15px weight 500 with a 1px currentColor underline drawn as a background; on hover the underline retracts to the right and the text turns Fired Red (400ms).

### Chips
- **Style:** on the ink panel only — 1px bone outline at 35%, 9px 14px padding, 14px text, square.
- **State:** selected chips fill Bone with Ink text; keyboard focus shows the red outline.

### Cards / Containers
The system has no cards. Content groups open with a hairline (Strong Hairline at the top of services, FAQ, facts, journal index) and divide rows with the default Hairline. Image frames are bare rectangles with a Bone Shadow placeholder fill and slow zoom (scale 1.015–1.03 over 1.6–1.8s) on hover.

### Inputs / Fields
- **Style:** transparent, a single 1px bottom line in bone at 35%, 17px text, 10px vertical padding, no radius; labels sit above in 13px.
- **Focus:** the underline turns Metaforma Red (200ms).
- **Error:** a salmon message line below the form.

### Navigation
A 64px fixed bar: wordmark left (logo rendered in ink), links centred in 14px Graphite turning Ink on hover or when current, DE·EN switch and the compact red button right, all over translucent bone with a bottom hairline. Below 900px, the centre links, language switch and button hide; a "Menu" text button opens a full-screen bone sheet with serif links at clamp(2.6rem, 11vw, 4rem).

### Reveal (signature component)
A before/after image stage. The existing-building photo sits underneath; the visualisation is clipped from the left at the line position. A 1px Metaforma Red vertical line and a 44px red knob with chevrons mark the division. On the hero it sweeps in once from the right (1.6s, eased) when 40% visible, then follows the pointer on desktop and drag on touch; it is a keyboard slider (arrows step 2%, Shift 10%, Home/End). Bone label tags sit 14px from the bottom corners, the "after" tag carrying a 7px red square. Reused on every project page with a real pair; lookbook tiles reuse the idea as a hover crossfade to the before image.

### Process Stage
A sticky 4:3.4 image frame that crossfades (900ms) between four looks as the step list scrolls past; inactive steps dim to 45%. The bone caption tag sits bottom-left.

### Home story (sticky stage)
The home page opens on a pinned film stage: hero film with the headline set over it in bone, then the process scenes. Scroll moves one stop per gesture and settles on the nearest stop; the outward edge always lets the reader leave. The hero foot carries the primary button, a "Skip to services" text link that jumps past the story. Client logos live below the philosophy, never in the hero.

### Process HUD
Inside the process scenes only, captions and data read in the monospace HUD face. Monospace appears nowhere else on the site.

### Project thumbnails
Below the story, a 4-column row (2 on mobile) of bare 4:3 frames with the serif project name and an uppercase location/category label; slow zoom on hover. It is the first proof after the story.

### Growth band
The one dark section: #050505 ground, a photograph covering the right 56% and fading into the ground, the serif title and lead on the left (max 42%), three pillars as hairline rows with roman numerals I–III, and a text link CTA. On mobile the photo sits above the text at 4:3.

### Back to top
A 48px ink circle, bottom right, with a drawn up-arrow. It appears only below the story and glides to the top. Like the reveal knob, it is a functional circle.

### Footer mark
The full Metaforma logo, up to 760px wide, closes the footer above the base row.

## Do's and Don'ts

### Do:
- **Do** keep the page on Bone and let photographs be the only saturated large areas.
- **Do** reserve Metaforma Red for the reveal line, the knob, one primary button, focus and selection; use Fired Red for red text on bone.
- **Do** set every heading in Noto Serif Display at 300 (350 for titles), sentence case, with negative tracking.
- **Do** separate content with 1px hairlines (Hairline for rows, Strong Hairline to open a block) instead of boxes.
- **Do** keep all corners square; the reveal knob and the back-to-top button are the only circles.
- **Do** use the uppercase 12px label for captions, metadata and field names.
- **Do** keep monospace inside the process HUD only.
- **Do** move slowly with the shared ease (cubic-bezier(0.22, 1, 0.36, 1)) and cut directly under reduced motion.
- **Do** use the Reveal component wherever a real before/after pair exists.

### Don't:
- **Don't** add drop shadows, elevation, gradients (outside image scrims) or rounded corners.
- **Don't** use Metaforma Red as a section fill, icon colour or decoration, or as small text on bone.
- **Don't** bold or uppercase the serif.
- **Don't** put an uppercase label above a heading as an eyebrow or kicker.
- **Don't** introduce stat counters or orange-button clichés of the visualisation category. The hero film and the Growth band are the only dark surfaces.
- **Don't** put headlines over photographs, except the hero headline over the opening film (with a scrim) and the Growth title beside its photo.
