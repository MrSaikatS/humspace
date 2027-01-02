---
name: design-previews-in-app
description: Build design previews as a preview route inside the app, never as a separate HTML file
type: feedback
---

Show a design idea as a preview route under the route it belongs to, such as `/login/preview` for the login page. Do not build it as a separate HTML file. Asked for by the owner on 2027-01-02, and confirmed the same day as the way to do it for every page.

**Why:** The app already exists, so the owner saw no reason to rebuild its pages in separate HTML. A route also shows the real fonts, components, theme, and Header.

**How to apply:**

1. Add a `preview` folder with a `page.tsx` inside the folder of the route being designed. Keep the preview's own components in a `Preview` folder next to that page's components, such as `src/components/Login/Preview`.
2. When there are several designs, put them all on that one route with a small switcher, so the owner can compare them.
3. Make the designs work, with fake data or a fake delay where needed, because the owner judges a design by using it. See [[animation-feel]].
4. Call `notFound()` in production, so that the route is only visible during development.
5. For a design that belongs to the whole app, such as the Header or the text sizes, use a route under `/preview`. Those routes open without a login, through an exception in `src/proxy.ts`, so never show real data there.
6. Leave the real page unchanged until the owner picks a design and says to move it. Then delete the preview route and its components.

The preview at `/preview` belongs to the home page, and shows sample screens. Its "Songs" screen is an older idea for the song list and the player, with made-up songs. On 2027-01-02 the owner asked to keep that screen for later. Delete it when the real song list is built. The sample screens use the settled parts of [[design-system]], but none of them is an approved design.
