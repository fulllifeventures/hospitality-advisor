# Article Style Guide

Guidelines for creating consistent, readable articles on Hospitality Advisor.

---

## Layout Principles

### Single Column First
- **Default to single-column layouts** for article body content
- Single column maximizes readability and keeps the reader focused
- Use `max-w-3xl` (768px) for body text content

### When to Use Multiple Columns
Only use multi-column layouts when:
1. **Comparison tables** - Side-by-side feature comparisons
2. **Card grids** - When showing 3-4 equal items (stats, features, steps)
3. **Image + text pairs** - One image alongside explanatory text

**Critical rule:** If using multiple columns, ALL columns must have content. Never leave empty or sparse columns.

### Grid Guidelines
```
Stats bar:        grid-cols-2 md:grid-cols-4 (always 4 items)
Feature cards:    grid md:grid-cols-2 or md:grid-cols-3 (always fill all)
Comparison:       Two columns only when comparing two things
```

---

## Content Structure

### Article Sections (in order)
1. **Hero** - Full-width image with title overlay OR clean header with featured image below
2. **Stats Bar** - 4 key statistics (always exactly 4)
3. **Intro** - Single column, 1-2 paragraphs setting context
4. **Body Sections** - Single column primary, occasional 2-col for visual variety
5. **Bottom Line** - Single column summary
6. **Sources** - List of references
7. **CTA** - Call to action for more articles

### Section Spacing
```
Standard sections:    py-16 md:py-20
Intro section:        py-12 md:py-16
Stats bar:            py-12 md:py-16
Sources/footer:       py-12
```

---

## Typography

### Headings
- H1: `text-3xl sm:text-4xl md:text-5xl` - Article title only
- H2: `text-3xl sm:text-4xl` - Main section headings
- H3: `text-xl font-semibold` - Subsection headings

### Body Text
- Primary: `text-neutral-600 leading-relaxed`
- Emphasis: `<strong className="text-neutral-900">`
- Small/secondary: `text-sm text-neutral-500`

### Font Families
- Headings: `font-[family-name:var(--font-serif)]`
- Body: System font (default)

---

## Visual Elements

### No Emojis
Never use emojis in articles. Use SVG icons instead:
```tsx
// Bad
<span>🔐</span>

// Good
<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="..." />
</svg>
```

### Colors
- Primary green: `#059669` (text), `#3ecf8e` (accents)
- Backgrounds: `bg-neutral-50`, `bg-neutral-100`
- Borders: `border-neutral-200`
- Text: `text-neutral-900` (headings), `text-neutral-600` (body), `text-neutral-500` (secondary)

### Cards & Containers
```tsx
// Standard card
<div className="bg-white border border-neutral-200 rounded-2xl p-6">

// Highlight box
<div className="bg-[#059669]/10 border border-[#059669]/20 rounded-2xl p-8">
```

---

## Images

### Hero Images
- Full-width with gradient overlay for text readability
- Or: Featured image below header at `max-w-4xl`

### Inline Images
- Use `image-reveal` class for scroll animation
- Always include descriptive alt text
- Wrap in `rounded-2xl overflow-hidden`

---

## Animations

### Scroll Animations
Apply `animate-on-scroll` class to elements that should fade in:
```tsx
<div className="animate-on-scroll">Content</div>
<div className="animate-on-scroll delay-100">Delayed content</div>
```

Delay values: `delay-100`, `delay-200`, `delay-300`

---

## Checklist Before Publishing

- [ ] Single-column layout for body content
- [ ] Multi-column sections have all columns filled
- [ ] Exactly 4 stats in stats bar
- [ ] No emojis (use SVG icons)
- [ ] All images have alt text
- [ ] Sources section included
- [ ] Consistent spacing between sections
- [ ] Mobile responsive (test at 375px width)
