# LYBRY UI Engineering Standards

## Icons
- Use `lucide-react` as the single approved interface icon source.
- Render icons through `src/components/Icon.tsx` so sizing, stroke, alignment and accessibility remain consistent.
- Do not use emoji, Unicode pictograms, text symbols, hand-drawn SVGs or platform-dependent glyphs as interface icons.
- Do not create bespoke icon paths. Use an existing Lucide icon or a documented alias.
- Icon-only controls require an accessible name; decorative icons must be hidden from assistive technology.
- Story illustrations, cover artwork and creator-uploaded media are content, not interface icons, and retain their own art direction.

## UI components
- Prefer established, accessible primitives over custom implementations.
- Reuse existing application components before creating another version.
- Use shadcn/ui and Radix primitives for suitable complex interactions once the project's Tailwind prefix and CSS architecture are integrated correctly.
- Do not introduce a second component framework or copy component source without reviewing accessibility, dependencies, theme tokens and compatibility.
- Keep business logic out of presentation primitives.

## Visual consistency
- Use semantic LYBRY design tokens rather than scattered one-off colours.
- Use Newsreader for editorial display, Manrope for interface and Literata for long-form reading.
- Treat light and dark themes as first-class.
- Follow shared spacing, radius, focus, motion and responsive rules.
- Avoid decorative glyphs, gratuitous gradients, glass effects and motion that do not improve the experience.

## Quality gates
- Check desktop, tablet and mobile layouts.
- Check keyboard navigation, focus visibility, accessible names and reduced motion.
- Check both themes and contrast for important controls and text.
- Run typecheck, lint for changed files and production build before requesting merge.
- Never claim checks passed until the corresponding result is verified.
