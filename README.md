# Case Study No. 17 – MEETBAR – RESPONSIVE CONTROL TOOLBAR FOR A VIDEO-CONFERENCING WEB APP

## A. Project Overview

**MEETBAR** is a frontend case study that implements a dark-themed, responsive control toolbar for a video-conferencing web application using HTML5, CSS3 Flexbox, and vanilla JavaScript.

**Problem it solves:** Video-conferencing toolbars must display meeting metadata (title and elapsed timer), primary meeting controls (Microphone, Camera, Share Screen, Chat, Participants, More), and a prominent Leave button without overlapping, clipping, or forcing horizontal scrolling across screen widths ranging from `320px` mobile phones to `1920px` widescreen monitors.

**Why Flexbox is used:** CSS Flexbox is designed for one-dimensional row and column layouts. It makes it straightforward to keep the centre control group horizontally centred on desktop using equal flexible side slots, wrap controls onto additional rows on smaller screens using `flex-wrap`, and reorder the Leave button below `600px` using `order`—all without CSS Grid, absolute positioning, or JavaScript layout calculations.

---

## B. Project Screenshots

### Desktop Layout (`1440px`)

![MEETBAR Desktop Toolbar at 1440px](screenshots/1440px.png)

### Tablet / Compact Desktop Layout (`768px`)

![MEETBAR Tablet Toolbar at 768px](screenshots/768px.png)

### Mobile Layout (`320px`)

![MEETBAR Mobile Toolbar at 320px](screenshots/320px.png)

---

## C. Technologies Used

- **HTML5**: Semantic document structure (`<main>`, `<footer>`, `<h1>`, `<time>`, `<button>`) and ARIA attributes (`role="toolbar"`, `role="group"`, `aria-label`).
- **CSS3 & CSS Flexbox**: Dark video-conferencing interface styling and all layout alignment.
- **Media Queries**: Breakpoint-driven responsive rules (`@media (max-width: 599px)`, `@media (min-width: 600px) and (max-width: 1199px)`, and `@media (min-width: 600px) and (max-width: 740px)`).
- **Vanilla JavaScript & Fetch API**: Dynamically fetches and injects the three separate HTML component partials into `index.html` using `async`/`await` and `Promise.all` (JavaScript is used solely for loading components, not for layout or styling).

### Key Flexbox Properties Used

- **`justify-content`**: Aligns items along the main axis—used to space the three toolbar sections (`space-between`), centre button groups (`center`), align the left/right slots (`flex-start` / `flex-end`), and demonstrate `space-between`, `space-around`, and `space-evenly` in `flexbox-demo.html`.
- **`align-items`**: Vertically centres items along the cross axis (`center`) so the title, timer, control buttons, and Leave button align cleanly.
- **`flex-grow`**: Allows `#left-group-container` and `#right-group-container` (`flex: 1 1 0`) to absorb equal remaining horizontal space on desktop, keeping `#center-group-container` centred.
- **`flex-wrap`**: Allows buttons inside `.center-group` (at `600px`–`1199px`) and `.meetbar-toolbar` (at `<= 599px`) to wrap onto additional rows instead of overflowing horizontally.
- **`order`**: Reorders the timer (`order: 1`), control buttons (`order: 2`), and Leave button (`order: 3`) on mobile viewports (`<= 599px`) without modifying the HTML DOM.
- **`gap`**: Provides consistent spacing between buttons and toolbar sections without relying on margins.

---

## D. Project Structure

```text
MEETBAR/
├── index.html
├── flexbox-demo.html
├── README.md
├── components/
│   ├── left-group.html
│   ├── center-group.html
│   └── right-group.html
├── css/
│   └── style.css
├── js/
│   └── components.js
├── assets/
│   └── icons/
│       └── favicon.svg
└── screenshots/
    ├── 320px.png
    ├── 768px.png
    ├── 1440px.png
    ├── axis-diagram-toolbar.png
    ├── axis-diagram-center-group.png
    ├── justify-space-between.png
    ├── justify-space-around.png
    └── justify-space-evenly.png
```

- **`index.html`**: Main application page containing the stage placeholder, a link to `flexbox-demo.html`, and the `<footer class="meetbar-toolbar">` container with three mount points.
- **`components/`**: Holds the three modular HTML partials (`left-group.html` for title and timer, `center-group.html` for the six control buttons, and `right-group.html` for the Leave button).
- **`css/`**: Contains `style.css`, which styles both the responsive toolbar and the Flexbox demonstration page.
- **`js/`**: Contains `components.js`, which loads the three HTML partials into `index.html` using `fetch()` and `async`/`await`.
- **`assets/`**: Stores static assets, including `assets/icons/favicon.svg`.
- **`screenshots/`**: Stores verified browser screenshots of the toolbar at key viewports, the axis diagrams, and the `justify-content` demonstrations.
- **`flexbox-demo.html`**: Dedicated page demonstrating Flexbox axes and `justify-content` distribution modes.

---

## E. Responsive Behaviour

### Desktop Widths (`600px` and above)

- Displays all three logical groups (`left-group`, `center-group`, `right-group`) in a horizontal Flexbox row.
- Both the **meeting title** (`MCA Project Discussion`) and **meeting timer** (`00:42:18`) are visible.
- Equal flexible side slots (`flex: 1 1 0`) keep the centre group horizontally centred relative to the entire toolbar (`0px` offset).
- Between `600px` and `1199px`, `.center-group` wraps into 2 or 3 balanced rows so all six `124 × 46px` buttons fit without overflow; at `1200px` and above, all six buttons sit on a single row.

### Mobile Widths (Below `600px` — `@media (max-width: 599px)`)

- **Meeting title**: Hidden (`display: none`) to save horizontal space.
- **Meeting timer**: Kept visible and centred on the top row (`order: 1`).
- **Button wrapping**: `.meetbar-toolbar` enables `flex-wrap: wrap` with `gap: 10px`, wrapping buttons onto multiple rows cleanly down to `320px` with no horizontal overflow.
- **Leave button ordering**: Using `display: contents` on the inner button wrappers and `order: 2` on `.control-btn` vs `order: 3` on `.leave-btn`, the red **Leave** button moves to the end of the control button row (after **More**) without changing the HTML order.
- **Minimum button dimensions**: Every control button (`124 × 46px`) and the Leave button (`104 × 46px`) exceeds the `44 × 44px` minimum touch target at every viewport.

---

## F. Flexbox Demonstrations

The separate [flexbox-demo.html](flexbox-demo.html) page (accessible from the `"Flexbox Demonstrations"` link on `index.html`) visually demonstrates:

1. **Main Axis and Cross Axis**:
   - The **main axis** follows `flex-direction` (horizontal when `flex-direction: row`), and the **cross axis** runs perpendicular to it (vertical).
   - **Diagram A** illustrates the main toolbar container; **Diagram B** illustrates the six-button centre group container.
2. **`justify-content` Distributions** (each using an identical `720px` max-width container and five identical `80 × 48px` items on desktop):
   - **`space-between`**: First item at the start edge, last item at the end edge, equal space between adjacent items.
   - **`space-around`**: Equal space around each item, making outer edge spaces half the size of spaces between adjacent items.
   - **`space-evenly`**: Identical spacing between all items and at both container edges.

### Axis Diagrams

![Main Toolbar Axis Diagram](screenshots/axis-diagram-toolbar.png)

![Centre Group Axis Diagram](screenshots/axis-diagram-center-group.png)

### `justify-content` Demonstrations

![justify-content: space-between](screenshots/justify-space-between.png)

![justify-content: space-around](screenshots/justify-space-around.png)

![justify-content: space-evenly](screenshots/justify-space-evenly.png)

---

## G. Analytical Questions

### Q1. Explain the shorthand `flex: 1 1 0` and how it differs from `flex: none`.

The `flex` shorthand combines three properties in order: `flex-grow`, `flex-shrink`, and `flex-basis`:

- **`flex: 1 1 0`** sets `flex-grow: 1`, `flex-shrink: 1`, and `flex-basis: 0`. Starting from a hypothetical size of `0`, the item is allowed to **grow** equally with any other `flex-grow: 1` siblings when extra space is available, and **shrink** proportionally when space is tight. In MEETBAR, giving both `#left-group-container` and `#right-group-container` `flex: 1 1 0` makes them share remaining space equally, which keeps the centre group horizontally centred regardless of differences in left/right content width.
- **`flex: none`** is shorthand for `flex: 0 0 auto`. It disables both growing (`0`) and shrinking (`0`), so the item stays strictly at its content/explicit size (`auto`) and neither expands into free space nor compresses when space decreases.

### Q2. Why does changing the visual order with the `order` property raise accessibility concerns?

The CSS `order` property changes **only the visual rendering order**, while the underlying **DOM order remains unchanged**:

- **Keyboard navigation**: Pressing `Tab` follows the DOM order, not the CSS `order`. If visual order diverges sharply from DOM order, focus appears to jump unpredictably across the screen for sighted keyboard users.
- **Screen readers**: Assistive technologies read elements in DOM order, which can conflict with visual instructions or spatial layout.
- **Why logical HTML order should be maintained**: Keeping the HTML in its natural reading order (`left` → `centre` → `right`) ensures keyboard and screen-reader users experience a predictable sequence. In MEETBAR, the Leave button is already last in the DOM, so `order: 3` on mobile aligns with its natural DOM position rather than scrambling focus order.

### Q3. When would CSS Grid be a better choice than Flexbox for this toolbar?

- **Flexbox is one-dimensional**: It excels at laying out items along a single axis (a row or a column) and distributing space or wrapping items along that axis. Because MEETBAR is a single horizontal bar of groups and buttons that wraps into rows on narrow screens, Flexbox is a natural, lightweight fit.
- **CSS Grid is two-dimensional**: Grid excels when you need simultaneous **row and column alignment**—for example, aligning buttons into strict fixed-width columns across multiple rows, or building a multi-area video-conferencing layout (stage + sidebar + header + footer) where items must align to both horizontal and vertical tracks at the same time.

---

## H. Testing

Verified across 10 viewport widths in Playwright (headless Chromium) with `0` console errors, `0` failed network requests, and `0` overlapping controls:

| Viewport | Overflow | Button Dimensions (`control` / `Leave`) | Title Visible | Timer Visible | Centre Offset | Mobile Leave Order |
| --- | --- | --- | --- | --- | --- | --- |
| `320px` | No | `124 × 46px` / `104 × 46px` | Hidden | Yes | N/A (wrapped) | After `More` |
| `375px` | No | `124 × 46px` / `104 × 46px` | Hidden | Yes | N/A (wrapped) | After `More` |
| `599px` | No | `124 × 46px` / `104 × 46px` | Hidden | Yes | N/A (wrapped) | After `More` |
| `600px` | No | `124 × 46px` / `104 × 46px` | Visible | Yes | `0px` | Right group |
| `768px` | No | `124 × 46px` / `104 × 46px` | Visible | Yes | `0px` | Right group |
| `1024px` | No | `124 × 46px` / `104 × 46px` | Visible | Yes | `0px` | Right group |
| `1199px` | No | `124 × 46px` / `104 × 46px` | Visible | Yes | `0px` | Right group |
| `1200px` | No | `124 × 46px` / `104 × 46px` | Visible | Yes | `0px` | Right group |
| `1440px` | No | `124 × 46px` / `104 × 46px` | Visible | Yes | `0px` | Right group |
| `1920px` | No | `124 × 46px` / `104 × 46px` | Visible | Yes | `0px` | Right group |

---

## I. Outcome

**The toolbar adapts across widths with the required item order.**

Using Flexbox properties (`justify-content`, `align-items`, `flex-grow`, `flex-wrap`, `order`, and `gap`) alongside responsive media queries, MEETBAR maintains a centred three-group layout on desktop (`>= 600px`) and transitions cleanly to a wrapped, touch-friendly mobile layout (`<= 599px`) with the meeting title hidden, the timer preserved, and the Leave button positioned at the end of the control row.

---

## J. How to Run

Because `js/components.js` uses the browser `fetch()` API to load the HTML partials from `components/`, the project **must be served over an HTTP development server** (opening `index.html` directly via `file://` will be blocked by browser CORS rules).

1. Open a terminal in the `MEETBAR/` directory:
   ```bash
   cd MEETBAR
   ```
2. Start a local HTTP server (for example, using Python):
   ```bash
   python3 -m http.server 8080
   ```
3. Open `http://localhost:8080` in your browser.
4. Click **Flexbox Demonstrations** (or visit `http://localhost:8080/flexbox-demo.html`) to view the axis diagrams and `justify-content` examples.
