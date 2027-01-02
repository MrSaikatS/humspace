---
name: button-sizes
description: Every button gets its height, padding, and corners from the sizes in button.tsx, never from classes of its own
type: feedback
---

Buttons must match in size, padding, margin, and corner radius across the whole app. Asked for by the owner on 2027-01-03.

**Why:** The owner expects this of a production-grade app. Until then, the large buttons set their own sizes in four files, and their padding had already drifted apart.

**How to apply:** Choose a `size` from `src/components/shadcnui/button.tsx`, and add a new one there if none fits. Do not write height, padding, text size, or radius classes on a button. Only its place on the page, such as `w-full` or a margin, belongs in the component that uses it.

- `xl` is for the main buttons of a page. The project added it, so keep it when updating the file from shadcn.
- `default` and `icon` are for the Header and other tight places. They have the same height.
- Put `gap-3` between buttons that are next to each other.
- The button inside the password field is an exception, because it fills the height of the field.

For a link, wrap `buttonVariants()` in `cn()`. Otherwise the transparent border of every button hides the border of the `outline` one. See [[button-icons]] and [[design-system]].
