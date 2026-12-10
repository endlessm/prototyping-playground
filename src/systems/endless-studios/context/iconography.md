---
title: Iconography
description: The locked Tactile Claymorphism spec for Endless Studios 3D icons, subdomain badges and spot illustrations, version 1.0. Palette, master prompt, the 13 subdomain metaphors, export sizes, hero parallax planes and the 7-gate QA check.
---

Use this spec whenever generating, auditing, or commissioning 3D icons, subdomain badges, or spot illustrations for **Endless Studios**. Every asset in this system matches the **Golden Reference (`VAR 03 · Chunky Studio Swatch`)** in materiality, lighting, proportions, and palette.

## Generation Settings

| Setting | Value |
|---|---|
| Golden reference | `VAR 03 · Chunky Studio Swatch (Aesthetics & Visual Design)`, [Figma node `6125:8970`](https://www.figma.com/design/8fnOCPzS2XD3gBM2jQG1Ux/Home?node-id=6125-8970) |
| Recommended model | `gemini-3.1-flash-image` |
| Canvas | `1024 × 1024` |
| Background | `#FFFFFF` |
| Subject fill ratio | `72%–78%` |
| UI readability gate | `46px` |

---

## Execution Workflow

Follow these steps in order for every icon or illustration:

1. **Select the metaphor.** Choose a single, contemporary industrial-design object (2–5 solid modules) that reads unmistakably at `46px`. Prefer modern studio artifacts (e.g., color swatch deck, studio monitor, modular D-pad, timeline board) over literal cartoon clichés.
2. **Assign colors using the 50 / 30 / 20 rule.**
   - **45–55%** dominant domain pigment from the palette table below.
   - **25–35%** structural neutral (`Alabaster Bone #EFE8DF` + `Warm Sand Cream #E9DEC8`) to anchor the piece to the family.
   - **15–20%** 1–2 harmonious accent pigments. Keep total pigments at **3–4 max** (including neutrals).
3. **Include the signature tactile motif.** Place one smooth **ball-stylus concave dimple** (`#E9DEC8` or recessed cavity) on a pivot, button, hub, lens, or seal.
4. **Assemble the prompt from the Master Prompt Template.** Keep the Material, Camera & Lighting, and Guardrail blocks verbatim; replace only the bracketed object fields. When the generation tool supports image-to-image style reference, attach `VAR 03` (`figma: 6125:8970`).
5. **Run the 7-Gate QA Check.** Inspect the output at full resolution (`1024px`) and downscaled (`76px` Hero and `46px` UI). **Completion criterion:** the asset passes every gate below; regenerate any asset that fails a gate rather than shipping a near-miss.

---

## Visual DNA (Single Source of Truth)

### 1. Materiality ("80% Sculptural Precision / 20% Handcrafted Warmth")

- **Surface:** Matte-waxy studio polymer clay (between matte Sculpey and finely sanded bisque ceramic). Roughness sits high (`0.72–0.82`) so light rolls broadly across rounded shoulders with zero pinpoint specular shine.
- **Micro-texture:** Fine velvety clay grain plus subtle hand-smoothed surface undulations — physically warm and touchable while preserving clean, intentional outer contours.
- **Assembly:** Thick, plump modules pressed **snug-fit** flush against each other so every contact joint forms a deep, velvety Ambient Occlusion crevice.

### 2. Geometry & Framing

- **Chunky cushion volume:** Generous rounded bevels on every edge (fillet radius `18%–24%` of part thickness). Every structural feature remains thick enough to hold weight at `46px`.
- **Single cohesive silhouette:** All 2–5 modules touch physically; zero detached floating sparks, wires, or confetti.
- **Framing (`1024 × 1024`):** Center the object occupying **72%–78%** of the frame width/height, leaving **11%–14%** pure white margin on all four sides so shadows remain unclipped.

### 3. Camera & Lighting Rig

- **Camera:** Nearly frontal, gently elevated (`10°–15°`) **tabletop telephoto** view with minimal perspective distortion so icons align cleanly in UI grids.
- **Key light:** Large diffused Scandinavian studio **10-o'clock softbox** (upper-left) producing smooth shoulder gradients with zero blown highlights.
- **Fill & AO:** Soft warm bounce fill from the right; deep velvety occlusion inside seams and concave dimples; vibrant color-tinted shadows rather than muddy black.
- **Contact shadow:** Tight, soft grounded shadow directly beneath the resting base, fading completely into pure `#FFFFFF` within `~6%` of the frame bottom.
- **Backdrop:** Pure flat solid `#FFFFFF` (no horizon line, table edge, or backdrop gradient) for clean alpha cut-out.

### 4. Official Clay Pigment Palette

| Role / Domain | Pigment | Midtone | Shoulder Light | Crevice Shadow |
|---|---|---|---|---|
| Structural Base (Anchor) | Alabaster Bone | `#EFE8DF` | `#FAF6F0` | `#D4C9BC` |
| Pivot / Button / Dimple | Warm Sand Cream | `#E9DEC8` | `#F6EEDC` | `#C8B99D` |
| Art (Domain) | Deep Iris Violet | `#5C49AE` | `#7A67CC` | `#3F2F85` |
| Engineering (Domain) | Terracotta Coral-Orange | `#EB633A` | `#FA855E` | `#C14420` |
| Game Design (Domain) | Sky Cobalt | `#6CA5E8` | `#91BFF4` | `#477EC0` |
| Game Design / Accent | Sage Emerald | `#6EA68E` | `#8FC3AC` | `#4A7E68` |
| Go to Market (Domain) | Forest Emerald | `#3E946C` | `#5EB38A` | `#266B4B` |
| Warm Accent | Warm Marigold | `#E8B243` | `#F6CC6B` | `#BF8A21` |
| Management & Production | Dusky Rose-Crimson | `#D64B62` | `#ED7286` | `#A52C42` |
| Dark Accent (Hardware/Lens) | Soft Slate Charcoal | `#475264` | `#647185` | `#2D3544` |

---

## Master Prompt Template

Keep every non-bracketed paragraph verbatim when generating assets:

```text
A refined tactile 3D claymorphism UI icon of [OBJECT DESCRIPTION & METAPHOR] representing [CONCEPT / SUBDOMAIN], centered with generous whitespace on a pure solid flat white #FFFFFF background.

FORM & COMPOSITION:
Composed of [2-5] thick, plump, cushiony matte polymer-clay modules assembled snugly together in a bold, compact, single silhouette: [DESCRIBE EACH MODULE + EXACT HEX COLORS FROM PALETTE], anchored by warm off-white alabaster clay (#EFE8DF) structural elements and featuring a smooth warm sand-cream clay (#E9DEC8) circular accent with a subtle soft concave dimple pressed in its center.

MATERIAL & TEXTURE:
Finely crafted matte-waxy studio polymer clay texture (between matte Sculpey and finely sanded bisque ceramic) with subtle velvety micro-grain, softly pillowed rounded bevels, and gentle organic hand-smoothed surface warmth (~20% organic tactility, ~80% clean architectural geometry). Physically warm and touchable yet neatly sculpted and stylized.

CAMERA & LIGHTING:
Nearly frontal slightly elevated tabletop view (10-15 degrees) with a clean long-lens product-photography feel and minimal perspective distortion. Soft diffused Scandinavian studio key light from upper-left (10-11 o'clock), rich deep velvety ambient occlusion tucked inside every seam where clay pieces press together, and a tight, soft grounded contact shadow directly beneath the resting base fading cleanly to pure white.

GUARDRAILS:
Bold iconic readability at 46px. Smooth matte clay shoulders with zero glossy plastic reflections and zero cartoon white specular dots; clean sculpted edges with zero messy lumps, fingerprints, thin fragile wires, floating detached debris, text, or horizon line — pure flat solid #FFFFFF white background.
```

---

## Subdomain Catalog (All 13 Platform Subdomains)

Use these locked object metaphors and color allocations when generating the full subdomain set:

| # | Domain | Subdomain | Sculptural Object | Color Allocation | Status |
|---|---|---|---|---|---|
| 01 | Art | Aesthetics & Visual Design | Chunky 4-blade Pantone color swatch fan with concave cream pivot | `#5C49AE`, `#6CA5E8`, `#EB633A`, `#6EA68E` + `#EFE8DF` / `#E9DEC8` | **Locked (`VAR 03`, `6125:8970`)** |
| 02 | Art | Animation & Effects | 3 overlapping graduated motion-arc discs leading to a plump crest orb (onion-skinning) | `#5C49AE` crest orb, `#6CA5E8` + `#EB633A` arc discs, `#EFE8DF` / `#E9DEC8` dimpled base | Ready |
| 03 | Art | Music & Sound | Compact upright studio monitor speaker with deep concave woofer cone & top dial | `#EFE8DF` cabinet, `#5C49AE` bezel, `#E9DEC8` concave cone, `#EB633A` dust cap, `#6CA5E8` dial | Ready |
| 04 | Engineering | Gameplay & Systems Programming | Chunky 6-tooth gear nestled tightly into an L-shaped modular logic block | `#EB633A` main gear, `#EFE8DF` logic block, `#475264` mini gear, `#6CA5E8` plug, `#E9DEC8` dimpled axle | Ready |
| 05 | Engineering | Optimization & Performance | Semicircular performance gauge housing with segmented arc + chunky raised bolt | `#EFE8DF` housing, `#EB633A` bolt, `#6EA68E` + `#E8B243` arc segments, `#E9DEC8` dimpled pivot | Ready |
| 06 | Game Design | Core Gameplay & Mechanics | Minimalist tactile gamepad tile with rounded plus D-pad & 2 concave buttons | `#6EA68E` body, `#EFE8DF` D-pad, `#E8B243` + `#EB633A` dimpled action buttons | Ready |
| 07 | Game Design | Game Feel & UX | Sculpted plump heart nestled inside a recessed circular tactile cushion cradle | `#6CA5E8` cushion, `#EFE8DF` recessed dish, `#D64B62` heart, `#E9DEC8` dimpled touch-dot | Ready |
| 08 | Game Design | Narrative & Storytelling | Chunky open story folio with thick curved page blocks, folded bookmark & spine seal | `#6EA68E` cover, `#EFE8DF` pages, `#EB633A` bookmark ribbon, `#E9DEC8` dimpled wax seal | Ready |
| 09 | Game Design | Progression & Motivation | 3 flush ascending stepped columns on a foundation slab crowned with a crest orb | `#EFE8DF` slab, `#6EA68E` / `#6CA5E8` / `#E8B243` steps, `#EB633A` crest sphere in concave seat | Ready |
| 10 | Go to Market | Marketing | Chunky tapered studio megaphone with alabaster handle & nestled sound-wave arch | `#3E946C` cone, `#EFE8DF` rim & handle, `#E9DEC8` dimpled side pivot, `#E8B243` wave arch | Ready |
| 11 | Go to Market | Publishing & Distribution | Smooth clay globe hugged tightly by a thick tilted equatorial ring & 3 seated node pins | `#3E946C` globe, `#EFE8DF` orbit ring, `#6CA5E8` / `#E8B243` / `#EB633A` seated pins | Ready |
| 12 | Management & Production | Quality Assurance & Playtesting | Cushioned outer verification frame cradling an alabaster pillow tile + raised checkmark | `#D64B62` frame, `#EFE8DF` pillow, `#3E946C` raised checkmark, `#E9DEC8` dimpled seal | Ready |
| 13 | Management & Production | Project & Workflow Management | Vertical modular roadmap board with 3 staggered horizontal pill bars & milestone pin | `#EFE8DF` board, `#D64B62` / `#E8B243` / `#6CA5E8` bars, `#E9DEC8` dimpled milestone button | Ready |

---

## Figma, Export & Hero Parallax Integration

### Figma Library & Web Delivery
- **Component Set:** `Subdomains / Clay Icons` with properties `Domain`, `Subdomain`, and `Size` (`xs=32`, `sm=48`, `md=80`, `lg=198`).
- **Master Asset:** `1024 × 1024` PNG, alpha-cut to transparent background after QA approval so icons float cleanly over open-page hero gradients and hairlines.
- **Web Asset:** Export as `256 × 256` WebP (`@2x`, quality `88–92%`, target `< 35 KB` per icon).

### Open-Page Hero Parallax Planes
When composing clay icons in open-page heroes (showing 6 curated icons per animated wave):

| Plane | Desktop Size | Layer Blur | Opacity | Drop Shadow |
|---|---|---|---|---|
| Foreground (In Focus) | `96–108 px` | `0 px` | `100%` | `y: 16, blur: 28, #0D1428 @ 14%` |
| Midground (Crisp) | `68–76 px` | `0 px` | `90%` | `y: 10, blur: 20, #0D1428 @ 10%` |
| Background (Out of Focus) | `48–56 px` | `4–5 px` | `48–55%` | None |

---

## 7-Gate QA Checklist

Every generated asset must pass all 7 gates before acceptance:

1. **46 px Readability:** Silhouette communicates the subdomain immediately at `46 × 46 px`.
2. **Alabaster Anchor Present:** Incorporates `#EFE8DF` / `#E9DEC8` structural clay tying it to `VAR 03`.
3. **Matte-Waxy Finish:** Broad, velvety highlight shoulders with zero plastic glare or cartoon white dots.
4. **80/20 Organic Balance:** Subtle hand-smoothed clay warmth with clean contours and zero lumpy mess or fingerprints.
5. **10-o'clock Lighting Consistency:** Top-left key light, rich crevice AO, tight grounded shadow directly beneath.
6. **Snug-Fit Cohesion:** All 2–5 modules press physically together with zero detached floating parts.
7. **Pure `#FFFFFF` Isolation:** Uniform flat white backdrop with generous margin and zero horizon line.
