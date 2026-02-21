# New Home Page Sections Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Add a "Why Work With Us" stats+features section and a "Service Area Map" SVG section to the DOMEX home page, placed between Featured Installations and Contact.

**Architecture:** Two new client components in `src/components/home/`, integrated into the existing home page. Both use the existing AnimatedSection wrapper, Framer Motion for animations, and next-intl for i18n. The map is a pure SVG component with no external dependencies.

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS v4, Framer Motion, next-intl

---

### Task 1: Add i18n translations for both new sections

**Files:**
- Modify: `src/messages/en.json`
- Modify: `src/messages/pl.json`

**Step 1: Add English translations**

Add these keys under `"home"` in `en.json`, after the `"partners"` block:

```json
"whyUs": {
  "title": "Why Work With Us",
  "subtitle": "Trust, quality and professionalism in every project",
  "stat1Value": "500+",
  "stat1Label": "Completed Installations",
  "stat2Value": "15+",
  "stat2Label": "Years of Experience",
  "stat3Value": "100%",
  "stat3Label": "Customer Satisfaction",
  "feature1Title": "Experience & Expertise",
  "feature1Desc": "Our team of seasoned professionals brings years of industry knowledge to every project, ensuring flawless execution from start to finish.",
  "feature2Title": "Premium Brands",
  "feature2Desc": "We work exclusively with certified, top-tier door manufacturers to guarantee lasting quality, durability and elegant design.",
  "feature3Title": "Complete Service",
  "feature3Desc": "From precise measurements through delivery and professional installation to after-sales support — we handle everything for you."
},
"serviceArea": {
  "title": "Our Service Area",
  "description": "Based in Ligota Mala, we proudly serve customers across western Poland. Our team provides professional door sales, delivery and installation throughout the region.",
  "hq": "Ligota Mala (HQ)",
  "cta": "Contact us"
}
```

**Step 2: Add Polish translations**

Add these keys under `"home"` in `pl.json`, after the `"partners"` block:

```json
"whyUs": {
  "title": "Dlaczego My?",
  "subtitle": "Zaufanie, jakość i profesjonalizm w każdym projekcie",
  "stat1Value": "500+",
  "stat1Label": "Zrealizowanych montaży",
  "stat2Value": "15+",
  "stat2Label": "Lat doświadczenia",
  "stat3Value": "100%",
  "stat3Label": "Zadowolenia klientów",
  "feature1Title": "Doświadczenie i Fachowość",
  "feature1Desc": "Nasz zespół doświadczonych fachowców wnosi wieloletnie doświadczenie w branży do każdego projektu, zapewniając bezbłędną realizację od początku do końca.",
  "feature2Title": "Renomowane Marki",
  "feature2Desc": "Współpracujemy wyłącznie z certyfikowanymi, najwyższej klasy producentami drzwi, gwarantując trwałą jakość, wytrzymałość i elegancki design.",
  "feature3Title": "Kompleksowa Obsługa",
  "feature3Desc": "Od precyzyjnych pomiarów, przez dostawę i profesjonalny montaż, po obsługę posprzedażową — zajmujemy się wszystkim za Ciebie."
},
"serviceArea": {
  "title": "Nasz Zasięg",
  "description": "Z siedzibą w Ligocie Małej, z dumą obsługujemy klientów w zachodniej Polsce. Nasz zespół zapewnia profesjonalną sprzedaż, dostawę i montaż drzwi w całym regionie.",
  "hq": "Ligota Mała (Siedziba)",
  "cta": "Skontaktuj się z nami"
}
```

**Step 3: Verify JSON is valid**

Run: `node -e "JSON.parse(require('fs').readFileSync('src/messages/en.json','utf8')); console.log('en.json OK')" && node -e "JSON.parse(require('fs').readFileSync('src/messages/pl.json','utf8')); console.log('pl.json OK')"`

Expected: Both print OK.

**Step 4: Commit**

```bash
git add src/messages/en.json src/messages/pl.json
git commit -m "feat: add i18n translations for Why Work With Us and Service Area sections"
```

---

### Task 2: Create the "Why Work With Us" component

**Files:**
- Create: `src/components/home/why-work-with-us.tsx`

**Step 1: Create the component file**

Create `src/components/home/why-work-with-us.tsx` with:
- `"use client"` directive
- Import `useTranslations` from `next-intl`
- Import `AnimatedSection` from `@/components/ui/animated-section`
- Import `motion` and `useInView` from `framer-motion` for count-up animation
- Import `useRef`, `useEffect`, `useState` from `react`

**Component structure:**

```tsx
"use client";

import { useTranslations } from "next-intl";
import { AnimatedSection } from "@/components/ui/animated-section";
import { useRef, useEffect, useState } from "react";

function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 2000;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, hasAnimated]);

  return (
    <span ref={ref} className="text-5xl md:text-6xl font-semibold text-accent">
      {count}{suffix}
    </span>
  );
}

export function WhyWorkWithUs() {
  const t = useTranslations("home.whyUs");

  const stats = [
    { target: 500, suffix: "+", label: t("stat1Label") },
    { target: 15, suffix: "+", label: t("stat2Label") },
    { target: 100, suffix: "%", label: t("stat3Label") },
  ];

  const features = [
    {
      title: t("feature1Title"),
      desc: t("feature1Desc"),
      icon: /* Award/Trophy SVG */ (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 0 1 3 3h-15a3 3 0 0 1 3-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 0 1-.982-3.172M9.497 14.25a7.454 7.454 0 0 0 .981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 0 0 7.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M18.75 4.236c.982.143 1.954.317 2.916.52A6.003 6.003 0 0 1 16.27 9.728M18.75 4.236V4.5c0 2.108-.966 3.99-2.48 5.228m0 0a6.04 6.04 0 0 1-2.02 1.118 6.021 6.021 0 0 1-4.5 0 6.04 6.04 0 0 1-2.021-1.118" />
        </svg>
      ),
    },
    {
      title: t("feature2Title"),
      desc: t("feature2Desc"),
      icon: /* Shield/Check SVG */ (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
        </svg>
      ),
    },
    {
      title: t("feature3Title"),
      desc: t("feature3Desc"),
      icon: /* Wrench/Tools SVG */ (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.336l-3.276 3.277a3.004 3.004 0 0 1-2.25-2.25l3.276-3.276a4.5 4.5 0 0 0-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437 1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008Z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-24 px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light text-primary tracking-wide mb-4">
              {t("title")}
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              {t("subtitle")}
            </p>
          </div>
        </AnimatedSection>

        {/* Stats Row */}
        <AnimatedSection delay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <CountUp target={stat.target} suffix={stat.suffix} />
                <p className="mt-2 text-sm md:text-base text-text-secondary uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <AnimatedSection key={i} delay={0.2 + i * 0.1}>
              <div className="bg-surface rounded-lg p-8 hover:shadow-lg transition-shadow duration-300 h-full">
                <div className="text-accent mb-4">{feature.icon}</div>
                <h3 className="text-xl font-medium text-primary mb-3">
                  {feature.title}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
```

**Step 2: Verify no TypeScript errors**

Run: `npx tsc --noEmit --pretty 2>&1 | head -20`

Expected: No errors related to why-work-with-us.tsx

**Step 3: Commit**

```bash
git add src/components/home/why-work-with-us.tsx
git commit -m "feat: add Why Work With Us component with count-up stats and feature cards"
```

---

### Task 3: Create the Poland SVG map component

**Files:**
- Create: `src/components/home/poland-map-svg.tsx`

**Step 1: Create the SVG map component**

Create `src/components/home/poland-map-svg.tsx` with a simplified SVG outline of Poland. This is a presentational component that:
- Renders the Poland border outline
- Highlights western voivodeships (Dolnoslaskie, Opolskie, Slaskie, Lubuskie) with accent fill
- Places city markers with labels
- Ligota Mala gets a distinct pulsing marker

The SVG should use viewBox coordinates based on approximate Poland lat/lon mapped to a 500x500 viewport. Cities positioned at approximate geographic coordinates:
- Ligota Mala: roughly between Opole and Czestochowa (center of operations)
- Wroclaw: western, south of center
- Opole: south-center
- Katowice: south
- Czestochowa: south-center-east
- Legnica: western
- Walbrzych: southwestern

Use simplified voivodeship boundary paths for the western region highlight. The component accepts no props — it's purely visual.

```tsx
"use client";

export function PolandMapSvg() {
  // City positions mapped to SVG viewBox coordinates (approximate)
  const cities = [
    { name: "Wrocław", x: 185, y: 295, isHQ: false },
    { name: "Opole", x: 225, y: 320, isHQ: false },
    { name: "Katowice", x: 260, y: 355, isHQ: false },
    { name: "Częstochowa", x: 255, y: 315, isHQ: false },
    { name: "Legnica", x: 160, y: 275, isHQ: false },
    { name: "Wałbrzych", x: 170, y: 310, isHQ: false },
    { name: "Ligota Mała", x: 235, y: 335, isHQ: true },
  ];

  return (
    <svg viewBox="0 0 500 500" className="w-full h-auto max-w-lg mx-auto" xmlns="http://www.w3.org/2000/svg">
      {/* Poland outline - simplified border path */}
      <path
        d="M 140 95 L 175 80 L 220 75 L 260 70 L 300 78 L 340 85 L 365 95 L 375 110 L 370 135 L 385 155 L 395 180 L 380 200 L 370 220 L 385 245 L 390 270 L 375 290 L 360 310 L 345 330 L 330 345 L 305 360 L 280 370 L 255 375 L 230 370 L 205 365 L 185 355 L 165 340 L 145 330 L 130 310 L 120 285 L 110 260 L 105 235 L 100 210 L 105 185 L 110 160 L 115 135 L 125 115 Z"
        fill="#F5F5F0"
        stroke="#D4D4D0"
        strokeWidth="2"
      />

      {/* Western region highlight */}
      <path
        d="M 140 250 L 160 235 L 175 240 L 195 250 L 215 260 L 235 275 L 255 290 L 270 310 L 280 330 L 275 350 L 255 365 L 235 370 L 210 365 L 190 355 L 170 340 L 150 325 L 135 305 L 125 285 L 120 265 Z"
        fill="#B8860B"
        fillOpacity="0.15"
        stroke="#B8860B"
        strokeWidth="1.5"
        strokeOpacity="0.4"
      />

      {/* City markers */}
      {cities.map((city) => (
        <g key={city.name}>
          {city.isHQ ? (
            <>
              {/* Pulse ring for HQ */}
              <circle cx={city.x} cy={city.y} r="12" fill="#B8860B" fillOpacity="0.15" className="animate-pulse" />
              <circle cx={city.x} cy={city.y} r="7" fill="#B8860B" stroke="#fff" strokeWidth="2" />
            </>
          ) : (
            <circle cx={city.x} cy={city.y} r="4.5" fill="#2C2C2C" stroke="#fff" strokeWidth="1.5" />
          )}
          <text
            x={city.x + (city.isHQ ? 12 : 8)}
            y={city.y + 4}
            className="text-[10px] fill-primary font-medium"
          >
            {city.name}
          </text>
        </g>
      ))}
    </svg>
  );
}
```

Note: The exact SVG path data for Poland's outline and western regions should be refined during implementation. The paths above are approximate — use a real simplified Poland SVG path for production quality. A good source is Natural Earth data or simplified GeoJSON converted to SVG paths.

**Step 2: Commit**

```bash
git add src/components/home/poland-map-svg.tsx
git commit -m "feat: add Poland SVG map component with western region highlight and city markers"
```

---

### Task 4: Create the "Service Area Map" section component

**Files:**
- Create: `src/components/home/service-area-map.tsx`

**Step 1: Create the component**

```tsx
"use client";

import { useTranslations } from "next-intl";
import { AnimatedSection } from "@/components/ui/animated-section";
import { PolandMapSvg } from "./poland-map-svg";
import { Link } from "@/i18n/navigation";

export function ServiceAreaMap() {
  const t = useTranslations("home.serviceArea");

  const cities = [
    "Wrocław",
    "Opole",
    "Katowice",
    "Częstochowa",
    "Legnica",
    "Wałbrzych",
  ];

  return (
    <section className="py-24 px-6 lg:px-8 bg-muted/50">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-light text-primary tracking-wide text-center mb-16">
            {t("title")}
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          {/* Map - takes 3/5 columns on desktop */}
          <AnimatedSection className="lg:col-span-3">
            <PolandMapSvg />
          </AnimatedSection>

          {/* Info Panel - takes 2/5 columns on desktop */}
          <AnimatedSection delay={0.2} className="lg:col-span-2">
            <div className="space-y-6">
              <p className="text-lg text-text-secondary leading-relaxed">
                {t("description")}
              </p>

              <div>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-primary font-medium">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-accent">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                    </svg>
                    {t("hq")}
                  </li>
                  {cities.map((city) => (
                    <li key={city} className="flex items-center gap-2 text-text-secondary">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/40" />
                      {city}
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-full hover:bg-accent-light transition-colors duration-300 font-medium"
              >
                {t("cta")}
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
```

**Step 2: Commit**

```bash
git add src/components/home/service-area-map.tsx
git commit -m "feat: add Service Area Map section component with info panel"
```

---

### Task 5: Integrate both sections into the home page

**Files:**
- Modify: `src/app/[locale]/page.tsx`

**Step 1: Add imports and components**

Add two imports at the top of `page.tsx`:

```tsx
import { WhyWorkWithUs } from "@/components/home/why-work-with-us";
import { ServiceAreaMap } from "@/components/home/service-area-map";
```

Insert both components between `<FeaturedInstallations />` and `<CallToAction />`:

```tsx
return (
  <>
    <Hero />
    <ProductCategories />
    <FeaturedInstallations />
    <WhyWorkWithUs />
    <ServiceAreaMap />
    <CallToAction />
    <PartnersBar />
  </>
);
```

**Step 2: Verify the dev server works**

Run: `pnpm dev` and visually confirm:
- Both sections render between Installations and Contact
- Stats count up on scroll
- Map shows Poland with western region highlighted
- All text displays correctly in both PL and EN

**Step 3: Run linter**

Run: `pnpm lint`

Expected: No errors.

**Step 4: Commit**

```bash
git add src/app/[locale]/page.tsx
git commit -m "feat: integrate Why Work With Us and Service Area Map into home page"
```

---

### Task 6: Add pulse animation for map HQ marker

**Files:**
- Modify: `src/app/globals.css`

**Step 1: Add the pulse keyframe animation**

Add after the existing `.scrollbar-hide` block in `globals.css`:

```css
@keyframes pulse-ring {
  0% {
    transform: scale(1);
    opacity: 0.3;
  }
  100% {
    transform: scale(2);
    opacity: 0;
  }
}

.animate-pulse-ring {
  animation: pulse-ring 2s ease-out infinite;
  transform-origin: center;
}
```

Then update `poland-map-svg.tsx` to use `animate-pulse-ring` class on the HQ outer circle instead of `animate-pulse`.

**Step 2: Commit**

```bash
git add src/app/globals.css src/components/home/poland-map-svg.tsx
git commit -m "feat: add custom pulse animation for map HQ marker"
```

---

### Task 7: Visual polish and refinement

**Step 1: Run the dev server and visually test**

Run: `pnpm dev`

Check on both desktop and mobile viewports:
- [ ] Why Work With Us: heading centered, stats aligned in 3 cols (1 col mobile), cards even height
- [ ] Service Area Map: map and info panel side by side on desktop, stacked on mobile
- [ ] Count-up animation triggers once on scroll
- [ ] Map pulse animation works smoothly
- [ ] Language switch works for both sections
- [ ] Consistent spacing with adjacent sections

**Step 2: Run production build**

Run: `pnpm build`

Expected: Build succeeds with no errors.

**Step 3: Final commit (if any adjustments needed)**

```bash
git add -A
git commit -m "fix: visual polish for new home page sections"
```
