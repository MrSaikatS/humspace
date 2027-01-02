---
name: spacing-and-corners
description: The corner radius of each kind of element, and the space at the sides of a page, inside cards, and between elements
type: project
---

Use these values on every page. The agent set them on 2027-01-03 from what the login card, the Header, and the buttons already used. The owner saw them in a list and in a preview, and did not object.

| Corners                       | Class          | Pixels |
| ----------------------------- | -------------- | ------ |
| Covers in a list              | `rounded-md`   | 8      |
| Buttons, fields, and rows     | `rounded-lg`   | 10     |
| Menus                         | `rounded-xl`   | 14     |
| Cards, the Header, the player | `rounded-2xl`  | 18     |
| Filters and the play button   | `rounded-full` |        |

| Space                                  | Class   | Pixels |
| -------------------------------------- | ------- | ------ |
| Sides of a page, which is `max-w-7xl`  | `px-6`  | 24     |
| Inside a card                          | `p-6`   | 24     |
| Between cards, or a title and its page | `gap-6` | 24     |
| Between buttons, or the parts of a row | `gap-3` | 12     |
| Around the floating Header and player  | `px-3`  | 12     |

**Why:** One set of values makes every page look like part of the same app, which the owner asked for when settling [[button-sizes]].

**How to apply:** The login card has more space inside, because it is the only thing on its page. See [[surfaces]].
