# credibillrcm website

Website built with Next.js (App Router), JavaScript and Tailwind CSS v4.

This README holds the project rules: how the code is written, organized and controlled.
Brand identity (colors, fonts, radius, shadows) lives only in `styles/theme.css`.

## Brand at a glance

Taken from the live site credibillrcm.com. The values themselves live only in `styles/theme.css`.

| Part | Value |
| --- | --- |
| Brand (deep green) | `brand-700` = `oklch(42% 0.08 165)` ≈ `#135b42` → role `primary` |
| Accent (gold) | `accent-400` = `oklch(78% 0.16 78)` ≈ `#efa810` → role `accent` |
| Dark sections | `brand-950` ≈ `#032017` → role `inverse` and `heading` |
| Neutrals | green-tinted greys; `neutral-200` ≈ `#dfe7e3` is the neumorphic base → roles `background` and `surface` |
| Text in gold | `accent-700` → role `accent-text` (plain gold `accent` is only for fills) |
| Errors | `red-700` → role `danger` (the site's `red-600` is too light for text on the base) |
| Heading font | Sora (`font-display`): every heading, big numbers and the wordmark. One family for the whole heading. |
| Body font | Inter (`font-sans`) |
| Focus words in headings | Same Sora font, only the theme color (`.heading-accent`: green on light, gold on dark) |

Fonts are loaded with `next/font` in `app/layout.js`.

## Design style: neumorphism

The whole site uses a soft neumorphic style. Preview every piece at `/style-guide`.

- Page and cards share **one** color (`surface`). Depth comes only from two shadows: a dark one bottom-right and a light one top-left.
- Use the classes in `styles/neumorphism.css` for depth: `.neu-raised-sm`, `.neu-raised`, `.neu-raised-lg` (pop out), `.neu-inset-sm`, `.neu-inset` (pressed in) and `.neu-press` (+ `.is-pressed`) for a surface that animates between raised and pressed in (the FAQ accordion). Never write a neumorphic `box-shadow` by hand, and never use Tailwind `shadow-*` classes.
- Shadow colors are roles (`--color-shadow-dark`, `--color-shadow-light`) and distances are tokens (`--neu-distance*`, `--neu-blur*`) in `styles/theme.css`.
- Buttons are filled (green or gold) with a soft shadow. They lift on hover and press in when clicked.
- Inputs are pressed in (`neu-inset-sm`). Cards are raised; use `<Card interactive>` for linked cards.
- Dark sections use `<Panel tone="inverse">`. It remaps the colors and shadow colors, so the same components work there. In dark sections use the `accent` or `inverse` button variants.
- Do not put a card on a different background color: neumorphism only works when the block and its background are the same color.
- Text contrast is checked to WCAG AA on both tones. Keep gold text on `accent-text`, never on `accent`.

## Getting started

```bash
npm install
npm run dev     # dev server at http://localhost:3000
npm run build   # production build
npm run lint    # check code
```

---

# Project rules

## 1. How to use these rules

- Every developer and every AI assistant follows these rules for every change.
- When a decision is not covered by these rules, **ask** instead of guessing.
- The goal: anyone who opens the project finds any piece of code or text in seconds, and can change it in one place.

## 2. Tech stack

| Part | Tool |
| --- | --- |
| Framework | Next.js, App Router |
| Language | JavaScript (`.js` for plain files, `.jsx` for components) |
| Styling | Tailwind CSS v4 + custom CSS files |
| Scroll and timeline animations | GSAP (ScrollTrigger, ScrollSmoother, SplitText) with `@gsap/react` |
| Small UI animations in React | Motion (accordion, mobile menu) |

## 3. Language

- Everything inside the project is written in **English**: code, file names, comments, commit messages and UI text.
- The team may talk in any language; only what goes into the project is English.

## 4. Folder structure

```
project/
├── app/                        # Routes only (pages and layouts)
│   ├── layout.js               # Root layout: fonts, header, footer
│   ├── page.js                 # Home page "/" (puts the home sections together)
│   ├── about/page.js           # One folder per page; folder name = URL
│   ├── api/<name>/route.js     # Server routes (forms, etc.)
│   └── globals.css             # The ONLY CSS entry file; imports /styles
├── components/
│   ├── animations/             # Reusable animation wrappers (client only)
│   ├── ui/                     # Small reusable building blocks (Button, Text, Card...)
│   ├── layout/                 # Parts shown on every page (Header, Footer, menus)
│   └── sections/               # Page sections, one folder per page
│       ├── home/               # HeroSection.jsx, ServicesSection.jsx ...
│       └── about/              # AboutHeroSection.jsx ...
├── lib/                        # Plain JavaScript helpers (no UI)
├── styles/                     # All custom CSS, one file per topic
├── public/images/              # Images, logos, favicon
├── .env                        # Secrets and settings (never committed)
├── next.config.mjs             # Security headers, allowed outside services
├── README.md                   # Project rules + "Where do I find"
├── CLAUDE.md, AGENTS.md        # Point AI assistants to the README
└── .claude/skills/             # AI assistant skills (optional)
```

### Where each kind of file goes

| Kind of code | Folder | Rule |
| --- | --- | --- |
| A page (route) | `app/<page>/page.js` | Only puts sections together and sets `metadata`. No big UI code. |
| A section of one page | `components/sections/<page>/` | Holds that section's text and layout. |
| UI used in 2+ places | `components/ui/` | Never copy UI; make it a component. |
| Shown on every page | `components/layout/` | Header, footer, menus, toasts. |
| Animation behavior | `components/animations/` | Wrappers; sections use them instead of writing their own GSAP. |
| Logic without UI | `lib/` | Helpers, settings, form rules, GSAP setup. |
| CSS | `styles/` | Never import CSS inside a component; import new files in `app/globals.css`. |
| Images | `public/images/` | Sub-folders by topic (team/, logos/...). |

### When a new file is made

- **New page** → new folder in `app/` + new folder in `components/sections/`.
- **New section** → new `<Name>Section.jsx` in that page's sections folder.
- **Same UI needed twice** → new component in `components/ui/`.
- **One component per file.** The file name matches the component name.
- **New topic of CSS** (a new kind of block with many rules) → new file in `styles/`; small additions go in the file that matches the topic.
- **Logic used by more than one file**, or a value read from `.env` → new helper in `lib/`.
- A part only used inside one section and big enough to read on its own → a sub-folder next to the section (`sections/home/team/TeamMember.jsx`).

### Where do I find...?

Keep this table up to date whenever files move.

| I want to change... | Open this file |
| --- | --- |
| Text in a home page section | `components/sections/home/<Name>Section.jsx` |
| Text on an inner page (Services, Specialties, How We Work, Weekly Reporting, About Us, FAQ, Contact, Free Audit) | `components/sections/<services \| specialties \| how-we-work \| weekly-reporting \| about \| faq \| contact \| audit>/<Name>Section.jsx`; order of sections in `app/<page>/page.js` |
| Sample weekly report table, denial cause bars | text in `components/sections/weekly-reporting/SampleReportSection.jsx` and `RootCauseSection.jsx`; parts in `weekly-reporting/report/`; look in `styles/report.css` |
| Team members (About Us) | text in `components/sections/about/TeamSection.jsx`; card in `about/team/TeamMemberCard.jsx`; photos in `public/images/team/` |
| Round founder photo (home hero, About, Free Audit) | `components/ui/Avatar.jsx`; look in `styles/cards.css` |
| Booking popup (GoHighLevel calendar) | button in `components/sections/contact/ContactHeroSection.jsx`; popup in `components/ui/BookingButton.jsx`; look in `styles/booking.css`; calendar link `BOOKING_CALENDAR_URL` in `.env` (read in `lib/settings.js`) |
| Contact form "Send us a message" | `components/sections/contact/message/ContactForm.jsx` + the same fields in `lib/formFields.js` |
| Messages in the corner after a form is sent (toasts) | text in the form file; look in `styles/toast.css`; parts in `components/layout/Toaster.jsx` + `lib/toast.js` |
| Free audit form (fields, dropdown choices, messages) | `components/sections/audit/form/AuditForm.jsx` + the same fields in `lib/formFields.js` |
| Page not found, page error, unexpected error | `app/not-found.js`, `app/error.js`, `app/global-error.js` |
| Services page cards (deliverables, tags) | text in `components/sections/services/CapabilitiesSection.jsx`; card in `capabilities/ServiceDetailCard.jsx`; look in `styles/cards.css` |
| Specialty search and filter (27 practices) | text in `components/sections/specialties/PracticesSection.jsx`; logic in `finder/SpecialtyFinder.jsx`; card in `finder/SpecialtyCard.jsx`; look in `styles/specialties.css` |
| Numbered steps (Services and How We Work) | text in the section; parts in `components/ui/Timeline.jsx` + `TimelineStep.jsx`; look in `styles/timeline.css` |
| Order of the home sections | `app/page.js` |
| Brand colors, fonts, radius, shadows | `styles/theme.css` |
| Heading / paragraph sizes | `styles/typography.css` |
| Button look | `styles/buttons.css` |
| Neumorphic depth (raised / inset) | `styles/neumorphism.css`; shadow colors and distances in `styles/theme.css` |
| Dark section colors and shadows | `.panel-inverse` in `styles/panels.css` |
| Card, icon well, bento card parts | `styles/cards.css` |
| Services camera pan (order, text, icons) | text in `components/sections/home/ServicesSection.jsx`; card in `ServiceCard.jsx`; look in `styles/hscroll.css`; motion in `components/animations/HorizontalScroll.jsx` |
| "How we work" clock (step text, dial look) | text in `components/sections/home/ProcessSection.jsx`; clock in `components/sections/home/process/ProcessClock.jsx`; look in `styles/process.css` |
| Page width (1600px) and side padding | `.site-container` in `styles/layout.css` |
| FAQ accordion look | `styles/accordion.css` |
| Video poster and play button | `styles/media.css` |
| Side rails, running lights, corner glow, footer ledge | `styles/wall.css` (turn off per section with `<Panel trim={false}>`) |
| Hero background layers that follow the mouse (home and inner pages) | `components/ui/HeroBackdrop.jsx` + `styles/hero.css`; inner page hero text in `components/ui/PageHero.jsx` props |
| Scroll animations (rise, paint, brush text) | `components/animations/` + "before" looks in `styles/animations.css` |
| Form field look | `styles/forms.css` |
| Preview of the whole theme | `app/style-guide/page.js` (open `/style-guide`) |
| Icons and their animation | shapes in `components/ui/Icon.jsx`, motion in `styles/icons.css` |
| EHR logos in the Systems marquee | `public/images/logos/ehr/` (logo marks), chip in `components/sections/home/systems/SystemChip.jsx` |
| Logo | `public/images/logos/credibill-logo-horizontal.png` (transparent PNG), shown by `components/ui/Logo.jsx` |
| Favicon and app icons (logo mark without text) | `app/favicon.ico`, `app/icon.png`, `app/apple-icon.png` (Next.js adds the tags) |
| Header links | `components/layout/NavLinks.jsx` |
| Header top bar, mobile menu | `components/layout/Header.jsx` + `styles/navigation.css` |
| Footer text and links | `components/layout/Footer.jsx` |
| Where a form is sent, submit limits | `.env` (read in `lib/formWebhooks.js` and `lib/settings.js`); the route is `app/api/forms/[form]/route.js` |
| A new field in a form | the form + `lib/formFields.js` |
| Allowed outside services, security headers | `next.config.mjs` |
| Page title for Google (SEO) | `metadata` in the page file or `app/layout.js` |

## 5. Naming

| Thing | Style | Example |
| --- | --- | --- |
| Component file | PascalCase + `.jsx` | `PricingSection.jsx` |
| Next.js special file | lowercase + `.js` | `page.js`, `layout.js`, `route.js` |
| Folder | lowercase, kebab-case | `sections/how-it-works` |
| Helper file | camelCase + `.js` | `formatDate.js` |
| CSS file | lowercase, by topic | `icons.css` | Icon motion: redraw on hover, arrow nudge, phone ring |
| `cards.css` |
| CSS class | kebab-case | `.heading-1`, `.btn-primary` |
| Image file | lowercase, kebab-case | `company-logo.png` |
| Section component | ends with `Section` | `HeroSection.jsx` |
| Constant from settings | UPPER_SNAKE_CASE | `FORM_LIMITS`, `MOTION_OK` |

- Names describe the work: `PricingSection`, not `Block2` or `NewComp`.
- Use `export default function ComponentName()`.

## 6. Components

- If the same UI is needed twice, make it a component in `components/ui/` instead of copying code.
- Control the look with a few simple props such as `variant`, `size`, `tone` or `level`. Keep the list of props short and clear.
- Each prop value maps to a CSS class; the component only joins classes. The look itself lives in `styles/`.
- Every component accepts `className`, so small spacing can be added from outside: `<Button className="mt-4" />`.
- Join class names with the `cn()` helper in `lib/cn.js`.
- Components are **Server Components** by default. Add `"use client"` only when the component needs state, effects or browser events.
- Every UI component starts with a short comment: what it is, its props, and a usage example.

```js
// lib/cn.js
/*
  Joins class names into one string and skips empty values.
  Example: cn("btn", isActive && "btn-primary", className)
*/
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}
```

Example: props map to CSS classes.

```jsx
import Link from "next/link";
import { cn } from "@/lib/cn";

/*
  Button with styles from styles/buttons.css.
  - With `href` it renders a link, without `href` a <button>.
  Variants: "primary" (default), "accent", "outline", "inverse".
  Sizes:    "md" (default), "sm".

  Usage:
    <Button href="/contact">Contact us</Button>
    <Button variant="accent" size="sm">Start</Button>
*/
const variantClasses = {
  primary: "btn-primary",
  accent: "btn-accent",
  outline: "btn-outline",
  inverse: "btn-inverse",
};

const sizeClasses = { md: "", sm: "btn-sm" };

export default function Button({ href, variant = "primary", size = "md", className, children, ...props }) {
  const classes = cn("btn", variantClasses[variant], sizeClasses[size], className);

  if (href) {
    return <Link href={href} className={classes} {...props}>{children}</Link>;
  }
  return <button type="button" className={classes} {...props}>{children}</button>;
}
```

### Common building blocks

| Component | Job |
| --- | --- |
| `Container` | Page width (max 1600px) + side padding (`size="default \| narrow"`). |
| `Panel` (or `Section`) | Root of every page section. `tone="light \| inverse"` sets the background and remaps the color roles. Light panels rise into place on scroll, inverse panels are painted in left to right (`entrance` overrides it). Wraps its content in `BuildOnScroll`. Draws the wall trim behind it (`trim`, on by default). |
| `SectionHeader` | Eyebrow + title + intro text of a section, passed as props. `plainTitle` turns off the spotlight on the title (used by Services). |
| `Eyebrow` | Section label on a small raised plate held by two brass screws (`.eyebrow-plate` in `styles/typography.css`). Used by `SectionHeader`. |
| `Text` | Paragraph with `size="lg \| base \| sm"` mapped to text classes. |
| `Button` | Link or button with `variant` and `size`. |
| `Card` | Neumorphic card with `variant="raised \| inset"` and `interactive`. |
| `Pill` | Small rounded label, `variant="inset \| raised"`, optional `check` icon. |
| `Icon` | Small line icon in the current text color (`name="check \| phone \| mail \| play ..."`, `size`). `motion="draw \| nudge \| ring"` animates it on hover (`styles/icons.css`); `data-build="icon"` draws it on scroll. |
| `Logo` | Company logo linking home. |
| `AccordionItem` | FAQ question and answer (Motion), raised when closed, pressed in when open. |
| `VideoEmbed` | YouTube poster + play button; the player loads only after a click. |
| `PageHero` | First section of every inner page: eyebrow, title (spotlight once on load), text and buttons (children) on the animated `HeroBackdrop`. |
| `HeroBackdrop` | Hero background that drifts with the mouse (wash, pinstripes with lights, sun, ring, pulse line). Used by the home hero and `PageHero`. |
| `FeatureCard` | Raised card with an optional icon, title and text; `size="md \| sm"`. |
| `CtaPanel` | Call-to-action section: centered card with title, text, buttons (children) and an optional `note`; `tone="light \| inverse"`. |
| `Timeline`, `TimelineStep` | Numbered steps on a pressed-in track with a gold line that draws itself (down on phones, across from xl). |
| Form parts | `FormField` (input, `as="textarea"`, `as="select"`; `required` adds a *), `FormSuccess` (title, text and buttons shown after sending), `HoneypotField` (hidden bot trap). Forms send with `sendForm()` from `lib/sendForm.js` and report with `toast.success()` / `toast.error()` from `lib/toast.js`. |
| `BookingButton` | Button that opens the GoHighLevel booking calendar in a popup (`src`, `autoOpen`); shows a new-tab link and the phone number if the calendar does not load. |
| `Avatar` | Round photo of a person in a raised ring, zoomed in on the face (`src`, `size="md \| lg"`). |

## 7. Static text

- Write static text (headings, paragraphs, button labels) **directly in the JSX of the file where it shows on the screen**.
- Do **not** move static text into JSON files, data arrays or constants in other files.
- Reason: whoever wants to change a sentence opens the section file and finds it there.
- Reusable components get their text through props or `children` from the section that uses them.

```jsx
<SectionHeader
  eyebrow="Services"
  title={<>One team for the <span className="heading-accent">whole job</span></>}
  text="Short intro sentence written right here."
/>
```

## 8. Styling: CSS vs Tailwind

| Use custom CSS (in `styles/`) for | Use Tailwind (in `className`) for |
| --- | --- |
| Theme tokens: colors, fonts, radius, shadows (`theme.css`) | Layout: `flex`, `grid`, `items-center`, `gap-6` |
| Text styles and their responsive sizes (`.heading-1`, `.lead-text`) | Small spacing: `mt-4`, `py-6`, `px-2` |
| Component looks (`.btn`, `.card`, `.site-container`, `.panel`) | One-off layout changes per screen: `flex-col md:flex-row`, `text-center sm:text-left`, `w-full sm:w-auto` |
| Anything that repeats or has many rules | Small one-off overrides from outside: `<Button className="h-14" />` |
| States (`:hover`, `:focus-visible`), gradients, shadows, transitions | |
| Responsive changes of these classes (media queries) | |
| The "before" look of animations | |

**Rules of thumb**

- Same group of Tailwind classes in two places → turn it into a CSS class or a component.
- A `className` longer than about **8 classes** → move the look into CSS.
- Never hard-code colors (`#123456`, `bg-[#123456]`). Use color roles from the theme.
- Custom classes live inside `@layer components`, so a Tailwind class always wins over them. That is what makes `className` overrides work.

**Breakpoints (same in CSS and Tailwind)**

| Name | Min width | Tailwind prefix |
| --- | --- | --- |
| sm | 640px | `sm:` |
| md | 768px | `md:` |
| lg | 1024px | `lg:` |
| xl | 1280px | `xl:` |

## 9. CSS file rules and media queries

`app/globals.css` is the only CSS file imported in the app. Every file in `styles/` is imported there in a fixed order: Tailwind first, then the theme, then base, text and button classes, then layout and component files.

```css
/* app/globals.css: the ONLY CSS file imported in the app. */
@import "tailwindcss";

@import "../styles/theme.css";
@import "../styles/base.css";
@import "../styles/typography.css";
@import "../styles/buttons.css";
@import "../styles/layout.css";
@import "../styles/panels.css";
/* ...one line per topic file... */
@import "../styles/forms.css";
@import "../styles/animations.css";
```

| File | Holds |
| --- | --- |
| `theme.css` | Fonts, palette, color roles, radius, shadows, textures |
| `base.css` | Plain HTML element styles |
| `neumorphism.css` | Raised and inset neumorphic surfaces |
| `cards.css` | Card, icon well, bento card parts (numbers, chips) |
| `wall.css` | Wall trim of every section (side rails with running lights, corner glow) and the ledge above the footer |
| `hscroll.css` | Services: compact cards on phones and tablets; on desktop the camera pan with the frame (screwed rails, viewfinder corners), the wide wall (pinstripes, lamp glow), intro with the claim route, cards hung two high in straight rows (a grid with reduced motion) |
| `process.css` | "How we work" clock: dial, step numbers, hand, step cards |
| `timeline.css` | Numbered steps on a track (`Timeline`): down on phones and tablets, in a row from xl |
| `specialties.css` | Specialty finder: search field, filter buttons, practice cards grid |
| `report.css` | Weekly Reporting: week summary, sample report table (cards on small screens), denial cause bars |
| `booking.css` | Booking popup: dialog, backdrop, close button, calendar frame and its loading / fallback message |
| `toast.css` | Messages in the corner after a form is sent |
| `typography.css` | Heading and text classes |
| `buttons.css` | Button base + variants + sizes |
| `layout.css` | Container (max 1600px), logo, footer |
| `panels.css` | Section panels, tones, section header |
| `navigation.css` | Fixed header, top bar, menus, mobile menu |
| `accordion.css` | FAQ accordion |
| `media.css` | Video poster and player frame |
| `hero.css` | Hero background layers (color wash, pinstripe wall with running lights, sunlight beams, ring, pulse line) and the inner page hero (`.page-hero`) |
| `forms.css` | Form fields (inputs, selects), honeypot, success message |
| `animations.css` | "Before" looks of animations (rise, paint, `data-build`), marquee |
| `<section>.css` | The look of one big section (hero, pricing...) |

**Rules inside every CSS file**

1. Start the file with a short comment: what it styles and which component uses it.
2. Write every class inside `@layer components { ... }`.
3. Write **mobile styles first**, at the top of the file.
4. Each screen size gets **one** media query per file, at the **bottom**, from small to big (sm, md, lg, xl).
5. Put every change for that screen size inside that one media query. Never write the same media query twice in a file.
6. Inside a media query, only write the properties that change.
7. Label each media query with a comment: `/* Tablet (sm) */`.
8. Do not nest CSS. Write states as their own selector right after the class: `.btn-primary:hover { ... }`.
9. Use colors only through role variables: `var(--color-primary)`.
10. Short comments only where the "why" is not obvious.

```css
/*
  Card styles. Used by <FeatureCard />.
  Mobile styles first. Bigger screens are at the bottom of the file.
*/
@layer components {
  .feature-card {
    padding: 1.5rem;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-2xl);
    background: var(--color-surface);
  }

  .feature-card:hover {
    border-color: var(--color-primary);
  }

  .feature-card-title {
    font-size: 1.125rem;
  }

  /* Tablet (sm) */
  @media (min-width: 640px) {
    .feature-card {
      padding: 2rem;
    }
  }

  /* Desktop (lg) */
  @media (min-width: 1024px) {
    .feature-card-title {
      font-size: 1.375rem;
    }
  }
}
```

## 10. The theme system (tokens and roles)

All design values live in **one file**: `styles/theme.css`. Every token automatically becomes a Tailwind class, so CSS and Tailwind always use the same values.

**Two levels of colors**

1. **Palette**: raw brand colors, each in steps from `50` (lightest) to `950` (darkest). Usually a main brand color, an accent color and a neutral. **To change the brand, change only these values.**
2. **Roles**: what a color is for. Each role points to a palette color. **Components and CSS use only roles.**

| Role | Used for |
| --- | --- |
| `background` | Page background |
| `surface`, `surface-muted` | Cards and sections, muted fills |
| `border`, `border-subtle` | Input borders, card borders and dividers |
| `heading`, `foreground`, `muted` | Heading text, body text, secondary text |
| `primary` (+ `-hover`, `-foreground`) | Main buttons, links, dark brand areas |
| `accent` (+ `-hover`, `-foreground`, `-soft`) | Highlight buttons, icons, badges |
| `inverse` (+ `-foreground`, `-muted`, `-border`) | Dark sections such as the footer |
| `ring` | Keyboard focus outline |
| `danger` (+ `-foreground`) | Error messages |

**Color rules**

- Use roles only: `bg-primary`, `text-muted`, `var(--color-border)`.
- Use palette colors (`bg-brand-100`) only when no role fits, and only for small one-off details.
- Text on a role color uses its `-foreground` partner: `bg-accent text-accent-foreground`.
- Tailwind's default colors (`red-500`, `blue-600`...) are **turned off**. A new color is added to the theme first.
- A dark section remaps the roles (heading, foreground, muted, border) inside it, so the same components and classes work on light and dark without extra props.

```css
/*
  Theme: fonts, colors, radius, shadows for the whole website.
  1. PALETTE – raw brand colors, 50..950. Change ONLY these to rebrand.
  2. ROLES   – what a color is for. Components use ONLY these.
  Every token becomes a Tailwind class: --color-primary -> bg-primary
*/

/* FONTS – loaded with next/font in app/layout.js */
@theme inline {
  --font-sans: var(--font-body);
  --font-display: var(--font-heading);
}

/* 1. PALETTE */
@theme static {
  --color-*: initial; /* turn off Tailwind's default colors */
  --color-white: #fff;
  /* --color-brand-50 ... --color-brand-950 */
  /* --color-accent-50 ... --color-accent-950 */
  /* --color-neutral-50 ... --color-neutral-950 */
}

/* 2. ROLES – each points to a palette color */
@theme static {
  --color-background: var(--color-neutral-50);
  --color-surface: var(--color-white);
  --color-heading: var(--color-brand-900);
  --color-foreground: var(--color-neutral-800);
  --color-muted: var(--color-neutral-500);
  --color-primary: var(--color-brand-800);
  --color-primary-foreground: var(--color-white);
  --color-accent: var(--color-accent-400);
  --color-accent-foreground: var(--color-brand-950);
  /* border, inverse, ring, danger ... */
}

/* RADIUS and SHADOWS */
@theme static {
  /* --radius-2xl, --shadow-elegant ... */
}
```

`static` keeps every value in the final CSS even when no class uses it yet, so `var(--color-...)` always works.

## 11. Text and button classes

| Class | Use | Where it is used |
| --- | --- | --- |
| `.heading-1` | Page title | the page hero |
| `.heading-2` | Section title | `<SectionHeader title=...>` |
| `.heading-3`, `.heading-4` | Titles inside text pages, small block titles | `<h3 className="heading-4">` |
| `.heading-5` | Card or question title | cards, accordion |
| `.heading-accent` | Focus words in a heading: same font, theme color only | `<span>` inside a heading |
| `.eyebrow` | Small label above a heading | `SectionHeader` |
| `.lead-text`, `.body-text`, `.small-text` | Intro, normal and small paragraphs | `<Text size="lg \| base \| sm">` |
| `.btn` + `.btn-primary \| -accent \| -outline \| -inverse` + `.btn-sm` | Button base, variant, size | `<Button>` |

- Responsive sizes of these classes are written in `typography.css` with the media query rules above, never with Tailwind on every heading.
- Every button has a `:focus-visible` outline using the `ring` role.

## 12. Control: one place for every setting

| What is controlled | Single place |
| --- | --- |
| Brand colors, fonts, radius, shadows | `styles/theme.css` (palette values) |
| Size of all headings / paragraphs | `styles/typography.css` |
| Look of all buttons | `styles/buttons.css` |
| Page width | `styles/layout.css` + `<Container size>` |
| A sentence on the site | the section file that shows it |
| Order of sections on a page | that page's `page.js` |
| Secrets and operating limits | `.env`, read by one helper in `lib/` |
| Fields a form may send, field limits | `lib/formFields.js` |
| Outside services the browser may load | `next.config.mjs` |
| GSAP setup, motion check, header height, page re-measure (`queueRefresh`, or `refreshBelow` after an accordion) | `lib/gsap.js` |

### .env: only what really changes per environment

- `.env` holds **secrets** (webhook URLs, API keys) and a **few operating settings** (for example how many forms one visitor may send).
- Do **not** put field lengths, design values or text in `.env`.
- Each setting is read in **one** helper file with a safe default, so a missing or wrong value never breaks the site.
- The settings table below lists every variable, its default and what it does.

```js
/*
  lib/settings.js – form submit limits, set in .env.
  A missing or wrong value (empty, text, 0 or below) falls back to the
  default, so a typo never breaks the site. Restart after a change.
*/
function positive(value, fallback) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : fallback;
}

export const FORM_LIMITS = {
  perVisitor: positive(process.env.FORM_LIMIT_PER_VISITOR, 5),
  perSite: positive(process.env.FORM_LIMIT_PER_SITE, 20),
  windowMs: positive(process.env.FORM_LIMIT_WINDOW_MINUTES, 10) * 60 * 1000,
};
```

### .env settings

| Variable | Default | What it does |
| --- | --- | --- |
| `AUDIT_FORM_WEBHOOK` | _(empty: not sent)_ | Where the Free Audit form is sent (CRM webhook URL). |
| `CONTACT_FORM_WEBHOOK` | _(empty: not sent)_ | Where the Contact "Send us a message" form is sent (CRM webhook URL). |
| `BOOKING_CALENDAR_URL` | _(empty: fallback shown)_ | GoHighLevel booking link (`https://api.leadconnectorhq.com/widget/booking/...`) shown in the "Book a 15-minute call" popup. Any other address is ignored. Rebuild after a change. |
| `FORM_LIMIT_PER_VISITOR` | `5` | Forms one visitor (IP) may send per window. |
| `FORM_LIMIT_PER_SITE` | `20` | Forms the whole site may send per window, so a fake IP cannot flood the CRM. |
| `FORM_LIMIT_WINDOW_MINUTES` | `10` | Length of the limit window in minutes. |

## 13. Animations (GSAP)

**Setup**

- Import GSAP **only** from `@/lib/gsap`, never from `gsap` directly. The plugins are registered there once.
- Animation wrappers live in `components/animations/`. A section never writes its own GSAP code when a wrapper can do the job.
- Use `useGSAP()` (not `useEffect`) for GSAP code, so everything is cleaned up.
- Every animation runs inside `gsap.matchMedia()` with `MOTION_OK`, so visitors who turn motion off get the finished page.
- The "before" look of an animation (hidden, moved down) is written in CSS inside `@media (prefers-reduced-motion: no-preference)`, never in JSX.
- Small UI animations in React (accordion, mobile menu) use Motion, not GSAP.

```js
/* lib/gsap.js – GSAP setup for the whole site. */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollSmoother, SplitText);

// Animations only run when the visitor has not asked for reduced motion.
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

// Height of the fixed header, read from --header-height, so pins start below it.
export function getHeaderHeight() { /* ... */ }

export { gsap, ScrollTrigger, ScrollSmoother, SplitText, useGSAP };
```

```jsx
"use client";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { cn } from "@/lib/cn";

export default function FadeIn({ children, className }) {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.to(root.current, {
        opacity: 1, y: 0, duration: 0.45,
        scrollTrigger: { trigger: root.current, start: "top 95%" },
      });
    });
  }, { scope: root });

  return <div ref={root} className={cn("fade-in", className)}>{children}</div>;
}
```

```css
/* styles/animations.css – the "before" look lives in CSS */
@media (prefers-reduced-motion: no-preference) {
  .fade-in { opacity: 0; transform: translateY(16px); }
}
```

**Building blocks by marking elements**

A wrapper (for example `<BuildOnScroll>`) animates its children that carry a `data-build` attribute, so sections only mark elements and never write animation code.

| `data-build` | What happens |
| --- | --- |
| `card` | The card fades in and rises into place; cards that enter together build left to right |
| `draw` | An SVG path with `pathLength="1"` draws its own stroke |
| `bar` | A bar fill slides in from the left inside its clipped track (transform only); if it is still filling at `"top 70%"` it speeds up instead of jumping |
| `fill` | Small parts (icons, buttons, rows) slide in |
| `text` | Text is revealed line by line from behind a mask (paragraphs) |
| `spotlight` | Headings: each line starts dim, a soft gold light sweeps across it left to right and lights it up. Follows the scroll both ways (the hero heading plays once on load) |
| `icon` | An `<Icon>` draws its strokes one after another |
| `pop` | Numbers pop up at the end |

An element with `data-build` must be inside the wrapper, otherwise it stays hidden.

**Wrappers in this project**

| Wrapper | What it does |
| --- | --- |
| `SmoothScroll` | ScrollSmoother around `<main>` and the footer (set in `app/layout.js`). `data-speed` on an element gives it soft parallax. Links to a part of the same page (`href="#audit-form"`) glide there and stop below the header. |
| `SectionEntrance` | Scrubbed entrance of a whole section: `type="rise"` (starts smaller and lower, then settles), `"paint"` (a page-colored cover with a brush edge, `public/images/effects/brush-edge.svg`, slides off to the right) or `"none"`. Every section is its own GPU layer. Used by `Panel` and the footer. |
| `BuildOnScroll` | Builds the `data-build` children. `priority` prepares it as soon as fonts are ready (first screen); otherwise it waits for `whenIdle()`. |
| `PointerParallax` | Decorative background layers that drift with the mouse: `data-depth="24"` moves a layer up to 24px. Only with a mouse and motion on, only while on screen. |
| `StripeGlints` | Soft gold and green lights that run down the pinstripes now and then; pauses off screen and while scrolling. |
| `AmbientMotion` | Placed once in `app/layout.js`. Marks sections on screen (`data-awake`) and the page while scrolling (`data-scrolling`), so the endless CSS lights of the wall trim only run when they are seen and never during scrolling. The flag stays on until the smooth-scroll glide ends; `Marquee` and `StripeGlints` read it through `lib/watchScrolling.js`. |
| `HorizontalScroll` | Services camera pan (desktop only; phones and tablets get compact cards): pins the section below the header and slides one wide wall to the left, so the view turns to the right, then the normal scroll goes on. The wall is clipped, so the page never scrolls sideways. Items reveal their icon and text as the camera reaches them, then their number turns gold (`data-hscroll-track`, `data-hscroll-item`, `data-reveal`). |
| `Marquee` | Endless row (EHR systems); pauses off screen and while scrolling. |

**Timing: start early, finish fast**

- Reveals start when an element enters the screen (`"top 95%"` or `"top bottom"`).
- Each step takes 0.4–0.5s; staggers are 0.05s or less.
- A part jumps to its finished look when its top passes `"top 70%"`, so a fast scroller never sees half-built text.
- Scrubbed effects use `scrub: true` and end by `"top 60%"`. One exception: the services section (`HorizontalScroll`) is pinned and its camera pan and card reveals follow the scroll for the whole pin.
- Each card builds on its own when it scrolls into view (a grid builds row by row).
- Scroll first: content is shown by scrolling, not by clicks (no tabs, no sliders). One exception, asked for by the client: the "How we work" clock on the home page works as tabs (step numbers on the dial, Previous / Next, arrow keys). It uses CSS transitions, not GSAP or Motion. A second exception, also asked for by the client: the specialty finder on the Specialties page (search field and filter buttons, from the content document). After a change it calls `queueRefresh()`, so the cards that move into view build. A third: the GoHighLevel booking popup on the Contact page (it opens by itself on that page, like the reference site the client chose).

**Smooth scroll and pins**

- The header is fixed and stays outside the smooth-scroll wrapper. Pins start below it using `getHeaderHeight()`.
- ScrollSmoother moves the page with transforms, so CSS `position: sticky` does not work. Anything that must stay on screen is a ScrollTrigger pin.
- A pinned element is its own GPU layer (`will-change: transform` in its CSS, for example `.hscroll` in `styles/hscroll.css`).
- Slow preparation work (text splitting, building timelines) runs when the browser is idle after the first screen has loaded (a `lib/whenIdle.js` helper), so scrolling only plays animations.
- Do not style sections with `.panel + .panel` or `:first-child`: pinned elements are wrapped in a pin spacer.

## 14. Performance

Smooth scroll redraws the page on every frame, so everything on screen must be cheap to draw. The site must run on slow laptops too.

- No `filter: blur()`, `backdrop-filter` or SVG filters on cards or big areas. Use a see-through fill, a radial gradient or a PNG instead. Only a few small elements (such as the header) may blur.
- No `:has()` selectors. Use a class instead.
- No permanent 3D: `transform-style: preserve-3d` or a resting `perspective()` on many cards. Tilt effects stay flat until the mouse is on the card.
- Scrubbed animations change as few elements as possible: set a CSS variable on the element that uses it, not on a big parent, and only write text when it changes.
- Endless animations (marquee, glows) pause when they are off screen and while the page is scrolling.
- Transitions list their properties; never `transition: all`.
- Videos load only when clicked (show a poster image first).
- While scrolling, animate only `transform` and `opacity` on cards and sections. `clip-path` is only for small text lines; never animate `clip-path`, a mask or a CSS variable on a whole section or card.
- With motion on, every section is its own GPU layer (`.entrance` in `styles/animations.css`), so its neumorphic shadows are drawn once and scrolling only moves layers.
- Tweens are prepared (GSAP reads the element once) when `BuildOnScroll` builds, not when they first play, so scrolling never forces style or layout reads.
- Test with Playwright before shipping an animation change: scroll the whole page with the CPU slowed 4x and keep it near 60 fps.

## 15. Security, forms and .env

**Forms**

- Forms are sent to the site's own route (`app/api/forms/[form]/route.js`), **never straight to the CRM**, so webhook addresses stay on the server.
- The route checks, in order:
  1. the form name is known
  2. the request comes from the site's own pages (origin = host)
  3. a rate limit per visitor (IP)
  4. JSON only, small size limit (for example 10 KB)
  5. only the form's own fields, each valid and not too long (everything else is dropped)
  6. the hidden honeypot field is empty (bots get a fake success)
  7. a rate limit for the whole site, so a fake IP cannot flood the CRM
- The webhook gets a timeout (for example 10 seconds).
- Every form has a `<HoneypotField />`.
- The fields each form may send, their type and maximum length, live in `lib/formFields.js`. A new field in a form is also added there.

```js
/* lib/formFields.js – the only fields each form may send */
export const FORM_FIELDS = {
  contact: {
    name:    { required: true, max: 200 },
    email:   { required: true, type: "email", max: 200 },
    phone:   { max: 40 },
    message: { max: 3000 },
  },
};

/* lib/formWebhooks.js – where each form is sent, read from .env */
export const FORM_WEBHOOKS = {
  contact: process.env.CONTACT_FORM_WEBHOOK,
};
```

**Secrets**

- Secrets live only in `.env`, which is **never committed** (`.env*` is in `.gitignore`). On the host they are set as environment variables.
- Only server code reads secrets. Never put a secret in a `NEXT_PUBLIC_` variable.
- A form without a webhook address is not sent anywhere, and the visitor still sees the success message.

**Security headers**

- `next.config.mjs` sends security headers on every page: Content Security Policy, Strict-Transport-Security, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy.
- The Content Security Policy only allows this site plus the few outside services it uses. A new outside service (script, iframe, API) must be added there, or the browser blocks it. Each allowed service gets a short comment saying why.
- Outside services allowed now: `www.youtube-nocookie.com` (video player iframe, `frame-src`), `i.ytimg.com` (video thumbnails, `images.remotePatterns`), `api.leadconnectorhq.com` (GoHighLevel booking calendar iframe, `frame-src`) and `link.msgsndr.com` (GoHighLevel `form_embed.js`, which sizes that iframe, `script-src`).

## 16. AI assistant setup

The rules live in one place: this README. AI assistant files only point to it.

| File | Content |
| --- | --- |
| `README.md` | Getting started, folder structure, "Where do I find...?" table, all project rules, `.env` settings table, "How to add things" recipes. |
| `CLAUDE.md` | Imports `AGENTS.md` and `README.md` and adds a few notes for assistants. |
| `AGENTS.md` | Notes for any coding agent. |
| `.claude/skills/` | Optional helper skills (for example browser testing with Playwright). |

## 17. Clean code

- Keep code simple and easy to read. Prefer clear code over clever code.
- No unused code, files, imports or commented-out code.
- Short comments only where the "why" is not obvious. Each UI component starts with a small usage example.
- Use the `@/` import alias (`@/components/ui/Button`), not long `../../` paths.
- Fixed numbers that matter get a named constant at the top of the file (`const MAX_BYTES = 10_000;`).
- Make only the change that was asked for; do not restyle or rewrite other things on the way.
- Keep the README up to date when files, folders or settings change.

## 18. Recipes: how to add things

**A new section on the home page**

1. Create `components/sections/home/PricingSection.jsx`.
2. Make a `<Panel>` its root, start it with `<SectionHeader />` and wrap the content in the build wrapper. Use `Text`, `Button` and cards from `components/ui/`.
3. Add `<PricingSection />` in `app/page.js`.

```jsx
export default function PricingSection() {
  return (
    <Panel id="pricing" tone="light">
      <Container>
        <SectionHeader eyebrow="Pricing" title="Simple plans" text="Intro text here." />
      </Container>
      <Container className="mt-12 lg:mt-16">
        <BuildOnScroll className="grid gap-6 md:grid-cols-3">...</BuildOnScroll>
      </Container>
    </Panel>
  );
}
```

**A new page**

1. Create `app/about/page.js` (the folder name becomes the URL `/about`).
2. Create its sections in `components/sections/about/`. The first one is a `<PageHero>`, every other one a `<Panel>`.
3. Put the sections together in `app/about/page.js` and add its `metadata` (title, description).
4. Add the page to the header / footer links and to this README.

**A new reusable style**

1. Create a CSS file in `styles/` (for example `styles/cards.css`), or add to the file that matches the topic.
2. Write the classes inside `@layer components { ... }`, mobile first, media queries at the bottom.
3. Import the new file in `app/globals.css`.

**A new field in a form**

1. Add the field to the form component.
2. Add the same name, its type and max length to `lib/formFields.js`.

**A new outside service (script, iframe, API)**

1. Add its address to the Content Security Policy in `next.config.mjs`, with a comment.
2. Keep its keys in `.env` and read them only on the server.

**A new setting**

1. Decide if it really changes per environment. If not, keep it in code.
2. If yes: add it to `.env`, read it in one `lib/` helper with a safe default, and add it to the `.env` settings table above.

## 19. Checklist before pushing

- [ ] Files are in the right folder and named by the rules.
- [ ] Static text is in the JSX where it shows.
- [ ] No hard-coded colors; only roles.
- [ ] CSS: inside `@layer components`, mobile first, one labelled media query per size at the bottom, no nesting.
- [ ] No class list longer than about 8 Tailwind classes; no repeated class groups.
- [ ] GSAP imported only from `@/lib/gsap`, inside `matchMedia(MOTION_OK)`, "before" looks in CSS.
- [ ] No blur on big areas, no `:has()`, no permanent 3D.
- [ ] No secrets in code or in `NEXT_PUBLIC_` variables; `.env` not committed.
- [ ] No unused code, imports or files; README updated if structure or settings changed.
- [ ] `npm run lint` and `npm run build` pass.
- [ ] Checked on phone, tablet and desktop.
