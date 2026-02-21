# New Home Page Sections Design

## Overview

Add two new sections to the DOMEX home page:
1. **Why Work With Us** - stats + feature cards showcasing company strengths
2. **Service Area Map** - SVG map of Poland highlighting western operating region

Both sections are inserted between Featured Installations and Call to Action.

## Final Page Order

1. Hero
2. Product Categories
3. Featured Installations
4. **Why Work With Us (NEW)**
5. **Service Area Map (NEW)**
6. Call to Action / Contact
7. Partners Bar

---

## Section 1: Why Work With Us (Dlaczego My?)

### Layout
- Section heading + subtitle at top
- Row of 3 animated stat counters
- Row of 3 feature cards with icons

### Stats Row
| Number | Label (PL) | Label (EN) |
|--------|-----------|-----------|
| 500+ | Zrealizowanych montazy | Completed Installations |
| 15+ | Lat doswiadczenia | Years of Experience |
| 100% | Zadowolenia klientow | Customer Satisfaction |

- Large bold numbers in accent gold (#B8860B)
- Labels below in text-secondary gray
- Animated count-up triggered on scroll into viewport

### Feature Cards (3 cards)
Each card has: icon, title, 2-3 line description.

1. **Experience & Expertise** - Icon: award/trophy. Professional team with years in the industry.
2. **Quality & Brands** - Icon: shield/checkmark. Premium certified door brands, quality guarantee.
3. **Full Service** - Icon: tools/wrench. Measurement, delivery, installation, after-sales support.

### Styling
- White/off-white background (bg-background)
- AnimatedSection wrapper with staggered delays
- Cards: white bg, subtle shadow on hover, rounded corners
- Responsive: 1 col mobile, 3 cols desktop

---

## Section 2: Service Area Map (Nasz Zasieg)

### Layout
- Two-column on desktop (map left 60%, info right 40%)
- Stacked on mobile (map on top, info below)

### SVG Map (left column)
- Custom SVG outline of Poland
- Western voivodeships highlighted with subtle accent fill
- City markers as dots with labels:
  - Ligota Mala (home base) - larger marker, distinct style, pulse animation
  - Wroclaw
  - Opole
  - Katowice
  - Czestochowa
  - Legnica
  - Walbrzych

### Info Panel (right column)
- Section heading: "Nasz Zasieg" / "Our Service Area"
- Description paragraph about regional coverage
- Bullet list of served cities/regions
- CTA button to contact page

### Styling
- Light gray background (bg-muted or similar) for visual separation
- Map SVG styled with gold accent for active regions
- AnimatedSection wrapper
- Pulse animation on home base marker (CSS keyframes)

---

## Technical Details

### New Files
- `src/components/home/why-work-with-us.tsx` - Why Work With Us section
- `src/components/home/service-area-map.tsx` - Service Area Map section
- `src/components/home/poland-map-svg.tsx` - Poland SVG map component

### Modified Files
- `src/app/[locale]/page.tsx` - Add new sections to home page
- `src/messages/pl.json` - Polish translations for new sections
- `src/messages/en.json` - English translations for new sections

### Dependencies
- No new packages needed
- Uses existing: Framer Motion, Tailwind, next-intl, AnimatedSection

### i18n
All text content must be translated in both pl.json and en.json using next-intl useTranslations hook with appropriate namespaces.
