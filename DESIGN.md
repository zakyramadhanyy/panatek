# DESIGN.md — Premium Industrial Corporate

## 1. Identity

**Product:** Company profile website for a company supplying welding machines, welding equipment, industrial tools, and related technical products.

**Visual identity:** Premium Industrial Corporate.

The website should communicate engineering confidence, product reliability, technical expertise, and long-term business credibility. It should feel like an established industrial supplier with a modern international presence — not a generic hardware store, marketplace, or welding-service portfolio.

### Brand character
- **Engineered:** precise, dependable, and technically credible.
- **Industrial:** grounded in real machinery, workshops, materials, and industrial environments.
- **Confident:** strong visual presence without shouting.
- **Refined:** restrained details, considered spacing, and a premium editorial finish.
- **Approachable:** clear information and straightforward communication for business buyers.

### Visual principles
- Use authentic, high-quality photography of welding machines, equipment details, industrial environments, and people using products safely.
- Prefer cinematic lighting, rich shadows, natural material textures, and controlled contrast.
- Balance dark industrial imagery with calm, light content surfaces.
- Let product photography and typography carry the visual identity. Avoid unnecessary gradients, glow effects, and decorative tech patterns.
- Keep the overall impression corporate and product-focused, not construction-company or welding-service focused.

---

## 2. Palette

Use a restrained industrial palette. Dark tones establish authority; warm neutrals provide breathing room; a controlled yellow accent creates recognition and guides interaction.

| Token | Color | Usage |
|---|---|---|
| `Ink / Charcoal` | `#171A18` | Main dark surfaces, footer, dark image overlays, strong text on light backgrounds |
| `Deep Olive` | `#25291F` | Secondary dark surfaces and subtle industrial atmosphere |
| `Warm White` | `#F7F6F2` | Main page background and large content surfaces |
| `Pure White` | `#FFFFFF` | Cards, product information surfaces, and high-clarity content areas |
| `Steel Gray` | `#858982` | Secondary text, captions, metadata, and subtle UI details |
| `Line Gray` | `#E4E3DD` | Dividers, card borders, and quiet separators |
| `Signal Yellow` | `#E5D51B` | Primary CTA, active states, small highlights, and important interaction cues |
| `Muted Brass` | `#A99A55` | Optional restrained accent for premium industrial details; use sparingly |

### Color rules
- Keep most content surfaces warm white or white. Avoid making every section dark.
- Use charcoal for strong contrast and visual anchors, especially where photography is prominent.
- Yellow is an accent, not a background color for large areas. Reserve it for important actions and selected highlights.
- Do not use yellow for long paragraphs or large blocks of text.
- Use steel gray for supporting information, but maintain accessible contrast.
- Avoid introducing multiple competing accent colors.
- Photography may contain warmer sparks, metal, workshop lighting, and natural industrial colors; do not force images into the UI palette.

---

## 3. Typography

**Font family:** Manrope

Use one font family throughout the website. Build hierarchy through size, weight, and spacing rather than mixing typefaces.

### Type behavior
- Headlines: clear, confident, and compact. Use medium to semibold weights; avoid overly futuristic or condensed display styles.
- Body text: regular weight with comfortable line height for technical descriptions and company information.
- Labels and metadata: medium weight, modest size, and clear contrast.
- Product names and specifications: prioritize legibility and scanability.
- Large numbers: use normal or medium weight, not extra-bold. Numbers should feel precise and editorial rather than promotional.

### Suggested scale
| Role | Suggested size | Weight |
|---|---:|---:|
| Display headline | 56–72 px | 500–600 |
| Section heading | 36–48 px | 500–600 |
| Subheading | 22–28 px | 500–600 |
| Card / product title | 18–22 px | 600 |
| Body | 15–17 px | 400 |
| Supporting text | 13–14 px | 400 |
| Eyebrow / label | 10–12 px | 500–600 |
| Large metric | 48–64 px | 400–500 |

Use responsive scaling on smaller screens. Avoid excessive uppercase text; reserve it for short labels or navigation metadata.

---

## 4. Components

### Cards
- Use clean rectangular forms with subtle corner radii, generally 4–8 px.
- Prefer square or lightly rounded geometry over pill-shaped containers.
- Use white or warm-white surfaces with restrained borders.
- Avoid heavy shadows. If elevation is needed, keep it soft and low contrast.
- Product cards should make product imagery, product name, and key information easy to scan.
- Use image crops that show the machine clearly. Avoid decorative image treatments that obscure product details.
- Not every content block needs to be inside a card. Use open layouts and dividers to preserve an editorial feel.

### Buttons
- Primary button: signal-yellow fill with dark text; compact, confident, and clearly actionable.
- Secondary button: transparent or light surface with a dark border and dark text.
- Dark-surface button: white or transparent treatment with sufficient contrast.
- Use restrained corner radii (2–4 px) and medium-weight labels.
- Button copy should be direct and action-oriented, such as “Lihat Produk”, “Minta Penawaran”, or “Hubungi Tim”.
- Avoid oversized pill buttons, glossy effects, and exaggerated hover animations.

### Navigation and links
- Keep navigation minimal and highly legible.
- Use clear active and hover states; a small yellow indicator is sufficient.
- Prioritize product categories, company information, support, and contact paths.
- Keep dropdowns structured and easy to scan rather than overly decorative.

### Product information
- Present technical specifications in aligned rows or compact data groups.
- Use consistent labels and units.
- Give model names and important specifications clear hierarchy.
- Separate essential product facts from supporting descriptions.
- Do not invent technical specifications or certification claims in real content.

### Metrics and data visuals
- Use metrics only when they support company credibility, such as years of experience, product range, distribution coverage, or customer reach — and only when verified.
- Large numbers should use normal or medium weight.
- Use simple horizontal meters, thin progress indicators, or restrained line/bar visuals when a comparison genuinely helps.
- Keep chart grids and axes subtle. Avoid dashboard-like chart decoration on a corporate website.
- Never fabricate company statistics, product performance, certifications, or customer counts. Placeholder content must be clearly marked as sample data.

### Dividers and icons
- Use thin, low-contrast dividers to organize information.
- Use simple line icons with consistent stroke weight.
- Icons should clarify categories or actions, not act as decoration.
- Avoid excessive outline icon grids and generic technology illustrations.

### Photography and media
- Prefer real product and industrial photography over generic stock illustrations.
- Use strong compositions, natural workshop environments, close-up details, and authentic usage scenes.
- Apply dark overlays only when text needs contrast over photography.
- Keep image treatments consistent: controlled contrast, realistic color, and no excessive saturation.
- Product images should remain accurate and visually unobstructed.

---

## 5. Density

**Density: Moderate, with deliberate breathing room.**

The interface should feel information-rich enough for B2B buyers while remaining calm and premium.

- Use generous spacing around major content groups.
- Keep paragraphs concise and break technical information into scannable chunks.
- Avoid excessive empty space that makes the company feel vague or content-poor.
- Avoid cramming too many product cards, badges, or specifications into one viewport.
- Use clear hierarchy so visitors can quickly understand what the company sells, who it serves, and how to request information.
- Allow product and technical information to be denser than brand-story content, while keeping alignment and spacing consistent.
- Maintain consistent section spacing and a clear content width across desktop and mobile.

---

## 6. Dials

| Dial | Value | Direction |
|---|---:|---|
| **ENERGY** | **2 / 3** | Confident and purposeful. Strong imagery and contrast create presence, but the interface should not feel aggressive or overly loud. |
| **RHYTHM** | **2 / 3** | Balanced alternation between dark and light surfaces, large imagery and compact information, and open content and structured product details. |
| **MOTION** | **1 / 3** | Minimal and functional. Use subtle fades, restrained hover feedback, and small transitions. Motion must never distract from product information or navigation. |

---

## 7. Do / Don't

### Do
- Build a recognizable industrial identity through photography, typography, contrast, and material-inspired colors.
- Make product categories and technical information easy to discover.
- Use real machines, accessories, and industrial environments as the main visual assets.
- Keep the design consistent across desktop and mobile.
- Use yellow selectively to guide attention toward meaningful actions.
- Make contact and quotation actions easy to find.

### Don't
- Do not copy the reference screenshots' section order, layout, or exact compositions.
- Do not make the website look like a welding contractor or metal fabrication service if the company primarily sells equipment.
- Do not turn the company profile into a marketplace-style product grid.
- Do not overuse dark backgrounds, yellow blocks, gradients, glass effects, or large rounded cards.
- Do not use random industrial imagery that does not relate to the products or business.
- Do not invent product specifications, customer logos, certifications, statistics, or business claims.
- Do not use heavy animation or dashboard-style charts without a clear informational purpose.

---

## 8. Implementation Reminder

Treat this document as the visual direction, not a fixed page template. Choose the information architecture and section layout based on the actual company, its product range, and its customers. The final website should feel cohesive, credible, and distinctly industrial while remaining easy to navigate.
