# React Components - Design

## TailwindCSS

### index.css

1. Init index.css with this and do not touch it

`@import "tailwindcss"
 @custom-variant dark (&:where(.dark, .dark *))
 @media (prefers-reduced-motion: no-preference) {
  @layer base {
 *,
 *::before,
 *::after {
   transition-property: color, background-color;
   transition-duration: 200ms;
   transition-timing-function: ease;
 }
  }
}`

- #### Color rules

1. Do not add too many colors unnecessarily
2. Only Tailwindcss native colors

## JSX Component

### Structure

1. Do not wrap with `div` where a semantic tag fits
2. Add accessibility according to typical practice

- #### Icons

1. `lucide-react` with parameters only when needed, `flaticons` for test images

## Project Preferences

1. Take a look at the `index.css`pattern
2. Generate a component wise code one by one when prompted `next`
3. For each `next` prompted with - only changed `index.css`,`component-name.jsx` for that react component, not necessarily full/repeated codes unnecessarily when prompted each time.

## Project Resources
