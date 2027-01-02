---
name: text-sizes
description: The app has seven text sizes named after their use, from the "Compact" set that the owner chose
type: project
---

All text uses one of seven sizes, which are the `type-*` classes in `src/app/globals.css`. The owner chose this set, called "Compact", over "Balanced" and "Large" on 2027-01-03.

| Class           | Use it for                           |
| --------------- | ------------------------------------ |
| `type-display`  | The headline of the home page        |
| `type-headline` | The error page and the 404 page      |
| `type-title`    | The title of every other page        |
| `type-section`  | Titles of cards, popups, and parts   |
| `type-lead`     | The text below a large headline      |
| `type-body`     | Song titles, fields, and normal text |
| `type-small`    | Artists, times, labels, and tables   |

**Why:** The app had eleven sizes and no rule for them. The agent suggested "Balanced", but the owner found that the titles of "Compact" fit the name of the app in the Header.

**How to apply:** Do not use Tailwind sizes such as `text-sm` in the app. There are three exceptions:

- The name in the Header keeps its own size, because the set was chosen to fit it.
- Buttons get their text size from [[button-sizes]].
- Fields are 16 pixels on a phone and 14 on a desktop, which is the shadcn default. Safari on an iPhone zooms into the page when the text of a field is smaller than 16 pixels.

The label, field, and toast files in `src/components/shadcnui` use `type-small` in place of `text-sm`. Keep that when updating them from shadcn. Never name a size `text-*`, because `cn` takes it for a color and drops it.
