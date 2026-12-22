# CryptoVault: Student Dashboard, Part 2

A student dashboard that remembers things on this device: the theme you picked, your display name and your task list. It keeps the filter in the address bar, shows a live clock, and tells you when the connection drops.

Built on the Part 1 dashboard (`index.html`, `style.css`, `settings.html`), with all the Part 2 work in one new file: `script.js`.

**Live site:** https://habibaabdallaha5-pixel.github.io/student-dashboard-part2/

![The dashboard in the dark theme, with a saved name and three tasks](screenshot.png)

## The five features

1. **Theme and name**: the theme button follows the device on the first visit, remembers your choice in `student-dashboard:theme`, and the name you save shows up in the greeting (`student-dashboard:name`). **Forget me** clears it.
2. **Task list**: add a task with the button or the Enter key, tick it done, delete it, and it is still there after a refresh (`student-dashboard:tasks`).
3. **Filter in the URL**: All, Pending and Done write `?filter=all`, `?filter=pending` and `?filter=done` into the address bar with `history.replaceState`, so the page never reloads and the Back button stays clean. Opening the link later restores the same filter.
4. **Live info**: a clock that updates every second from a single `setInterval`, and an offline banner driven by the `online` and `offline` events.
5. **Safety**: anything that comes from the user or from `localStorage` is written with `textContent`, never `innerHTML`. Bad JSON in storage falls back to a default instead of crashing the page.

## Files

| File | What it does |
| --- | --- |
| `index.html` | The dashboard page. `script.js` is linked at the very bottom, just before `</body>`. |
| `style.css` | All the styling, dark theme and light theme. |
| `script.js` | All of Part 2. |
| `settings.html` | The settings page from Part 1, unchanged. |
| `screenshot.png` | The picture above. |

## Run it locally

1. Open the folder in VS Code.
2. Right-click `index.html` → **Open with Live Server**.
3. Press F12, open the **Application** tab → **Local Storage**, and you can watch the three keys change as you use the page.

## Tested

64 checks in a real browser: the three storage keys, the exact button and greeting texts, the filter values and invalid values like `?filter=banana`, a reload keeping everything, the offline banner, the clock, no `innerHTML` anywhere in `script.js`, and the mobile layout at 375px.
