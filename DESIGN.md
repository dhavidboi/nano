---
name: NanoWindowsFilm
description: Venta de láminas de control solar Series AK y BK, accesorios de instalación y seguridad vehicular en Guayaquil; todo termina en una cotización por WhatsApp.
colors:
  ink-night: "oklch(0.155 0.028 258)"
  ink-surface: "oklch(0.195 0.032 258)"
  ink-raised: "oklch(0.225 0.036 258)"
  ink-field: "oklch(0.24 0.035 258)"
  hairline: "oklch(0.3 0.035 258)"
  cold-white: "oklch(0.96 0.008 250)"
  fog-text: "oklch(0.76 0.03 255)"
  brand-blue: "oklch(0.56 0.2 262)"
  on-blue: "oklch(0.99 0 0)"
  brand-ink: "oklch(0.77 0.12 255)"
  focus-ring: "oklch(0.7 0.15 258)"
  photo-plate: "oklch(0.94 0.006 255)"
  signal-red: "oklch(0.62 0.2 27)"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 78"
  headline:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 78"
  title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.33
  stat:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.2
    fontFeature: "'tnum' 1"
  body-lead:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.43
rounded:
  sm: "4px"
  base: "6px"
spacing:
  gutter: "20px"
  gutter-md: "32px"
  stack: "24px"
  block: "48px"
  section: "96px"
  section-md: "128px"
  container: "80rem"
components:
  button-primary:
    backgroundColor: "{colors.brand-blue}"
    textColor: "{colors.on-blue}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "0 24px"
    height: "52px"
  button-primary-compact:
    backgroundColor: "{colors.brand-blue}"
    textColor: "{colors.on-blue}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "40px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.cold-white}"
    rounded: "{rounded.sm}"
    padding: "0 24px"
    height: "52px"
  link-action:
    textColor: "{colors.brand-ink}"
    typography: "{typography.body}"
  tint-chip:
    backgroundColor: "{colors.ink-surface}"
    textColor: "{colors.cold-white}"
    rounded: "{rounded.sm}"
    padding: "10px 12px"
  tint-chip-active:
    backgroundColor: "{colors.brand-blue}"
    textColor: "{colors.on-blue}"
  input:
    backgroundColor: "{colors.ink-field}"
    textColor: "{colors.cold-white}"
    rounded: "{rounded.sm}"
    padding: "12px 14px"
  choice-tile:
    backgroundColor: "{colors.ink-field}"
    textColor: "{colors.cold-white}"
    rounded: "{rounded.sm}"
    padding: "12px 14px"
  product-plate:
    backgroundColor: "{colors.photo-plate}"
    rounded: "{rounded.sm}"
---

# Design System: NanoWindowsFilm

## Overview

**Creative North Star: "The Tinted Glass"**

The site looks like the inside of a car with dark film on the windows: a near-black blue ink everywhere, a cold white for text, and one saturated brand blue that appears only where you can act. It is a deliberate category-standard build: car photo, plain headline, quote in one tap, catalog by category. The finish comes from execution (tight condensed headlines, real product photos, thin hairlines, small radii), not from decoration. The quality bar is LLumar-grade film retail: clear tint comparisons and benefits a visitor can read in seconds.

Nothing on the page is ornament. Depth comes from ink steps (night, surface, raised) separated by one-pixel hairlines, never from shadows or glows. Product photography sits on a light plate so the white-background supplier photos read as objects instead of white holes in a dark page. Section rhythm comes from alternating night and surface bands with large vertical padding, not from cards.

Confirmed rejections: generic filler such as icon-card grids, template stat rows, and small labels stacked above headlines. The site sells and does not install, and no visual element may suggest an installation service.

**Key Characteristics:**
- Dark blue ink ground with tonal steps instead of elevation.
- One brand blue, reserved for actions and active states.
- Archivo at a narrowed width axis, heavy, for every headline.
- Real product photos on a light plate, cropped per image.
- Hairline borders and small 4px corners throughout.
- WhatsApp quote as the single primary action, present at every scroll position.

## Colors

A cold, nearly monochrome blue-black palette with one saturated blue and its lightened reading tint.

### Primary
- **Brand Blue** (oklch(0.56 0.2 262), about #2c6be7): fills primary buttons, the selected tint chip, the active comparator badge, selected radio and checkbox tiles (at 15% fill with a full-strength border), and text selection. Hover drops it to 90% opacity.
- **Brand Ink** (oklch(0.77 0.12 255), about #7fb7ff): the brand blue lightened for legibility on the dark ground. Text links and inline arrows, the "Windows" in the wordmark, and hover borders on unselected chips and tiles (at 50 to 60% opacity).

### Neutral
- **Ink Night** (oklch(0.155 0.028 258), about #050c18): page background, the hero overlay gradients, the fixed header once scrolled (95% with blur), the mobile quote bar, and the form panel inside a surface band. The meta theme color is #0b1222.
- **Ink Surface** (oklch(0.195 0.032 258), about #0c1523): alternating section bands, footer, table header, comparator caption, unselected tint chips.
- **Ink Raised** (oklch(0.225 0.036 258)): hover fill for icon buttons (the mobile menu toggle).
- **Ink Field** (oklch(0.24 0.035 258)): form inputs and choice tiles.
- **Hairline** (oklch(0.3 0.035 258), about #232e3f): every border and divider; also the scrollbar thumb.
- **Cold White** (oklch(0.96 0.008 250)): headlines, body emphasis, the comparator divider line (at 80%).
- **Fog Text** (oklch(0.76 0.03 255)): supporting paragraphs, captions, inactive nav, labels and step numerals.
- **Photo Plate** (oklch(0.94 0.006 255)): the light backing behind every product photo.
- **Focus Ring** (oklch(0.7 0.15 258)): the 2px focus outline and focused input border.
- **Signal Red** (oklch(0.62 0.2 27)): reserved for destructive and error states; no shipped surface uses it yet.

### Named Rules
**The Blue Is a Button Rule.** Brand Blue fills only things you can press or that show a current selection. If an element is blue-filled and clicking it does nothing, it is wrong. Decoration, section backgrounds and headline words never take Brand Blue; reading text that needs the brand hue uses Brand Ink.

**The Ink Steps Rule.** Layers separate by stepping lightness (night to surface to field), with a hairline at the seam. There is no third accent color and no gradient fill except the photo-darkening overlays.

## Typography

**Display Font:** Archivo (variable, width axis loaded), fallback ui-sans-serif, system-ui, sans-serif.
**Body Font:** Archivo, same stack. One family carries the whole site; the width axis creates the contrast.

Headlines use the `.display` style: width 78%, weight 800, line height 0.98, tracking -0.02em, balanced wrapping. Body numbers are tabular site-wide (`font-variant-numeric: tabular-nums` on body), so specification values in the comparator and table align.

### Hierarchy
- **Display** (800, condensed 78%, 2.6rem mobile, 3.75rem at 640px, 4.5rem at 1024px, line height 0.98): the H1 only, on the home hero and category heroes (category heroes stop at 3.75rem).
- **Headline** (800, condensed 78%, 2.25rem, 3rem at 768px): every section H2. Step numerals in "Cómo pedir" use the same style at 2.25rem in Fog Text.
- **Title** (700, normal width, 1.25 to 1.5rem): H3s, the comparator result heading, product names in grids (1.25rem), cross-link heading.
- **Stat** (700, 1.875rem, tabular): specification values in the tint comparator.
- **Body Lead** (400, 1.125rem, 1.625 line height, Fog Text, about 36 to 42rem measure): the paragraph under each headline; 1.25rem in the home hero from 768px.
- **Body** (400, 1rem, 1.625): lists, FAQ answers (68ch max), product descriptions.
- **Label** (600, 0.875rem): form legends and labels, chip captions, footer column heads, and term labels in definition lists (those at 400 in Fog Text).

### Named Rules
**The Narrow Headline Rule.** Only H1 and H2 (plus the step numerals) are condensed. Titles, body and labels stay at normal width so the condensed voice stays a headline signal, not a texture.

## Layout

- **Container:** max width 80rem, centered, side gutters 20px, 32px from 768px.
- **Section rhythm:** open sections pad 96px top and bottom, 128px from 768px; surface bands pad 96px and 112px; the "Cómo pedir" band 80px and 96px; cross-link band 64px.
- **Headline block:** headline to lead paragraph 20 to 24px; headline block to content 48px.
- **Grids:** two-column splits with asymmetric fractions (1fr / 1.1fr to 1.6fr) and 80px gaps at 1024px; product grids 2 columns at 640px, 3 or 4 at 1024px with 24px column and 40 to 48px row gaps; the category strip and steps go 3 across at 768px.
- **Breakpoints:** Tailwind defaults (640, 768, 1024px). The header nav collapses to a menu below 1024px; the hero primary button and header button give way to the fixed mobile quote bar below 640px.
- **Fixed chrome:** header 64px, 72px from 768px; anchors offset by 5.5rem. Footer pads 112px at the bottom on mobile to clear the quote bar.
- **First viewport:** full-height (100svh) hero photo with the headline column at max 42rem on the left and the category strip pinned to the bottom of the viewport.

## Elevation & Depth

Flat. No box shadows anywhere. Depth comes from three sources only: ink lightness steps, one-pixel Hairline borders, and darkening gradients over photography (left-to-right at 768px and up, top-to-bottom on mobile, both fading into Ink Night). Two translucent layers use backdrop blur: the scrolled header and the mobile quote bar (Ink Night at 95%), and the category strip cells (Ink Night at 90%) over the hero photo.

### Named Rules
**The Hairline, Not Shadow Rule.** Separation is a 1px Hairline or a tonal step. If a surface needs a shadow to be seen, the ink step is wrong.

## Shapes

Small, consistent corners: 4px on buttons, chips, inputs, tiles, panels, photo plates, tables and the comparator frame (the compiled `rounded-md` and `rounded` both resolve to 4px; the `--radius` base is 6px). The category strip is one bordered 4px panel divided by 1px Hairline gaps rather than separate cards. Product photos clip inside their plate with `overflow: hidden`.

**Imagery.** Only real photographs: the finished-car photo for the hero and the comparator, and the supplier product photos for products and categories. Product photos sit on Photo Plate in square frames (4:3 in category heroes, 64px squares in the category strip) and carry a per-image crop stored with the product in `lib/catalog.ts` (`origin-top-left scale-[1.1]` for most, `scale-[1.3]` where the source has more margin; the strip's car thumbnail zooms into the window at `origin-[72%_48%] scale-[2.6]`). A new product photo gets its own crop entry, never a global rule.

## Components

### Buttons
Solid, compact, confident.
- **Primary (WhatsApp quote):** Brand Blue fill, On Blue text, 600 weight, 4px corners, WhatsApp mark leading at 20px with a 10px gap. Sizes: 52px tall with 24px padding (hero), 48px (category hero, comparator, form submit, mobile bar at full width), 40px with 16px padding and 14px text (header). Hover and active: Brand Blue at 90%. Focus: 2px Focus Ring outline, 3px offset.
- **Outline (secondary):** transparent, 1px Cold White border at 30%, Cold White text, 52px. Hover fills Cold White at 10%. One per hero at most.
- **Icon button:** 40px square, 4px corners, Cold White icon, hover Ink Raised.

### Text links
Brand Ink, 600 weight, trailing 16px arrow; hover underlines (offset 0.2em). Product-card names underline on group hover. Footer and breadcrumb links are Fog Text and turn Cold White on hover.

### Tint chips (signature)
Three-across grid per series inside the tint comparator. Unselected: Ink Surface, Hairline border, code in 700 Cold White over a 12px Fog Text light value; hover border Brand Ink at 60%. Selected (`aria-pressed`): Brand Blue fill and border, On Blue text.

### Tint comparator (signature)
Split photo: left half untouched, right half shaded by a #060a12 layer whose opacity follows the film's visible light (`1 - (vlt/100)^0.42`, 500ms ease-out), a 2px Cold White center line, a Night badge "Sin lámina" left and a Brand Blue badge naming the film right. Beside it the chips, then a polite live region with the film title, four stat values and a quote button prefilled with the film code.

### Category strip
One bordered panel, three cells, each a 64px photo plate, a 600 title over a Fog Text line, and a Brand Ink arrow that moves 4px right on hover; cell hover steps to Ink Surface.

### Product card
No card chrome: square Photo Plate image, 1.25rem title, description, and a Brand Ink "Cotizar este producto" link with the WhatsApp mark. On the home page the whole card is the link.

### Inputs and choice tiles
Inputs: Ink Field, Hairline border, 4px, 12px by 14px padding, 16px text, Fog Text placeholder at 80%. Focus: Focus Ring border plus a 2px Focus Ring halo at 40%. Radio and checkbox tiles share the input shape; hover border Brand Ink at 50%; checked becomes Brand Blue border with Brand Blue at 15% fill, and the native control takes the brand accent.

### Navigation
Fixed header: transparent over the hero with a top darkening gradient, then Ink Night at 95% with blur and a Hairline bottom border after 8px of scroll (300ms color transition). Text wordmark left ("Nano" and "Film" Cold White, "Windows" Brand Ink, 700, tight tracking), nav links in Fog Text at 15px turning Cold White when hovered or current, compact primary button right. Below 1024px a menu toggle opens a full-width list divided by Hairlines.

### Mobile quote bar
Below 640px a fixed bottom bar (Ink Night at 95%, blur, Hairline top, safe-area padding) holds a full-width 48px primary button.

### FAQ accordion
Single-open accordion, Hairline rules between items, 1.125rem 600 questions, 16px Fog Text answers at 68ch, a Fog Text chevron that rotates.

### Spec table
Bordered 4px wrapper that scrolls horizontally, Ink Surface header in Fog Text 14px, row heads bold with a Fog Text summary, values right-aligned and tabular, row hover Ink Surface at 60%.

## Do's and Don'ts

### Do:
- **Do** reserve Brand Blue (oklch(0.56 0.2 262)) for buttons, selected states and the active comparator badge; use Brand Ink (oklch(0.77 0.12 255)) for links and arrows.
- **Do** set every H1 and H2 with the `.display` style (Archivo, width 78%, weight 800, line height 0.98, tracking -0.02em).
- **Do** separate layers with ink steps and 1px Hairline (oklch(0.3 0.035 258)) borders.
- **Do** put every product photo on Photo Plate (oklch(0.94 0.006 255)) with its own crop in `lib/catalog.ts`.
- **Do** keep the WhatsApp quote reachable at every scroll position: the header button at 640px and up, the fixed bar below.
- **Do** keep corners at 4px on all interactive and framed elements.
- **Do** keep the wordmark as text with "Windows" in Brand Ink.

### Don't:
- **Don't** fill decorative or non-interactive elements with Brand Blue.
- **Don't** add box shadows, glows or colored gradients; the only gradients darken photos into Ink Night.
- **Don't** build icon-card grids, template stat rows or small labels above headlines.
- **Don't** use stock or generated imagery; only real product and vehicle photos.
- **Don't** condense titles, body or labels; the narrow width axis belongs to H1, H2 and step numerals.
- **Don't** show any visual that implies the business installs film (no service badges, no "installer" iconography).

## Motion

Light and quick: links and buttons get used dozens of times per visit, so each response is fast and barely there. Utilities in `app/globals.css`, one curve `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`:

- `.press`: pressable controls. Color/border 150ms `ease`; on `:active`, `scale(0.97)` over 160ms `--ease-out`.
- `.link`: text links. A 1.5px `currentColor` underline draws left to right (`scaleX`, 220ms `--ease-out`) on hover or keyboard focus, and retracts toward the right.
- `.nudge`: arrows beside a link move 3px forward (200ms `--ease-out`) when their link or `.group` is hovered.
- `.lift`: product and category photos scale to 1.03 inside their frame (300ms `--ease-out`) when the card's `.group` is hovered. It wraps the image, so each photo's watermark crop stays intact.
- Tint comparator: the shade fades between films in 300ms `--ease-out`.

Every hover movement is gated by `(hover: hover) and (pointer: fine)`. Under `prefers-reduced-motion` the scale and translate effects are dropped, and the underline fades in instead of being drawn.
