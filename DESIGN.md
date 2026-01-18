# Hospitality Advisor Design System

## Brand Position

Hospitality Advisor is a publishing platform for hospitality finance professionals. The design should communicate expertise, clarity, and trustworthiness. It should feel like a premium financial publication, not a startup landing page.

---

## Typography

### Font Stack

- **Headings:** Source Serif 4 (serif)
- **Body:** Inter (sans-serif)

### Type Scale

| Element | Size | Weight | Tracking |
|---------|------|--------|----------|
| H1 | 48-72px | 600 | -0.02em |
| H2 | 30-40px | 600 | -0.02em |
| H3 | 20-24px | 600 | -0.01em |
| Body | 16px | 400 | 0 |
| Small | 14px | 400 | 0 |
| Caption | 12px | 500 | 0.05em |

### Usage

- Headlines use the serif for editorial authority
- Body copy uses the sans-serif for readability
- Section labels use uppercase tracking for hierarchy

---

## Color Palette

### Primary

| Name | Hex | Usage |
|------|-----|-------|
| Black | #0a0a0a | Primary text, buttons |
| White | #ffffff | Backgrounds |

### Neutral

| Name | Hex | Usage |
|------|-----|-------|
| Gray 900 | #171717 | Headings |
| Gray 600 | #525252 | Body text |
| Gray 500 | #737373 | Secondary text |
| Gray 400 | #a3a3a3 | Muted text, labels |
| Gray 200 | #e5e5e5 | Borders |
| Gray 100 | #f5f5f5 | Subtle backgrounds |

### Accent

| Name | Hex | Usage |
|------|-----|-------|
| Mint | #3ecf8e | Primary accent, links |
| Mint Dark | #059669 | Hover states |

Accent color is used sparingly. It should draw attention to interactive elements and key information, not dominate the page.

---

## Spacing

Base unit: 4px

| Token | Value |
|-------|-------|
| xs | 4px |
| sm | 8px |
| md | 16px |
| lg | 24px |
| xl | 32px |
| 2xl | 48px |
| 3xl | 64px |
| 4xl | 96px |

### Section Spacing

- Page sections: 96px vertical padding
- Content blocks: 48px between major elements
- Related items: 24px between cards/list items

---

## Layout

### Container

- Max width: 1152px (72rem)
- Horizontal padding: 24px (mobile), 24px (desktop)

### Grid

- Articles page: Single column, stacked cards
- Homepage features: 3-column grid on desktop
- Article content: Single column, max-width 768px

---

## Components

### Buttons

**Primary**
- Background: #0a0a0a
- Text: #ffffff
- Border radius: 9999px (pill)
- Padding: 16px 32px
- Hover: #262626

**Secondary**
- Background: transparent
- Border: 1px solid #e5e5e5
- Text: #525252
- Hover: border color #3ecf8e

### Cards

- Background: #ffffff
- Border: 1px solid #e5e5e5
- Border radius: 16px
- Padding: 32px
- Hover: border color #3ecf8e at 50% opacity, subtle shadow

### Badges/Tags

- Background: #3ecf8e at 10% opacity
- Text: #059669
- Border radius: 9999px
- Padding: 4px 12px
- Font: 12px, medium weight, uppercase

### Input Fields

- Background: #ffffff
- Border: 1px solid #e5e5e5
- Border radius: 9999px
- Padding: 12px 20px
- Focus: border color #3ecf8e

---

## Interaction

### Hover States

- Links: color shift to mint
- Cards: border color change, subtle shadow
- Buttons: background color shift

### Transitions

- Duration: 200-300ms
- Easing: ease-out
- Properties: color, border-color, box-shadow, transform

### Motion

Keep motion minimal. Avoid:
- Parallax scrolling
- Floating animations on page load
- Excessive hover animations

Acceptable motion:
- Arrow icons shifting on hover
- Smooth color transitions
- Focus ring animations

---

## Content Guidelines

### Headlines

Write headlines that are direct and informative. Avoid:
- Buzzwords (revolutionize, transform, unlock)
- Vague promises (take your business to the next level)
- Excessive adjectives

Good: "Hotel Budgeting Best Practices for 2024"
Bad: "Revolutionary AI-Powered Insights to Transform Your Hotel's Financial Future"

### Body Copy

- Use active voice
- Keep sentences concise
- Define industry terms when first used
- Cite sources for statistics

### Labels and CTAs

- Section labels: short, descriptive (Articles, About, Topics)
- Button text: action-oriented (Read Articles, Subscribe, Learn More)
- Avoid exclamation marks

---

## Photography and Illustration

Not currently implemented. When added:

- Photography should be editorial in style
- Avoid stock photo cliches (handshakes, people pointing at screens)
- Prefer abstract or architectural imagery if illustration is needed
- No AI-generated imagery

---

## What to Avoid

- Gradient text except for minimal accent use
- Floating orbs, blobs, or mesh gradients as decoration
- "AI-powered" as a marketing term
- Emojis in professional content
- Excessive whitespace that feels empty rather than intentional
- Animations that serve no functional purpose
- Drop shadows that look dated
- Generic tech startup aesthetics

---

## File Structure

```
src/
  app/
    page.tsx          # Homepage
    about/
      page.tsx        # About page
    articles/
      page.tsx        # Article listing
      [slug]/
        page.tsx      # Article detail
    globals.css       # Global styles and CSS variables
    layout.tsx        # Root layout with metadata
  components/
    Header.tsx        # Site header
    Footer.tsx        # Site footer
  data/
    articles.ts       # Article content and helpers
```

---

## Implementation Notes

1. Use CSS custom properties for colors to enable easy theming
2. Tailwind classes should follow a consistent order: layout, spacing, typography, colors, effects
3. Prefer semantic HTML elements
4. Ensure color contrast meets WCAG AA standards
5. Test responsive behavior at 375px, 768px, and 1280px breakpoints
