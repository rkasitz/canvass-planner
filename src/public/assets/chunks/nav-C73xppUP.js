const fi=`/* stylesheet.org â€” a small, standards-compliant CSS framework.
 *
 * Semantic HTML + a handful of utility classes. No custom tags, no IDs, no
 * JavaScript. Write a normal page (header / main / footer, one h1 in main,
 * sections by depth) and it looks right; reach for a class only where HTML has
 * no element for the job (layout and a few presentational components).
 *
 * The file is in five sections. A theme only ever changes section 2.
 *   1. RESET          â€” constant
 *   2. THEME TOKENS   â€” :root variables (colour, type, space, shape)
 *   3. LAYOUT         â€” constant: row, column, grid, flow, stretch
 *   4. ELEMENTS       â€” constant: semantic tags styled directly
 *   5. COMPONENTS     â€” constant: panel, card, chip, buttons, status, paging, menu
 *
 * Layout model: children of .row / .column take their natural size and stack
 * from the start â€” a fixed item is just a width/height, no class. .stretch is
 * the one flexing element (empty = a spacer; with content = a flexible region;
 * .stretch-2 / .stretch-3 weight the shares).
 */

/* ============================================================
   1. RESET
   ============================================================ */
*,
*::before,
*::after {
    box-sizing: border-box;
}

* {
    margin: 0;
}

html {
    -webkit-text-size-adjust: 100%;
    scroll-behavior: smooth;
}

body {
    min-height: 100vh;
    overflow-x: hidden;
    display: flex;
    flex-direction: column;
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
}

img,
svg,
video {
    max-width: 100%;
    height: auto;
    display: block;
}

:root {
    /* colour */
    --bg: #fffdf3;
    /* warm cream page base */
    --surface: #ffffff;
    /* panels, cards, the intro area */
    --surface-soft: #fff6cf;
    /* nested panels / soft fills */
    --section-bg: #fff2bb;
    /* pale sunny yellow */
    --band: #ffe79a;
    /* slightly darker â€” the full-width section band */
    --pad: 28px;
    /* content side padding */
    --header-bg: #ffd21a;
    /* bright sunshine yellow â€” the menu */
    --header-bg-2: #ffe066;
    /* paler band for a stacked sub-nav */
    --header-bg-3: #fff2b3;
    /* paler still for the third-level page bar */
    --fg: #3a2f12;
    /* warm dark-brown text */
    --heading: #2a2008;
    --muted: #897946;
    --border: #f0e3a4;
    /* warm gold border */
    --border-strong: #e3cf78;
    --accent: #c25e0d;
    /* warm orange â€” buttons, links, active */
    --accent-hover: #a44d09;
    --accent-fg: #ffffff;
    --accent-tint: #ffeeb0;
    /* warm light â€” hovers, focus, quotes */
    --accent-2: #0d9488;
    /* teal â€” for "active" chips/badges */
    --accent-2-tint: #d5f3ef;
    --code-bg: #2a2410;
    /* warm dark code block */
    --code-fg: #f0e6c4;
    /* syntax highlighting â€” bright tokens on the warm-dark code block */
    --hl-tag: #7cc4ff;
    /* html tags Â· css at-rules */
    --hl-attr: #f0c66b;
    /* html attributes Â· css properties */
    --hl-value: #8fe0a0;
    /* html attribute values Â· css values Â· js strings */
    --hl-comment: #9b9b9b;
    /* comments, any language â€” grey */
    --hl-kw: #cbb6f5;
    /* js keywords */
    --hl-fn: #7fd6e0;
    /* js function and method names */
    --hl-num: #f0a98a;
    /* js numbers */
    --ok-fg: #04603e;
    --ok-bg: #e9fbf2;
    --ok-bd: #a6e9c8;
    --err-fg: #ad1b14;
    --err-bg: #fdf0ef;
    --err-bd: #f6c9c6;
    --info-fg: #2f4ad6;
    --info-bg: #eef1ff;
    --info-bd: #c5cefb;
    --warn-fg: #9a5a05;
    --warn-bg: #fff4d6;
    --warn-bd: #f3df9a;
    /* type */
    --font: system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
    --font-hand: 'Snell Roundhand', 'Bradley Hand', 'Segoe Script', cursive;
    /* the handwritten wordmark / hero title */
    --mono: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
    /* space + shape */
    --gap: 16px;
    /* the one spacing rhythm â€” content flow, rows, columns, grids */
    --sep-1: 28px;
    /* section separation, by nesting depth â€” first levelâ€¦ */
    --sep-2: 20px;
    /*   â€¦one level inâ€¦ */
    --sep-3: 14px;
    /*   â€¦two levels in */
    --radius: 14px;
    --radius-sm: 9px;
    --radius-pill: 999px;
    --maxw: 1040px;
    --shadow-sm: 0 1px 2px rgba(120, 90, 10, 0.05), 0 1px 3px rgba(120, 90, 10, 0.07);
    --shadow-md: 0 6px 14px -4px rgba(120, 90, 10, 0.13), 0 2px 6px -2px rgba(120, 90, 10, 0.07);
    --shadow-lg: 0 20px 30px -12px rgba(120, 90, 10, 0.20);
}



/* ============================================================
   3. LAYOUT  â€” structure only; references --gap, never colour
   ============================================================ */
.row,
.column {
    display: flex;
    gap: var(--gap);
}

.row {
    flex-direction: row;
}

.column {
    flex-direction: column;
}

.row>*,
.column>* {
    flex: 0 0 auto;
    min-width: 0;
    min-height: 0;
}

/* natural size, from the start */
.stretch {
    flex: 1 1 0;
    min-width: 0;
    min-height: 0;
}

/* eats / shares the remainder */
.stretch-2 {
    flex-grow: 2;
}

.stretch-3 {
    flex-grow: 3;
}

.grid {
    display: grid;
    gap: var(--gap);
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
}

/* minmax(0, 1fr): columns stay equal even when one holds something wide, such as a code block
   with long lines; the wide thing scrolls inside its own box instead of widening its column */
.grid.cols-2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
}

.grid.cols-3 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
}

.grid.cols-4 {
    grid-template-columns: repeat(4, minmax(0, 1fr));
}

.flow {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    align-items: center;
}

/* explicit grids collapse gracefully on narrow screens */
@media (max-width: 860px) {

    .grid.cols-3,
    .grid.cols-4 {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

@media (max-width: 680px) {

    .grid.cols-2,
    .grid.cols-3,
    .grid.cols-4 {
        grid-template-columns: minmax(0, 1fr);
    }
}

/* ============================================================
   4. ELEMENTS  â€” semantic tags styled directly
   ============================================================ */
body {
    background: radial-gradient(130% 760px at 50% 120px, #fff5d3, #ffffff);
    /* light main-area glow: warm light centre just under the top of main, easing out to white over a distance wider than the screen */
    color: var(--fg);
    font-family: var(--font);
    font-size: 16px;
    line-height: 1.65;
}

/* typography */
h1,
h2,
h3,
h4,
h5,
h6 {
    color: var(--heading);
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.015em;
}

h1 {
    font-size: 2rem;
}

h2 {
    font-size: 1.5rem;
}

h3 {
    font-size: 1.2rem;
    letter-spacing: -0.01em;
}

h4 {
    font-size: 1.02rem;
    letter-spacing: 0;
}

h5,
h6 {
    font-size: 0.9rem;
    letter-spacing: 0;
}

/* Headings carry no spacing of their own. Within a part everything is one gap; the only
   margin in the flow is a section's own top margin (see the sections rules below), and a
   heading is always its section's first child, so it sits flush with nothing to reset. */
a {
    color: var(--accent);
    text-decoration: none;
    transition: color 0.15s ease;
}

a:hover {
    color: var(--accent-hover);
    text-decoration: underline;
}

strong {
    font-weight: 650;
    color: var(--heading);
}

small {
    color: var(--muted);
    font-size: 0.875em;
}

ul,
ol {
    padding-left: 1.4em;
}

li {
    margin: 5px 0;
}

li::marker {
    color: var(--accent);
}

/* description list â€” term â†’ description pairs, laid out as two columns */
dl {
    display: grid;
    grid-template-columns: max-content 1fr;
    gap: 8px 18px;
}

dt {
    font-weight: 600;
    color: var(--heading);
}

dd {
    color: var(--fg);
}

hr {
    border: none;
    border-top: 1px solid var(--border);
}

code {
    font-family: var(--mono);
    font-size: 0.88em;
    background: var(--surface-soft);
    border: 1px solid var(--border);
    padding: 0.1em 0.4em;
    border-radius: 6px;
}

pre {
    background: var(--code-bg);
    color: var(--code-fg);
    border-radius: var(--radius-sm);
    padding: 16px 18px;
    overflow-x: auto;
    box-shadow: var(--shadow-sm);
    font-size: 0.85rem;
    line-height: 1.6;
    width: 100%;
    max-width: 54rem;
    margin-inline: auto;
}

/* one consistent width (fills to the cap, not to its content), centred, a touch narrower than the content â€” and it fills once the screen itself is narrower */
/* a captioned code block: the figure is the centred, capped unit; the code fills it and the short caption sits beneath, aligned to the code's left edge */
figure:has(> pre) {
    width: 100%;
    max-width: 54rem;
    margin-inline: auto;
}

figure:has(> pre)>pre {
    max-width: 100%;
}

pre code {
    background: none;
    border: none;
    padding: 0;
    color: inherit;
    font-size: inherit;
}

/* syntax highlighting: a language tab pinned to the top-right, and per-token colours.
   Spans are baked into the markup â€” <code class="html|css|js"> with .tag/.attr/.value/.comment inside. */
pre {
    position: relative;
}

/* positioning context for the language tab */
pre>code[class] {
    display: block;
    padding-top: 14px;
}

/* reserve room so the tab clears the first line */
pre>code[class]::before {
    position: absolute;
    top: 0;
    right: 0;
    padding: 3px 11px;
    font-family: var(--font);
    font-size: 0.66rem;
    font-weight: 700;
    letter-spacing: 0.09em;
    text-transform: uppercase;
    color: var(--code-fg);
    background: rgba(255, 255, 255, 0.06);
    border-left: 1px solid rgba(255, 255, 255, 0.14);
    border-bottom: 1px solid rgba(255, 255, 255, 0.14);
    border-radius: 0 var(--radius-sm) 0 var(--radius-sm);
}

pre>code.html::before {
    content: "html";
}

pre>code.css::before {
    content: "css";
}

pre>code.js::before {
    content: "javascript";
}

code.html {
    color: #f5f5f5;
}

/* html: plain element text reads white, not the warm cream */
pre code .tag {
    color: var(--hl-tag);
}

pre code .attr {
    color: var(--hl-attr);
}

pre code .value {
    color: var(--hl-value);
}

pre code .comment {
    color: var(--hl-comment);
}

pre code .kw {
    color: var(--hl-kw);
}

pre code .fn {
    color: var(--hl-fn);
}

pre code .num {
    color: var(--hl-num);
}

blockquote {
    padding: 10px 18px;
    border-left: 3px solid var(--accent);
    background: var(--accent-tint);
    border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
    color: var(--fg);
}

/* figure: a block (image, code) tied to its caption â€” the caption is part of the
   component, sitting tight at a fixed distance, outside the flow rhythm */
figure {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

figcaption {
    color: var(--muted);
    font-size: 0.9em;
    text-align: center;
}

/* caption centred beneath the block */

/* header: the site chrome â€” a bright sunshine-yellow menu, sticky, stacked bars */
header {
    position: sticky;
    top: 0;
    z-index: 10;
    background: var(--header-bg);
    border-bottom: 2px solid rgba(0, 0, 0, 0.08);
    box-shadow: 0 2px 10px rgba(180, 130, 10, 0.20);
}

nav {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 14px;
}

nav>a,
nav>span {
    font-weight: 700;
    color: var(--heading);
    letter-spacing: -0.01em;
}

/* a bar's title */
nav>a:hover {
    text-decoration: none;
}

nav>ul {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 2px;
    margin: 0;
    padding: 0;
    list-style: none;
}

nav>ul>li {
    margin: 0;
}

nav ul a {
    display: block;
    padding: 7px 13px;
    border-radius: 8px;
    white-space: nowrap;
    color: var(--fg);
    font-size: 0.95rem;
    font-weight: 500;
    text-decoration: none;
    transition: background 0.15s, color 0.15s;
}

nav ul a:hover {
    background: rgba(0, 0, 0, 0.07);
    color: var(--heading);
    text-decoration: none;
}

nav a[aria-current] {
    background: var(--accent);
    color: #fff;
}

nav a[aria-current]:hover {
    background: var(--accent);
    color: #fff;
}

header>nav {
    padding: 12px 28px;
}

header>nav:first-of-type>a {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    font-family: var(--font-hand);
    font-weight: 700;
    font-size: 1.7rem;
    letter-spacing: 0;
    line-height: 1;
}

/* brand: sun icon + bold handwritten wordmark */
header>nav:first-of-type>a img {
    width: 32px;
    height: 32px;
    display: block;
}

header>nav:first-of-type>ul {
    margin-left: auto;
}

/* brand left, links right */
header>nav~nav {
    border-top: 1px solid rgba(0, 0, 0, 0.08);
    background: var(--header-bg-2);
    padding-top: 9px;
    padding-bottom: 9px;
}

header>nav~nav>span {
    font-size: 0.85rem;
    color: var(--accent-hover);
    text-transform: uppercase;
    letter-spacing: 0.05em;
}

header>nav~nav ul a {
    font-size: 0.9rem;
}

/* third-level page bar: a paler band under the section bar */
header>nav~nav~nav {
    background: var(--header-bg-3);
    padding-top: 8px;
    padding-bottom: 8px;
}

header>nav~nav~nav>span {
    font-size: 0.8rem;
}

header>nav~nav~nav ul a {
    font-size: 0.88rem;
    padding: 5px 11px;
}

/* the third bar keeps to one row: a section with many pages scrolls sideways instead of
   wrapping, so the header is always the same height and in-page links land just below it.
   Where scroll-initial-target exists, the bar opens scrolled to the current page. */
header>nav~nav~nav {
    flex-wrap: nowrap;
}

header>nav~nav~nav>ul {
    flex-wrap: nowrap;
    min-width: 0;
    overflow-x: auto;
    scrollbar-width: thin;
    scrollbar-color: var(--border-strong) transparent;
}

header>nav~nav~nav a[aria-current] {
    scroll-initial-target: nearest;
}

/* narrower screens pin fewer bars: at the top of the page nothing changes, but the lower
   bars scroll away. â‰¤1100px the third bar and below go, â‰¤900px the second, â‰¤600px all of it.
   The header steps aside (display: contents) so each bar sticks on its own; it hands its
   yellow to the brand bar and its bottom edge to the last bar. The second bar sticks just
   under the brand bar, whose height is its 12px padding and one row of links. */
@media (max-width: 1100px) {
    header {
        display: contents;
    }

    header>nav {
        position: relative;
        z-index: 10;
    }

    header>nav:first-of-type {
        position: sticky;
        top: 0;
        z-index: 12;
        background: var(--header-bg);
    }

    header>nav:nth-of-type(2) {
        position: sticky;
        top: calc(24px + 0.95rem * 1.65 + 14px);
        z-index: 11;
    }

    header>nav:last-of-type {
        border-bottom: 2px solid color-mix(in srgb, var(--header-bg), #000 8%);
        box-shadow: 0 2px 10px rgba(180, 130, 10, 0.20);
    }
}

@media (max-width: 900px) {
    header>nav:nth-of-type(2) {
        position: relative;
        top: auto;
    }
}

@media (max-width: 600px) {
    header>nav:first-of-type {
        position: relative;
        top: auto;
    }
}

/* the lowest pinned bar takes the header's shadow once it is stuck (where scroll-state queries exist) */
@media (max-width: 1100px) and (min-width: 901px) {

    header>nav:nth-of-type(2),
    header>nav:only-of-type {
        container-type: scroll-state;
    }
}

@media (max-width: 900px) and (min-width: 601px) {
    header>nav:first-of-type {
        container-type: scroll-state;
    }
}

@container scroll-state(stuck: top) {
    header>nav::after {
        content: "";
        position: absolute;
        inset: 0;
        box-shadow: 0 2px 0 color-mix(in srgb, var(--header-bg), #000 8%), 0 4px 10px rgba(180, 130, 10, 0.20);
        pointer-events: none;
    }
}

/* nav dropdowns (no JS): a nested <ul> in <details> (click) or bare (hover/focus) */
nav li {
    position: relative;
}

nav li>ul,
nav details>ul {
    position: absolute;
    top: calc(100% + 6px);
    left: 0;
    z-index: 20;
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 210px;
    margin: 0;
    padding: 6px;
    list-style: none;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    box-shadow: var(--shadow-md);
}

nav li>ul li,
nav details>ul li {
    margin: 0;
}

nav summary {
    display: block;
    padding: 7px 13px;
    border-radius: 8px;
    cursor: pointer;
    color: var(--fg);
    font-size: 0.95rem;
    font-weight: 500;
    list-style: none;
}

nav summary:hover {
    background: rgba(0, 0, 0, 0.07);
    color: var(--heading);
}

nav summary::-webkit-details-marker {
    display: none;
}

nav summary::after {
    content: "  â–¾" / "";
    color: var(--muted);
}

nav details[open]>summary {
    background: rgba(0, 0, 0, 0.07);
    color: var(--heading);
}

nav details[open]>summary::after {
    content: "  â–´" / "";
}

nav li:has(> ul)>a::after {
    content: "  â–¾" / "";
    color: var(--muted);
}

nav li>ul {
    visibility: hidden;
    opacity: 0;
    transform: translateY(-4px);
    transition: opacity 0.12s ease, transform 0.12s ease, visibility 0.12s;
}

nav li:hover>ul,
nav li:focus-within>ul {
    visibility: visible;
    opacity: 1;
    transform: none;
}

/* a category on the Components bar stays lit while the current page is one of its items */
header>nav~nav li:has(> ul a[aria-current])>a {
    background: var(--accent);
    color: #fff;
}

header>nav~nav li:has(> ul a[aria-current])>a:hover {
    background: var(--accent);
    color: #fff;
}

/* main: a white intro with a warm radial glow; sections sit on pale yellow */
main {
    flex: 1 0 auto;
    /* grow to fill: footer sticks to the bottom */
    width: 100%;
    max-width: var(--maxw);
    margin: 0 auto;
    padding: 44px var(--pad) 0;
    display: flex;
    flex-direction: column;
    gap: 0;
    /* no background here â€” the intro shows the body glow through, full-width with no edge */
}

/* darker band filler â€” keeps short pages banded all the way down to the footer */
main::after {
    content: "";
    flex: 1 0 auto;
    margin-inline: calc(var(--pad) * -1);
    background: var(--band);
    box-shadow: 0 0 0 100vw var(--band);
    clip-path: inset(0 -100vw);
}

main>h1 {
    font-size: clamp(1.9rem, 4vw, 2.5rem);
    letter-spacing: -0.025em;
    line-height: 1.12;
}

main>h1+p {
    max-width: 72ch;
    font-size: 1.15rem;
    color: var(--muted);
}

/* a top-level feature list (e.g. the homepage goals): roomy, a lead line each */
main>ul {
    padding-left: 1.3em;
    max-width: 70ch;
}

main>ul>li {
    margin: 0 0 18px;
}

main>ul>li:last-child {
    margin-bottom: 0;
}

main>ul>li>strong {
    font-size: 1.05rem;
}

main>ul>li>p {
    margin-top: 4px;
    color: var(--muted);
}

/* A section is the always-on structural unit â€” one around each heading and its content,
   nested to mirror the outline. Flow spacing is two rules and nothing else:
     â€¢ content rides one --gap, imposed by the container on its direct children (any element);
     â€¢ a subsection carries the between-part margin --sep, which tightens with nesting depth.
   Only sections set a margin; a first child is always flush. */
section {
    display: flex;
    flex-direction: column;
}

main>*,
main section>* {
    margin-top: var(--gap);
}

/* content rhythm */
main> :first-child,
main section> :first-child {
    margin-top: 0;
}

/* first child flush */

main>* {
    --sep: var(--sep-1);
}

/* separation tightens with depth */
main section>* {
    --sep: var(--sep-2);
}

main section section>* {
    --sep: var(--sep-3);
}

main section>section {
    margin-top: var(--sep);
}

/* a subsection sits --sep apart */

/* Backgrounds are a styling layer applied by position (or the user's own selector) â€” no
   class. The default theme paints the first-level sections as full-width bands: content
   stays centred while the background bleeds edge-to-edge via a clipped spread shadow. The
   first band keeps its --sep above it; the rest run flush. Nested sections stay transparent. */
main>section {
    margin-top: 0;
    margin-inline: calc(var(--pad) * -1);
    padding: var(--sep) var(--pad);
    background: var(--band);
    box-shadow: 0 0 0 100vw var(--band);
    clip-path: inset(0 -100vw);
}

main>section:first-of-type {
    margin-top: var(--sep);
}

main>section>h2 {
    padding-bottom: 8px;
    border-bottom: 2px solid var(--border-strong);
}

/* tables */
table {
    width: 100%;
    border-collapse: collapse;
}

caption {
    text-align: left;
    padding: 8px 0;
    font-weight: 600;
    color: var(--muted);
}

th,
td {
    padding: 11px 12px;
    text-align: left;
    border-bottom: 1px solid var(--border);
}

thead th {
    font-size: 0.78rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--muted);
    background: var(--surface-soft);
    border-bottom: 1px solid var(--border-strong);
}

tbody tr {
    transition: background 0.12s;
}

tbody tr:hover {
    background: var(--accent-tint);
}

tbody tr:last-child td {
    border-bottom: none;
}

/* a row-group header â€” a th scope="rowgroup" opening a tbody â€” reads as a sub-heading */
tbody th[scope="rowgroup"] {
    font-weight: 700;
    color: var(--heading);
    background: var(--section-bg);
    border-bottom: 1px solid var(--border-strong);
}

tbody tr:has(> th[scope="rowgroup"]):hover {
    background: none;
}

/* forms */
form {
    display: grid;
    gap: 15px;
}

fieldset {
    padding: 16px;
    display: grid;
    gap: 10px;
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
}

legend {
    font-weight: 600;
    padding: 0 6px;
    color: var(--heading);
}

label>p {
    font-weight: 550;
    font-size: 0.9rem;
    margin-bottom: 6px;
    color: var(--heading);
}

input,
select,
textarea {
    width: 100%;
    padding: 9px 12px;
    font: inherit;
    color: var(--fg);
    background: var(--surface);
    border: 1px solid var(--border-strong);
    border-radius: var(--radius-sm);
    transition: border-color 0.15s, box-shadow 0.15s;
}

input:focus,
select:focus,
textarea:focus {
    outline: none;
    border-color: var(--accent);
    box-shadow: 0 0 0 3px var(--accent-tint);
}

textarea {
    min-height: 96px;
    resize: vertical;
}

input[type="checkbox"],
input[type="radio"] {
    width: auto;
    margin-right: 7px;
    accent-color: var(--accent);
}

/* The 100% width above is for a stacked form (form / fieldset are grids). In a row
   a field is a flex item: let it shrink so it shares the free space and fits the
   flow instead of forcing 100% and pushing the row wider. .row > * already sets
   min-width: 0, so it can shrink cleanly; checkboxes and radios are width: auto,
   so they have nothing to shrink and stay their natural size. */
.row> :is(input, select, textarea) {
    flex-shrink: 1;
}

/* buttons (the element) + link buttons */
button,
input[type="submit"],
input[type="reset"],
input[type="button"],
a.button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    width: auto;
    padding: 9px 18px;
    font: inherit;
    font-weight: 550;
    line-height: 1.4;
    cursor: pointer;
    text-align: center;
    text-decoration: none;
    background: var(--accent);
    color: var(--accent-fg);
    border: 1px solid var(--accent);
    border-radius: var(--radius-sm);
    box-shadow: var(--shadow-sm);
    transition: background 0.15s, box-shadow 0.15s, transform 0.1s;
}

button:hover,
input[type="submit"]:hover,
input[type="button"]:hover,
a.button:hover {
    background: var(--accent-hover);
    border-color: var(--accent-hover);
    color: var(--accent-fg);
    box-shadow: var(--shadow-md);
    text-decoration: none;
    transform: translateY(-1px);
}

/* button variants */
.button.secondary,
input[type="reset"],
button.secondary {
    background: var(--surface);
    color: var(--fg);
    border-color: var(--border-strong);
    box-shadow: none;
}

.button.secondary:hover,
input[type="reset"]:hover,
button.secondary:hover {
    background: var(--surface-soft);
    color: var(--fg);
    border-color: var(--border-strong);
    box-shadow: var(--shadow-sm);
}

.button.ghost,
button.ghost {
    background: transparent;
    color: var(--accent);
    border-color: transparent;
    box-shadow: none;
}

.button.ghost:hover,
button.ghost:hover {
    background: var(--accent-tint);
    color: var(--accent-hover);
}

.button.small,
button.small {
    padding: 5px 12px;
    font-size: 0.9rem;
}

.button.large,
button.large {
    padding: 12px 24px;
    font-size: 1.05rem;
}

/* menu: a sidebar nav */
menu {
    display: block;
    margin: 0;
    padding: 8px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    box-shadow: var(--shadow-sm);
}

menu ol,
menu ul {
    list-style: none;
    margin: 0;
    padding: 0;
}

menu li {
    margin: 2px 0;
}

menu p {
    margin: 12px 8px 4px;
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--muted);
}

menu a {
    display: block;
    padding: 7px 12px;
    color: var(--fg);
    border-radius: 8px;
    transition: background 0.15s;
}

menu a:hover {
    background: var(--surface-soft);
    text-decoration: none;
}

menu a[aria-current] {
    background: var(--accent-tint);
    color: var(--accent-hover);
    font-weight: 600;
    box-shadow: inset 2px 0 0 var(--accent);
}

/* ============================================================
   5. COMPONENTS
   ============================================================ */
/* panel â€” a soft surface (a neutral skin that composes with layout classes).
   card â€” a styling class, not an element: a bordered, padded surface you add to
   whatever already carries the meaning (article, section, p, div, a). It only
   paints â€” children flow at the system --gap, so adding or removing .card never
   reflows them. <article> is not boxed on its own; add .card when you want the
   surface. */
.panel {
    display: block;
    background: var(--surface);
    border: 1px solid var(--border-strong);
    border-radius: var(--radius);
    padding: 20px;
    box-shadow: var(--shadow-sm);
}

.row.panel,
.column.panel {
    display: flex;
}

/* a panel is only a skin: a layout class on the same element keeps its layout */
.panel .panel {
    background: var(--surface-soft);
    box-shadow: none;
}

.card {
    background: var(--surface);
    border: 1px solid var(--border-strong);
    border-radius: var(--radius);
    padding: 20px;
    box-shadow: var(--shadow-sm);
    display: flex;
    flex-direction: column;
    gap: var(--gap);
    transition: box-shadow 0.18s ease, border-color 0.18s ease, transform 0.12s ease;
}

.card .card {
    background: var(--surface-soft);
    box-shadow: none;
}

/* a nested card is an inset surface â€” same gap, just softer */
/* a card title takes no special colour: a plain heading stays the heading colour; a
   heading that is a link gets the link colour from the <a>, so accent follows the link. */
/* card links â€” two ways to make a whole card clickable.
   boxed link (a.card): the whole card is one <a>. Simplest, but it can hold no other links.
   stretched title link (.stretch-link): a card whose heading is a link; the link is stretched
   over the whole surface, so the card opens from anywhere while inner links/buttons still work
   and the card keeps its hover. Trade-off: card text isn't selectable (the overlay is the link). */
a.card {
    color: inherit;
}

a.card:hover,
.grid>a.card:hover {
    text-decoration: none;
    box-shadow: var(--shadow-md);
    border-color: var(--accent);
    transform: translateY(-2px);
}

.stretch-link {
    position: relative;
}

.stretch-link :is(h1, h2, h3, h4, h5, h6) a::after {
    content: "";
    position: absolute;
    inset: 0;
}

.stretch-link a:not(:is(h1, h2, h3, h4, h5, h6) a),
.stretch-link button {
    position: relative;
    z-index: 1;
}

.stretch-link:hover {
    text-decoration: none;
    box-shadow: var(--shadow-md);
    border-color: var(--accent);
    transform: translateY(-2px);
}

.stretch-link:hover :is(h1, h2, h3, h4, h5, h6) a {
    color: var(--accent-hover);
    text-decoration: underline;
}

/* the title link fills the card, so its lit state follows the CARD's hover â€” steady wherever the pointer is, even over a sub-link */

/* thumb â€” a small line-diagram of a component page, sitting atop an overview card.
   A wireframe in the site's three tones only: the darker yellow (#ffd21a) draws every
   outline, the lighter yellow (#fff6cf) is the one fill, everything else stays white.
   No frame and no vertical padding â€” each SVG's viewBox is cropped to its content, so it
   sits tight top-and-bottom; the side padding keeps it narrower than the card. */
.thumb {
    display: block;
    width: 100%;
    height: auto;
    padding: 0 12px;
}

.thumb .box {
    fill: #fff;
    stroke: var(--header-bg);
    stroke-width: 2;
}

/* a plain surface â€” outline only */
.thumb .bar {
    fill: var(--surface-soft);
    stroke: var(--header-bg);
    stroke-width: 2;
}

/* a filled bar / nav */
.thumb .at {
    fill: var(--surface-soft);
    stroke: var(--header-bg);
    stroke-width: 2;
}

/* a highlighted / active surface */
.thumb .a {
    fill: var(--surface-soft);
    stroke: var(--header-bg);
    stroke-width: 2;
}

/* headings, buttons, the brand mark â€” a filled accent */
.thumb .m {
    fill: none;
    stroke: var(--header-bg);
    stroke-width: 1.5;
}

/* text lines â€” outlined */
.thumb .ln {
    stroke: var(--header-bg);
    stroke-width: 1.5;
}

/* table rules */

/* chip â€” an inline pill label; a button/a chip is interactive */
.chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 12px;
    font-size: 0.85rem;
    font-weight: 550;
    line-height: 1.5;
    color: var(--fg);
    background: var(--surface);
    border: 1px solid var(--border-strong);
    border-radius: var(--radius-pill);
}

button.chip,
a.chip {
    cursor: pointer;
    text-decoration: none;
    transition: background 0.15s, border-color 0.15s, color 0.15s;
}

button.chip:hover,
a.chip:hover {
    background: var(--accent-tint);
    border-color: var(--accent);
    color: var(--accent-hover);
    text-decoration: none;
}

.chip.accent {
    background: var(--accent-tint);
    border-color: transparent;
    color: var(--accent-hover);
}

.chip.teal {
    background: var(--accent-2-tint);
    border-color: transparent;
    color: var(--accent-2);
}

/* buttons â€” a group of actions */
.buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    align-items: center;
}

/* tabset â€” an in-page tab set, no JavaScript and no IDs. Inside .tabset a <label> holding a
   radio is a tab, and the element immediately after it is that tab's content. The radios
   share a name, so exactly one is ever chosen; :has() hides every unchosen tab's content
   and leaves the chosen one showing. Anything else you drop in (a lead line, a note) is
   neither a tab nor hidden, so it rides along above the strip. The radios hold the state,
   so a script can read the choice from a radio's value via its change event. */
/* the unit is a soft strip; the tabs ride along its top, the chosen tab's content joins
   flush beneath as one bordered card */
.tabset {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: 8px;
    padding: 8px;
    background: var(--surface-soft);
    border: 1px solid var(--border-strong);
    border-radius: var(--radius);
}

/* a tab â€” a label styled like a button; its radio is taken out of sight but stays focusable */
.tabset>label {
    order: 1;
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 9px 18px;
    cursor: pointer;
    font-weight: 550;
    line-height: 1.4;
    color: var(--fg);
    background: var(--surface);
    border: 1px solid var(--border-strong);
    border-radius: var(--radius-sm);
    box-shadow: var(--shadow-sm);
    transition: background 0.15s, color 0.15s, border-color 0.15s, box-shadow 0.15s;
}

.tabset>label:hover {
    border-color: var(--accent);
    color: var(--accent-hover);
}

.tabset>label:has(input:checked) {
    background: var(--accent);
    color: var(--accent-fg);
    border-color: var(--accent);
    box-shadow: var(--shadow-md);
}

.tabset>label:has(input:checked):hover {
    color: var(--accent-fg);
}

.tabset>label:has(input:focus-visible) {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
}

.tabset>label>input {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    border: 0;
    clip: rect(0 0 0 0);
    overflow: hidden;
}

/* the content â€” the element straight after a tab. It breaks out to the strip's edges and
   joins flush at the bottom; only the chosen tab's content is left showing. */
.tabset>label:has(input)+* {
    order: 2;
    flex: 0 0 auto;
    width: calc(100% + 16px);
    margin: 0 -8px -8px;
    padding: 20px;
    background: var(--surface);
    border-top: 1px solid var(--border-strong);
    border-radius: 0 0 var(--radius) var(--radius);
}

.tabset>label:has(input)+*>*+* {
    margin-top: var(--gap);
}

/* content inside the panel rides the one gap */
.tabset>label:has(input:not(:checked))+* {
    display: none;
}

/* hide every unchosen tab's content */
/* vertical â€” the tabs stack in a column and the chosen content fills the space beside them */
.tabset.vertical {
    display: grid;
    grid-template-columns: max-content minmax(0, 1fr);
    row-gap: 0;
    column-gap: 8px;
    align-content: start;
}

.tabset.vertical>label {
    grid-column: 1;
    width: 100%;
    margin-bottom: 6px;
    justify-content: flex-start;
}

.tabset.vertical>label:has(input)+* {
    grid-column: 2;
    grid-row: 1 / span 50;
    width: auto;
    margin: 0;
    border: 1px solid var(--border-strong);
    border-radius: var(--radius-sm);
}

/* accordion â€” a stack of disclosure panels built on the native <details> element. Each
   row is a <details>; its <summary> is the always-visible header and the rest of the
   content shows when the row is open. No JS â€” the browser owns open/closed. Give every
   <details> the same name to make a single-open set (opening one closes the siblings);
   leave the name off and any number of rows can stand open at once. Wrapping the rows in
   .accordion fuses them into one bordered unit with shared dividers. */
.accordion {
    background: var(--surface);
    border: 1px solid var(--border-strong);
    border-radius: var(--radius);
    box-shadow: var(--shadow-sm);
    overflow: hidden;
}

.accordion>details+details {
    border-top: 1px solid var(--border-strong);
}

/* a divider between rows */
.accordion>details>summary {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 14px 18px;
    font-weight: 600;
    color: var(--heading);
    background: var(--surface);
    cursor: pointer;
    list-style: none;
    transition: background 0.15s;
}

.accordion>details>summary:hover {
    background: var(--surface-soft);
}

.accordion>details>summary::-webkit-details-marker {
    display: none;
}

/* drop the native triangle; the chevron below replaces it */
.accordion>details>summary::after {
    content: "â–¾";
    margin-left: auto;
    color: var(--muted);
    transition: transform 0.2s ease;
}

.accordion>details[open]>summary {
    background: var(--surface-soft);
    border-bottom: 1px solid var(--border-strong);
}

.accordion>details[open]>summary::after {
    transform: rotate(180deg);
}

.accordion>details> :not(summary) {
    padding-inline: 18px;
}

/* body content keeps the header's side inset */
.accordion>details>summary+ :not(summary) {
    padding-top: 14px;
}

/* first body block clears the header */
.accordion>details> :last-child:not(summary) {
    padding-bottom: 16px;
}

/* last body block leaves a base */
.accordion>details> :not(summary)+ :not(summary) {
    margin-top: var(--gap);
}

/* the content rhythm between body blocks */

/* status â€” a banner / live region */
.status {
    display: block;
    padding: 11px 15px;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border);
    font-weight: 500;
}

.status.success {
    background: var(--ok-bg);
    border-color: var(--ok-bd);
    color: var(--ok-fg);
}

.status.error {
    background: var(--err-bg);
    border-color: var(--err-bd);
    color: var(--err-fg);
}

.status.info {
    background: var(--info-bg);
    border-color: var(--info-bd);
    color: var(--info-fg);
}

.status.warning {
    background: var(--warn-bg);
    border-color: var(--warn-bd);
    color: var(--warn-fg);
}

/* paging â€” a Pagination nav */
.paging {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    justify-content: center;
}

.paging a,
.paging span {
    display: inline-block;
    padding: 7px 13px;
    border-radius: 8px;
    color: var(--fg);
    text-decoration: none;
}

.paging a:hover {
    background: var(--surface);
    box-shadow: var(--shadow-sm);
    text-decoration: none;
}

.paging a[aria-current] {
    background: var(--accent);
    color: var(--accent-fg);
}

.paging span {
    color: var(--muted);
}

/* footer â€” full-width bar; content constrained and centred, copyright left / credit right */
footer {
    flex-shrink: 0;
    background: var(--bg);
    border-top: 1px solid var(--border-strong);
    color: var(--muted);
}

footer>.row {
    width: 100%;
    padding: 22px var(--pad);
    align-items: center;
    flex-wrap: wrap;
}

/* full window width, not the content column */
footer a {
    color: var(--muted);
    text-decoration: underline;
}

/* === nav-gen: generated component styles (edit in the generator) === */
/* divider â€” a themed <hr>, plus a labelled variant */
hr {
    border: 0;
    border-top: 1px solid var(--border-strong);
    height: 0;
    margin: 0;
}

.divider {
    display: flex;
    align-items: center;
    gap: 12px;
    color: var(--muted);
    font-size: 0.82rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
}

.divider::before,
.divider::after {
    content: "";
    flex: 1;
    border-top: 1px solid var(--border-strong);
}

/* breadcrumb â€” a <nav aria-label="Breadcrumb"> with an inline ordered list */
nav[aria-label="Breadcrumb"] ol {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: 0.92rem;
}

nav[aria-label="Breadcrumb"] li {
    margin: 0;
}

nav[aria-label="Breadcrumb"] li+li::before {
    content: "/";
    margin-right: 6px;
    color: var(--muted);
}

nav[aria-label="Breadcrumb"] [aria-current] {
    color: var(--muted);
}

/* menu.toolbar â€” the <menu> element as a horizontal command strip */
menu.toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
}

menu.toolbar li {
    margin: 0;
}

menu.toolbar hr {
    border: 0;
    border-left: 1px solid var(--border-strong);
    width: 0;
    height: 22px;
    margin: 0 2px;
    align-self: center;
}

/* jsbadge â€” marks a section whose component needs a little JavaScript */
main h2:has(.jsbadge) {
    display: flex;
    align-items: center;
    gap: 12px;
}

.jsbadge {
    margin-left: auto;
    display: inline-flex;
    align-items: center;
    padding: 3px 10px;
    font-size: 0.68rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--accent-2);
    background: var(--accent-2-tint);
    border-radius: var(--radius-pill);
}

/* progress â€” the native <progress>, themed */
progress {
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    display: block;
    width: 100%;
    height: 12px;
    border: 0;
    border-radius: var(--radius-pill);
    background: var(--surface-soft);
    overflow: hidden;
}

progress::-webkit-progress-bar {
    background: var(--surface-soft);
    border-radius: var(--radius-pill);
}

progress::-webkit-progress-value {
    background: var(--accent);
    border-radius: var(--radius-pill);
}

progress::-moz-progress-bar {
    background: var(--accent);
}

progress:indeterminate {
    background: linear-gradient(90deg, var(--surface-soft) 40%, var(--accent) 50%, var(--surface-soft) 60%) 0 / 250% 100%;
    animation: progress-slide 1.2s linear infinite;
}

@keyframes progress-slide {
    to {
        background-position: -250% 0;
    }
}

/* meter â€” the native <meter>, themed */
meter {
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    display: block;
    width: 100%;
    height: 12px;
    border-radius: var(--radius-pill);
    background: var(--surface-soft);
}

meter::-webkit-meter-bar {
    background: var(--surface-soft);
    border: 0;
    border-radius: var(--radius-pill);
    height: 12px;
}

meter::-webkit-meter-optimum-value {
    background: var(--ok-fg);
    border-radius: var(--radius-pill);
}

meter::-webkit-meter-suboptimum-value {
    background: var(--warn-fg);
    border-radius: var(--radius-pill);
}

meter::-webkit-meter-even-less-good-value {
    background: var(--err-fg);
    border-radius: var(--radius-pill);
}

meter:-moz-meter-optimum::-moz-meter-bar {
    background: var(--ok-fg);
}

meter:-moz-meter-sub-optimum::-moz-meter-bar {
    background: var(--warn-fg);
}

meter:-moz-meter-sub-sub-optimum::-moz-meter-bar {
    background: var(--err-fg);
}

/* spinner â€” one element, a CSS spin */
.spinner {
    display: inline-block;
    width: 24px;
    height: 24px;
    border: 3px solid var(--border-strong);
    border-top-color: var(--accent);
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
}

.spinner.large {
    width: 40px;
    height: 40px;
    border-width: 4px;
}

@keyframes spin {
    to {
        transform: rotate(360deg);
    }
}

/* skeleton â€” a shimmering placeholder */
.skeleton {
    height: 12px;
    border-radius: var(--radius-sm);
    background: linear-gradient(90deg, var(--surface-soft) 25%, var(--border) 37%, var(--surface-soft) 63%);
    background-size: 400% 100%;
    animation: shimmer 1.4s ease infinite;
}

@keyframes shimmer {
    from {
        background-position: 100% 0;
    }

    to {
        background-position: -100% 0;
    }
}

/* steps â€” a numbered stepper */
.steps {
    display: flex;
    margin: 0;
    padding: 0;
    list-style: none;
    counter-reset: step;
}

.steps li {
    flex: 1;
    position: relative;
    text-align: center;
    color: var(--muted);
    font-size: 0.9rem;
    counter-increment: step;
}

.steps li::before {
    content: counter(step);
    position: relative;
    z-index: 1;
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    margin: 0 auto 7px;
    border-radius: 50%;
    background: var(--surface);
    border: 1px solid var(--border-strong);
    color: var(--fg);
    font-weight: 600;
}

.steps li::after {
    content: "";
    position: absolute;
    top: 15px;
    right: 50%;
    width: 100%;
    height: 2px;
    background: var(--border-strong);
}

.steps li:first-child::after {
    display: none;
}

.steps li[aria-current] {
    color: var(--heading);
    font-weight: 600;
}

.steps li[aria-current]::before {
    background: var(--accent);
    border-color: var(--accent);
    color: var(--accent-fg);
}

/* empty â€” a placeholder for a blank view */
.empty {
    text-align: center;
    padding: 40px 24px;
    color: var(--muted);
    border: 1px dashed var(--border-strong);
    border-radius: var(--radius);
}

.empty .icon {
    font-size: 2.4rem;
    line-height: 1;
    margin: 0;
}

.empty h3 {
    color: var(--heading);
}

/* tooltip â€” a hover/focus label from data-tip */
.tooltip {
    position: relative;
}

.tooltip::after {
    content: attr(data-tip);
    position: absolute;
    bottom: calc(100% + 8px);
    left: 50%;
    transform: translateX(-50%);
    white-space: nowrap;
    padding: 5px 9px;
    font-size: 0.8rem;
    font-weight: 500;
    color: var(--accent-fg);
    background: var(--heading);
    border-radius: var(--radius-sm);
    box-shadow: var(--shadow-md);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.15s;
}

.tooltip:hover::after,
.tooltip:focus-visible::after {
    opacity: 1;
}

/* toast â€” a stack of self-clearing messages (JS adds and removes them; CSS animates) */
.toasts {
    position: fixed;
    top: 16px;
    right: 16px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    z-index: 100;
}

.toast {
    padding: 11px 16px;
    background: var(--surface);
    border: 1px solid var(--border-strong);
    border-left: 3px solid var(--accent);
    border-radius: var(--radius-sm);
    box-shadow: var(--shadow-md);
    animation: toast-in 0.25s ease;
}

.toast.out {
    animation: toast-out 0.25s ease forwards;
}

@keyframes toast-in {
    from {
        opacity: 0;
        transform: translateX(24px);
    }
}

@keyframes toast-out {
    to {
        opacity: 0;
        transform: translateX(24px);
    }
}

/* === end nav-gen === */

/* --- structure ------------------------------------------------ */

/* pinned â€” how much of the sticky header stays on screen. An in-page link scrolls its target
   clear of it, and anything else sticky in the page can sit just below it. It shrinks as the
   header pins fewer bars on narrower screens (see the header rules above). */
:root {
    --pinned: 184px;
}

@media (max-width: 1100px) {
    :root {
        --pinned: 120px;
    }
}

@media (max-width: 900px) {
    :root {
        --pinned: 63px;
    }
}

@media (max-width: 600px) {
    :root {
        --pinned: 0px;
    }
}

html {
    scroll-padding-top: calc(var(--pinned) + 16px);
}

@media (prefers-reduced-motion: reduce) {
    html {
        scroll-behavior: auto;
    }
}

/* sidebar â€” an aside beside the content that drops beneath it when the two no longer fit.
   No media query: the aside asks for its own width (--side, 12rem by default) and the content
   asks for at least half the row; when both cannot hold, they wrap. Put the aside first for a
   sidebar on the left, last for one on the right. */
.sidebar {
    display: flex;
    flex-wrap: wrap;
    gap: var(--gap);
    align-items: flex-start;
}

.sidebar>aside {
    flex: 1 1 var(--side, 12rem);
}

.sidebar> :not(aside) {
    flex: 999 1 0;
    min-width: 50%;
}

/* sticky â€” holds an element at the top of whatever scrolls it, for as long as its parent is in
   view. The page header is sticky already; this is for anything else, such as a table head or
   a toolbar. */
.sticky {
    position: sticky;
    top: 0;
    z-index: 2;
}

/* resizable â€” a box with a grip in its corner that the reader drags to resize it. In a row it
   resizes sideways, so it and a stretch beside it make a split view; in a column it resizes
   up and down. */
.resizable {
    overflow: auto;
    resize: both;
    min-width: 8rem;
    min-height: 4rem;
    max-width: 100%;
}

.row>.resizable {
    resize: horizontal;
}

.column>.resizable {
    resize: vertical;
}

/* scroll area â€” a region that scrolls on its own. role="region" and a label name it, and
   tabindex="0" lets the keyboard reach it and scroll it with the arrow keys. A soft shadow on
   any edge with more content behind it shows there is more to see: the covers ride with the
   content (local) and hide each shadow once that end is reached. */
[role="region"][tabindex] {
    overflow: auto;
    overscroll-behavior: contain;
    scrollbar-width: thin;
    scrollbar-color: var(--border-strong) transparent;
    background:
        linear-gradient(var(--surface) 30%, transparent) top / 100% 28px no-repeat local,
        linear-gradient(transparent, var(--surface) 70%) bottom / 100% 28px no-repeat local,
        linear-gradient(to right, var(--surface) 30%, transparent) left / 28px 100% no-repeat local,
        linear-gradient(to left, var(--surface) 30%, transparent) right / 28px 100% no-repeat local,
        radial-gradient(farthest-side at 50% 0, rgba(120, 90, 10, 0.2), transparent) top / 100% 12px no-repeat scroll,
        radial-gradient(farthest-side at 50% 100%, rgba(120, 90, 10, 0.2), transparent) bottom / 100% 12px no-repeat scroll,
        radial-gradient(farthest-side at 0 50%, rgba(120, 90, 10, 0.2), transparent) left / 12px 100% no-repeat scroll,
        radial-gradient(farthest-side at 100% 50%, rgba(120, 90, 10, 0.2), transparent) right / 12px 100% no-repeat scroll,
        var(--surface);
}

:where(pre, [role="region"])[tabindex]:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
}

/* --- navigation ----------------------------------------------- */

/* skip link â€” the first thing in the body, a link to the main content. It waits out of sight
   above the page and slides in when the keyboard reaches it. */
body>a:first-child:not([href$="#top"]) {
    position: absolute;
    top: 10px;
    left: 10px;
    z-index: 100;
    padding: 9px 16px;
    font-weight: 600;
    color: var(--accent-fg);
    background: var(--accent);
    border-radius: var(--radius-sm);
    box-shadow: var(--shadow-md);
    transform: translateY(calc(-100% - 20px));
    transition: transform 0.15s ease;
}

body>a:first-child:not([href$="#top"]):focus {
    transform: none;
    text-decoration: none;
}

/* table of contents â€” a nav that opens with a heading is a list down the page, not a bar.
   The heading reads as a small label; the ordered list keeps its numbers and nests. */
nav:has(> :is(h2, h3, h4):first-child) {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
}

nav> :is(h2, h3, h4):first-child {
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--muted);
}

nav:has(> :is(h2, h3, h4):first-child) ol {
    margin: 0;
    padding-left: 1.5em;
}

nav:has(> :is(h2, h3, h4):first-child) li {
    margin: 3px 0;
}

/* back to top â€” a link to #top, which every page has without any id: it means the top of the
   document. Put straight in the body, after main, it rides along the bottom corner of the
   screen and comes to rest above the footer. Where scroll timelines exist it fades in once the
   page has scrolled a little. Anywhere else it is an ordinary link. */
body>a[href$="#top"] {
    position: sticky;
    bottom: 20px;
    z-index: 5;
    align-self: flex-end;
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    margin: -64px 20px 20px 0;
    font-size: 1.25rem;
    line-height: 1;
    color: var(--accent-fg);
    background: var(--accent);
    border-radius: 50%;
    box-shadow: var(--shadow-md);
    text-decoration: none;
}

body>a[href$="#top"]:hover {
    color: var(--accent-fg);
    background: var(--accent-hover);
    text-decoration: none;
}

@supports (animation-timeline: scroll()) {
    body>a[href$="#top"] {
        animation: top-in linear both;
        animation-timeline: scroll(root);
        animation-range: 0 320px;
    }

    @keyframes top-in {
        from {
            opacity: 0;
            visibility: hidden;
        }
    }
}

/* heading anchors â€” a heading whose whole text links to its own section. It keeps the heading
   colour; a # shows on hover and focus to say the heading is a link. */
:is(h2, h3, h4, h5, h6)>a[href*="#"]:not([href$="#"]):only-child {
    color: inherit;
}

:is(h2, h3, h4, h5, h6)>a[href*="#"]:not([href$="#"]):only-child:hover {
    color: inherit;
    text-decoration: none;
}

:is(h2, h3, h4, h5, h6)>a[href*="#"]:not([href$="#"]):only-child::after {
    content: "#" / "";
    margin-left: 0.35em;
    color: var(--accent);
    opacity: 0;
    transition: opacity 0.15s;
}

:is(h2, h3, h4, h5, h6)>a[href*="#"]:not([href$="#"]):only-child:is(:hover, :focus-visible)::after {
    opacity: 1;
}

/* a code block's sideways scrollbar takes the block's own colours */
pre {
    scrollbar-color: rgba(255, 255, 255, 0.3) transparent;
}

/* --- media ---------------------------------------------------- */

/* media in a figure â€” the same unit as a captioned code block: centred, no wider than the
   code, the caption beneath. The picture, video or frame fills the figure, keeps its own
   shape and takes the rounded corners of the code. An iframe has no shape of its own, so it
   is given 16:9; set another aspect-ratio inline for anything else. */
figure:has(> :is(img, picture, video, audio, iframe, svg, a)) {
    width: 100%;
    max-width: 54rem;
    margin-inline: auto;
}

figure> :is(img, video, iframe, svg),
figure> :is(picture, a)>img {
    width: 100%;
    border-radius: var(--radius-sm);
    box-shadow: var(--shadow-sm);
    background: var(--surface-soft);
}

figure>audio {
    width: 100%;
}

iframe {
    border: 0;
}

figure>iframe {
    aspect-ratio: 16 / 9;
    height: auto;
}

/* play â€” a link that stands in for a player: a poster with a play button over it. Nothing
   loads from the video's host until the link is followed. */
a.play {
    position: relative;
    display: block;
    border-radius: var(--radius-sm);
}

a.play::after {
    content: "â–¶" / "";
    position: absolute;
    inset: 0;
    width: 72px;
    height: 72px;
    margin: auto;
    display: grid;
    place-items: center;
    padding-left: 5px;
    font-size: 1.9rem;
    color: var(--accent-fg);
    background: var(--accent);
    border-radius: 50%;
    box-shadow: var(--shadow-lg);
    transition: transform 0.15s ease, background 0.15s;
}

a.play:hover::after,
a.play:focus-visible::after {
    background: var(--accent-hover);
    transform: scale(1.08);
}

a.play:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
}`;class mi{listeners={};add(t,e){this.listeners[t]=e}}class gi{_listen;constructor(t){this._listen=t}listen(t){this._listen(t)}}class N extends HTMLElement{root;rendered=!1;evtmgr;propValues={};constructor(){super(),this.root=this.attachShadow({mode:"open"}),this.evtmgr=new mi,this.registerEvents()}get events(){return this.evtmgr.listeners}static register(t,e){customElements.get(t)||customElements.define(t,e)}registerEvents(){}registerEvent(t,e){const i=new gi(e);this.evtmgr.add(t,i)}getProp(t,e){return e?`${t}='${e}'`:""}get(t,e){const i=`${t}-${e}`,o=this.root.getElementById(t);return o&&(this.propValues[i]=o[e]),i in this.propValues?this.propValues[i]:""}set(t,e,i){const o=`${t}-${e}`;this.propValues[o]=i;const n=this.root.getElementById(t);n&&(n[e]=this.propValues[o])}connectedCallback(){this.render()}addCustomCSS(){const t=new CSSStyleSheet;t.replaceSync(fi),this.root.adoptedStyleSheets=[t]}render(){this.clear(),this.addCustomCSS(),this.renderHTML(),this.rendered=!0}renderHTML(){throw new Error("BaseWidget render not implemented")}emit(t,e={}){this.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}clear(){this.root.replaceChildren()}}class Qt extends N{get label(){return this.get("button","innerHTML")}set label(t){this.set("button","innerHTML",t)}registerEvents(){let t=(e=>{this.root.getElementById("button")&&(this.onclick=(o=>e(this)))}).bind(this);this.registerEvent("click",t)}renderHTML(){this.root.innerHTML=`
            <button id="button">
                ${this.label}
            </button>
        `}}Qt.register("ww-button",Qt);var Y=(s=>(s.Input="input",s.DropdownSelect="dropdown-select",s.RadioSelect="radio-select",s.SearchSelect="search-select",s.Check="check",s.Textarea="textarea",s))(Y||{});class _i{static create(t,e,i=!1){let o="";switch(i&&(o="-editable"),e){case"input":let n=document.createElement(`ww-input${o}`);return n.name=t,n;case"dropdown-select":let r=document.createElement(`ww-dropdown-select${o}`);return r.name=t,r;case"radio-select":let a=document.createElement(`ww-radio-select${o}`);return a.name=t,a;case"search-select":let l=document.createElement(`ww-search-select${o}`);return l.name=t,l;case"textarea":let h=document.createElement(`ww-textarea${o}`);return h.name=t,h;case"check":let d=document.createElement(`ww-check${o}`);return d.name=t,d;default:throw Error(`Unknown field type '${e}'`)}}}class te extends N{get values(){let t={};for(const[e,i]of Object.entries(this.fields))t[e]=i.value;return t}set values(t){}fields={};addField(t,e,i,o=!1){let n=_i.create(t,e,o);return this.fields[t]=n,Object.assign(n,i),n}getField(t){return this.fields[t]}setField(t,e){this.fields[t].value=e}renderHTML(){const t=document.createElement("form");for(const[e,i]of Object.entries(this.fields))t.appendChild(i);this.root.replaceChildren(t)}}te.register("ww-form",te);function $e(s){return s.split("_").map(t=>t.charAt(0).toUpperCase()+t.slice(1)).join(" ")}function Bt(s,t){const e=Math.min(6,Math.max(1,Math.floor(t))),i=document.createElement(`h${e}`);return i.textContent=s,i}function $t(s){const t=document.createElement("label");return t.textContent=s,t}function De(s=[]){const t=document.createElement("section");return t.classList.add(...s),t}function je(s=[]){const t=document.createElement("form");return t.classList.add(...s),t}function vi(s=[]){const t=document.createElement("section");return t.classList.add(...s),t}function rt(s=[],t=""){const e=document.createElement("div");return e.classList.add(...s),e.textContent=t,e}function zt(s){const t=document.createElement("div");return t.classList.add("divider"),t.innerHTML=s,t}function Ne(s="text",t="",e){const i=document.createElement("input");return i.type=s,i.value=t,e&&i.setAttribute("aria-label",e),i}function bi(s="",t=3,e){const i=document.createElement("textarea");return i.value=s,i.rows=t,i.setAttribute("aria-label",e),i}function bt(s,t=void 0){const e=document.createElement("button");return e.type="button",e.textContent=s,t&&e.addEventListener("click",t),e}class Fe{static addField(t,e,i){let o=a=>{const l=t.addField(e.table_column_name,a,{label:$e(e.name),value:i}),h=crypto.randomUUID();return l.id=h,l},n;const r=e.type;switch(r){case"number":n=o(Y.Input);break;case"checkbox":n=o(Y.Check);break;case"text":n=o(Y.Input);break;case"textarea":n=o(Y.Textarea);break;case"dropdown":n=o(Y.DropdownSelect),n.options=Object.fromEntries(e.options.map(a=>[a,a]));break;default:throw Error(`Unknown field type '${r}'`)}return n}}const yi=["text","number","checkbox","textarea","dropdown"];function Mt(s,t,e){const i=$t(s),o=Ne("text",t,s);return o.addEventListener("change",()=>e(o.value)),i.append(o),i}function xi(s,t,e){const i=je();if(i.append(Mt("Field name",s.name,r=>e.updateFieldName(t,r)),Mt("Table column name",s.table_column_name,r=>e.updateTableColumnName(t,r))),s.type==="dropdown"){const r=$t("Options (one per line)"),a=bi(s.options.join(`
`),Math.max(3,s.options.length),"Dropdown options");a.addEventListener("change",()=>e.updateDropdownOptions(t,a.value)),r.append(a),i.append(r)}else if(s.type==="checkbox"){const r=$t("Default checked"),a=Ne("checkbox","","Default checked");a.checked=s.default??!1,a.addEventListener("change",()=>e.updateDefaultValue(t,a.checked)),r.append(a),i.append(r)}else{const r=Mt("Default value",s.default??"",a=>e.updateDefaultValue(t,a));i.append(r)}const o=rt(["row"]),n=bt("Delete",()=>e.deleteField(t));return o.append(n),i.append(o),i}function wi(s,t,e){const i=document.createElement("ww-form"),o=je();return i.renderHTML=()=>{},s.schema.forEach((n,r)=>{const a="default"in n?n.default??"":"",l=Fe.addField(i,n,a);(n.type==="number"||n.type==="text")&&(l.type=n.type);const h=bt("");h.classList.add("ghost"),h.dataset.index=String(r),t===r&&h.classList.add("selected");const d=bt("≡",()=>{});d.classList.add("drag-handle"),d.setAttribute("aria-label","Drag to reorder"),d.setAttribute("type","button"),d.draggable=!0;const c=rt(["stretch"]);c.append(l),h.append(c,d),h.addEventListener("click",p=>{p.target.closest("input, textarea, select, button")||e.selectField(r)}),h.addEventListener("dragstart",p=>{p.dataTransfer?.setData("text/plain",String(r)),p.dataTransfer&&(p.dataTransfer.effectAllowed="move"),h.classList.add("dragging")}),h.addEventListener("dragend",()=>{h.classList.remove("dragging"),o.querySelectorAll(".drag-over").forEach(p=>p.classList.remove("drag-over"))}),h.addEventListener("dragover",p=>{p.preventDefault(),p.dataTransfer&&(p.dataTransfer.dropEffect="move"),h.classList.add("drag-over")}),h.addEventListener("dragleave",()=>{h.classList.remove("drag-over")}),h.addEventListener("drop",p=>{p.preventDefault(),h.classList.remove("drag-over");const f=Number(p.dataTransfer?.getData("text/plain")),m=r;Number.isInteger(f)&&f!==m&&e.reorderField(f,m)}),o.append(h)}),{element:o,form:i}}function ki(s,t,e){const i=De(["panel"]);i.append(Bt("Form builder",1));const o=vi(["row"]),n=document.createElement("select");n.setAttribute("aria-label","Field type");for(const a of yi){const l=document.createElement("option");l.value=a,l.textContent=$e(a),n.append(l)}o.append(n,bt("Add field",()=>{e.addField(n.value)}));const{element:r}=wi(s,t,e);return i.append(zt("Toolbar"),o,zt("Preview"),r),t!==null&&s.schema[t]&&i.append(zt("Edit field"),xi(s.schema[t],t,e)),i}class ee extends N{#t={name:"New form",table_name:"",schema:[]};#e=null;get formSchema(){return structuredClone(this.#t)}set formSchema(t){this.#t=structuredClone(t),this.#e=null,this.render()}addField(t){const i=`field_${this.#t.schema.length+1}`,o={checkbox:{name:i,table_column_name:i,type:"checkbox",default:!1},text:{name:i,table_column_name:i,type:"text",default:""},number:{name:i,table_column_name:i,type:"number",default:""},textarea:{name:i,table_column_name:i,type:"textarea",default:""},dropdown:{name:i,table_column_name:i,type:"dropdown",options:["Option 1","Option 2"]}};this.#t.schema.push(o[t]),this.#e=this.#t.schema.length-1,this.render()}deleteField(t){this.#i(t)&&(this.#t.schema.splice(t,1),this.#e!==null&&(t===this.#e?this.#e=null:t<this.#e&&(this.#e-=1)),this.render())}selectField(t){this.#i(t)&&(this.#e=t,this.render())}reorderField(t,e){const i=this.#t.schema;if(!this.#i(t)||!this.#i(e)||t===e)return;const[o]=i.splice(t,1);i.splice(e,0,o),this.#e!==null&&(this.#t.schema[this.#e],this.#e===t?this.#e=e:t<this.#e&&e>=this.#e?this.#e-=1:t>this.#e&&e<=this.#e&&(this.#e+=1)),this.render()}updateFieldName(t,e){const i=this.#t.schema[t];i&&(i.name=e,this.render())}updateTableColumnName(t,e){const i=this.#t.schema[t];i&&(i.table_column_name=e,this.render())}updateDropdownOptions(t,e){const i=this.#t.schema[t];!i||i.type!=="dropdown"||(i.options=e.split(`
`).map(o=>o.trim()).filter(Boolean),this.render())}updateDefaultValue(t,e){const i=this.#t.schema[t];if(!(!i||i.type==="dropdown")){switch(i.type){case"checkbox":i.default=!!e;break;case"number":i.default=String(e);break;case"text":i.default=String(e);break;case"textarea":i.default=String(e);break}this.render()}}#i(t){return Number.isInteger(t)&&t>=0&&t<this.#t.schema.length}renderHTML(){const t=ki(this.#t,this.#e,{addField:e=>this.addField(e),deleteField:e=>this.deleteField(e),selectField:e=>this.selectField(e),reorderField:(e,i)=>this.reorderField(e,i),updateFieldName:(e,i)=>this.updateFieldName(e,i),updateTableColumnName:(e,i)=>this.updateTableColumnName(e,i),updateDropdownOptions:(e,i)=>this.updateDropdownOptions(e,i),updateDefaultValue:(e,i)=>this.updateDefaultValue(e,i)});this.root.replaceChildren(t)}}ee.register("ww-form-builder",ee);function Li(s,t){const i=new URLSearchParams().toString();return`${s}${i?`?${i}`:""}`}async function Pi(s,t,e){if(!s.ok){const i=await s.text().catch(()=>"");throw new Error(`${t} ${e} failed: ${s.status} ${s.statusText}${i?` — ${i}`:""}`)}if(s.status!==204)return await s.json()}async function Ci(s,t){const e=await fetch(Li(s),{method:"GET",headers:{Accept:"application/json"}});return Pi(e,"GET",s)}let Ht="/apis/canvass-api";async function Ti(){return await Ci(`${Ht}/canvasses`)}async function zi(s){const t=await fetch(`${Ht}/canvass-entry?canvass_entry_id=${s}`);if(!t.ok)throw new Error(`Request failed: ${t.status} ${t.statusText}`);const e=await t.json();return console.log(e),e}async function Mi(s){const t=await fetch(`${Ht}/form-schema?canvass_id=${s}`);if(!t.ok)throw new Error(`Request failed: ${t.status} ${t.statusText}`);return await t.json()}async function Ei(s){const t=await fetch("/canvass-api/form-field",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)});if(!t.ok)throw new Error(`Request failed: ${t.status}`);return await t.json()}function Oi(s){const t=s.unique("group"),e=s.unique("campaign"),i=s.unique("type"),o=(n,r,a,l)=>`
        <label>
            ${r}
            <select data-filter="${n}">
                <option value="">All</option>
                ${a.map(h=>`<option value="${h}" ${l===h?"selected":""}>${h}</option>`).join("")}
            </select>
        </label>
    `;return`
    <section aria-label="Filters" class="panel flow">
        <div class="row">
            ${o("group","Group",t,s.filters.group)}
            ${o("campaign","Campaign",e,s.filters.campaign)}
            ${o("type","Type",i,s.filters.type)}
        </div>
    </section>
    `}function Si(s){const t=s.canvasses.filter(e=>(!s.filters.group||e.group===s.filters.group)&&(!s.filters.campaign||e.campaign===s.filters.campaign)&&(!s.filters.type||e.type===s.filters.type));return t.length===0?'<div class="empty"><p>No canvasses match the current filters.</p></div>':`
    <nav aria-label="Canvasses" class="panel">
        <ul>
            ${t.map(e=>`
                <li class="list-item" data-canvass="${e.id}" aria-current="${e.id===s.selectedId?"true":"false"}">
                    <article class="card">
                        <h3>${e.name}</h3>
                        <p class="muted">
                            ${e.type}
                            ${e.group?`· ${e.group}`:""}
                            ${e.campaign?`· ${e.campaign}`:""}
                        </p>
                        <p class="muted">
                            ${e.date??"No date"} · ${e.routes.length} route${e.routes.length===1?"":"s"}
                        </p>
                    </article>
                </li>
            `).join("")}
        </ul>
    </nav>
    `}function Zi(s){const t=s.canvasses.find(e=>e.id===s.selectedId);return t?`
    <article class="card">
        <div class="row">
            <h2>${t.name}</h2>
            <div class="jsbadge">Form: ${t.form_template_name}</div>
        </div>
        <div aria-label="Routes">
            ${t.routes.length===0?'<p class="muted">No routes on this canvass.</p>':t.routes.map(e=>Ai(s,t.id,e)).join("")}
        </div>
    </article>
    `:'<div class="empty"><p>Select a canvass to view its routes and entries.</p></div>'}function Ai(s,t,e){return`
    <div class="divider">Routes</div>
    <details class="accordion">
        <summary class"flow" style="padding: 15px 5px 15px 20px">
            <span>${e.name}</span>
            <span class="jsbadge">${e.route.length} entr${e.route.length===1?"y":"ies"}</span>
            <a class="button ghost small" style="float: right"
                   href=""
                   target="_blank"
                   rel="noopener"
                   aria-label="Open route ${e.name} in a new page"
                   title="Open route">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2" aria-hidden="true">
                        <path d="M14 3h7v7"/>
                        <path d="M10 14 21 3"/>
                        <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/>
                    </svg>
                </a>
        </summary>
        <table>
            <thead>
                <tr>
                    <th scope="col">#</th>
                    <th scope="col">Address</th>
                    <th scope="col">Unit</th>
                    <th scope="col">Form fields</th>
                </tr>
            </thead>
            <tbody>
                ${e.route.map(o=>Ii(s,t,o)).join("")}
            </tbody>
        </table>
    </details>
    `}function Ii(s,t,e){const i=s.mergedFields(t,e);delete i.canvass_entry_id;const o=Object.keys(i),n=o.length?o.map(a=>`
            <div>
                <dt>${a}</dt>
                <dd>${s.formatValue(i[a])}</dd>
            </div>`).join(""):'<p class="muted">No form data.</p>',r=s.submissionsFor(t,e.id).length;return`
    <tr>
        <td>${e.position}</td>
        <td>${e.sam_address}</td>
        <td>${e.unit_num||"—"}</td>
        <td>
            <dl>${n}</dl>
            ${r?`<p class="status info">${r} form submission${r===1?"":"s"}</p>`:""}
        </td>
    </tr>
    `}function Bi(s){return`
    <div class="stretch">
        ${Oi(s)}
        <div class="viewer stretch">
            ${Si(s)}
        </div>
    </div>
    <section>
        ${Zi(s)}
    </section>
    `}class ie extends N{#t=[];#e=[];#i={group:"",campaign:"",type:""};#o=null;async getCanvasses(){return this.#t.length==0&&(this.#t=await Ti()),this.render(),this.#t}get entries(){return this.#e}set entries(t){this.#e=t,this.render()}get selectedCanvassId(){return this.#o}set selectedCanvassId(t){this.#o=t,this.render()}get filterGroup(){return this.#i.group}set filterGroup(t){this.#i.group=t,this.render()}get filterCampaign(){return this.#i.campaign}set filterCampaign(t){this.#i.campaign=t,this.render()}get filterType(){return this.#i.type}set filterType(t){this.#i.type=t,this.render()}renderHTML(){const t=this.shadowRoot??this.root;t.innerHTML=`${Bi(this.#n())}`,this.#h(t)}#n(){return{canvasses:this.#t,entries:this.#e,filters:this.#i,selectedId:this.#o,unique:t=>this.#s(t),submissionsFor:(t,e)=>this.#r(t,e),mergedFields:(t,e)=>this.#a(t,e),formatValue:t=>this.#l(t)}}#s(t){const e=new Set;for(const i of this.#t){const o=i[t];o&&e.add(o)}return[...e].sort()}#r(t,e){return this.#e.filter(i=>i.canvass_id===t&&i.canvass_entry_id===e)}#a(t,e){const i=this.#r(t,e.id);return{...e.form_fields,...i.reduce((o,n)=>({...o,...n.fields}),{})}}#l(t){return t==null?"—":typeof t=="object"?JSON.stringify(t):String(t)}#h(t){t.querySelectorAll("[data-filter]").forEach(e=>{e.addEventListener("change",()=>{const i=e.dataset.filter;this.#i[i]=e.value,this.render()})}),t.querySelectorAll("[data-canvass]").forEach(e=>{e.addEventListener("click",()=>{this.#o=Number(e.dataset.canvass),this.render()})})}}ie.register("ww-canvass-viewer",ie);class $i{#t=[];#e={};#i;constructor(t){this.#e={},this.#t=[],this.#i=t.bind(this)}renderCanvas(t,e){this.#e={},this.#t=[];const i=De(),o=Bt(t.name,2),n=rt();for(const r of t.routes)n.append(this.renderRoute(t.id,r,e));return i.append(o),i.append(n),i}renderRoute(t,e,i){const o=rt(["panel"]),n=Bt(e.name,2),r=rt();o.append(n);let a=new Map;for(const l of e.route){const h=this.renderEntry(t,l,i);a.set(l.position,h.id),r.append(h)}return this.#t.push(a),o.append(n),o.append(r),o}renderEntry(t,e,i){const o=crypto.randomUUID(),n=document.createElement("ww-form");n.id=o;const r=e.form_fields;for(const a of i.schema){const l=Fe.addField(n,a,r[a.table_column_name]),h=(d=>this.#i(t,e.id,l.name,d));this.#e[l.id]=[l,h]}return n}registerOnchange(t){for(const[e,i]of Object.entries(this.#e))i[0].events.onchange?.listen(i[1])}}class oe extends N{get fields(){return{}}get form(){return this.root.getElementById("form")}#t;#e;#i;#o=new $i((t,e,i,o)=>this.#n(t,e,i,o));async setCanvassEntry(t,e){this.#t=t,this.#e=await zi(e),this.#i=await Mi(t),this.render()}#n(t,e,i,o){console.log(t);let n={canvass_id:t,canvass_entry_id:e,fields:{}};n.fields[i]=o,Ei(n)}registerEvents(){}renderHTML(){if(this.#o==null||this.#i==null||this.#t==null||this.#e==null)return;const t=this.#o.renderEntry(this.#t,this.#e,this.#i);this.root.replaceChildren(t),this.#o.registerOnchange(this.root)}}oe.register("ww-canvass-entry-form",oe);class it extends N{get label(){throw new Error("FieldWidget get label not implemented")}set label(t){throw new Error("FieldWidget set label not implemented")}get value(){throw new Error("FieldWidget get value not implemented")}set value(t){throw new Error("FieldWidget set value not implemented")}name="unnamed-field";renderHTML(){throw new Error("FieldWidget 'renderHTML' not implemented")}}class ne extends it{get type(){return this.get("input","type")}set type(t){this.set("input","type",t)}get label(){return this.get("label","textContent")}set label(t){this.set("label","textContent",t)}get placeholder(){return this.get("input","placeholder")}set placeholder(t){this.set("input","placeholder",t)}get size(){return this.#t}set size(t){this.#t=t,this.render()}#t=void 0;get value(){return this.get("input","value")}set value(t){this.set("input","value",t)}get orientation(){return this.#e}set orientation(t){this.#e=t,this.render()}#e="vertical";registerEvents(){let t=(i=>{const o=this.root.getElementById("input");o&&(o.onchange=(n=>i(o.value)))}).bind(this);this.registerEvent("onchange",t);let e=(i=>{const o=this.root.getElementById("input");o&&(o.onclick=(n=>i(o)))}).bind(this);this.registerEvent("onclick",e)}setLayout(){let t="",e="";this.#e==="horizontal"?(t="display: flex; align-items: center; gap: 8px;",e="height: 25pt"):this.#e=="vertical"&&(t="");let i="";return this.size&&(i=`width: ${this.size}ch;`),{alignmentStyle:t,inputWidth:i,inputHeight:e}}renderHTML(){const{alignmentStyle:t,inputWidth:e,inputHeight:i}=this.setLayout();this.root.innerHTML=`
            <label style="${t}">
                <p id="label">${this.label}</p>
                <input id="input" ${this.getProp("type",this.type)} 
                    ${this.getProp("name",this.name)}
                    ${this.getProp("size",this.size)} 
                    ${this.getProp("value",this.value)} 
                    ${this.getProp("placeholder",this.placeholder)}
                    style="${e} ${i}">
            </label>
        `}}ne.register("ww-input",ne);class se extends it{get value(){return this.get("select","value")}set value(t){this.set("select","value",t)}get label(){return this.get("label","textContent")}set label(t){this.set("label","textContent",t)}get options(){const t=this.get("select","options");for(const[e,i]of Object.entries(t))this.#t[i.text]=i.value;return this.#t}set options(t){this.#t=t}#t={};addOption(t,e){let i=this.root.querySelector("select");if(i){const o=this.#e(t,e);i.append(o)}this.#t[t]=e}removeOption(t){this.#i(t),delete this.#t[t]}renderHTML(){let t=document.createElement("label"),e=document.createElement("p");e.innerHTML=this.label?this.label:"",e.id="label",t.append(e);let i=document.createElement("select");i.id="select",i.setAttribute("name",this.name);for(const[o,n]of Object.entries(this.options)){const r=this.#e(o,n);i.add(r)}t.append(i),this.root.replaceChildren(t)}#e(t,e){let i=document.createElement("option");return i.text=t,i.value=e,i}#i(t){let e=this.root.querySelector("select");e&&[...e.options].find(o=>o.text===t)?.remove()}}se.register("ww-dropdown-select",se);class re extends it{get value(){let t=this.root.querySelector("fieldset");for(const e of[...t.children]){const i=e.childNodes[0];if(i.checked)return i.value}return""}set value(t){let e=this.root.querySelector("fieldset");for(const i of[...e.children]){const o=i.childNodes[0];o.value===t&&(o.checked=!0)}}get label(){return this.get("label","textContent")}set label(t){this.set("label","textContent",t)}get options(){const t=this.root.querySelectorAll("label");for(const e of t){const i=e.textContent,o=e.querySelector("input");this.#t[i]=o.value}return this.#t}set options(t){this.#t=t}#t={};addOption(t,e){let i=this.root.querySelector("fieldset");if(i){const o=this.#e(t,e);i.append(o)}this.#t[t]=e}removeOption(t){this.#i(t),delete this.#t[t]}renderHTML(){let t=document.createElement("fieldset"),e=document.createElement("legend");e.innerHTML=this.label?this.label:"",e.id="label",t.append(e);for(const[i,o]of Object.entries(this.#t)){const n=this.#e(i,o);t.append(n)}this.root.replaceChildren(t)}#e(t,e){let i=document.createElement("label"),o=document.createElement("input");return o.type="radio",o.name=this.name,o.value=e,i.append(o),i.append(t),i}#i(t){let e=this.root.querySelector("fieldset");for(const i of[...e.children])i.textContent.trim()===t&&e.removeChild(i)}}re.register("ww-radio-select",re);function Di(s,t){const e=Array.from({length:t.length+1},(i,o)=>o);for(let i=1;i<=s.length;i++){const o=[i];for(let n=1;n<=t.length;n++)o[n]=Math.min(o[n-1]+1,e[n]+1,e[n-1]+(s[i-1]===t[n-1]?0:1));for(let n=0;n<=t.length;n++)e[n]=o[n]}return e[t.length]}function ji(s,t,e){const i=s.toLowerCase();return t.map(o=>({value:o,distance:Di(i,o.toLowerCase())})).sort((o,n)=>o.distance-n.distance).slice(0,Math.max(0,e))}class ae extends it{get value(){return Object.values(this.selected)}set value(t){}get label(){return this.get("label","innerText")}set label(t){this.set("label","innerText",t)}get placeholder(){return this.get("input","placeholder")}set placeholder(t){this.set("input","placeholder",t)}options={};selected={};addOption(t,e){this.options[t]=e}removeOption(t){this.#s(t),delete this.options[t]}addSelected(t,e){this.#r(t,e),this.selected[t]=e}removeSelected(t){this.#l(t),delete this.selected[t]}renderHTML(){const t=document.createElement("label"),e=document.createElement("p");e.innerHTML=this.label?this.label:"",e.id="label",t.append(e);const i=document.createElement("label");i.id="selected",i.classList.add("flow"),i.style.padding="10px 0px 10px 0px";for(const[a,l]of Object.entries(this.selected)){const h=this.#n(a,l);i.append(h)}t.append(i);const o=document.createElement("input");o.placeholder=this.getProp("placeholder",this.placeholder),o.onkeyup=this.#i.bind(this),o.id="input",t.append(o);const n=document.createElement("div");n.classList.add("divider"),n.innerText="Results",t.append(n);const r=document.createElement("div");r.classList.add("flow"),r.id="options",t.append(r),this.root.replaceChildren(t)}#t(t){const e=t.currentTarget.innerHTML,i=t.currentTarget.value;this.selected[e]=i,this.removeOption(e),this.addSelected(e,e),this.#i()}#e(t){if(t.pointerId==-1)return;const i=t.currentTarget.childNodes[0].innerText;this.removeSelected(i),this.addOption(i,this.options[i]),this.#i()}#i(){const t=this.root.querySelector("input"),e=this.root.getElementById("options"),i=t?t.value.toLowerCase():"";if(e){e.innerHTML="";const o=ji(i,Object.keys(this.options),6);for(const n of o)this.#o(n.value,this.options[n.value])}}#o(t,e){const i=this.root.getElementById("options");i&&i.append(this.#n(t,e))}#n(t,e){let i=document.createElement("button");return i.innerText=t,i.value=e,i.classList.add("chip"),i.onclick=this.#t.bind(this),i}#s(t){let e=this.root.getElementById("options");for(const i of[...e.children])i.innerHTML===t&&e.removeChild(i)}#r(t,e){const i=this.root.getElementById("selected");i&&i.append(this.#a(t,e))}#a(t,e){let i=document.createElement("button");i.value=e,i.classList.add("chip","accent"),i.onclick=this.#e.bind(this);let o=document.createElement("span");return o.innerText=t,i.append(o),i.append("X"),i}#l(t){let e=this.root.getElementById("selected");for(const i of[...e.children])i.querySelector("span")?.innerText===t&&e.removeChild(i)}}ae.register("ww-search-select",ae);class le extends it{get label(){return this.get("label","innerHTML")}set label(t){this.set("label","innerHTML",t)}get value(){return this.get("input","checked")}set value(t){this.set("input","checked",t)}registerEvents(){let t=(e=>{const i=this.root.getElementById("input");i&&(i.onchange=(o=>e(i.checked)))}).bind(this);this.registerEvent("onchange",t)}renderHTML(){let t="";this.value&&(t="checked"),this.root.innerHTML=`
            <label>
                <input id="input" type="checkbox"
                       ${this.getProp("name",this.name)} ${t}>
                <span id="label">${this.label}</span>
            </label>
        `}}le.register("ww-check",le);class he extends it{get label(){return this.get("label","textContent")}set label(t){this.set("label","textContent",t)}get placeholder(){return this.get("textarea","placeholder")}set placeholder(t){this.set("textarea","placeholder",t)}get value(){return this.get("textarea","value")}set value(t){this.set("textarea","value",t)}registerEvents(){let t=(e=>{const i=this.root.getElementById("textarea");i&&(i.onchange=(o=>e(i.value)))}).bind(this);this.registerEvent("onchange",t)}renderHTML(){this.root.innerHTML=`
        <label>
            <p id="label">${this.label}</p>
            <textarea id="textarea"
                ${this.getProp("name",this.name)} 
                ${this.getProp("placeholder",this.placeholder)}>${this.value}</textarea>
        </label>
        `}}he.register("ww-textarea",he);class de extends N{get navLabel(){return this.get("nav","aria-label")||"Main"}set navLabel(t){this.set("nav","aria-label",t)}get brand(){return this.#t}set brand(t){this.#t=t,this.render()}get brandHref(){return this.#i}set brandHref(t){this.#i=t,this.render()}get brandLabel(){return this.#e}set brandLabel(t){this.#e=t}get brandLogoSrc(){return this.#o}set brandLogoSrc(t){this.#o=t,this.render()}get links(){return this.#n}set links(t){this.#n=t,this.render()}#t="Brand";#e="";#i="/";#o;#n=[];renderHTML(){const t=this.#o?`<img src="${this.#o}" alt="${this.#t}"
                style="height: 2.5rem; width: auto; max-width: 100%; object-fit: contain;">`:this.#t,e=this.#t?`<a href="${this.#i}">${t}
            ${this.brandLabel}</a>`:"",i=this.#n.map(this.#s).join(""),o=this.#n.find(r=>r.current&&r.subnav),n=o?.subnav?`
            <nav aria-label="${o.subnav.label}" style="padding: 12px 12px;">
                <span>${o.subnav.label}</span>
                <ul>${o.subnav.links.map(this.#s).join("")}</ul>
            </nav>`:"";this.root.innerHTML=`
        <header>
            <nav aria-label="${this.navLabel}" style="padding: 12px 12px;">
                ${e}
                <ul>${i}</ul>
            </nav>
            ${n}
        </header>
        `}#s=({label:t,href:e,current:i})=>`
        <li>
            <a href="${e}"
               ${i?'aria-current="page"':""}>
                ${t}
            </a>
        </li>
    `}de.register("ww-nav-bar",de);const Ni=`.leaflet-pane,.leaflet-tile,.leaflet-marker-icon,.leaflet-marker-shadow,.leaflet-tile-container,.leaflet-pane>svg,.leaflet-pane>canvas,.leaflet-zoom-box,.leaflet-image-layer,.leaflet-layer,.leaflet-tooltip{position:absolute;top:0;left:0}.leaflet-pane{width:100%}.leaflet-container{isolation:isolate;-webkit-tap-highlight-color:transparent;overflow:hidden}.leaflet-container,.leaflet-dragging,.leaflet-control-zoom a{-webkit-user-select:none;user-select:none}.leaflet-popup-pane,.leaflet-control-container{-webkit-user-select:text;user-select:text}.leaflet-tile,.leaflet-marker-icon,.leaflet-marker-shadow,.leaflet-image-layer{-webkit-user-drag:none;-webkit-touch-callout:none}.leaflet-marker-icon,.leaflet-marker-shadow{will-change:transform;display:block}.leaflet-container .leaflet-overlay-pane svg,.leaflet-container .leaflet-pane>svg,.leaflet-container .leaflet-image-layer{max-width:none!important;max-height:none!important}.leaflet-container .leaflet-marker-pane img,.leaflet-container .leaflet-shadow-pane img,.leaflet-container .leaflet-tile-pane img,.leaflet-container img.leaflet-image-layer,.leaflet-container .leaflet-tile{width:auto;padding:0;max-width:none!important;max-height:none!important}.leaflet-container img.leaflet-tile{mix-blend-mode:plus-lighter}.leaflet-container img.leaflet-tile.leaflet-tile-fading{mix-blend-mode:normal}.leaflet-container.leaflet-touch-zoom{touch-action:pan-x pan-y}.leaflet-container.leaflet-touch-drag{touch-action:pinch-zoom}.leaflet-container.leaflet-touch-drag.leaflet-touch-zoom{touch-action:none}.leaflet-container a{-webkit-tap-highlight-color:#33b5e566}.leaflet-tile{visibility:hidden}.leaflet-tile-loaded{visibility:inherit}.leaflet-zoom-box{box-sizing:border-box;z-index:800;width:0;height:0}.leaflet-pane{z-index:400}.leaflet-tile-pane{z-index:200}.leaflet-overlay-pane{z-index:400}.leaflet-shadow-pane{z-index:500}.leaflet-marker-pane{z-index:600}.leaflet-tooltip-pane{z-index:650}.leaflet-popup-pane{z-index:700}.leaflet-map-pane canvas{z-index:100}.leaflet-map-pane svg{z-index:200}.leaflet-control{z-index:800;pointer-events:auto;float:left;clear:both;position:relative}.leaflet-top,.leaflet-bottom{z-index:1000;pointer-events:none;position:absolute}.leaflet-top:has(.leaflet-control-layers-expanded),.leaflet-bottom:has(.leaflet-control-layers-expanded){z-index:1001}.leaflet-top{top:0}.leaflet-top .leaflet-control{margin-top:10px}.leaflet-right{right:0}.leaflet-right .leaflet-control{float:right;margin-right:10px}.leaflet-bottom{bottom:0}.leaflet-bottom .leaflet-control{margin-bottom:10px}.leaflet-left{left:0}.leaflet-left .leaflet-control{margin-left:10px}.leaflet-fade-anim .leaflet-popup{opacity:0;transition:opacity .2s linear}.leaflet-fade-anim .leaflet-map-pane .leaflet-popup{opacity:1}.leaflet-zoom-animated{transform-origin:0 0}svg.leaflet-zoom-animated{will-change:transform}.leaflet-zoom-anim .leaflet-zoom-animated{transition:transform .25s cubic-bezier(0,0,.25,1)}.leaflet-zoom-anim .leaflet-zoom-hide{visibility:hidden}.leaflet-interactive,.leaflet-container.leaflet-interactive{cursor:pointer}.leaflet-grab{cursor:grab}.leaflet-crosshair,.leaflet-crosshair.leaflet-interactive,.leaflet-crosshair .leaflet-interactive{cursor:crosshair}.leaflet-popup-pane,.leaflet-control{cursor:auto}.leaflet-dragging.leaflet-grab,.leaflet-dragging.leaflet-grab .leaflet-interactive,.leaflet-dragging .leaflet-marker-draggable{cursor:grabbing}.leaflet-marker-icon,.leaflet-marker-shadow,.leaflet-image-layer,.leaflet-pane>svg path,.leaflet-pane>canvas,.leaflet-tile-container{pointer-events:none}.leaflet-marker-icon.leaflet-interactive,.leaflet-image-layer.leaflet-interactive,.leaflet-pane>svg path.leaflet-interactive,svg.leaflet-image-layer.leaflet-interactive path{pointer-events:auto}.leaflet-container{outline-offset:1px;background:#ddd}.leaflet-container a{color:#006e9d}path.leaflet-interactive:focus:not(:focus-visible){outline:0}.leaflet-zoom-box{background:#ffffff80;border:2px dotted #38f}.leaflet-container{font-family:Helvetica Neue,Arial,Helvetica,sans-serif;font-size:.75rem;line-height:1.5}.leaflet-bar{border-radius:4px}.leaflet-bar a,.leaflet-bar :where([role=button]){cursor:pointer;text-align:center;color:#000;background-color:#fff;background-position:50%;background-repeat:no-repeat;border:0;border-bottom:1px solid #ccc;width:30px;height:30px;padding:0;line-height:30px;text-decoration:none;display:block}.leaflet-bar a:hover,.leaflet-bar a:focus,.leaflet-bar :where([role=button]):hover,.leaflet-bar :where([role=button]):focus{background-color:#f4f4f4}.leaflet-bar a:first-child,.leaflet-bar :where([role=button]):first-child{border-top-left-radius:2px;border-top-right-radius:2px}.leaflet-bar a:last-child,.leaflet-bar :where([role=button]):last-child{border-bottom:none;border-bottom-right-radius:2px;border-bottom-left-radius:2px}.leaflet-bar a.leaflet-disabled,.leaflet-bar :where([role=button]).leaflet-disabled{cursor:default;color:#bbb;background-color:#f4f4f4}.leaflet-control-zoom-in,.leaflet-control-zoom-out{font:700 22px Lucida Console,Monaco,monospace}.leaflet-control-zoom a,.leaflet-control-fullscreen a{place-items:center;display:grid}.leaflet-pseudo-fullscreen{z-index:99999;width:auto!important;height:auto!important;margin:0!important;position:fixed!important;inset:0!important}.leaflet-control-layers{background:#fff;border-radius:5px}.leaflet-control-layers .leaflet-control-layers-list{display:none}.leaflet-control-layers-toggle{background-image:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='26' height='26'><path fill='%23b9b9b9' d='m.032 17.056 13-8 13 8-13 8z'/><path fill='%23cdcdcd' d='m0 13.076 13-8 13 8-13 8z'/><path fill='%23e9e9e9' fill-opacity='.585' stroke='%23797979' stroke-width='.1' d='m0 8.986 13-8 13 8-13 8z'/><path fill='%23737373' d='m.032 17.056-.032.93 13 8 13-8 .032-.93-13 8zM0 13.076v.91l13 8 13-8v-.91l-13 8zm0-4.09v1l13 8 13-8v-1l-13 8z'/></svg>");background-position:50%;background-repeat:no-repeat;width:44px;height:44px;display:block}.leaflet-control-layers-expanded .leaflet-control-layers-toggle{display:none}.leaflet-control-layers-expanded .leaflet-control-layers-list{display:block;position:relative}.leaflet-control-layers-list{border:0;margin:0;padding:0}.leaflet-control-layers-expanded{color:#333;background:#fff;padding:6px 10px 6px 6px}.leaflet-control-layers-scrollbar{padding-right:5px;overflow:hidden scroll}.leaflet-control-layers-selector{margin-top:2px;position:relative;top:1px}.leaflet-control-layers label{font-size:1.08333em;display:block}.leaflet-control-layers-separator{border-top:1px solid #ddd;height:0;margin:5px -10px 5px -6px}.leaflet-container .leaflet-control-attribution{margin:0}.leaflet-control-attribution,.leaflet-control-scale-line{color:#000;background:#ffffffe6;padding:0 5px;line-height:1.4}.leaflet-control-attribution a{text-decoration:none}.leaflet-control-attribution a:hover,.leaflet-control-attribution a:focus{text-decoration:underline}.leaflet-attribution-flag{width:1em;height:.6669em;margin-right:.277em;vertical-align:baseline!important;display:inline!important}.leaflet-left .leaflet-control-scale{margin-left:5px}.leaflet-bottom .leaflet-control-scale{margin-bottom:5px}.leaflet-control-scale-line{white-space:nowrap;box-sizing:border-box;text-shadow:1px 1px #fff;border:2px solid #777;border-top:none;padding:2px 5px 1px;line-height:1.1}.leaflet-control-scale-line:not(:first-child){border-top:2px solid #777;border-bottom:none;margin-top:-2px}.leaflet-control-scale-line:not(:first-child):not(:last-child){border-bottom:2px solid #777}.leaflet-control-layers,.leaflet-bar{background-clip:padding-box;border:2px solid #0003}.leaflet-popup{text-align:center;margin-bottom:20px;position:absolute}.leaflet-popup-content-wrapper{text-align:left;border-radius:12px;padding:1px}.leaflet-popup-content{min-height:1px;margin:13px 24px 13px 20px;font-size:1.08333em;line-height:1.3}.leaflet-popup-content p{margin:1.3em 0}.leaflet-popup-tip-container{pointer-events:none;width:40px;height:20px;margin-top:-1px;margin-left:-20px;position:absolute;left:50%;overflow:hidden}.leaflet-popup-tip{pointer-events:auto;width:17px;height:17px;margin:-10px auto 0;padding:1px;transform:rotate(45deg)}.leaflet-popup-content-wrapper,.leaflet-popup-tip{color:#333;background:#fff;box-shadow:0 3px 14px #0006}.leaflet-container a.leaflet-popup-close-button{text-align:center;color:#757575;background:0 0;border:none;width:24px;height:24px;font:16px/24px Tahoma,Verdana,sans-serif;text-decoration:none;position:absolute;top:0;right:0}.leaflet-container a.leaflet-popup-close-button:hover,.leaflet-container a.leaflet-popup-close-button:focus{color:#585858}.leaflet-popup-scrolled{overflow:auto}.leaflet-div-icon{background:#fff;border:1px solid #666}.leaflet-tooltip{color:#222;white-space:nowrap;pointer-events:none;background-color:#fff;border:1px solid #fff;border-radius:3px;padding:6px;box-shadow:0 1px 3px #0006}.leaflet-tooltip.leaflet-interactive{cursor:pointer;pointer-events:auto}.leaflet-tooltip-top:before,.leaflet-tooltip-bottom:before,.leaflet-tooltip-left:before,.leaflet-tooltip-right:before{pointer-events:none;content:"";background:0 0;border:6px solid #0000;position:absolute}.leaflet-tooltip-bottom{margin-top:6px}.leaflet-tooltip-bottom:before{border-bottom-color:#fff;margin-top:-12px;margin-left:-6px;top:0;left:50%}.leaflet-tooltip-top{margin-top:-6px}.leaflet-tooltip-top:before{border-top-color:#fff;margin-bottom:-12px;margin-left:-6px;bottom:0;left:50%}.leaflet-tooltip-left{margin-left:-6px}.leaflet-tooltip-left:before{border-left-color:#fff;margin-top:-6px;margin-right:-12px;top:50%;right:0}.leaflet-tooltip-right{margin-left:6px}.leaflet-tooltip-right:before{border-right-color:#fff;margin-top:-6px;margin-left:-12px;top:50%;left:0}@media (prefers-contrast:more){.leaflet-control-attribution,.leaflet-control-scale-line{background:#fff}.leaflet-control-attribution a{text-decoration:underline}}@media print{.leaflet-control{-webkit-print-color-adjust:exact;print-color-adjust:exact}.leaflet-tile-fading{opacity:1!important}}
.marker-cluster-small {
	background-color: rgba(181, 226, 140, 0.6);
}
.marker-cluster-small div {
	background-color: rgba(110, 204, 57, 0.6);
}

.marker-cluster-medium {
	background-color: rgba(241, 211, 87, 0.6);
}
.marker-cluster-medium div {
	background-color: rgba(240, 194, 12, 0.6);
}

.marker-cluster-large {
	background-color: rgba(253, 156, 115, 0.6);
}
.marker-cluster-large div {
	background-color: rgba(241, 128, 23, 0.6);
}

.marker-cluster {
	background-clip: padding-box;
	border-radius: 20px;
}
.marker-cluster div {
	width: 30px;
	height: 30px;
	margin-left: 5px;
	margin-top: 5px;

	text-align: center;
	border-radius: 15px;
	font: 12px "Helvetica Neue", Arial, Helvetica, sans-serif;
}
.marker-cluster span {
	line-height: 30px;
}`;let Fi=0;function w(s){return"_leaflet_id"in s||(s._leaflet_id=++Fi),s._leaflet_id}function Hi(s,t,e){let i,o;function n(){i=!1,o&&(r.apply(e,o),o=!1)}function r(...a){i?o=a:(s.apply(e,a),setTimeout(n,t),i=!0)}return r}function at(s,t,e){const i=t[1],o=t[0],n=i-o;return s===i&&e?s:((s-o)%n+n)%n+o}function A(s,t=6){if(t===!1)return s;const e=10**t;return Math.round(s*e)/e}function $(s){return typeof s=="number"?s:typeof s=="string"&&s.trim()!==""?+s:NaN}const ce=/\s+/;function V(s){const t=s.trim();return ce.test(t)?t.split(ce):[t]}function P(s,t){if(!Object.hasOwn(s,"options")){const e=Ri(s.constructor)??s.options;s.options=e?Object.create(e):{}}for(const e in t)Object.hasOwn(t,e)&&(s.options[e]=t[e]);return s.options}const pe=new WeakMap;function Ri(s){const t=s?.defaultOptions;if(t&&pe.get(s)!==t){for(let e=s;e.defaultOptions;e=Object.getPrototypeOf(e))Object.hasOwn(e,"defaultOptions")&&Object.setPrototypeOf(e.defaultOptions,Object.getPrototypeOf(e).defaultOptions??Object.prototype);pe.set(s,t)}return t}const Wi=/\{ *([\w_ -]+?) *\}/g;function Vi(s,t){return s.replace(Wi,(e,i)=>{let o=t[i];if(o===void 0)throw new Error(`No value provided for variable ${e}`);return typeof o=="function"&&(o=o(t)),o})}let Dt=0;const gt=new WeakMap,ue=new WeakMap;function fe(s){let t=ue.get(s);if(t?.version!==Dt){t={version:Dt,runners:0,hooks:[]};for(let e=s;e!==Function.prototype;e=Object.getPrototypeOf(e))Object.hasOwn(e,"initHooks")&&e.initHooks&&t.runners++,t.hooks.unshift(...gt.get(e)??[]);ue.set(s,t)}return t}class kt{static initHooks=!0;static include(t){for(let i=t;i&&i!==Object.prototype;i=Object.getPrototypeOf(i))for(const o of Object.getOwnPropertyNames(i))o!=="constructor"&&o!=="options"&&(this.prototype[o]=t[o]);const{options:e}=t;return e&&this.mergeOptions(e),this}static mergeOptions(t){return Object.hasOwn(this,"defaultOptions")||(this.defaultOptions=Object.create(this.defaultOptions??Object.prototype)),Object.assign(this.defaultOptions,t),this}static setDefaultOptions(t){return this.mergeOptions(t)}static addInitHook(t,...e){const i=typeof t=="function"?t:(function(){this[t](...e)});return gt.has(this)||gt.set(this,[]),gt.get(this).push(i),Dt++,this}constructor(){if(this.initialize)throw new Error(`${this.constructor.name}: initialize() is not called in Leaflet 2. Rename it to constructor() and call super() at its start.`);this.options=P(this),this._initHooksLeft=fe(this.constructor).runners,this.callInitHooks()}callInitHooks(){if(--this._initHooksLeft===0)for(const t of fe(this.constructor).hooks)t.call(this)}}const Ui={position:"topright"};class He extends kt{static initHooks=!0;static defaultOptions=Ui;constructor(t){super(),P(this,t),this.callInitHooks()}getPosition(){return this.options.position}setPosition(t){const e=this._map;return e?.removeControl(this),this.options.position=t,e?.addControl(this),this}getContainer(){return this._container}addTo(t){this.remove(),this._map=t;const e=this._container=this.onAdd(t),i=this.getPosition(),o=t._controlCorners[i];return e.classList.add("leaflet-control"),i.includes("bottom")?o.prepend(e):o.append(e),this._mapEvents={...this.getEvents?.(),unload:this.remove},t.on(this._mapEvents,this),this}remove(){return this._map?(this._container.remove(),this._map.off(this._mapEvents,this),this.onRemove?.(this._map),this._map=null,this):this}}class u{constructor(t,e,i){if(t instanceof u)return t;let o=t,n=e;if(Array.isArray(t)?(o=t[0],n=t[1]):typeof t=="object"&&t!==null&&(o=t.x,n=t.y),this.x=i?Math.round($(o)):$(o),this.y=i?Math.round($(n)):$(n),this.x!==this.x||this.y!==this.y)throw new Error(`Invalid Point object: (${o}, ${n})`)}static validate(t,e){try{return!!new u(t,e)}catch{return!1}}clone(){const t=new u(0,0);return t.x=this.x,t.y=this.y,t}add(t){return this.clone()._add(new u(t))}_add(t){return this.x+=t.x,this.y+=t.y,this}subtract(t){return this.clone()._subtract(new u(t))}_subtract(t){return this.x-=t.x,this.y-=t.y,this}divideBy(t){return this.clone()._divideBy(t)}_divideBy(t){return this.x/=t,this.y/=t,this}multiplyBy(t){return this.clone()._multiplyBy(t)}_multiplyBy(t){return this.x*=t,this.y*=t,this}scaleBy(t){return t=new u(t),new u(this.x*t.x,this.y*t.y)}unscaleBy(t){return t=new u(t),new u(this.x/t.x,this.y/t.y)}round(){return this.clone()._round()}_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}floor(){return this.clone()._floor()}_floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.clone()._ceil()}_ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}trunc(){return this.clone()._trunc()}_trunc(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}distanceTo(t){t=new u(t);const e=t.x-this.x,i=t.y-this.y;return Math.sqrt(e*e+i*i)}equals(t){return t=new u(t),t.x===this.x&&t.y===this.y}contains(t){return t=new u(t),Math.abs(t.x)<=Math.abs(this.x)&&Math.abs(t.y)<=Math.abs(this.y)}toString(){return`Point(${A(this.x)}, ${A(this.y)})`}}function qi(s){return typeof s=="string"?document.getElementById(s):s}function L(s,t,e){const i=document.createElement(s);return i.className=t??"",e?.append(i),i}function Rt(s){const t=s.parentNode;if(!(!t||t.lastChild===s))if(s.matches(":hover"))for(;s.nextSibling;)s.before(s.nextSibling);else t.append(s)}function Wt(s){const t=s.parentNode;if(!(!t||t.firstChild===s))if(s.matches(":hover"))for(;s.previousSibling;)s.after(s.previousSibling);else t.prepend(s)}function Q(s,t,e){const i=t??new u(0,0);s.style.transform=`translate3d(${i.x}px,${i.y}px,0)${e?` scale(${e})`:""}`}const Re=new WeakMap;function C(s,t,e){Re.set(s,t),e?s.style.transform=`translate(${t.x}px,${t.y}px)`:Q(s,t)}function I(s){return Re.get(s)??new u(0,0)}function Gi(){_(window,"dragstart",Pt)}function Ki(){x(window,"dragstart",Pt)}function Xi(s){do s=s.parentNode;while((!s.offsetWidth||!s.offsetHeight)&&s!==document.body);return s}function Lt(s){const t=s.getBoundingClientRect();return{x:t.width/s.offsetWidth||1,y:t.height/s.offsetHeight||1,boundingClientRect:t}}const We=new WeakSet,Ve=new WeakSet,Yi=new WeakSet;function Ue(s,t){for(;s&&s!==t;){if(Ve.has(s)||!s.parentNode)return!0;s=s.parentNode}return!1}const tt=new Map;let qe;function Ji(s){s.addEventListener("pointerdown",Ge,!0),s.addEventListener("pointermove",Ke,!0),s.addEventListener("pointerup",yt,!0),s.addEventListener("pointercancel",yt,!0),tt.clear()}function Qi(s){s.removeEventListener("pointerdown",Ge,!0),s.removeEventListener("pointermove",Ke,!0),s.removeEventListener("pointerup",yt,!0),s.removeEventListener("pointercancel",yt,!0)}function Ge(s){qe=s.pointerType,!Ue(s.target,s.currentTarget)&&(s.isTrusted&&s.target.setPointerCapture(s.pointerId),tt.set(s.pointerId,s))}function Ke(s){tt.has(s.pointerId)&&tt.set(s.pointerId,s)}function yt(s){s.isTrusted&&s.target.releasePointerCapture(s.pointerId),tt.delete(s.pointerId)}function et(){return[...tt.values()]}const to=["bubbles","cancelable","composed","view","screenX","screenY","clientX","clientY","ctrlKey","shiftKey","altKey","metaKey","button","buttons","relatedTarget"];let me=0,ut=0;function eo(s){const t=s.target;if(s.detail!==1||qe==="mouse"||t.closest("label")){ut=0;return}const e=Date.now();if(ut=e-me<=200?ut+1:1,me=e,ut===2){const i={detail:2};for(const o of to)i[o]=s[o];t.dispatchEvent(new MouseEvent("dblclick",i))}}function Xe(s){s.addEventListener("keydown",io)}function io(s){s.key===" "&&!s.repeat&&(s.preventDefault(),this.click())}function _(s,t,e,i){if(t&&typeof t=="object")for(const[o,n]of Object.entries(t))jt(s,o,n,e);else for(const o of V(t))jt(s,o,e,i)}const lt=new WeakMap;function x(s,t,e,i){if(arguments.length===1)ge(s),lt.delete(s);else if(t&&typeof t=="object")for(const[o,n]of Object.entries(t))Nt(s,o,n,e);else if(t=V(t),arguments.length===2)ge(s,o=>t.includes(o));else for(const o of t)Nt(s,o,e,i)}const oo=/\d/;function ge(s,t){for(const e of lt.get(s)?.keys()??[]){const i=e.split(oo)[0];(!t||t(i))&&Nt(s,i,null,null,e)}}function jt(s,t,e,i){const o=t+w(e)+(i?`_${w(i)}`:"");let n=lt.get(s);if(n?.has(o))return;const r=function(a){return e.call(i||s,a)};s.addEventListener(t,r,t==="wheel"?{passive:!1}:!1),n||(n=new Map,lt.set(s,n)),n.set(o,r)}function Nt(s,t,e,i,o){o??=t+w(e)+(i?`_${w(i)}`:"");const n=lt.get(s),r=n?.get(o);!n||!r||(s.removeEventListener(t,r,!1),n.delete(o))}function U(s){"stopPropagation"in s?s.stopPropagation():s.originalEvent&&We.add(s.originalEvent)}function no(s){jt(s,"wheel",U)}function Vt(s){_(s,"pointerdown dblclick contextmenu",U),Ve.add(s)}function Pt(s){s.preventDefault?.()}function D(s){"preventDefault"in s&&Pt(s),U(s)}function so(s,t){if(!t)return new u(s.clientX,s.clientY);const e=Lt(t),i=e.boundingClientRect;return new u((s.clientX-i.left)/e.x-t.clientLeft,(s.clientY-i.top)/e.y-t.clientTop)}function ro(s){return-s.deltaY*(s.deltaMode?s.deltaMode===1?20:60:.5/window.devicePixelRatio)||0}const ao='<svg aria-hidden="true" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',lo={position:"bottomright",prefix:`<a target="_blank" href="https://leafletjs.com" lang="en" title="A JavaScript library for interactive maps">${ao}Leaflet</a>`};class ho extends He{static initHooks=!0;static defaultOptions=lo;constructor(t){super(t),this._attributions={},this._layerAttributions=new Map,this._shownLayers=new Set,this.callInitHooks()}onAdd(t){return t.attributionControl=this,this._container=L("div","leaflet-control-attribution"),Vt(this._container),t._loaded&&t.eachLayer(e=>this._addLayer({layer:e})),this._update(),this._container}getEvents(){return{layeradd:this._addLayer,layerremove:this._removeLayer,zoomend:this._onZoomEnd}}onRemove(){for(const t of this._layerAttributions.keys())this._removeLayer({layer:t})}_addLayer({layer:t}){const e=t.getAttribution?.();!e||this._layerAttributions.has(t)||(this._layerAttributions.set(t,e),this._updateLayer(t))}_removeLayer({layer:t}){this._shownLayers.delete(t)&&this.removeAttribution(this._layerAttributions.get(t)),this._layerAttributions.delete(t)}_onZoomEnd(){for(const t of this._layerAttributions.keys())this._updateLayer(t)}_updateLayer(t){const{minZoom:e=-1/0,maxZoom:i=1/0}=t.options,o=this._map.getZoom(),n=o>=e&&o<=i;if(n===this._shownLayers.has(t))return;const r=this._layerAttributions.get(t);n?(this._shownLayers.add(t),this.addAttribution(r)):(this._shownLayers.delete(t),this.removeAttribution(r))}setPrefix(t){return this.options.prefix=t,this._update(),this}addAttribution(t){return t?(this._attributions[t]=(this._attributions[t]||0)+1,this._update(),this):this}removeAttribution(t){return t?(this._attributions[t]&&(this._attributions[t]--,this._update()),this):this}_update(){if(!this._map)return;const t=Object.keys(this._attributions).filter(e=>this._attributions[e]).join(", ");this._container.innerHTML=[this.options.prefix,t].filter(Boolean).join(' <span aria-hidden="true">|</span> ')}}const co={position:"topleft",zoomInText:'<svg width="12" height="12" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M0 6h12M6 0v12"/></svg>',zoomInTitle:"Zoom in",zoomOutText:'<svg width="12" height="12" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M0 6h12"/></svg>',zoomOutTitle:"Zoom out"};class po extends He{static defaultOptions=co;onAdd(t){const e="leaflet-control-zoom",i=L("div",`${e} leaflet-bar`),o=this.options;return this._zoomInButton=this._createButton(o.zoomInText,t.translate(o.zoomInTitle),`${e}-in`,i,n=>this._zoom(n,1)),this._zoomOutButton=this._createButton(o.zoomOutText,t.translate(o.zoomOutTitle),`${e}-out`,i,n=>this._zoom(n,-1)),this._updateDisabled(),i}getEvents(){return{zoomend:this._updateDisabled,zoomlevelschange:this._updateDisabled}}disable(){return this._disabled=!0,this._updateDisabled(),this}enable(){return this._disabled=!1,this._updateDisabled(),this}_zoom(t,e){const i=this._map;!this._disabled&&(e>0?i._zoom<i.getMaxZoom():i._zoom>i.getMinZoom())&&i.zoomIn(e*i.options.zoomDelta*(t.shiftKey?3:1),{originalEvent:t})}_createButton(t,e,i,o,n){const r=L("a",i,o);return r.innerHTML=t,r.href="#",r.title=e,r.setAttribute("role","button"),r.setAttribute("aria-label",e),Xe(r),Vt(r),_(r,"click",a=>{D(a),n.call(this,a)}),r}_updateDisabled(){const t=this._map;if(t)for(const[e,i]of[[this._zoomInButton,t.getMaxZoom()],[this._zoomOutButton,t.getMinZoom()]]){const o=this._disabled||t._zoom===i;e.classList.toggle("leaflet-disabled",o),e.setAttribute("aria-disabled",`${o}`)}}}const _e=new Set;function Et(){}const uo=32;class G extends kt{static initHooks=!0;constructor(){super(),this._events=void 0,this._eventIndexes=void 0,this._eventParents=void 0,this.callInitHooks()}on(t,e,i){if(typeof t=="object")for(const[o,n]of Object.entries(t))this._on(o,n,e);else for(const o of V(t))this._on(o,e,i);return this}off(t,e,i){if(arguments.length)if(typeof t=="object")for(const[o,n]of Object.entries(t))this._off(o,n,e);else{const o=arguments.length===1;for(const n of V(t))o?this._off(n):this._off(n,e,i)}else{for(const o of Object.keys(this._events??{}))this._off(o);this._events=this._eventIndexes=void 0}return this}static __REMOVED_EVENTS={mousedown:"pointerdown",mouseup:"pointerup",mouseover:"pointerover",mouseout:"pointerout",mousemove:"pointermove",keypress:"keydown"};_on(t,e,i,o){if(Object.hasOwn(G.__REMOVED_EVENTS,t)&&!_e.has(t)&&(_e.add(t),console.error(`The event ${t} has been removed in Leaflet 2. Use ${G.__REMOVED_EVENTS[t]} instead.`)),typeof e!="function"){console.warn(`wrong listener type: ${typeof e}`);return}i===this&&(i=void 0),this._events??={};const n=this._events[t]??=[],r=this._eventIndexes?.[t]?.index;if(Ot(n,r,e,i))return;const a={fn:e,ctx:i};if(o&&(a.once=!0),n.push(a),r)ve(r,a);else if(n.length>uo){const l=new Map;for(const h of n)ve(l,h);(this._eventIndexes??={})[t]={index:l,removed:0}}}_off(t,e,i){const o=this._events,n=o?.[t];if(!o||!n)return;if(arguments.length===1){for(const h of n)h.fn=Et;this._removeType(t);return}if(typeof e!="function"){console.warn(`wrong listener type: ${typeof e}`);return}i===this&&(i=void 0);const r=this._eventIndexes?.[t],a=Ot(n,r?.index,e,i);if(!a)return;if(a.fn=Et,a.ctx=void 0,!r){n.length===1?this._removeType(t):o[t]=n.filter(h=>h!==a);return}const l=r.index.get(e);l instanceof Map?(l.delete(i),l.size||r.index.delete(e)):r.index.delete(e),++r.removed===n.length?this._removeType(t):r.removed*2>=n.length&&(o[t]=n.filter(h=>h.fn!==Et),r.removed=0)}_removeType(t){this._events&&(this._events[t]=void 0),this._eventIndexes&&(this._eventIndexes[t]=void 0)}fire(t,e,i){if(!this.listens(t,i))return this;const o={...e,type:t,target:this,sourceTarget:e?.sourceTarget||this},n=this._events?.[t];if(n){const{length:r}=n;for(let a=0;a<r;a++){const l=n[a],{fn:h,ctx:d}=l;l.once&&this.off(t,h,d),h.call(d||this,o)}}return i&&this._propagateEvent(o),this}listens(t,e,i,o){typeof t!="string"&&console.warn('"string" type argument expected');let n=e;typeof e!="function"&&(o=!!e,n=void 0,i=void 0);const r=this._events?.[t];if(r&&(!n||Ot(r,this._eventIndexes?.[t]?.index,n,i===this?void 0:i)))return!0;if(o){for(const a of Object.values(this._eventParents??{}))if(a.listens(t,e,i,o))return!0}return!1}once(t,e,i){if(typeof t=="object")for(const[o,n]of Object.entries(t))this._on(o,n,e,!0);else for(const o of V(t))this._on(o,e,i,!0);return this}addEventParent(t){return this._eventParents??={},this._eventParents[w(t)]=t,this}removeEventParent(t){return this._eventParents&&delete this._eventParents[w(t)],this}_propagateEvent(t){for(const e of Object.values(this._eventParents??{}))e.fire(t.type,{layer:t.target,propagatedFrom:t.target,...t},!0)}}function Ot(s,t,e,i){if(!t)return s.find(n=>n.fn===e&&n.ctx===i);const o=t.get(e);return o instanceof Map?o.get(i):o?.ctx===i?o:void 0}function ve(s,t){const e=s.get(t.fn);e?e instanceof Map?e.set(t.ctx,t):s.set(t.fn,new Map([[e.ctx,e],[t.ctx,t]])):s.set(t.fn,t)}class F extends kt{static initHooks=!0;constructor(t){super(),this._map=t,this.callInitHooks()}enable(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)}disable(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this}enabled(){return!!this._enabled}addHooks(){}removeHooks(){}static addTo(t,e){return t.addHandler(e,this),this}}const fo={clickTolerance:3};class Z extends G{static initHooks=!0;static defaultOptions=fo;static _dragging=!1;constructor(t,e,i){if(typeof i=="boolean")throw new Error("Draggable: the preventOutline argument is removed in Leaflet 2. Pass options as the third argument.");super(),P(this,i),this._element=t,this._dragStartTarget=e??t,this.callInitHooks()}enable(){this._enabled||(_(this._dragStartTarget,"pointerdown",this._onDown,this),this._enabled=!0)}disable(){this._enabled&&(Z._dragging===this&&this.finishDrag(!0),x(this._dragStartTarget,"pointerdown",this._onDown,this),this._enabled=!1,this._moved=!1)}_onDown(t){this._moved=!1;const e=et().length;if(e>1){Z._dragging===this&&this.finishDrag();return}const i=t.shiftKey&&this._element.closest(".leaflet-container")?.classList.contains("leaflet-box-zoom");if(Z._dragging||i||t.button!==0&&t.pointerType!=="touch"||(Z._dragging=this,Gi(),this._moving))return;!e&&t.isTrusted&&t.target.setPointerCapture(t.pointerId),this.fire("down");const o=Xi(this._element);this._startPoint=new u(t.clientX,t.clientY),this._startPos=I(this._element),this._parentScale=Lt(o),_(this._dragStartTarget,"pointermove",this._onMove,this),_(this._dragStartTarget,"pointerup pointercancel lostpointercapture",this._onUp,this)}_onMove(t){if(et().length>1){this._moved=!0;return}const e=new u(t.clientX,t.clientY)._subtract(this._startPoint),i=Math.abs(e.x)+Math.abs(e.y);!this._moved&&(!i||i<this.options.clickTolerance)||(e.x/=this._parentScale.x,e.y/=this._parentScale.y,t.cancelable&&t.preventDefault(),this._lastEvent=t,this._moved||(this.fire("dragstart",{originalEvent:t}),this._moved=!0,this._draggingContainer=this._element.closest(".leaflet-container")??this._element,this._draggingContainer.classList.add("leaflet-dragging"),this._lastTarget=t.target,this._lastTarget.classList.add("leaflet-drag-target")),this._newPos=this._startPos.add(e),this._moving=!0,this._updatePosition())}_updatePosition(){const t={originalEvent:this._lastEvent};this.fire("predrag",t);const e=window.devicePixelRatio;this._newPos=this._newPos.multiplyBy(e)._round()._divideBy(e),C(this._element,this._newPos),this.fire("drag",t)}_onUp(t){t.type==="lostpointercapture"&&t.buttons||this.finishDrag()}finishDrag(t){this._draggingContainer?.classList.remove("leaflet-dragging"),this._draggingContainer=null,this._lastTarget?.classList.remove("leaflet-drag-target"),this._lastTarget=null,x(this._dragStartTarget,"pointermove",this._onMove,this),x(this._dragStartTarget,"pointerup pointercancel lostpointercapture",this._onUp,this),Ki();const e=this._moved&&this._moving;this._moving=!1,Z._dragging=!1,e&&this.fire("dragend",{noInertia:t,distance:this._newPos.distanceTo(this._startPos)})}}class b{constructor(t,e){if(!t)return;if(t instanceof b)return t;const i=e?[t,e]:t;for(const o of i)this.extend(o)}extend(t){let e,i;if(!t)return this;if(be(t))e=i=new u(t);else if({min:e,max:i}=new b(t),!e)return this;return this.min?(this.min.x=Math.min(e.x,this.min.x),this.max.x=Math.max(i.x,this.max.x),this.min.y=Math.min(e.y,this.min.y),this.max.y=Math.max(i.y,this.max.y)):(this.min=e.clone(),this.max=i.clone()),this}getCenter(t){return new u((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,t)}getBottomLeft(){return new u(this.min.x,this.max.y)}getTopRight(){return new u(this.max.x,this.min.y)}getTopLeft(){return this.min}getBottomRight(){return this.max}getSize(){return this.max.subtract(this.min)}contains(t){let e,i;return be(t)?e=i=new u(t):{min:e,max:i}=new b(t),e.x>=this.min.x&&i.x<=this.max.x&&e.y>=this.min.y&&i.y<=this.max.y}intersects(t){t=new b(t);const e=this.min,i=this.max,o=t.min,n=t.max,r=n.x>=e.x&&o.x<=i.x,a=n.y>=e.y&&o.y<=i.y;return r&&a}overlaps(t){t=new b(t);const e=this.min,i=this.max,o=t.min,n=t.max,r=Math.max(e.x,o.x)<Math.min(i.x,n.x),a=Math.max(e.y,o.y)<Math.min(i.y,n.y);return r&&a}isValid(){return!!(this.min&&this.max)}pad(t){const e=this.min,i=this.max,o=Math.abs(e.x-i.x)*t,n=Math.abs(e.y-i.y)*t;return new b(new u(e.x-o,e.y-n),new u(i.x+o,i.y+n))}equals(t){return t?(t=new b(t),this.min.equals(t.getTopLeft())&&this.max.equals(t.getBottomRight())):!1}}function be(s){return s instanceof u||(Array.isArray(s)?s.length>0&&typeof s[0]!="object":"x"in s)}class mo{constructor(t,e,i,o){Array.isArray(t)&&([t,e,i,o]=t),this._a=t,this._b=e,this._c=i,this._d=o}transform(t,e){return this._transform(t.clone(),e)}_transform(t,e){return e||=1,t.x=e*(this._a*t.x+this._b),t.y=e*(this._c*t.y+this._d),t}untransform(t,e){return e||=1,new u((t.x/e-this._b)/this._a,(t.y/e-this._d)/this._c)}}class v{constructor(t,e){if(!t)return;if(t instanceof v)return t;const i=e?[t,e]:t;for(const o of i)this.extend(o)}extend(t){const e=this._southWest,i=this._northEast;let o,n;if(t instanceof g)o=n=t;else if(t instanceof v){if({_southWest:o,_northEast:n}=t,!o)return this}else if(ye(t))o=n=new g(t);else return this.extend(new v(t));return e?(e.lat=Math.min(o.lat,e.lat),e.lng=Math.min(o.lng,e.lng),i.lat=Math.max(n.lat,i.lat),i.lng=Math.max(n.lng,i.lng)):(this._southWest=new g(o.lat,o.lng),this._northEast=new g(n.lat,n.lng)),this}pad(t){const e=this._southWest,i=this._northEast,o=Math.abs(e.lat-i.lat)*t,n=Math.abs(e.lng-i.lng)*t;return new v(new g(e.lat-o,e.lng-n),new g(i.lat+o,i.lng+n))}getCenter(){return new g((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)}getSouthWest(){return this._southWest}getNorthEast(){return this._northEast}getNorthWest(){return new g(this.getNorth(),this.getWest())}getSouthEast(){return new g(this.getSouth(),this.getEast())}getWest(){return this._southWest.lng}getSouth(){return this._southWest.lat}getEast(){return this._northEast.lng}getNorth(){return this._northEast.lat}contains(t){const e=this._southWest,i=this._northEast;let o,n;return ye(t)?o=n=new g(t):{_southWest:o,_northEast:n}=new v(t),o.lat>=e.lat&&n.lat<=i.lat&&o.lng>=e.lng&&n.lng<=i.lng}intersects(t){t=new v(t);const e=this._southWest,i=this._northEast,o=t.getSouthWest(),n=t.getNorthEast(),r=n.lat>=e.lat&&o.lat<=i.lat,a=n.lng>=e.lng&&o.lng<=i.lng;return r&&a}overlaps(t){t=new v(t);const e=this._southWest,i=this._northEast,o=t.getSouthWest(),n=t.getNorthEast(),r=Math.max(e.lat,o.lat)<Math.min(i.lat,n.lat),a=Math.max(e.lng,o.lng)<Math.min(i.lng,n.lng);return r&&a}toBBoxString(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")}equals(t,e){return t?(t=new v(t),this._southWest.equals(t.getSouthWest(),e)&&this._northEast.equals(t.getNorthEast(),e)):!1}isValid(){return!!(this._southWest&&this._northEast)}}function ye(s){return s instanceof g||(Array.isArray(s)?s.length>0&&typeof s[0]!="object":typeof s=="object"&&s!==null&&"lat"in s)}class g{constructor(t,e,i){if(t instanceof g)return t;let o=t,n=e,r=i;if(Array.isArray(t)?(o=t.length<=3?t[0]:NaN,n=t[1],r=t[2]):typeof t=="object"&&t!==null&&(o=t.lat,n="lng"in t?t.lng:t.lon,r=t.alt),this.lat=$(o),this.lng=$(n),isNaN(this.lat)||isNaN(this.lng))throw new Error(`Invalid LatLng object: (${o}, ${n})`);if(r!=null&&(this.alt=$(r),isNaN(this.alt)))throw new Error(`Invalid LatLng altitude: ${r}`)}static validate(t,e,i){try{return!!new g(t,e,i)}catch{return!1}}equals(t,e){return t?(t=new g(t),Math.max(Math.abs(this.lat-t.lat),Math.abs(this.lng-t.lng))<=(e??1e-9)):!1}toString(t){return`LatLng(${A(this.lat,t)}, ${A(this.lng,t)})`}distanceTo(t){return Ye(this,new g(t),6371e3)}wrap(){return new g(this.lat,at(this.lng,[-180,180],!0),this.alt)}toBounds(t){const e=180*t/40075017,i=e/Math.cos(Math.PI/180*this.lat);return new v([this.lat-e,this.lng-i],[this.lat+e,this.lng+i])}clone(){const t=new g(0,0);return t.lat=this.lat,t.lng=this.lng,this.alt!==void 0&&(t.alt=this.alt),t}}function Ye(s,t,e){const i=Math.PI/180,o=s.lat*i,n=t.lat*i,r=Math.sin((t.lat-s.lat)*i/2),a=Math.sin((t.lng-s.lng)*i/2),l=Math.min(r*r+Math.cos(o)*Math.cos(n)*a*a,1),h=2*Math.atan2(Math.sqrt(l),Math.sqrt(1-l));return e*h}function go(s,t){if(!t||!s.length)return s.slice();const e=t*t;return s=bo(s,e),s=vo(s,e),s}function _o(s,t,e){return Math.sqrt(Ct(s,t,e,!0))}function vo(s,t){const e=s.length,i=new Uint8Array(e);i[0]=i[e-1]=1,Ft(s,i,t,0,e-1);let o;const n=[];for(o=0;o<e;o++)i[o]&&n.push(s[o]);return n}function Ft(s,t,e,i,o){let n=0,r=0,a,l;for(a=i+1;a<=o-1;a++)l=Ct(s[a],s[i],s[o],!0),l>n&&(r=a,n=l);n>e&&(t[r]=1,Ft(s,t,e,i,r),Ft(s,t,e,r,o))}function bo(s,t){const e=[s[0]];let i=0;for(let o=1;o<s.length;o++)xo(s[o],s[i])>t&&(e.push(s[o]),i=o);return i<s.length-1&&e.push(s[s.length-1]),e}let xe;function yo(s,t,e,i,o){let n=i?xe:St(s,e),r=St(t,e),a,l,h;for(xe=r;;){if(!(n|r))return[s,t];if(n&r)return!1;a=n||r,l=Je(s,t,a,e),h=St(l,e),a===n?(s=l,n=h):(t=l,r=h)}}function Je(s,t,e,i,o){const n=t.x-s.x,r=t.y-s.y,a=i.min,l=i.max;let h,d;return e&8?(h=s.x+n*(l.y-s.y)/r,d=l.y):e&4?(h=s.x+n*(a.y-s.y)/r,d=a.y):e&2?(h=l.x,d=s.y+r*(l.x-s.x)/n):(h=a.x,d=s.y+r*(a.x-s.x)/n),new u(h,d,o)}function St(s,t){let e=0;return s.x<t.min.x?e|=1:s.x>t.max.x&&(e|=2),s.y<t.min.y?e|=4:s.y>t.max.y&&(e|=8),e}function xo(s,t){const e=t.x-s.x,i=t.y-s.y;return e*e+i*i}function Ct(s,t,e,i){let o=t.x,n=t.y,r=e.x-o,a=e.y-n,l;const h=r*r+a*a;return h>0&&(l=((s.x-o)*r+(s.y-n)*a)/h,l>1?(o=e.x,n=e.y):l>0&&(o+=r*l,n+=a*l)),r=s.x-o,a=s.y-n,i?r*r+a*a:new u(o,n)}function S(s){return!Array.isArray(s[0])||typeof s[0][0]!="object"&&typeof s[0][0]<"u"}function wo(s,t){const e=Ut(s,t),i=e.length;let o=0;for(let r=1;r<i;r++)o+=e[r-1].distanceTo(e[r]);o/=2;let n=e[0];for(let r=1,a=0;r<i;r++){const l=e[r-1],h=e[r],d=l.distanceTo(h);if(a+=d,a>o){const c=(a-o)/d;n=new u(h.x-c*(h.x-l.x),h.y-c*(h.y-l.y));break}}return t.unproject(n)}function Ut(s,t){if(!s||s.length===0)throw new Error("latlngs not passed");return S(s)?s.map(e=>t.project(new g(e))):(console.warn("latlngs are not flat! Only the first ring will be used"),Ut(s[0],t))}function ko(s,t,e){for(const i of[1,4,2,8]){if(!s.length)break;const o=[];let n=s[s.length-1],r=we(n,i,t);for(const a of s){const l=we(a,i,t);l!==r&&o.push(Je(n,a,i,t,e)),l||o.push(a),n=a,r=l}s=o}return s}function we(s,t,e){return t===1?s.x<e.min.x:t===2?s.x>e.max.x:t===4?s.y<e.min.y:s.y>e.max.y}function Lo(s,t){const e=Ut(s,t),i=e[0].clone(),o=e.length;for(const d of e)d._subtract(i);let n=0,r=0,a=0;for(let d=0,c=o-1;d<o;c=d++){const p=e[d],f=e[c],m=p.y*f.x-f.y*p.x;r+=(p.x+f.x)*m,a+=(p.y+f.y)*m,n+=m}if(n!==0)return t.unproject(new u(r/(3*n),a/(3*n))._add(i));const l=new b(e).getCenter();let h=e[0];for(let d=0,c=o-1;d<o;c=d++){const p=Ct(l,e[c],e[d]);p.distanceTo(l)<h.distanceTo(l)&&(h=p)}return t.unproject(h._add(i))}const ke=6378137,Le={R:ke,MAX_LATITUDE:85.0511287798,project(s){s=new g(s);const t=Math.PI/180,e=this.MAX_LATITUDE,i=Math.max(Math.min(e,s.lat),-e),o=Math.sin(i*t);return new u(this.R*s.lng*t,this.R*Math.log((1+o)/(1-o))/2)},unproject(s){s=new u(s);const t=180/Math.PI;return new g((2*Math.atan(Math.exp(s.y/this.R))-Math.PI/2)*t,s.x*t/this.R)},bounds:(()=>{const s=ke*Math.PI;return new b([-s,-s],[s,s])})()};class Po{static code;static projection;static transformation;static wrapLng;static wrapLat;static distance;static latLngToPoint(t,e){const i=this.projection.project(t),o=this.scale(e);return this.transformation._transform(i,o)}static pointToLatLng(t,e){const i=this.scale(e),o=this.transformation.untransform(t,i);return this.projection.unproject(o)}static project(t){return this.projection.project(t)}static unproject(t){return this.projection.unproject(t)}static scale(t){return 256*2**t}static zoom(t){return Math.log(t/256)/Math.LN2}static getProjectedBounds(t){if(this.infinite)return null;const e=this.projection.bounds,i=this.scale(t),o=this.transformation.transform(e.min,i),n=this.transformation.transform(e.max,i);return new b(o,n)}static infinite=!1;static wrapLatLng(t){t=new g(t);const e=this.wrapLng?at(t.lng,this.wrapLng,!0):t.lng,i=this.wrapLat?at(t.lat,this.wrapLat,!0):t.lat,o=t.alt;return new g(i,e,o)}static wrapLatLngBounds(t){t=new v(t);const e=t.getCenter(),i=this.wrapLatLng(e),o=e.lat-i.lat,n=e.lng-i.lng;if(o===0&&n===0)return t;const r=t.getSouthWest(),a=t.getNorthEast(),l=new g(r.lat-o,r.lng-n),h=new g(a.lat-o,a.lng-n);return new v(l,h)}}class Co extends Po{static wrapLng=[-180,180];static R=6371e3;static distance(t,e){return Ye(t,e,this.R)}}class To extends Co{static code="EPSG:3857";static projection=Le;static transformation=(()=>{const t=.5/(Math.PI*Le.R);return new mo(t,.5,-t,.5)})()}const zo={pane:"overlayPane",attribution:null,bubblingPointerEvents:!0};class Qe extends G{static defaultOptions=zo;addTo(t){return t.addLayer(this),this}remove(){return this.removeFrom(this._map||this._mapToAdd)}removeFrom(t){return t?.removeLayer(this),this}getPane(t){return this._map.getPane(t?this.options[t]||t:this.options.pane)}addInteractiveTarget(t){return this._map._targets[w(t)]=this,this}removeInteractiveTarget(t){return delete this._map._targets[w(t)],this}getAttribution(){return this.options.attribution}_layerAdd(t){const e=t.target;if(e.hasLayer(this)){if(this._map=e,this._zoomAnimated=e._zoomAnimated,this.getEvents){const i=this.getEvents();e.on(i,this),this.once("remove",()=>e.off(i,this))}this.onAdd(e),this.fire("add"),e.fire("layeradd",{layer:this})}}}const Pe=new WeakMap,Mo={interactive:!1,offset:[0,0],className:"",content:""};class ti extends Qe{static initHooks=!0;static defaultOptions=Mo;constructor(t,e){super(),t instanceof g||Array.isArray(t)?(this._latlng=new g(t),P(this,e)):(P(this,t),this._source=e),this.options.content&&(this._content=this.options.content),this.callInitHooks()}openOn(t){return t=arguments.length?t:this._source._map,t.hasLayer(this)||t.addLayer(this),this}close(){return this._map?.removeLayer(this),this}toggle(t){return this._map?this.close():(arguments.length?this._source=t:t=this._source,this._prepareOpen()&&this.openOn(t._map)),this}onAdd(t){this._container||this._initLayout(),t._fadeAnimated&&(this._container.style.opacity="0"),clearTimeout(this._removeTimeout),this.getPane().append(this._container),this.update(),t._fadeAnimated&&(this._container.style.opacity="1"),this.bringToFront(),this.options.interactive&&(this._container.classList.add("leaflet-interactive"),this.addInteractiveTarget(this._container))}onRemove(t){t._fadeAnimated?(this._container.style.opacity="0",this._removeTimeout=setTimeout(()=>this._container.remove(),200)):this._container.remove(),this.options.interactive&&(this._container.classList.remove("leaflet-interactive"),this.removeInteractiveTarget(this._container))}getLatLng(){return this._latlng}setLatLng(t){return this._latlng=new g(t),this._map&&(this._updatePosition(),this._adjustPan()),this}getContent(){return this._content}setContent(t){return this._content=t,this.update(),this}getElement(){return this._container}update(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())}getEvents(){return{zoom:this._updatePosition,viewreset:this._updatePosition,zoomanim:this._animateZoom}}isOpen(){return!!this._map?.hasLayer(this)}bringToFront(){return this._map&&Rt(this._container),this}bringToBack(){return this._map&&Wt(this._container),this}_prepareOpen(t){const e=this._source;if(!e._map)return!1;const i=e._getOverlaySource();if(!i)return!1;if(this._source=i,t??=i.getCenter?.()??i.getLatLng?.()??i.getBounds?.().getCenter(),!t)throw new Error("Unable to get source layer LatLng.");return this.setLatLng(t),this._map&&this.update(),!0}_updateContent(){if(this._content==null)return;const t=this._contentNode,e=typeof this._content=="function"?this._content(this._source??this):this._content;typeof e=="string"?t.innerHTML=e:e instanceof DocumentFragment?(e.hasChildNodes()&&Pe.set(e,[...e.childNodes]),t.replaceChildren(...Pe.get(e)??[])):t.replaceChildren(e),this.fire("contentupdate")}_updatePosition(){if(!this._map)return;const t=this._map._snapLayerPoint(this._map.latLngToLayerPoint(this._latlng)),e=new u(this.options.offset);C(this._container,t.add(this._getAnchor()));const i=this._containerBottom=-e.y,o=this._containerLeft=-Math.round(this._containerWidth/2)+e.x;this._container.style.bottom=`${i}px`,this._container.style.left=`${o}px`}_getAnchor(){return[0,0]}}const Eo={pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,closeButtonLabel:"Close popup",autoClose:!0,closeOnEscapeKey:!0,className:"",trackResize:!0};class ei extends ti{static defaultOptions=Eo;openOn(t){return t=arguments.length?t:this._source._map,!t.hasLayer(this)&&t._popup?.options.autoClose&&t.removeLayer(t._popup),t._popup=this,super.openOn(t),this._updateSourceAria(!0),this}onAdd(t){super.onAdd(t),t.fire("popupopen",{popup:this}),this._updateSourceAria(!0),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source._togglesPopupOnClick()&&this._source.on("preclick",U))}onRemove(t){if(this._container.contains(document.activeElement)){const e=this._source?.getElement?.();(e&&e.tabIndex>=0?e:t._container).focus()}super.onRemove(t),t.fire("popupclose",{popup:this}),this._updateSourceAria(!1),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source._togglesPopupOnClick()&&this._source.off("preclick",U))}getEvents(){const t=super.getEvents();return(this.options.closeOnClick??this._map.options.closePopupOnClick)&&(t.preclick=this.close),this.options.keepInView&&(t.moveend=this._adjustPan),t}_updateSourceAria(t){this._ariaSource?.setAttribute("aria-expanded","false"),this._ariaSource?.removeAttribute("aria-controls");const e=this._source?.getElement?.();this._ariaSource=e?.getAttribute("role")==="button"?e:null,this._ariaSource?.setAttribute("aria-expanded",String(t)),t&&this._ariaSource?.setAttribute("aria-controls",this._container.id)}_initLayout(){const t="leaflet-popup",e=this._container=L("div",`${t} ${this.options.className||""} leaflet-zoom-animated`);e.id=`leaflet-popup-${w(this)}`;const i=this._wrapper=L("div",`${t}-content-wrapper`,e);if(this._contentNode=L("div",`${t}-content`,i),Vt(e),no(this._contentNode),_(e,"contextmenu",U),this._tipContainer=L("div",`${t}-tip-container`,e),this._tip=L("div",`${t}-tip`,this._tipContainer),this.options.closeButton){const o=this._closeButton=L("a",`${t}-close-button`,e);o.setAttribute("role","button"),o.setAttribute("aria-label",this._map.translate(this.options.closeButtonLabel)),Xe(o),o.href="#close",o.textContent="×",_(o,"click",n=>{n.preventDefault(),this.close()})}this.options.trackResize&&(this._resizeObserver=new ResizeObserver(()=>{this._map&&(this._updateLayout(),this._updatePosition(),this._adjustPan())}),this._resizeObserver.observe(this._contentNode))}_updateLayout(){const t=this._contentNode,e=t.style;e.maxWidth=`${this.options.maxWidth}px`,e.minWidth=`${this.options.minWidth}px`,e.height="";const i=this.options.maxHeight,o=!!i&&t.offsetHeight>i;o&&(e.height=`${i}px`),t.classList.toggle("leaflet-popup-scrolled",o),this._containerWidth=this._container.offsetWidth,this._containerHeight=this._container.offsetHeight}_animateZoom(t){const e=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center),i=this._getAnchor();C(this._container,e.add(i))}_adjustPan(){if(!this.options.autoPan||(this._map._panAnim?.stop(),!this._map))return;if(this._autopanning){this._autopanning=!1;return}const t=this._map,e=parseInt(getComputedStyle(this._container).marginBottom,10)||0,i=this._containerHeight+e,o=this._containerWidth,n=new u(this._containerLeft,-i-this._containerBottom);n._add(I(this._container));const r=t.layerPointToContainerPoint(n),a=new u(this.options.autoPanPadding),l=new u(this.options.autoPanPaddingTopLeft??a),h=new u(this.options.autoPanPaddingBottomRight??a),d=t.getSize();let c=0,p=0;r.x+o+h.x>d.x&&(c=r.x+o-d.x+h.x),r.x-c-l.x<0&&(c=r.x-l.x),r.y+i+h.y>d.y&&(p=r.y+i-d.y+h.y),r.y-p-l.y<0&&(p=r.y-l.y),(c||p)&&(this.options.keepInView&&(this._autopanning=!0),t.fire("autopanstart").panBy([c,p]))}_getAnchor(){return new u(this._source?._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}const Oo={pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},Zt={top:[.5,1],bottom:[.5,0],center:[.5,.5],right:[0,.5],left:[1,.5]};class ii extends ti{static defaultOptions=Oo;onAdd(t){super.onAdd(t),this.setOpacity(this.options.opacity),t.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._ariaSource=this._source.getElement?.(),this._ariaSource&&Ce(this._ariaSource,this._container.id,!0),this._source.fire("tooltipopen",{tooltip:this},!0))}onRemove(t){super.onRemove(t),t.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._ariaSource&&Ce(this._ariaSource,this._container.id,!1),this._ariaSource=null,this._source.fire("tooltipclose",{tooltip:this},!0))}getEvents(){const t=super.getEvents();return this.options.permanent||(t.preclick=this.close),t}_initLayout(){const t="leaflet-tooltip",e=`${t} ${this.options.className||""} leaflet-zoom-animated`;this._contentNode=this._container=L("div",e),this._container.setAttribute("role","tooltip"),this._container.id=`leaflet-tooltip-${w(this)}`}_updateLayout(){}_adjustPan(){}_setPosition(t){const e=this._container,i=new u(this.options.offset).clone();let o=this.options.direction;o in Zt||(o=t.x<=this._map._getCenterLayerPoint().x?"right":"left",o==="left"&&(i.x=-i.x));const[n,r]=Zt[o],a=this._getAnchor(o).add(i);for(const l in Zt)e.classList.toggle(`leaflet-tooltip-${l}`,l===o);e.style.translate=`${-n*100}% ${-r*100}%`,e.style.translate=`round(${-n*100}%, 1px) round(${-r*100}%, 1px)`,C(e,t._add(a))}_updatePosition(){const t=this._map._snapLayerPoint(this._map.latLngToLayerPoint(this._latlng));this._setPosition(t)}setOpacity(t){this.options.opacity=t,this._container&&(this._container.style.opacity=`${t}`)}_animateZoom(t){const e=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center);this._setPosition(e)}_getAnchor(t){return new u(this._source?._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor(t):[0,0])}}function Ce(s,t,e){const i=V(s.getAttribute("aria-describedby")??"").filter(o=>o&&o!==t);e&&i.push(t),i.length?s.setAttribute("aria-describedby",i.join(" ")):s.removeAttribute("aria-describedby")}const At=new WeakMap;class ot extends Qe{bindPopup(t,e){const i=this._initOverlay(ei,this._popup,t,e);return i!==this._popup&&this.closePopup(),this._popup=i,this._popup._updateSourceAria(this._popup.isOpen()),this.on({click:this._openPopup,remove:this.closePopup,move:this._movePopup}),this}unbindPopup(){if(this._popup){this.off({click:this._openPopup,remove:this.closePopup,move:this._movePopup});const t=this.getElement?.();t?.removeAttribute("aria-expanded"),t?.removeAttribute("aria-controls"),this._popup=null}return this}openPopup(t){return this._popup&&(this._getOverlaySource()===this&&(this._popup._source=this),this._popup._prepareOpen(t)&&this._popup.openOn(this._map)),this}closePopup(){return this._popup?.close(),this}togglePopup(){return this._popup?.toggle(this),this}isPopupOpen(){return this._popup?.isOpen()??!1}setPopupContent(t){return this._popup?.setContent(t),this}getPopup(){return this._popup}_openPopup(t){if(!this._popup||!this._map)return;U(t);const e=t.propagatedFrom??t.target;if(this._popup._source===e&&e._togglesPopupOnClick()&&this._map.hasLayer(this._popup)){this.closePopup();return}this._popup._source=e,this.openPopup(t.latlng)}_movePopup(t){this._popup.setLatLng(t.latlng)}bindTooltip(t,e){const i=this.isTooltipOpen()?null:this._tooltip;return this._tooltip&&this.unbindTooltip(),this._tooltip=this._initOverlay(ii,i,t,e),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map?.hasLayer(this)&&this.openTooltip(),this}unbindTooltip(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this}_initTooltipInteractions(t){const{permanent:e,sticky:i}=this._tooltip.options,o={remove:this.closeTooltip,move:this._moveTooltip};e?o.add=this._openTooltip:(o.pointerover=this._openTooltip,o.pointerout=this.closeTooltip,o.click=this._openTooltip,o.add=this._toggleFocusListeners,this._map&&this._toggleFocusListeners(!t)),i&&(o.pointermove=this._moveTooltip),this[t?"off":"on"](o)}openTooltip(t){return this._tooltip&&(this._getOverlaySource()===this&&(this._tooltip._source=this),this._tooltip._prepareOpen(t)&&this._tooltip.openOn(this._map)),this}closeTooltip(){return this._tooltip?.close(),this}toggleTooltip(){return this._tooltip?.toggle(this),this}isTooltipOpen(){return this._tooltip?.isOpen()??!1}setTooltipContent(t){return this._tooltip?.setContent(t),this}getTooltip(){return this._tooltip}_toggleFocusListeners(t){this.getElement?this._addFocusListenersOnLayer(this,!t):this.eachLayer&&this.eachLayer(e=>this._addFocusListenersOnLayer(e,!t))}_addFocusListenersOnLayer(t,e){const i=t.getElement?.();if(!i)return;const o=At.get(i);if(o&&x(i,"focus",o,this),e){At.delete(i),x(i,"blur",this.closeTooltip,this);return}const n=()=>{this._tooltip&&i.matches(":focus-visible")&&(this._tooltip._source=t,this.openTooltip())};At.set(i,n),_(i,"focus",n,this),_(i,"blur",this.closeTooltip,this)}_openTooltip(t){if(!(!this._tooltip||!this._map)){if(this._map.dragging.moving()){t.type==="add"&&!this._moveEndOpensTooltip&&(this._moveEndOpensTooltip=!0,this._map.once("moveend",()=>{this._moveEndOpensTooltip=!1,this._openTooltip(t)}));return}this._tooltip._source=t.propagatedFrom??t.target,this.openTooltip(this._tooltip.options.sticky?t.latlng:void 0)}}_moveTooltip(t){const e=this._tooltip;e.setLatLng(e.options.sticky&&t.originalEvent?this._map.pointerEventToLatLng(t.originalEvent):t.latlng)}_initOverlay(t,e,i,o){let n=i;return n instanceof t?(P(n,o),n._source=this):(n=e&&!o?e:new t(o,this),n.setContent(i)),n}_getOverlaySource(){return this}_togglesPopupOnClick(){return!0}}function oi(s,t){return s=new g(s),s.alt!==void 0?[A(s.lng,t),A(s.lat,t),A(s.alt,t)]:[A(s.lng,t),A(s.lat,t)]}function qt(s,t,e,i){if(!S(s))return s.map(n=>qt(n,t,e,i));const o=s.map(n=>oi(n,i));return e&&o.length>0&&o.push(o[0].slice()),o}function ht(s,t){return s.feature?{...s.feature,geometry:t}:ni(t)}function ni(s){return s.type==="Feature"||s.type==="FeatureCollection"?s:{type:"Feature",properties:{},geometry:s}}function So(s,t){return ht(s,{type:"Point",coordinates:oi(s.getLatLng(),t)})}class W extends ot{static initHooks=!0;constructor(t,e){super(),P(this,e),this._layers={};for(const i of t??[])this.addLayer(i);this.callInitHooks()}addLayer(t){const e=this.getLayerId(t);return this._layers[e]=t,this._map?.addLayer(t),this}removeLayer(t){const e=typeof t=="number"?t:this.getLayerId(t);return this._map&&this._layers[e]&&this._map.removeLayer(this._layers[e]),delete this._layers[e],this}hasLayer(t){return(typeof t=="number"?t:this.getLayerId(t))in this._layers}clearLayers(){return this.eachLayer(this.removeLayer,this)}onAdd(t){this.eachLayer(t.addLayer,t)}onRemove(t){this.eachLayer(t.removeLayer,t)}eachLayer(t,e){for(const i of Object.values(this._layers))t.call(e,i);return this}getLayer(t){return this._layers[t]}getLayers(){const t=[];return this.eachLayer(e=>t.push(e)),t}setZIndex(t){for(const e of Object.values(this._layers))e.setZIndex?.(t);return this}getLayerId(t){return w(t)}toMultiPoint(t){const e=[];return this.eachLayer(i=>{e.push(i.toGeoJSON(t).geometry.coordinates)}),ht(this,{type:"MultiPoint",coordinates:e})}toGeoJSON(t){const e=this.feature?.geometry?.type;if(e==="MultiPoint")return this.toMultiPoint(t);const i=e==="GeometryCollection",o=[];return this.eachLayer(n=>{if(n.toGeoJSON){const r=n.toGeoJSON(t);if(i)o.push(r.geometry);else{const a=ni(r);a.type==="FeatureCollection"?o.push(...a.features):o.push(a)}}}),i?ht(this,{geometries:o,type:"GeometryCollection"}):{type:"FeatureCollection",features:o}}}class B extends W{addLayer(t){return this.hasLayer(t)?this:(t.addEventParent(this),super.addLayer(t),this.fire("layeradd",{layer:t}))}removeLayer(t){return this.hasLayer(t)?(typeof t=="number"&&(t=this._layers[t]),t.removeEventParent(this),super.removeLayer(t),this.fire("layerremove",{layer:t})):this}setStyle(t){for(const e of Object.values(this._layers))e.setStyle?.(t);return this}bringToFront(){for(const t of Object.values(this._layers))t.bringToFront?.();return this}bringToBack(){for(const t of Object.values(this._layers))t.bringToBack?.();return this}getBounds(){const t=new v;for(const e of Object.values(this._layers))e.getBounds?t.extend(e.getBounds()):e.getLatLng?t.extend(e.getLatLng()):e instanceof W&&t.extend(B.prototype.getBounds.call(e));return t}_getOverlaySource(){return Object.values(this._layers).find(t=>t._map)}}const Zo={iconUrl:null,iconRetinaUrl:null,iconSize:null,iconAnchor:null,popupAnchor:[0,0],tooltipAnchor:[0,0],shadowUrl:null,shadowRetinaUrl:null,shadowSize:null,shadowAnchor:null,className:"",crossOrigin:!1};class xt extends kt{static initHooks=!0;static defaultOptions=Zo;constructor(t){super(),P(this,t),this.callInitHooks()}createIcon(t){return this._createIcon("icon",t)}createShadow(t){return this._createIcon("shadow",t)}_createIcon(t,e){const i=this._getIconUrl(t);if(!i){if(t==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}const o=this._createImg(i,e instanceof HTMLImageElement?e:null);return this._setIconStyles(o,t),this.options.crossOrigin||this.options.crossOrigin===""?o.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin:o.crossOrigin=null,o}_getBox(t){const e=this.options,i=e[`${t}Size`],[o,n]=(typeof i=="number"?[i,i]:Array.isArray(i)?i:[i?.x,i?.y]).map($),r=t==="shadow"&&e.shadowAnchor||e.iconAnchor,a=u.validate(r)?new u(r):{x:o/2,y:n/2};return{width:o,height:n,anchor:a}}_getTooltipAnchor(t){const{x:e,y:i}=new u(this.options.tooltipAnchor);if(t==="left")return new u(-e,i);if(t==="center")return new u(0,i);if(t!=="top"&&t!=="bottom")return new u(e,i);const{height:o,anchor:n}=this._getBox("icon");return new u(0,(t==="top"?-n.y:o-n.y)||0)}_setIconStyles(t,e){const i=this.options,{width:o,height:n,anchor:r}=this._getBox(e);t.className=`leaflet-marker-${e} ${i.className||""}`;const{style:a}=t;a.marginLeft=a.marginTop=a.transformOrigin=a.width=a.height="",isNaN(r.x)||(a.marginLeft=`${-r.x}px`),isNaN(r.y)||(a.marginTop=`${-r.y}px`),!isNaN(r.x)&&!isNaN(r.y)&&(a.transformOrigin=`${r.x}px ${r.y}px`),isNaN(o)||(a.width=`${o}px`),isNaN(n)||(a.height=`${n}px`)}_createImg(t,e){return e??=document.createElement("img"),e.src=t,e}_getIconUrl(t){return window.devicePixelRatio>1&&this.options[`${t}RetinaUrl`]||this.options[`${t}Url`]}}const si=(s,t,e,i,o="")=>`data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25.59 47.09" fill="%23fff" stroke-width="1.1"><radialGradient id="c"><stop stop-opacity=".3"/><stop offset="1" stop-opacity="0"/></radialGradient><ellipse cx="12.8" cy="41.53" rx="10.5" ry="5" fill="url(%23c)"/><linearGradient id="a" x2="0" y1="1"><stop stop-color="${s}"/><stop offset="1" stop-color="${t}" stop-opacity=".75"/></linearGradient><linearGradient id="b" x2="0" y1=".5"><stop stop-color="${e}"/><stop offset="1" stop-color="${i}"/></linearGradient><circle cx="12.8" cy="13.63" r="4.7"/><path id="p" d="M12.84 1.74c-6.57 0-12.04 5.69-12.04 11.87 0 2.78 1.56 6.31 2.69 8.75l9.31 17.87 9.26-17.87c1.13-2.44 2.74-5.79 2.74-8.75 0-6.18-5.38-11.87-11.96-11.87Zm0 7.16a4.71 4.71 0 0 1 4.68 4.71c0 2.59-2.1 4.66-4.68 4.68-2.58-.02-4.68-2.09-4.68-4.68a4.71 4.71 0 0 1 4.68-4.71Z"/><use href="%23p" fill="url(%23a)" stroke="url(%23b)"/>${o}</svg>`,Ao={iconUrl:si("%23126FC6","%23107BC2","%232E6C97","%233883B7"),iconSize:[25,46],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],color:null};class Io extends xt{static defaultOptions=Ao;_getIconUrl(t){const{color:e}=this.options;if(!e||t!=="icon")return super._getIconUrl(t);const i=e.replace("#","%23");return si(i,i,i,i,'<use href="%23p" fill="none" stroke="%23666" stroke-opacity=".4"/>')}}const Bo={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};class $o extends F{static initHooks=!0;constructor(t){super(t._map),this._marker=t,this.callInitHooks()}addHooks(){const t=this._marker._icon;this._draggable||(this._draggable=new Z(t)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),_(t,"keydown keyup blur",this._onKey,this),t.classList.add("leaflet-marker-draggable")}removeHooks(){this._keyDrag=!1,this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),x(this._draggable._element,"keydown keyup blur",this._onKey,this),this._marker._icon?.classList.remove("leaflet-marker-draggable")}moved(){return this._draggable?._moved}_adjustPan(t){const e=this._marker,i=e._map,o=this._marker.options.autoPanSpeed,n=new u(this._marker.options.autoPanPadding),r=e._icon,a=I(r),l=i.getPixelBounds(),h=i.getPixelOrigin(),d=l.min._subtract(h)._add(n),c=l.max._subtract(h)._subtract(n),p=Math.max(a.x-c.x,0)+Math.min(a.x-d.x,0),f=Math.max(a.y-c.y,0)+Math.min(a.y-d.y,0);if(p||f){const m=i._limitOffset(new u(n.x?p/n.x*o:Math.sign(p)*o,n.y?f/n.y*o:Math.sign(f)*o),i.options.maxBounds)._round();if(!m.x&&!m.y)return;i.panBy(m,{animate:!1}),this._draggable._newPos._add(m),this._draggable._startPos._add(m),C(r,this._draggable._newPos),this._onDrag(t),this._panRequest=requestAnimationFrame(this._adjustPan.bind(this,t))}}_onDragStart(t){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup?.();const{originalEvent:e}=t;this._marker.fire("movestart",{originalEvent:e}).fire("dragstart",{originalEvent:e})}_onPreDrag(t){this._marker.options.autoPan&&(cancelAnimationFrame(this._panRequest),this._panRequest=requestAnimationFrame(this._adjustPan.bind(this,t)))}_onDrag(t){const e=this._marker,i=I(e._icon),o=e._map.layerPointToLatLng(i),{alt:n}=this._oldLatLng;n!==void 0&&(o.alt=n),e._positionElements(i),e._latlng=o,t.latlng=o,t.oldLatLng=this._oldLatLng,e.fire("move",t).fire("drag",t)}_onDragEnd(t){cancelAnimationFrame(this._panRequest),this._marker.fire("moveend").fire("dragend",t)}_onKey(t){const e=t,i=Bo[e.key],o=this._draggable,{options:n,_map:r}=this._marker;if(t.type!=="keydown")this._keyDrag&&(this._keyDrag=!1,o.finishDrag());else if(i&&e.target===o._element&&!(e.altKey||e.ctrlKey||e.metaKey)){if(t.preventDefault(),!this._keyDrag){if(Z._dragging)return;Z._dragging=o,o._startPos=o._newPos=I(o._element),o._moved=o._moving=this._keyDrag=!0,o.fire("dragstart",{originalEvent:e})}o._newPos=o._newPos.add(new u(...i).multiplyBy(e.shiftKey?30:10)),C(o._element,o._newPos),o.fire("drag",{originalEvent:e}),n.autoPan&&r.panInside(this._marker._latlng,{padding:n.autoPanPadding,animate:!1})}}}const Do={icon:new Io,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,rotation:null,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingPointerEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10};class j extends ot{static initHooks=!0;static defaultOptions=Do;constructor(t,e){super(),P(this,e),this._latlng=new g(t),this.callInitHooks()}onAdd(t){this._zoomAnimated=this._zoomAnimated&&t.options.markerZoomAnimation,this._zoomAnimated&&t.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()}onRemove(t){this.dragging&&(this.options.draggable=this.dragging.enabled(),this.options.draggable&&this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&t.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()}getEvents(){return{zoom:this.update,viewreset:this.update}}getLatLng(){return this._latlng}setLatLng(t){const e=this._latlng;return this._latlng=new g(t),this.update(),this.fire("move",{oldLatLng:e,latlng:this._latlng})}setZIndexOffset(t){return this.options.zIndexOffset=t,this.update()}getIcon(){return this.options.icon}setIcon(t){return this.options.icon=t,this._map&&(this._initIcon(),this.update()),this}getElement(){return this._icon}update(){if(this._icon&&this._map){const t=this._map._snapLayerPoint(this._map.latLngToLayerPoint(this._latlng));this._setPos(t)}return this}_initIcon(){const t=this.options,e=`leaflet-zoom-${this._zoomAnimated?"animated":"hide"}`,i=t.icon.createIcon(this._icon);let o=!1;i!==this._icon&&(this._icon&&this._removeIcon(),o=!0,t.title&&(i.title=t.title),i instanceof HTMLImageElement&&(i.alt=t.alt?this._map.translate(t.alt):"")),i.classList.add(e),t.keyboard&&(i.tabIndex=0,t.interactive&&(i.setAttribute("role","button"),_(i,"keydown",this._onKeyDown,this))),this._icon=i,this._popup?._source===this&&this._popup._updateSourceAria(this._popup.isOpen()),_(i,"focusin focusout",this._updateRise,this),t.riseOnHover&&_(i,"pointerover pointerout",this._updateRise,this),this.options.autoPanOnFocus&&_(i,"focus",this._panOnFocus,this);const n=t.icon.createShadow?.(this._shadow)??null;let r=!1;n!==this._shadow&&(this._removeShadow(),r=!0),n&&(n.classList.add(e),n.alt=""),this._shadow=n,t.opacity<1&&this._updateOpacity(),o&&this.getPane().append(i),this._initInteraction(),n&&r&&this.getPane(t.shadowPane).append(n)}_removeIcon(){const t=this._icon;x(t,"pointerover pointerout focusin focusout",this._updateRise,this),x(t,"focus",this._panOnFocus,this),x(t,"keydown",this._onKeyDown,this),this._hovered=this._focused=!1,t.remove(),this.removeInteractiveTarget(t),this._icon=null}_removeShadow(){this._shadow?.remove(),this._shadow=null}_setPos(t){this._positionElements(t),this._zIndex=Math.round(t.y)+this.options.zIndexOffset,this._updateRise()}_positionElements(t){const e=this.options.rotation;this._icon&&(C(this._icon,t),e!=null&&(this._icon.style.transform+=` rotate(${e}deg)`)),this._shadow&&(C(this._shadow,t),this._shadow.style.display=e==null?"":"none")}_updateZIndex(t){this._icon&&(this._icon.style.zIndex=`${this._zIndex+t}`)}_animateZoom(t){const e=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center)._round();this._setPos(e)}_initInteraction(){if(!this.options.interactive)return;const t=this._icon;if(t.classList.add("leaflet-interactive"),this.addInteractiveTarget(t),this.dragging?._draggable?._element===t){t.classList.toggle("leaflet-marker-draggable",this.dragging.enabled());return}let e=this.options.draggable;this.dragging&&(e=this.dragging.enabled(),this.dragging.disable()),this.dragging=new $o(this),e&&this.dragging.enable()}getRotation(){return this.options.rotation}setRotation(t){return this.options.rotation=t,this._icon&&!this._map._animatingZoom&&(this._positionElements(I(this._icon)),this._popup?._updatePosition(),this._tooltip?._updatePosition()),this}setOpacity(t){return this.options.opacity=t,this._map&&this._updateOpacity(),this}toGeoJSON(t){return So(this,t)}_updateOpacity(){for(const t of[this._icon,this._shadow])t&&(t.style.opacity=`${this.options.opacity}`)}_updateRise(t){t?.type.startsWith("pointer")?this._hovered=t.type==="pointerover":t&&(this._focused=t.type==="focusin"),this._hovered||this._focused?this._bringToFront():this._resetZIndex()}_bringToFront(){this._updateZIndex(this.options.riseOffset)}_resetZIndex(){this._updateZIndex(0)}_onKeyDown(t){if(t.target===this._icon&&!t.repeat&&(t.key==="Enter"||t.key===" ")){t.preventDefault(),this._icon?.click();const e=this._map?._popup;e?.isOpen()&&e._ariaSource===this._icon&&e.getElement()?.querySelector('a[href], button, input, select, textarea, [tabindex="0"]')?.focus({preventScroll:!0})}}_panOnFocus(){const t=this._map;if(!t)return;const e=this._icon,i=getComputedStyle(e),o=new u(-parseFloat(i.marginLeft)||0,-parseFloat(i.marginTop)||0),n=new u(e.offsetWidth,e.offsetHeight);t.panInside(this._latlng,{paddingTopLeft:o,paddingBottomRight:n.subtract(o)})}_getPopupAnchor(){return this._rotateAnchor(this.options.icon.options.popupAnchor)}_getTooltipAnchor(t){return this._rotateAnchor(this.options.icon._getTooltipAnchor(t))}_rotateAnchor(t){const e=(this.options.rotation??0)*Math.PI/180;if(!e||!t)return t;const{x:i,y:o}=new u(t),n=Math.cos(e),r=Math.sin(e);return new u(i*n-o*r,i*r+o*n)}}const jo={padding:.1,continuous:!1};class No extends ot{static initHooks=!0;static defaultOptions=jo;constructor(t){super(),P(this,t),this.callInitHooks()}onAdd(t){this._container||(this._initContainer(),this._container.classList.add("leaflet-zoom-animated")),this.getPane().append(this._container),this._resizeContainer(),this._onMoveEnd()}onRemove(t){this._destroyContainer()}getEvents(){const t={viewreset:this._reset,zoom:this._onZoom,moveend:this._onMoveEnd,resize:this._resizeContainer,zoomend:this._onZoomEnd,zoomanim:this._onAnimZoom};return this.options.continuous&&(t.move=this._onMoveEnd),t}_onAnimZoom(t){this._updateTransform(t.center,t.zoom)}_onZoom(){this._updateTransform(this._map.getCenter(),this._map.getZoom())}_updateTransform(t,e){const i=this._map.getZoomScale(e,this._zoom),o=this._map.getSize().multiplyBy(.5+this.options.padding),n=this._map.project(this._center,e),r=o.multiplyBy(-i)._add(n)._subtract(this._map._getNewPixelOrigin(t,e));i===1&&this._map._snapLayerPoint(r),Q(this._container,r,i)}_onMoveEnd(t){const e=this.options.padding,i=this._map.getSize(),o=this._map.containerPointToLayerPoint(i.multiplyBy(-e)).round();this._bounds=new b(o,o.add(i.multiplyBy(1+e*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom(),this._updateTransform(this._center,this._zoom),this._onSettled(t)}_reset(){this._onSettled(),this._updateTransform(this._center,this._zoom),this._onViewReset()}_initContainer(){this._container=L("div")}_destroyContainer(){x(this._container),this._container.remove(),delete this._container}_resizeContainer(){const t=this.options.padding,e=this._map.getSize().multiplyBy(1+t*2).round();return this._container.style.width=`${e.x}px`,this._container.style.height=`${e.y}px`,e}_onZoomEnd(){}_onViewReset(){}_onSettled(t){}}class Fo extends No{static initHooks=!0;constructor(t){super({...t,continuous:!1}),w(this),this._layers??={},this.callInitHooks()}onAdd(t){this._setPathView(),super.onAdd(t),this.on("update",this._updatePaths,this)}onRemove(t){super.onRemove(t),this.off("update",this._updatePaths,this)}_onZoomEnd(){this._setPathView();for(const t of Object.values(this._layers))t._project()}_setPathView(){this._pathZoom=this._map.getZoom(),this._pathOrigin=this._map.getPixelOrigin()}_latLngToLayerPoint(t){return this._map.project(t,this._pathZoom)._subtract(this._pathOrigin)}_updatePaths(){for(const t of Object.values(this._layers))t._update()}_onViewReset(){this._setPathView();for(const t of Object.values(this._layers))t._reset()}_onSettled(){this._update()}_update(){}}class J extends Fo{_initContainer(){this._container=J.create("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=J.create("g"),this._container.append(this._rootGroup)}_destroyContainer(){super._destroyContainer(),delete this._rootGroup,delete this._svgSize}_resizeContainer(){const t=super._resizeContainer();this._svgSize?.equals(t)||(this._svgSize=t,this._container.setAttribute("width",`${t.x}`),this._container.setAttribute("height",`${t.y}`));const e=this._bounds;return e&&this._container.setAttribute("viewBox",[e.min.x,e.min.y,t.x,t.y].join(" ")),t}_update(){if(this._map._animatingZoom&&this._bounds)return;const t=this._bounds,e=t.getSize();this._container.setAttribute("viewBox",[t.min.x,t.min.y,e.x,e.y].join(" ")),this.fire("update")}_initPath(t){const e=t._path=J.create("path");t.options.className&&e.classList.add(...V(t.options.className)),t.options.interactive&&e.classList.add("leaflet-interactive"),this._updateStyle(t),this._layers[w(t)]=t}_addPath(t){this._rootGroup||this._initContainer(),this._rootGroup.append(t._path),t.addInteractiveTarget(t._path)}_removePath(t){t._path.remove(),t.removeInteractiveTarget(t._path),delete this._layers[w(t)]}_updatePath(t){t._project(),t._update()}_updateStyle(t){const e=t._path,i=t.options;e&&(i.stroke?(e.setAttribute("stroke",i.color),e.setAttribute("stroke-opacity",`${i.opacity}`),e.setAttribute("stroke-width",`${i.weight}`),e.setAttribute("stroke-linecap",i.lineCap),e.setAttribute("stroke-linejoin",i.lineJoin),i.dashArray?e.setAttribute("stroke-dasharray",`${i.dashArray}`):e.removeAttribute("stroke-dasharray"),i.dashOffset?e.setAttribute("stroke-dashoffset",i.dashOffset):e.removeAttribute("stroke-dashoffset")):e.setAttribute("stroke","none"),i.fill?(e.setAttribute("fill",i.fillColor||i.color),e.setAttribute("fill-opacity",`${i.fillOpacity}`),e.setAttribute("fill-rule",i.fillRule||"evenodd")):e.setAttribute("fill","none"))}_updatePoly(t,e){this._setPath(t,J.pointsToPath(t._parts,e))}_updateCircle(t){const e=t._point,i=Math.max(Math.round(t._pxRadius),1),o=Math.max(Math.round(t._pxRadiusY??i),1),n=`a${i},${o} 0 1,0 `,r=t._empty()?"M0 0":`M${ft(e.x-i)},${ft(e.y)}${n}${i*2},0 ${n}${-i*2},0 `;this._setPath(t,r)}_setPath(t,e){t._path.setAttribute("d",e)}_bringToFront(t){Rt(t._path)}_bringToBack(t){Wt(t._path)}static create(t){return document.createElementNS("http://www.w3.org/2000/svg",t)}static pointsToPath(t,e){return t.flatMap(o=>[...o.map((n,r)=>`${(r?"L":"M")+ft(n.x)} ${ft(n.y)}`),e?"z":""]).join("")||"M0 0"}}function ft(s){const t=Math.round(s*10),e=t<0?-t:t,i=Math.floor(e/10),o=e-i*10;return(t<0?"-":"")+(o?`${i}.${o}`:i)}const Ho={stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingPointerEvents:!0,renderer:void 0};class Gt extends ot{static defaultOptions=Ho;beforeAdd(t){this._renderer=t.getRenderer(this)}onAdd(t){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)}onRemove(t){this._renderer._removePath(this)}redraw(){return this._map&&this._renderer._updatePath(this),this}setStyle(t){return P(this,t),this._renderer&&(this._renderer._updateStyle(this),t&&(Object.hasOwn(t,"weight")||Object.hasOwn(t,"stroke"))&&this._updateBounds()),this}bringToFront(){return this._renderer?._bringToFront(this),this}bringToBack(){return this._renderer?._bringToBack(this),this}getElement(){return this._path}_createRenderer(t){return new J(t)}_togglesPopupOnClick(){return!1}_reset(){this._project(),this._update()}_clickTolerance(){return(this.options.stroke&&this.options.weight/2||0)+(this._renderer.options.tolerance||0)}}const Ro={smoothFactor:.5,noClip:!1};class Kt extends Gt{static initHooks=!0;static defaultOptions=Ro;constructor(t,e){super(),P(this,e),this._setLatLngs(t),this.callInitHooks()}getLatLngs(){return this._latlngs}setLatLngs(t){return this._setLatLngs(t),this.redraw()}isEmpty(){return!this._latlngs.length}closestLayerPoint(t){t=new u(t);let e=1/0,i=null,o,n;const r=Ct,a=this._isClosed();for(const l of this._parts)for(let h=a?0:1,d=l.length;h<d;h++){o=l[(h||d)-1],n=l[h];const c=r(t,o,n,!0);c<e&&(e=c,i=r(t,o,n))}return i&&Object.assign(i,{distance:Math.sqrt(e)})}getCenter(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return wo(this._defaultShape(),this._map.options.crs)}getBounds(){return this._bounds}addLatLng(t,e){return e??=this._defaultShape(),t=new g(t),e.push(t),this._bounds.extend(t),this.redraw()}toGeoJSON(t){const e=!S(this._latlngs),i=qt(this._latlngs,0,!1,t);return ht(this,{type:`${e?"Multi":""}LineString`,coordinates:i})}_setLatLngs(t){this._bounds=new v,this._latlngs=this._convertLatLngs(t)}_defaultShape(){return S(this._latlngs)?this._latlngs:this._latlngs[0]}_convertLatLngs(t){if(!S(t))return t.map(i=>this._convertLatLngs(i));const e=[];for(let i=0,o=t.length;i<o;i++)e[i]=new g(t[i]),this._bounds.extend(e[i]);return e}_project(){const t=new b;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,t),this._bounds.isValid()&&t.isValid()&&(this._rawPxBounds=t,this._updateBounds())}_updateBounds(){const t=this._clickTolerance(),e=new u(t,t);this._rawPxBounds&&(this._pxBounds=new b([this._rawPxBounds.min.subtract(e),this._rawPxBounds.max.add(e)]))}_projectLatlngs(t,e,i){if(S(t)){const o=t.map(n=>this._renderer._latLngToLayerPoint(n));o.forEach(n=>i.extend(n)),e.push(o)}else t.forEach(o=>this._projectLatlngs(o,e,i))}_clipPoints(){const t=this._renderer._bounds;if(this._parts=[],!this._pxBounds?.intersects(t))return;if(this.options.noClip){this._parts=this._rings;return}const e=this._parts;let i=0;for(const o of this._rings)for(let n=0,r=o.length;n<r-1;n++){const a=yo(o[n],o[n+1],t,!!n);a&&(e[i]??=[],e[i].push(a[0]),(a[1]!==o[n+1]||n===r-2)&&(e[i].push(a[1]),i++))}}_simplifyPoints(){const t=this._parts,e=this.options.smoothFactor;for(let i=0,o=t.length;i<o;i++)t[i]=go(t[i],e)}_update(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())}_updatePath(){this._renderer._updatePoly(this)}_isClosed(){return!1}_containsPoint(t,e){const i=this._clickTolerance();if(!this._pxBounds?.contains(t))return!1;for(const o of this._parts)for(let n=e?0:1,r=o.length;n<r;n++)if(_o(t,o[(n||r)-1],o[n])<=i)return!0;return!1}}const Wo={fill:!0};class Vo extends Kt{static defaultOptions=Wo;isEmpty(){return!this._latlngs.length||!this._latlngs[0].length}getCenter(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return Lo(this._defaultShape(),this._map.options.crs)}toGeoJSON(t){const e=!S(this._latlngs),i=e&&!S(this._latlngs[0]),o=qt(this._latlngs,0,!0,t);return ht(this,{type:`${i?"Multi":""}Polygon`,coordinates:e?o:[o]})}_convertLatLngs(t){const e=super._convertLatLngs(t),i=e.length;return i>=2&&S(e)&&e[0].equals(e[i-1])&&e.pop(),e}_setLatLngs(t){super._setLatLngs(t),S(this._latlngs)&&(this._latlngs=[this._latlngs])}_defaultShape(){return S(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]}_clipPoints(){let t=this._renderer._bounds;const e=+this.options.weight||0,i=new u(e,e);if(t=new b(t.min.subtract(i),t.max.add(i)),this._parts=[],!!this._pxBounds?.intersects(t)){if(this.options.noClip){this._parts=this._rings;return}for(const o of this._rings){const n=ko(o,t);n.length&&this._parts.push(n)}}}_updatePath(){this._renderer._updatePoly(this,!0)}_isClosed(){return!0}_containsPoint(t){let e=!1;if(!this._pxBounds?.contains(t))return!1;for(const i of this._parts)for(let o=0,n=i.length,r=n-1;o<n;r=o++){const a=i[o],l=i[r];a.y>t.y!=l.y>t.y&&t.x<(l.x-a.x)*(t.y-a.y)/(l.y-a.y)+a.x&&(e=!e)}return e||super._containsPoint(t,!0)}}const Uo={iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"};class qo extends xt{static defaultOptions=Uo;createIcon(t){const e=t instanceof HTMLDivElement?t:document.createElement("div"),i=this.options;i.html instanceof Element?e.replaceChildren(i.html):e.innerHTML=i.html!==!1?i.html:"";const o=i.bgPos&&new u(i.bgPos);return e.style.backgroundPosition=o?`${-o.x}px ${-o.y}px`:"",this._setIconStyles(e,"icon"),e}createShadow(){return null}}const Go={tileSize:256,opacity:1,updateWhenIdle:!1,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2};class Ko extends ot{static initHooks=!0;static defaultOptions=Go;constructor(t){super(),P(this,t),this.callInitHooks()}onAdd(t){this._initContainer(),this._levels={},this._tiles={},this._resetView()}beforeAdd(t){t._addZoomLimit(this)}onRemove(t){this._removeAllTiles(),this._container.remove(),t._removeZoomLimit(this),this._container=null,this._tileZoom=void 0,clearTimeout(this._pruneTimeout),cancelAnimationFrame(this._fadePruneFrame),this._fadePruneFrame=0}bringToFront(){return this._map&&(Rt(this._container),this._setAutoZIndex(Math.max)),this}bringToBack(){return this._map&&(Wt(this._container),this._setAutoZIndex(Math.min)),this}getContainer(){return this._container}setOpacity(t){return this.options.opacity=t,this._updateOpacity(),this}setZIndex(t){return this.options.zIndex=t,this._updateZIndex(),this}isLoading(){return!!this._loading}redraw(){if(this._map){this._removeAllTiles();const t=this._getTileZoom(this._map.getZoom());t!==this._tileZoom&&(this._tileZoom=t,this._updateLevels()),this._update()}return this}getEvents(){const t={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd,worldcopyjump:this._onWorldCopyJump,zoomanim:this._animateZoom};return this.options.updateWhenIdle||(this._onMove||(this._onMove=Hi(this._onMoveEnd,this.options.updateInterval,this)),t.move=this._onMove),t}createTile(){return document.createElement("div")}getTileSize(){const t=this.options.tileSize;return t instanceof u?t:new u(t,t)}_updateZIndex(){this._container&&this.options.zIndex!=null&&(this._container.style.zIndex=`${this.options.zIndex}`)}_setAutoZIndex(t){const e=this.getPane().children;let i=-t(-1/0,1/0);for(const o of e){const n=o.style.zIndex;o!==this._container&&n&&(i=t(i,+n))}isFinite(i)&&(this.options.zIndex=i+t(-1,1),this._updateZIndex())}_updateOpacity(){this._map&&(this._container.style.opacity=`${this.options.opacity}`)}_onOpaqueTile(t){}_initContainer(){this._container||(this._container=L("div",`leaflet-layer leaflet-zoom-animated ${this.options.className??""}`),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().append(this._container))}_updateLevels(){const t=this._tileZoom,e=this.options.maxZoom;if(t===void 0)return;for(const n of Object.keys(this._levels).map(Number))this._levels[n].el.children.length||n===t?(this._levels[n].el.style.zIndex=`${e-Math.abs(t-n)}`,this._onUpdateLevel(n)):(this._levels[n].el.remove(),this._removeTilesAtZoom(n),this._onRemoveLevel(n),delete this._levels[n]);let i=this._levels[t];const o=this._map;return i||(i=this._levels[t]={},i.el=L("div","leaflet-tile-container leaflet-zoom-animated",this._container),i.el.style.zIndex=`${e}`,i.origin=o.project(o.unproject(o.getPixelOrigin()),t).round(),i.zoom=t,this._setZoomTransform(i,o.getCenter(),o.getZoom()),this._onCreateLevel(i)),this._level=i,i}_onUpdateLevel(t){}_onRemoveLevel(t){}_onCreateLevel(t){}_pruneTiles(){if(this._map){if(this._getTileZoom(this._map.getZoom())===void 0){this._removeAllTiles();return}for(const t of Object.values(this._tiles))t.retain=t.current;for(const t of Object.values(this._tiles))if(t.current&&!t.active){const e=t.coords;this._retainParent(e.x,e.y,e.z,e.z-5)||this._retainChildren(e.x,e.y,e.z,e.z+2)}for(const[t,e]of Object.entries(this._tiles))e.retain||this._removeTile(t)}}_removeTilesAtZoom(t){for(const[e,i]of Object.entries(this._tiles))i.coords.z===t&&this._removeTile(e)}_removeAllTiles(){for(const t of Object.keys(this._tiles))this._removeTile(t)}_invalidateAll(t){const e=this._map;if(!(t?.zoom!==void 0&&t.zoom!==e.getZoom()&&e.getBounds().contains(t.center))){for(const i of Object.keys(this._levels))this._levels[i].el.remove(),this._onRemoveLevel(Number(i)),delete this._levels[i];this._removeAllTiles(),this._tileZoom=void 0}}_retainParent(t,e,i,o){for(i--;i>=o;i--)if(t=Math.floor(t/2),e=Math.floor(e/2),this._retain(t,e,i))return!0;return!1}_retainChildren(t,e,i,o){for(let n=2*t;n<2*t+2;n++)for(let r=2*e;r<2*e+2;r++)!this._retain(n,r,i+1)&&i+1<o&&this._retainChildren(n,r,i+1,o)}_retain(t,e,i){const o=this._tiles[this._tileCoordsToKey({x:t,y:e,z:i})];return o?.loaded&&(o.retain=!0),o?.active}_resetView(t){const e=t&&(t.pinch||t.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),e,e)}_animateZoom(t){const e=this._map,i=e.getCenter(),o=e.getZoom(),n=e.getZoomScale(t.zoom,o);this._setView(t.center,t.zoom,!0,t.noUpdate),this._setZoomTransforms(i,o),Q(this._container,e._getNewPixelOrigin(i,o).multiplyBy(n).subtract(e._getNewPixelOrigin(t.center,t.zoom)),n)}_clampZoom(t){const e=this.options;return e.minNativeZoom!==void 0&&t<e.minNativeZoom?e.minNativeZoom:e.maxNativeZoom!==void 0&&e.maxNativeZoom<t?e.maxNativeZoom:t}_getTileZoom(t){const{minZoom:e,maxZoom:i=1/0}=this.options;if(!(t<e||t>i))return this._clampZoom(Math.round(t))}_setView(t,e,i,o){const n=this._getTileZoom(e),r=this.options.updateWhenZooming&&n!==this._tileZoom;(!o||r)&&(this._tileZoom=n,this._abortLoading?.(),this._updateLevels(),this._resetGrid(),n!==void 0&&this._update(t),i||this._pruneTiles(),this._noPrune=!!i),this._setZoomTransforms(t,e)}_setZoomTransforms(t,e){this._container.style.transform&&(this._container.style.transform="");for(const i of Object.values(this._levels))this._setZoomTransform(i,t,e)}_setZoomTransform(t,e,i){const o=this._map.getZoomScale(i,t.zoom),n=t.origin.multiplyBy(o).subtract(this._map._getNewPixelOrigin(e,i));o===1&&this._map._snapLayerPoint(n),Q(t.el,n,o)}_resetGrid(){const t=this._map,e=t.options.crs,i=this._tileSize=this.getTileSize(),o=this._tileZoom,n=this._map.getPixelWorldBounds(this._tileZoom);n&&(this._globalTileRange=this._pxBoundsToTileRange(n)),this._wrapX=e.wrapLng&&!this.options.noWrap&&[Math.floor(t.project([0,e.wrapLng[0]],o).x/i.x),Math.ceil(t.project([0,e.wrapLng[1]],o).x/i.x)],this._wrapY=e.wrapLat&&!this.options.noWrap&&[Math.floor(t.project([e.wrapLat[0],0],o).y/i.y),Math.ceil(t.project([e.wrapLat[1],0],o).y/i.y)]}_onMoveEnd(){const t=this._map;!t||t._animatingZoom||(this._container.style.transform&&this._setZoomTransforms(t.getCenter(),t.getZoom()),this._update())}_onWorldCopyJump({worlds:t}){if(!this._wrapX)return;const e=this.getTileSize(),i={};for(const o of Object.values(this._tiles)){const{coords:n,el:r}=o,a=t*this._map.getPixelWorldBounds(n.z).getSize().x;a%e.x===0&&(n.x-=a/e.x,C(r,I(r).subtract([a,0]),!0)),i[this._tileCoordsToKey(n)]=o}this._tiles=i}_getTiledPixelBounds(t){const e=this._map,i=e._animatingZoom?Math.max(e._animateToZoom,e.getZoom()):e.getZoom(),o=e.getZoomScale(i,this._tileZoom),n=e.project(t,this._tileZoom).floor(),r=e.getSize().divideBy(o*2);return new b(n.subtract(r),n.add(r))}_update(t){const e=this._map;if(!e)return;const i=this._clampZoom(e.getZoom());if(t===void 0&&(t=e.getCenter()),this._tileZoom===void 0)return;const o=this._getTiledPixelBounds(t),n=this._pxBoundsToTileRange(o),r=n.getCenter(),a=[],l=this.options.keepBuffer,h=new b(n.getBottomLeft().subtract([l,-l]),n.getTopRight().add([l,-l]));if(!(isFinite(n.min.x)&&isFinite(n.min.y)&&isFinite(n.max.x)&&isFinite(n.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(const d of Object.values(this._tiles)){const c=d.coords;(c.z!==this._tileZoom||!h.contains(new u(c.x,c.y)))&&(d.current=!1)}if(Math.abs(i-this._tileZoom)>1){this._setView(t,i);return}for(let d=n.min.y;d<=n.max.y;d++)for(let c=n.min.x;c<=n.max.x;c++){const p=new u(c,d);if(p.z=this._tileZoom,!this._isValidTile(p))continue;const f=this._tiles[this._tileCoordsToKey(p)];f?f.current=!0:a.push(p)}if(a.sort((d,c)=>d.distanceTo(r)-c.distanceTo(r)),a.length){this._loading||(this._loading=!0,this.fire("loading"));const d=document.createDocumentFragment();for(const c of a)this._addTile(c,d);this._level.el.append(d)}}_isValidTile(t){const e=this._map.options.crs;if(!e.infinite){const o=this._globalTileRange;if(!e.wrapLng&&(t.x<o.min.x||t.x>o.max.x)||!e.wrapLat&&(t.y<o.min.y||t.y>o.max.y))return!1}if(!this.options.bounds)return!0;const i=this._tileCoordsToBounds(t);return new v(this.options.bounds).overlaps(i)}_tileCoordsToNwSe(t){const e=this._map,i=this.getTileSize(),o=t.scaleBy(i),n=o.add(i),r=e.unproject(o,t.z),a=e.unproject(n,t.z);return[r,a]}_tileCoordsToBounds(t){const e=this._tileCoordsToNwSe(t);let i=new v(e[0],e[1]);return this.options.noWrap||(i=this._map.wrapLatLngBounds(i)),i}_tileCoordsToKey(t){return`${t.x}:${t.y}:${t.z}`}_removeTile(t){const e=this._tiles[t];e&&(e.el.remove(),delete this._tiles[t],this.fire("tileunload",{tile:e.el,coords:e.coords}))}_initTile(t){t.classList.add("leaflet-tile");const e=this.getTileSize();t.style.width=`${e.x}px`,t.style.height=`${e.y}px`}_addTile(t,e){const i=this._getTilePos(t),o=this._tileCoordsToKey(t),n=this.createTile(this._wrapCoords(t),this._tileReady.bind(this,t));this._initTile(n),this.createTile.length<2&&requestAnimationFrame(this._tileReady.bind(this,t,null,n)),C(n,i,!0),this._tiles[o]={el:n,coords:t,current:!0},e.append(n),this.fire("tileloadstart",{tile:n,coords:t})}_tileReady(t,e,i){e&&this.fire("tileerror",{error:e,tile:i,coords:t});const o=this._tiles[this._tileCoordsToKey(t)];if(o&&(this._map._fadeAnimated?o.loaded||(o.el.classList.add("leaflet-tile-fading"),o.el.animate({opacity:[0,1]},200).onfinish=this._onTileFaded.bind(this,o)):(o.active=!0,this._pruneTiles()),o.loaded=!0,e||(o.el.classList.add("leaflet-tile-loaded"),this.fire("tileload",{tile:o.el,coords:t})),this._map&&this._noTilesToLoad())){if(this._loading=!1,this.fire("load"),!this._map)return;this._map._fadeAnimated?this._pruneTimeout=setTimeout(this._pruneTiles.bind(this),250):requestAnimationFrame(this._pruneTiles.bind(this))}}_onTileFaded(t){t.el.classList.remove("leaflet-tile-fading"),this._tiles[this._tileCoordsToKey(t.coords)]===t&&(t.active=!0,this._onOpaqueTile(t),!(this._noPrune||this._fadePruneFrame)&&(this._fadePruneFrame=requestAnimationFrame(()=>{this._fadePruneFrame=0,this._noPrune||this._pruneTiles()})))}_getTilePos(t){return t.scaleBy(this.getTileSize()).subtract(this._level.origin)}_wrapCoords(t){const e=new u(this._wrapX?at(t.x,this._wrapX):t.x,this._wrapY?at(t.y,this._wrapY):t.y);return e.z=t.z,e}_pxBoundsToTileRange(t){const e=this.getTileSize();return new b(t.min.unscaleBy(e).floor(),t.max.unscaleBy(e).ceil().subtract([1,1]))}_noTilesToLoad(){return Object.values(this._tiles).every(t=>t.loaded)}}const Xo={minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:"strict-origin-when-cross-origin"},Yo=["tile.openstreetmap.org","tile.osm.org"],Jo=/^(https?:)?\/\/([^/?#:]*)/i,Qo=/^http:/i;function ri(s){const t=Jo.exec(s)?.[2]??"";return Yo.some(e=>t===e||t.endsWith(`.${e}`))}const Te=s=>ri(s)?s.replace(Qo,"https:"):s;class tn extends Ko{static initHooks=!0;static defaultOptions=Xo;constructor(t,e){super(e),P(this,e);const i=this.options;if(ri(t)&&i.attribution===null&&(i.attribution='&copy; <a href="https://www.openstreetmap.org/copyright" lang="en">OpenStreetMap contributors</a>'),this._url=Te(t),i.detectRetina&&window.devicePixelRatio>=1.5&&i.maxZoom>0){const o=i.tileSize;i.tileSize=o instanceof u?o.divideBy(2).floor():Math.floor(o/2),i.zoomReverse?(i.zoomOffset--,i.minZoom=Math.min(i.maxZoom,i.minZoom+1)):(i.zoomOffset++,i.maxZoom=Math.max(i.minZoom,i.maxZoom-1)),i.minZoom=Math.max(0,i.minZoom),i.maxNativeZoom!==void 0&&i.maxNativeZoom--,i.minNativeZoom!==void 0&&i.minNativeZoom--}else i.zoomReverse?i.minZoom=Math.min(i.maxZoom,i.minZoom):i.maxZoom=Math.max(i.minZoom,i.maxZoom);typeof i.subdomains=="string"&&(i.subdomains=i.subdomains.split("")),this.callInitHooks()}setUrl(t,e){return t=Te(t),this._url===t&&e===void 0&&(e=!0),this._url=t,e||this.redraw(),this}createTile(t,e){const i=document.createElement("img");return _(i,"load",this._tileOnLoad.bind(this,e,i)),_(i,"error",this._tileOnError.bind(this,e,i)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(i.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(i.referrerPolicy=this.options.referrerPolicy),i.alt="",i.src=this.getTileUrl(t),i}getTileUrl(t){const e=Object.create(this.options);Object.assign(e,{r:window.devicePixelRatio>1?"@2x":"",s:this._getSubdomain(t),x:t.x,y:t.y,z:this._getZoomForUrl(t.z)});const i=this._map?.getPixelWorldBounds(t.z);if(i){const o=this._pxBoundsToTileRange(i).max.y-t.y;this.options.tms&&(e.y=o),e["-y"]=o}return Vi(this._url,e)}_tileOnLoad(t,e){t(null,e)}_tileOnError(t,e,i){const o=this.options.errorTileUrl,n=e.getAttribute("src");o&&n!==o&&(n||e.isConnected)&&(e.src=o),t(i,e)}_getZoomForUrl(t){const e=this.options.maxZoom,i=this.options.zoomReverse,o=this.options.zoomOffset;return i&&(t=e-t),t+o}_getSubdomain(t){const{subdomains:e}=this.options;return e?.[Math.abs(t.x+t.y)%e.length]}_abortLoading(){for(const[t,{coords:e,el:i}]of Object.entries(this._tiles)){const o=i;e.z!==this._tileZoom&&!o.complete&&(o.setAttribute("src",""),o.remove(),delete this._tiles[t],this.fire("tileabort",{tile:o,coords:e}))}}_removeTile(t){const e=this._tiles[t];if(e)return e.el.setAttribute("src",""),super._removeTile(t)}_tileReady(t,e,i){if(!(!this._map||i?.getAttribute("src")===""))return super._tileReady(t,e,i)}_clampZoom(t){return Math.round(super._clampZoom(t))}}class en extends G{run(t,e,i,o){this.stop(),this._el=t,this._inProgress=!0,this._duration=i??.25,this._easeOutPower=1/Math.max(o??.5,.2),this._startPos=I(t),this._offset=e.subtract(this._startPos),this._startTime=Date.now(),this.fire("start"),this._animate()}stop(){this._inProgress&&(this._step(!0),this._complete())}_animate(){this._animId=requestAnimationFrame(this._animate.bind(this)),this._step()}_step(t){const e=Date.now()-this._startTime,i=this._duration*1e3;e<i?this._runFrame(this._easeOut(e/i),t):(this._runFrame(1),this._complete())}_runFrame(t,e){const i=this._startPos.add(this._offset.multiplyBy(t));e&&i._round(),C(this._el,i),this.fire("step")}_complete(){cancelAnimationFrame(this._animId),this._inProgress=!1,this.fire("end")}_easeOut(t){return 1-(1-t)**this._easeOutPower}}class on extends F{addHooks(){_(this._map._container,"pointerdown",this._onPointerDown,this),this._map._container.classList.add("leaflet-box-zoom")}removeHooks(){x(this._map._container,"pointerdown",this._onPointerDown,this),this._map._container.classList.remove("leaflet-box-zoom"),this._finish(),this._resetState()}moved(){return this._moved}_resetState(){clearTimeout(this._resetStateTimeout),this._moved=!1}_toggleListeners(t){t(this._map._container,{contextmenu:D,pointermove:this._onPointerMove,pointerup:this._onPointerUp},this),t(document,"keydown",this._onKeyDown,this)}_onPointerDown(t){if(!t.shiftKey||t.button!==0)return!1;this._resetState(),Pt(t),this._startPoint=this._map.pointerEventToContainerPoint(t),this._toggleListeners(_)}_onPointerMove(t){const e=this._map;this._moved||(this._moved=!0,this._box=L("div","leaflet-zoom-box",e._container),e._container.classList.add("leaflet-crosshair"),e.fire("boxzoomstart")),this._point=e.pointerEventToContainerPoint(t);const i=new b(this._point,this._startPoint),o=i.getSize();C(this._box,i.min),this._box.style.width=`${o.x}px`,this._box.style.height=`${o.y}px`}_finish(){this._moved&&(this._box.remove(),this._map._container.classList.remove("leaflet-crosshair")),this._toggleListeners(x)}_onPointerUp(t){if(t.button!==0||(this._finish(),!this._moved))return;this._resetStateTimeout=setTimeout(()=>this._resetState(),0);const e=new v(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.getBoundsZoom(e)!==1/0&&this._map.fitBounds(e,{originalEvent:t}),this._map.fire("boxzoomend",{boxZoomBounds:e})}_onKeyDown(t){t.code==="Escape"&&(this._finish(),this._resetState())}}class nn extends F{addHooks(){this._map.on("dblclick",this._onDoubleClick,this)}removeHooks(){this._map.off("dblclick",this._onDoubleClick,this)}_onDoubleClick(t){const e=this._map,i=e.getZoom(),o=e.options.zoomDelta,n=t.originalEvent.shiftKey?i-o:i+o,r={originalEvent:t.originalEvent};e.options.doubleClickZoom==="center"?e.setZoom(n,r):e.setZoomAround(t.containerPoint,n,r)}}class sn extends F{addHooks(){if(!this._draggable){const t=this._map;this._draggable=new Z(t._mapPane,t._container),this._draggable.on({down:this._onDown,dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),t.options.worldCopyJump&&this._draggable.on("predrag",this._onPreDragWrap,this)}this._map._container.classList.add("leaflet-grab","leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]}removeHooks(){this._map._container.classList.remove("leaflet-grab","leaflet-touch-drag"),this._draggable.disable()}moved(){return this._draggable?._moved}moving(){return this._draggable?._moving}_onDown(){this._map._stop()}_onDragStart(){const t=this._map;if(t._stop(),t.options.maxBounds&&t.options.maxBoundsViscosity){const e=new v(t.options.maxBounds),i=[e.getNorthWest(),e.getNorthEast(),e.getSouthEast(),e.getSouthWest()],{min:o,max:n}=new b(i.map(r=>t.latLngToContainerPoint(r)));this._offsetLimit=new b(n.multiplyBy(-1),o.multiplyBy(-1).add(t.getSize())),this._viscosity=Math.min(1,Math.max(0,t.options.maxBoundsViscosity))}else this._offsetLimit=null;t._moveStart(!1,!1,this._draggable._lastEvent).fire("dragstart"),t.options.inertia&&(this._positions=[],this._times=[])}_onDrag(t){if(this._map.options.inertia){const e=Date.now(),i=this._draggable._absPos||this._draggable._newPos;this._lastTime=e,this._lastPos=i,this._positions.push(i),this._times.push(e),this._prunePositions(e)}this._map.fire("move",t).fire("drag",t)}_prunePositions(t){for(;this._positions.length>1&&t-this._times[0]>50;)this._positions.shift(),this._times.shift()}_viscousLimit(t,e){return t-(t-e)*this._viscosity}_onPreDragLimit(){if(!this._viscosity||!this._offsetLimit)return;const t=this._draggable._newPos.subtract(this._draggable._startPos),e=this._offsetLimit;t.x<e.min.x&&(t.x=this._viscousLimit(t.x,e.min.x)),t.y<e.min.y&&(t.y=this._viscousLimit(t.y,e.min.y)),t.x>e.max.x&&(t.x=this._viscousLimit(t.x,e.max.x)),t.y>e.max.y&&(t.y=this._viscousLimit(t.y,e.max.y)),this._draggable._newPos=this._draggable._startPos.add(t)}_onPreDragWrap(){const t=this._draggable;t._absPos=t._newPos,t._newPos=this._map._wrapWorldCopy(t._newPos)}_onDragEnd(t){const e=this._map,i=e.options,o=!i.inertia||t.noInertia||this._times.length<2;if(e.fire("dragend",t),o)e._moveEnd(!1);else{this._prunePositions(Date.now());const n=this._lastPos.subtract(this._positions[0]),r=(this._lastTime-this._times[0])/1e3,a=i.easeLinearity,l=n.multiplyBy(a/r),h=l.distanceTo([0,0]),d=Math.min(i.inertiaMaxSpeed,h),c=l.multiplyBy(d/h),p=e.getSize().divideBy(2);let f=d/(i.inertiaDeceleration*a),m=c.multiplyBy(-f/2).round();if(e._prefersReducedMotion()&&!p.contains(m)){const y=Math.min(p.x/Math.abs(m.x),p.y/Math.abs(m.y));m=m.multiplyBy(y).round(),f*=Math.sqrt(y)}if(!m.x&&!m.y)e._moveEnd(!1);else{m=e._limitOffset(m,e.options.maxBounds);const y=e._moveEvent;requestAnimationFrame(()=>{e.panBy(m,{duration:f,easeLinearity:a,noMoveStart:!0,animate:!0,originalEvent:y})})}}}}class Xt extends F{static keys={left:["ArrowLeft"],right:["ArrowRight"],down:["ArrowDown"],up:["ArrowUp"],zoomIn:["+","="],zoomOut:["-","_"]};addHooks(){const t=this._map._container;t.tabIndex<=0&&(t.tabIndex=0);const e=this._map.options.ariaKeyShortcuts;e&&t.setAttribute("aria-keyshortcuts",e===!0?"ArrowLeft ArrowRight ArrowUp ArrowDown = Plus -":e),_(t,{focus:this._onFocus,blur:this._onBlur,pointerdown:this._onPointerDown,keydown:this._onContainerKeyDown},this)}removeHooks(){x(document,"keydown",this._onKeyDown,this),this._map.options.ariaKeyShortcuts&&this._map._container.removeAttribute("aria-keyshortcuts"),x(this._map._container,{focus:this._onFocus,blur:this._onBlur,pointerdown:this._onPointerDown,keydown:this._onContainerKeyDown},this)}_onPointerDown(){this._focused||this._map._container.contains(document.activeElement)||this._map._container.focus({preventScroll:!0,focusVisible:!1})}_onFocus(){this._focused=!0,_(document,"keydown",this._onKeyDown,this),this._map.fire("focus")}_onBlur(){this._focused=!1,x(document,"keydown",this._onKeyDown,this),this._map.fire("blur")}_onContainerKeyDown(t){const e=this._map,i=e._popup,o=t.target;t.key!=="Escape"||t.defaultPrevented||!i?.isOpen()||!i.options.closeOnEscapeKey||e._controlContainer.contains(o)||(e.closePopup(),t.preventDefault())}_onKeyDown(t){if(t.altKey||t.ctrlKey||t.metaKey)return;const e=t.key,i=this._map,{left:o,right:n,down:r,up:a,zoomIn:l,zoomOut:h}=Xt.keys,d=+n.includes(e)-+o.includes(e),c=+r.includes(e)-+a.includes(e),p=+l.includes(e)-+h.includes(e),f=t.shiftKey?3:1;if(d||c){if(!i._panAnim?._inProgress){let m=new u(d,c).multiplyBy(f*i.options.keyboardPanDelta);i.options.maxBounds&&(m=i._limitOffset(m,i.options.maxBounds)),i.panBy(m,{originalEvent:t})}}else if(p)i._zoomInputBlocked()||i.setZoom(i.getZoom()+f*p*i.options.zoomDelta,{originalEvent:t});else return;D(t)}}class rn extends F{addHooks(){_(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0}removeHooks(){x(this._map._container,"wheel",this._onWheelScroll,this),clearTimeout(this._timer)}_onWheelScroll(t){const e=ro(t),i=this._map.options.wheelDebounceTime;this._delta+=e,this._lastEvent=t,this._startTime||(this._startTime=Date.now());const o=Math.max(i-(Date.now()-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(this._performZoom.bind(this),o),D(t)}_performZoom(){const t=this._map,e=t.getZoom(),i=t.options.zoomSnap??0;t._stop();const o=this._delta/(t.options.wheelPxPerZoomLevel*4),n=4*Math.log(2/(1+Math.exp(-Math.abs(o))))/Math.LN2,r=i?Math.ceil(n/i)*i:n,a=t._prefersReducedMotion()?Math.min(r,1):r,l=t._limitZoom(e+(this._delta>0?a:-a))-e;if(this._delta=0,this._startTime=null,!l||t._zoomInputBlocked())return;const h={originalEvent:this._lastEvent};t.options.scrollWheelZoom==="center"?t.setZoom(e+l,h):t.setZoomAround(t.pointerEventToContainerPoint(this._lastEvent),e+l,h)}}const an=600;class ln extends F{addHooks(){_(this._map._container,"pointerdown",this._onDown,this)}removeHooks(){x(this._map._container,"pointerdown",this._onDown,this),this._cancel(),this._stopPreventingNative()}_onDown(t){if(clearTimeout(this._holdTimeout),et().length!==1||t.pointerType==="mouse")return;const e=this._map._container,i=new u(t.clientX,t.clientY);this._holdTimeout=setTimeout((()=>{this._cancel();const o=et(),n=o[0];o.length!==1||i.distanceTo([n.clientX,n.clientY])>this._map.options.tapTolerance||(this._simulateEvent("contextmenu",t),e.addEventListener("contextmenu",D,!0),e.addEventListener("click",D,!0),e.addEventListener("pointerdown",this._stopPreventingNative,!0),e.addEventListener("keydown",this._stopPreventingNative,!0))}),an),_(e,"pointerup pointercancel contextmenu",this._cancel,this)}_stopPreventingNative=()=>{const t=this._map._container;t.removeEventListener("contextmenu",D,!0),t.removeEventListener("click",D,!0),t.removeEventListener("pointerdown",this._stopPreventingNative,!0),t.removeEventListener("keydown",this._stopPreventingNative,!0)};_cancel(){clearTimeout(this._holdTimeout);const t=this._map._container;x(t,"pointerup pointercancel contextmenu",this._cancel,this)}_simulateEvent(t,e){const i=new MouseEvent(t,{bubbles:!0,cancelable:!0,view:window,screenX:e.screenX,screenY:e.screenY,clientX:e.clientX,clientY:e.clientY});e.target.dispatchEvent(i)}}class hn extends F{addHooks(){this._map._container.classList.add("leaflet-touch-zoom"),_(this._map._container,"pointerdown",this._onPointerStart,this)}removeHooks(){this._map._container.classList.remove("leaflet-touch-zoom"),x(this._map._container,"pointerdown",this._onPointerStart,this),x(this._map._container,"pointermove",this._onPointerMove,this),x(this._map._container,"pointerup pointercancel",this._onPointerEnd,this)}_onPointerStart(t){const e=this._map,i=et();if(i.length!==2||e._animatingZoom||this._zooming)return;const o=e.pointerEventToContainerPoint(i[0]),n=e.pointerEventToContainerPoint(i[1]),{x:r,y:a}=Lt(e._container);this._containerScale=new u(r,a),this._containerOrigin=new u(i[0].clientX,i[0].clientY)._subtract(o.scaleBy(this._containerScale)),this._centerPoint=e.getSize()._divideBy(2),this._startLatLng=e.containerPointToLatLng(this._centerPoint),e.options.pinchZoom!=="center"&&(this._pinchStartLatLng=e.containerPointToLatLng(o.add(n)._divideBy(2))),this._startDist=o.distanceTo(n),this._startZoom=e.getZoom(),this._moved=!1,this._zooming=!0,e._stop(),_(e._container,"pointermove",this._onPointerMove,this),_(e._container,"pointerup pointercancel",this._onPointerEnd,this),t.preventDefault()}_onPointerMove(t){const e=et();if(e.length!==2||!this._zooming)return;const i=this._map,o=this._toContainerPoint(e[0]),n=this._toContainerPoint(e[1]),r=o.distanceTo(n)/this._startDist;if(this._zoom=i.getScaleZoom(r,this._startZoom),!i.options.bounceAtZoomLimits&&(this._zoom<i.getMinZoom()&&r<1||this._zoom>i.getMaxZoom()&&r>1)&&(this._zoom=i._limitZoom(this._zoom)),i.options.pinchZoom==="center"){if(this._center=this._startLatLng,r===1)return}else{const h=o._add(n)._divideBy(2)._subtract(this._centerPoint);if(r===1&&h.x===0&&h.y===0)return;this._center=i.unproject(i.project(this._pinchStartLatLng,this._zoom).subtract(h),this._zoom)}this._moved||(i._moveStart(!0,!1,t),this._moved=!0),cancelAnimationFrame(this._animRequest);const a=this._center,l=this._zoom;this._animRequest=requestAnimationFrame(()=>i._move(a,l,{pinch:!0})),t.preventDefault()}_toContainerPoint(t){return new u(t.clientX,t.clientY)._subtract(this._containerOrigin).unscaleBy(this._containerScale)}_onPointerEnd(){if(x(this._map._container,"pointermove",this._onPointerMove,this),x(this._map._container,"pointerup pointercancel",this._onPointerEnd,this),!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,cancelAnimationFrame(this._animRequest);const t=this._map,e=t._limitZoom(this._zoom);t._zoomAnimated?t._animateZoom(this._center,e,!!t.options.zoomSnap):t._resetView(this._center,e,!1,t._moveEvent)}}const dn=250,cn={crs:To,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:null,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0,closePopupOnClick:!0,boxZoom:!0,doubleClickZoom:!0,dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1400,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0,keyboard:!0,keyboardPanDelta:80,ariaKeyShortcuts:!1,scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60,tapHold:!0,tapTolerance:15,pinchZoom:!0,bounceAtZoomLimits:!0,zoomControl:!0,attributionControl:!0,translate(s){return s}};class Yt extends G{static initHooks=!0;static defaultOptions=cn;constructor(t,e){super(),e=P(this,e),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._canvases=[],this._sizeChanged=!0,this._popup=void 0,this._renderer=void 0,this._initContainer(t),this._initLayout(),this._initEvents(),e.maxBounds&&this.setMaxBounds(e.maxBounds),e.zoom!==void 0&&(this._zoom=this._limitZoom(e.zoom)),e.center&&e.zoom!==void 0&&this.setView(new g(e.center),e.zoom,{reset:!0}),e.attributionControl&&(this.attributionControl=new ho,this.addControl(this.attributionControl)),e.zoomControl&&(this.zoomControl=new po,this.addControl(this.zoomControl)),e.touchZoom!==void 0&&(console.warn("Map: touchZoom option is deprecated and will be removed in future versions. Use pinchZoom instead."),e.pinchZoom=e.touchZoom,delete e.touchZoom),e.preferCanvas!==void 0&&console.error("Map: preferCanvas option has been removed. Use renderer: new Canvas() instead."),this.boxZoom=this._addHandler("boxZoom",on),this.doubleClickZoom=this._addHandler("doubleClickZoom",nn),this.dragging=this._addHandler("dragging",sn),this.keyboard=this._addHandler("keyboard",Xt),this.scrollWheelZoom=this._addHandler("scrollWheelZoom",rn),this.tapHold=this._addHandler("tapHold",ln),this.pinchZoom=this._addHandler("pinchZoom",hn),this.touchZoom=this.pinchZoom,this.callInitHooks(),this._zoomAnimated=this.options.zoomAnimation,this._zoomAnimated&&this._createAnimProxy(),this._addLayers(this.options.layers)}setView(t,e,i){e=e===void 0?this._targetZoom():this._limitZoom(e);const o=this._limitCenter(new g(t),e,this.options.maxBounds);i??={};const n=i.originalEvent??i.zoom?.originalEvent??i.pan?.originalEvent;return this._stop(),this._targetView={center:t,zoom:e},this._animatingZoom?(this._pendingView={center:t,zoom:e,options:i},this):this._loaded&&!i.reset&&(i.animate!==void 0&&(i.zoom={animate:i.animate,...i.zoom},i.pan={animate:i.animate,duration:i.duration,...i.pan}),this._zoom!==e?this._tryAnimatedZoom?.(o,e,{originalEvent:n,...i.zoom}):this._tryAnimatedPan(o,{originalEvent:n,...i.pan}))?(clearTimeout(this._sizeTimer),this):(this._resetView(this.options.worldCopyJump?this.wrapLatLng(o):o,e,i.pan?.noMoveStart,n),this)}setZoom(t,e){return this._loaded?this.setView(this._targetView?.center??this.getCenter(),t,{zoom:e}):(this._zoom=t,this)}zoomIn(t,e){return t??=this.options.zoomDelta,this.setZoom(this._targetZoom()+t,e)}zoomOut(t,e){return t??=this.options.zoomDelta,this.setZoom(this._targetZoom()-t,e)}setZoomAround(t,e,i){const o=this.project(this.getCenter()),n=t instanceof u?t.subtract(this.getSize().divideBy(2)):this.project(t).subtract(o),r=this.unproject(o.add(n.multiplyBy(1-1/this.getZoomScale(e))));return this.setView(r,e,{zoom:i})}_getBoundsCenterZoom(t,e){e??={},t="getBounds"in t?t.getBounds():new v(t);const i=new u(e.paddingTopLeft||e.padding||[0,0]),o=new u(e.paddingBottomRight||e.padding||[0,0]);let n=this.getBoundsZoom(t,!1,i.add(o));if(n=Math.min(e.maxZoom??1/0,n),n===1/0)return{center:t.getCenter(),zoom:n};const r=o.subtract(i).divideBy(2),a=this.project(t.getSouthWest(),n),l=this.project(t.getNorthEast(),n);return{center:this.unproject(a.add(l).divideBy(2).add(r),n),zoom:n}}fitBounds(t,e){if(t=new v(t),!t.isValid())throw new Error("Bounds are not valid.");const i=this._getBoundsCenterZoom(t,e);return this.setView(i.center,i.zoom,e)}fitWorld(t){return this.fitBounds([[-90,-180],[90,180]],t)}panTo(t,e){return this.setView(t,void 0,{pan:e})}panBy(t,e){const{center:i=this.getCenter(),zoom:o=this._zoom}=this._targetView??{},n=this.unproject(this.project(i,o).add(new u(t).round()),o);return this.setView(n,o,{pan:e})}_panBy(t,e){if(e??={},!t.x&&!t.y)return this._moveStart(!1,!0,e.originalEvent)._moveEnd(!1);this._panAnim||(this._panAnim=new en().on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),this._moveStart(!1,e.noMoveStart,e.originalEvent);const i=this._prefersReducedMotion()&&!this.getSize().divideBy(2).contains(t);if(e.animate===!0||e.animate!==!1&&!i){this._mapPane.classList.add("leaflet-pan-anim");const o=this._getMapPanePos().subtract(t).round();this._panAnim.run(this._mapPane,o,e.duration||.25,e.easeLinearity)}else this._rawPanBy(t),this._wrapWorldCopy(),this._fireMove("move")._moveEnd(!1);return this}flyTo(t,e,i){if(i??={},i.animate===!1)return this.setView(t,e,{...i,zoom:{...i.zoom,animate:!1}});if(i.animate!==!0&&this._prefersReducedMotion())return this.setView(t,e,i);e=e===void 0?this._targetZoom():this._limitZoom(e);const o=this._limitCenter(new g(t),e,this.options.maxBounds);this._stop(),this._targetView={center:t,zoom:e},this._subpixelOrigin=!0;const n=this.project(this.getCenter()),r=this.project(o),a=this.getSize(),l=this._zoom,h=Math.max(a.x,a.y),d=h*this.getZoomScale(l,e),c=r.distanceTo(n)||1,p=1.42,f=p*p;function m(M){const H=M?-1:1,Tt=M?d:h,pi=d*d-h*h+H*f*f*c*c,ui=2*Tt*f*c;return-Math.asinh(pi/ui)}const y=m(0);function z(M){return h*(Math.cosh(y)*Math.tanh(y+p*M)-Math.sinh(y))/f}function ct(M){return 1-(1-M)**1.5}const pt=Date.now(),E=(m(1)-y)/p,nt=1e3*(i.duration||E*.8),X=()=>{const M=(Date.now()-pt)/nt,H=ct(M)*E;if(M<=1)this._flyToFrame=requestAnimationFrame(X),this._move(this.unproject(n.add(r.subtract(n).multiplyBy(z(H)/c)),l),this.getScaleZoom(Math.cosh(y+p*H)/Math.cosh(y),l),{flyTo:!0});else{const Tt=this._zoom!==e;this._subpixelOrigin=!1,this._move(o,e),Tt||this._fireMove("zoom"),this._moveEnd(!0)}};return this._moveStart(!0,i.noMoveStart,i.originalEvent),X(),this}flyToBounds(t,e){const i=this._getBoundsCenterZoom(t,e);return this.flyTo(i.center,i.zoom,e)}setMaxBounds(t){return t=new v(t),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),t.isValid()?(this.options.maxBounds=t,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)}setMinZoom(t){const e=this.options.minZoom;return this.options.minZoom=t,this._loaded&&e!==t&&(this.fire("zoomlevelschange"),this._targetZoom()<this.options.minZoom)?this.setZoom(t):this}setMaxZoom(t){const e=this.options.maxZoom;return this.options.maxZoom=t,this._loaded&&e!==t&&(this.fire("zoomlevelschange"),this._targetZoom()>this.options.maxZoom)?this.setZoom(t):this}panInsideBounds(t,e){this._enforcingBounds=!0;const i=this.getCenter(),o=this._limitCenter(i,this._zoom,new v(t));return i.equals(o)||this.panTo(o,e),this._enforcingBounds=!1,this}panInside(t,e){e??={};const i=new u(e.paddingTopLeft||e.padding||[0,0]),o=new u(e.paddingBottomRight||e.padding||[0,0]),n=this.project(this.getCenter()),r=this.project(t),a=this.getPixelBounds(),l=new b([a.min.add(i),a.max.subtract(o)]),h=l.getSize();if(!l.contains(r)){this._enforcingBounds=!0;const d=r.subtract(l.getCenter()),c=l.extend(r).getSize().subtract(h);n.x+=d.x<0?-c.x:c.x,n.y+=d.y<0?-c.y:c.y,this.panTo(this.unproject(n),e),this._enforcingBounds=!1}return this}invalidateSize(t){if(!this._loaded)return this;t={animate:!1,pan:!0,...t===!0?{animate:!0}:t};const e=this.getSize();this._sizeChanged=!0;const i=this.getSize();i.equals(e)||(this._lastCenter=null);const o=e.divideBy(2).round(),n=i.divideBy(2).round(),r=o.subtract(n);return!r.x&&!r.y?this:(t.animate&&t.pan?this.panBy(r):(t.pan&&this._rawPanBy(r),this.fire("move"),t.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(this.fire.bind(this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:e,newSize:i}))}stop(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()}locate(t){if(this._locateOptions=t={timeout:1e4,watch:!1,...t},!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;const e=this._handleGeolocationResponse.bind(this),i=this._handleGeolocationError.bind(this);return t.watch?(this._locationWatchId!==void 0&&navigator.geolocation.clearWatch(this._locationWatchId),this._locationWatchId=navigator.geolocation.watchPosition(e,i,t)):navigator.geolocation.getCurrentPosition(e,i,t),this}stopLocate(){return navigator.geolocation?.clearWatch?.(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this}_handleGeolocationError(t){if(!this._container._leaflet_id)return;const e=t.code,i=t.message||(e===1?"permission denied":e===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:e,message:`Geolocation error: ${i}.`})}_handleGeolocationResponse(t){if(!this._container._leaflet_id)return;const e=new g(t.coords.latitude,t.coords.longitude),i=e.toBounds(t.coords.accuracy*2),o=this._locateOptions;if(o.setView){const r=this.getBoundsZoom(i);this.setView(e,o.maxZoom?Math.min(r,o.maxZoom):r)}const n={latlng:e,bounds:i,timestamp:t.timestamp};for(const r in t.coords){const a=t.coords[r];typeof a=="number"&&(n[r]=a)}this.fire("locationfound",n)}addLayer(t){if(!t._layerAdd)throw new Error("The provided object is not a Layer.");const e=w(t);return this._layers[e]?this:(this._layers[e]=t,t._mapToAdd=this,t.beforeAdd?.(this),this.whenReady(t._layerAdd,t),this)}removeLayer(t){const e=w(t);return this._layers[e]?(this._loaded&&t.onRemove(this),delete this._layers[e],this._loaded&&(this.fire("layerremove",{layer:t}),t.fire("remove")),t._map=t._mapToAdd=null,this):this}hasLayer(t){return w(t)in this._layers}eachLayer(t,e){for(const i of Object.values(this._layers))t.call(e,i);return this}openPopup(t,e,i){return this._initOverlay(ei,t,e,i).openOn(this),this}closePopup(t){return t=arguments.length?t:this._popup,t?.close(),this}openTooltip(t,e,i){return this._initOverlay(ii,t,e,i).openOn(this),this}closeTooltip(t){return t.close(),this}_initOverlay(t,e,i,o){const n=e instanceof t?e:new t(o).setContent(e);return i&&n.setLatLng(i),n}addControl(t){return t.addTo(this),this}removeControl(t){return t.remove(),this}getRenderer(t){const e=t.options.renderer??this._getPaneRenderer(t)??this.options.renderer??(this._renderer??=t._createRenderer?.());return e&&!this.hasLayer(e)&&this.addLayer(e),e}_getPaneRenderer(t){const e=t.options.pane;if(e==="overlayPane"||e===void 0)return;let i=this._paneRenderers[e];if(!i){const o=this.options.renderer?.constructor;i=o?new o({...this.options.renderer?.options,pane:e}):t._createRenderer({pane:e}),this._paneRenderers[e]=i}return i}addHandler(t,e){return e&&(this[t]=this._addHandler(t,e)),this}_addHandler(t,e){const i=new e(this);return this._handlers.push(i),this.options[t]&&i.enable(),i}remove(){if(this._initEvents(!0),this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");delete this._container._leaflet_id,delete this._containerId,this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),Qi(this._container),this._mapPane.remove(),this._controlContainer.remove(),this._controlContainer.replaceChildren(),this._controlCorners={},cancelAnimationFrame(this._resizeRequest);for(let t=this._handlers.length-1;t>=0;t--)this._handlers[t].disable();clearTimeout(this._transitionEndTimer),clearTimeout(this._sizeTimer),this._loaded&&this.fire("unload");for(const t of Object.values(this._layers))t.remove();for(const t of Object.values(this._panes))t.remove();return this._layers={},this._panes={},delete this._renderer,this}createPane(t,e){const i=`leaflet-pane${t?` leaflet-${t.replace("Pane","")}-pane`:""}`,o=L("div",i,e||this._mapPane);return t&&(this._panes[t]=o),o}getCenter(){return this._checkIfLoaded(),this._lastCenter&&this._getMapPanePos().equals(this._lastCenterPanePos)?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())}getZoom(){return this._zoom}getBounds(){const t=this.getPixelBounds(),e=this.unproject(t.getBottomLeft()),i=this.unproject(t.getTopRight());return new v(e,i)}getMinZoom(){return this.options.minZoom??this._layersMinZoom??0}getMaxZoom(){return this.options.maxZoom??this._layersMaxZoom??1/0}getBoundsZoom(t,e,i){t=new v(t),i=new u(i??[0,0]);let o=this.getZoom()??0;const n=this.getMinZoom(),r=this.getMaxZoom(),a=this.getSize().subtract(i),l=[t.getNorthWest(),t.getNorthEast(),t.getSouthEast(),t.getSouthWest()],h=new b(l.map(m=>this.project(m,o))).getSize(),d=this.options.zoomSnap,c=Math.max(a.x,0)/h.x,p=Math.max(a.y,0)/h.y,f=e?Math.max(c,p):Math.min(c,p);return o=this.getScaleZoom(f,o),d&&(o=Math.round(o/(d/100))*(d/100),o=e?Math.ceil(o/d)*d:Math.floor(o/d)*d),Math.max(n,Math.min(r,o))}getSize(){return(!this._size||this._sizeChanged)&&(this._size=new u(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()}getPixelBounds(t,e){const i=this._getTopLeftPoint(t,e);return new b(i,i.add(this.getSize()))}getPixelOrigin(){return this._checkIfLoaded(),this._pixelOrigin}getPixelWorldBounds(t){return this.options.crs.getProjectedBounds(t??this.getZoom())}getPane(t){return typeof t=="string"?this._panes[t]:t}getPanes(){return this._panes}getContainer(){return this._container}translate(t){return this.options.translate?.(t)??t}getZoomScale(t,e){const i=this.options.crs;return e??=this._zoom,i.scale(t)/i.scale(e)}getScaleZoom(t,e){const i=this.options.crs;e??=this._zoom;const o=i.zoom(t*i.scale(e));return isNaN(o)?1/0:o}project(t,e){return e??=this._zoom,this.options.crs.latLngToPoint(new g(t),e)}unproject(t,e){return e??=this._zoom,this.options.crs.pointToLatLng(new u(t),e)}layerPointToLatLng(t){const e=new u(t).add(this.getPixelOrigin());return this.unproject(e)}latLngToLayerPoint(t){return this.project(t)._subtract(this.getPixelOrigin())}wrapLatLng(t){return this.options.crs.wrapLatLng(new g(t))}wrapLatLngBounds(t){return this.options.crs.wrapLatLngBounds(new v(t))}distance(t,e){return this.options.crs.distance(new g(t),new g(e))}containerPointToLayerPoint(t){return new u(t).subtract(this._getMapPanePos())}layerPointToContainerPoint(t){return new u(t).add(this._getMapPanePos())}containerPointToLatLng(t){const e=this.containerPointToLayerPoint(t);return this.layerPointToLatLng(e)}latLngToContainerPoint(t){return this.layerPointToContainerPoint(this.latLngToLayerPoint(t))}pointerEventToContainerPoint(t){if(!this._animatingZoom)return so(t,this._container);if(!this._containerRect){const i=this._container,{x:o,y:n,boundingClientRect:r}=Lt(i);this._containerRect={x:o,y:n,left:r.left+i.clientLeft*o,top:r.top+i.clientTop*n}}const e=this._containerRect;return new u((t.clientX-e.left)/e.x,(t.clientY-e.top)/e.y)}pointerEventToLayerPoint(t){return this.containerPointToLayerPoint(this.pointerEventToContainerPoint(t))}pointerEventToLatLng(t){return this.layerPointToLatLng(this.pointerEventToLayerPoint(t))}_initContainer(t){const e=qi(t);if(e){if(e._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");this._container=e,Ji(e),_(e,"scroll",this._onScroll,this),this._containerId=w(e),e.hasAttribute("role")||e.setAttribute("role","region"),e.hasAttribute("aria-label")||e.setAttribute("aria-label",this.translate("Map"))}_initLayout(){const t=this._container;this._fadeAnimated=this.options.fadeAnimation,t.classList.add("leaflet-container","leaflet-touch"),t.classList.toggle("leaflet-retina",window.devicePixelRatio>1),t.classList.toggle("leaflet-fade-anim",!!this._fadeAnimated),["absolute","relative","fixed","sticky"].includes(getComputedStyle(t).position)||(t.style.position="relative"),this._initPanes(),this._initControlPos()}_initControlPos(){const t={},e="leaflet-",i=L("div",`${e}control-container`,this._container);for(const o of["top","bottom"])for(const n of["left","right"])t[o+n]=L("div",`${e+o} ${e}${n}`,i);this._controlCorners=t,this._controlContainer=i}_initPanes(){const t={};this._panes=t,this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),C(this._mapPane,new u(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(t.markerPane.classList.add("leaflet-zoom-hide"),t.shadowPane.classList.add("leaflet-zoom-hide"))}_resetView(t,e,i,o){const n=!this._loaded;this._loaded=!0,e=this._limitZoom(e),this.fire("viewprereset",{center:t,zoom:e}),C(this._mapPane,new u(0,0));const r=this._zoom!==e;r&&!n&&(this._instantZoomEnd=Date.now()+dn),this._moveStart(r,i,o)._move(t,e)._moveEnd(r),this.fire("viewreset"),n&&this.fire("load")}_moveStart(t,e,i){return this._moveEvent=i,t&&this._fireMove("zoomstart"),e||this._fireMove("movestart"),this}_fireMove(t,e){const i=this._moveEvent;return this.fire(t,i?{...e,originalEvent:i}:e)}_move(t,e,i,o){e??=this._zoom;const n=this._zoom!==e;return this._zoom=e,this._lastCenter=t,this._lastCenterPanePos=this._getMapPanePos(),this._pixelOrigin=this._getNewPixelOrigin(t),(n&&!o||i?.pinch||i?.flyTo)&&this._fireMove("zoom",i),o||this._fireMove("move",i),this}_moveEnd(t){const e=this._moveEvent,i=e&&{originalEvent:e};return this._moveEvent=void 0,this._pendingView||(this._targetView=null),t&&this.fire("zoomend",i),this.fire("moveend",i)}_stop(){return this._pendingView=null,this._targetView=null,cancelAnimationFrame(this._flyToFrame),cancelAnimationFrame(this._zoomAnimFrame),this._subpixelOrigin&&(this._subpixelOrigin=!1,this._move(this._lastCenter,this._zoom,{flyTo:!0})),this._panAnim?.stop(),this}_rawPanBy(t){C(this._mapPane,this._getMapPanePos().subtract(t))}_wrapWorldCopy(t=this._getMapPanePos()){if(!this._loaded||!this.options.worldCopyJump||this.options.crs.infinite)return t;const e=this.getPixelWorldBounds().getSize().x,i=t.x-e*Math.round((t.x+this.latLngToLayerPoint([0,0]).x-this.getSize().x/2)/e),o=Math.round((i-this._getMapPanePos().x)/e);return t=new u(i,t.y),o&&(C(this._mapPane,t),this.fire("worldcopyjump",{worlds:o})),t}_addLayers(t){t=t?Array.isArray(t)?t:[t]:[];for(const e of t)this.addLayer(e)}_addZoomLimit(t){(!isNaN(t.options.maxZoom)||!isNaN(t.options.minZoom))&&(this._zoomBoundLayers[w(t)]=t,this._updateZoomLevels())}_removeZoomLimit(t){const e=w(t);this._zoomBoundLayers[e]&&(delete this._zoomBoundLayers[e],this._updateZoomLevels())}_updateZoomLevels(){let t=1/0,e=-1/0;const i=this._getZoomSpan();for(const o of Object.values(this._zoomBoundLayers)){const n=o.options;n.minZoom!=null&&!Number.isNaN(n.minZoom)&&(t=Math.min(t,n.minZoom)),n.maxZoom!=null&&!Number.isNaN(n.maxZoom)&&(e=Math.max(e,n.maxZoom))}this._layersMaxZoom=e===-1/0?void 0:e,this._layersMinZoom=t===1/0?void 0:t,i!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom!==void 0&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}_getZoomSpan(){return this.getMaxZoom()-this.getMinZoom()}_panInsideMaxBounds(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)}_checkIfLoaded(){if(!this._loaded)throw new Error("Set map center and zoom first.")}_initEvents(t){this._targets={},this._targets[w(this._container)]=this,(t?x:_)(this._container,"click dblclick pointerdown pointerup pointerover pointerout pointermove contextmenu keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&(t?this._resizeObserver.disconnect():(this._resizeObserver||(this._resizeObserver=new ResizeObserver(this._onResize.bind(this))),this._resizeObserver.observe(this._container))),this.options.transform3DLimit&&(t?this.off("moveend",this._onMoveEnd):this.on("moveend",this._onMoveEnd))}_onResize(){cancelAnimationFrame(this._resizeRequest),this._resizeRequest=requestAnimationFrame(()=>{this.invalidateSize({debounceMoveend:!0})})}_onScroll(){this._container.scrollTop=0,this._container.scrollLeft=0}_onMoveEnd(){const t=this._getMapPanePos();Math.max(Math.abs(t.x),Math.abs(t.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())}_findEventTargets(t,e){let i=[],o,n=t.target,r=!1;const a=e==="pointerout"||e==="pointerover",l=t.relatedTarget,h=(e==="click"||e==="preclick")&&t.detail>0;for(;n;){if(o=this._targets[w(n)],o&&h&&this._draggableMoved(o)){r=!0;break}if(o?.listens(e,!0)&&(a&&n.contains(l)||(i.push(o),a))||n===this._container)break;n=n.parentNode}return!i.length&&!r&&!a&&this.listens(e,!0)&&(i=[this]),i}_handleDOMEvent(t){const e=t.target;if(t.type==="click"&&eo(t),!this._loaded||Yi.has(e)||t.type==="click"&&Ue(e,this._container))return;const i=t,o=i.type,n=o==="pointermove",r=this._hoveredCanvasLayer,a=o==="pointerover"||o==="pointerout"||o.startsWith("key")||this._animatingZoom||n&&this.dragging?.moving(),l=i.relatedTarget,h=o==="pointerout"&&!this._container.contains(l);let d=a?void 0:this._canvasLayerAt(i,o==="click");o==="pointerdown"?this._pressedCanvasLayer=a?void 0:d??null:o==="click"&&i.detail>0&&this._pressedCanvasLayer!==void 0&&(d!==this._pressedCanvasLayer&&(d=void 0),this._pressedCanvasLayer=void 0),d!==r&&(n&&!a||h)&&(r&&this._fireDOMEvent(i,"pointerout",[r]),this._container.classList.toggle("leaflet-interactive",!!d),this._hoveredCanvasLayer=d,d&&this._fireDOMEvent(i,"pointerover",[d])),this._fireDOMEvent(i,o,d&&[d])}_canvasLayerAt(t,e){for(let i=t.target;i!==this._container;i=i.parentNode)if(!i||i===this._controlContainer||this._targets[w(i)])return;for(const i of this._canvases){const o=i._layerAt(t,e);if(o)return o}}static _pointerEvents=["click","dblclick","pointerover","pointerout","contextmenu"];_fireDOMEvent(t,e,i){e==="click"&&this._fireDOMEvent(t,"preclick",i);let n=i&&(e==="pointerover"||e==="pointerout")?[]:this._findEventTargets(t,e);if(i&&(n=[...i.filter(h=>h.listens(e,!0)),...n]),!n.length)return;e==="contextmenu"&&t.preventDefault();const r=n[0],a={originalEvent:t};if(t.type!=="keydown"&&t.type!=="keyup"){const l=(!r._pxRadius||r._pxRadius<=10)&&r.getLatLng?.();a.containerPoint=l?this.latLngToContainerPoint(l):this.pointerEventToContainerPoint(t),a.layerPoint=this.containerPointToLayerPoint(a.containerPoint),a.latlng=l||this.layerPointToLatLng(a.layerPoint)}for(const l of n){l.fire(e,a,!0);const h=l.options.bubblingMouseEvents??l.options.bubblingPointerEvents;if(We.has(t)||h===!1&&Yt._pointerEvents.includes(e))return}}_draggableMoved(t){return t=t.dragging?.enabled()?t:this,t.dragging?.moved()||this.boxZoom.moved()}whenReady(t,e){return this._loaded?t.call(e||this,{target:this}):this.on("load",t,e),this}_getMapPanePos(){return I(this._mapPane)}_getTopLeftPoint(t,e){return(t&&e!==void 0?this._getNewPixelOrigin(t,e):this.getPixelOrigin()).subtract(this._getMapPanePos())}_getNewPixelOrigin(t,e){const i=this.getSize()._divideBy(2),o=this.project(t,e)._subtract(i)._add(this._getMapPanePos());return this._subpixelOrigin?o:o._round()}_snapLayerPoint(t){return this._subpixelOrigin?t:t._round()}_latLngToNewLayerPoint(t,e,i){const o=this._getNewPixelOrigin(i,e);return this.project(t,e)._subtract(o)}_getCenterLayerPoint(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))}_getCenterOffset(t){return this.latLngToLayerPoint(t)._round()._subtract(this._getCenterLayerPoint())}_limitCenter(t,e,i){if(!i)return t;const o=this.project(t,e),n=this.getSize().divideBy(2),r=new b(o.subtract(n),o.add(n)),a=this._getBoundsOffset(r,i,e);return Math.abs(a.x)<=1&&Math.abs(a.y)<=1?t:this.unproject(o.add(a),e)}_prefersReducedMotion(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}_limitOffset(t,e){if(!e)return t;const i=this.getPixelBounds(),o=new b(i.min.add(t),i.max.add(t));return t.add(this._getBoundsOffset(o,e))}_getBoundsOffset(t,e,i){const o=e,n=[o.getNorthWest(),o.getNorthEast(),o.getSouthEast(),o.getSouthWest()],r=new b(n.map(c=>this.project(c,i))),a=r.min.subtract(t.min),l=r.max.subtract(t.max),h=this._rebound(a.x,-l.x),d=this._rebound(a.y,-l.y);return new u(h,d)}_rebound(t,e){return t+e>0?Math.round(t-e)/2:Math.max(0,Math.ceil(t))-Math.max(0,Math.floor(e))}_limitZoom(t){const e=this.getMinZoom(),i=this.getMaxZoom(),o=this.options.zoomSnap;return o&&(t=Math.round(t/o)*o),Math.max(e,Math.min(i,t))}_onPanTransitionStep(){this._fireMove("move")}_onPanTransitionEnd(){this._mapPane.classList.remove("leaflet-pan-anim"),this._wrapWorldCopy(),this._moveEnd(!1)}_tryAnimatedPan(t,e){const i=this._getCenterOffset(t)._round();return e?.animate!==!0&&!this.getSize().contains(i)?!1:(this._panBy(i,e),!0)}_createAnimProxy(){this._proxy=L("div","leaflet-proxy leaflet-zoom-animated"),this._panes.mapPane.append(this._proxy),this.on("zoomanim",this._animateProxyZoom,this),this.on("load moveend",this._animMoveEnd,this),_(this._proxy,"transitionend",this._catchTransitionEnd,this)}_animateProxyZoom(t){const e=this._proxy.style.transform;Q(this._proxy,this.project(t.center,t.zoom),this.getZoomScale(t.zoom,1)),e===this._proxy.style.transform&&this._animatingZoom&&this._onZoomTransitionEnd()}_animMoveEnd(){const t=this.getCenter(),e=this.getZoom();Q(this._proxy,this.project(t,e),this.getZoomScale(e,1))}_catchTransitionEnd(t){this._animatingZoom&&t.propertyName.includes("transform")&&this._onZoomTransitionEnd()}_nothingToAnimate(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length}_targetZoom(){return this._targetView?.zoom??this._zoom}_zoomInputBlocked(){return this._animatingZoom||Date.now()<this._instantZoomEnd}_tryAnimatedZoom(t,e,i){if(this._animatingZoom)return!0;i??={};const o=this.options.zoomAnimationThreshold,n=this._prefersReducedMotion()&&i.animate!==!0?Math.min(o,1):o;if(!this._zoomAnimated||i.animate===!1||this._nothingToAnimate()||Math.abs(e-this._zoom)>n)return!1;const r=this.getZoomScale(e),a=this._getCenterOffset(t)._divideBy(1-1/r);return i.animate!==!0&&!this.getSize().contains(a)?!1:(this._zoomAnimFrame=requestAnimationFrame(()=>{this._zoomAnimFrame=0,this._moveStart(!0,i.noMoveStart,i.originalEvent)._animateZoom(t,e)}),!0)}_animateZoom(t,e,i){this._mapPane.parentNode&&(this._animatingZoom=!0,this._animateToCenter=t,this._animateToZoom=e,this._mapPane.classList.add("leaflet-zoom-anim"),this.fire("zoomanim",{center:t,zoom:e,noUpdate:i}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),clearTimeout(this._transitionEndTimer),this._transitionEndTimer=setTimeout(this._onZoomTransitionEnd.bind(this),1e3))}_onZoomTransitionEnd(){if(!this._animatingZoom)return;clearTimeout(this._transitionEndTimer),this._containerRect=null,this._mapPane.classList.remove("leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this.getCenter(),this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this._fireMove("zoom"),delete this._tempFireZoomEvent,this._fireMove("move"),this._moveEnd(!0);const t=this._pendingView;t&&(this._pendingView=null,this.setView(t.center,t.zoom,t.options))}}const ai="2.0.0-beta.5";class pn{get leaflet(){throw Error("'MapObject' has not implemented 'leaflet'")}delete(){throw Error("'MapObject' has not implemented 'delete'")}}class un extends pn{marker;constructor(t,e){super(),this.marker=new j([t,e])}get lat(){return this.marker.getLatLng().lat}get lng(){return this.marker.getLatLng().lng}get leaflet(){return this.marker}setPosition(t,e){return this.marker.setLatLng([t,e]),this}}class ze{constructor(t){this._radius=t,this._sqRadius=t*t,this._cellSize=2*t,this._rows=new Map}addObject(t,e){const i=this._getCoord(e.x),o=this._getCoord(e.y);let n=this._rows.get(o);n||(n=new Map,this._rows.set(o,n));let r=n.get(i);r||(r=[],n.set(i,r)),r.push(t,e.x,e.y)}removeObject(t,e){const i=this._getCoord(e.x),o=this._getCoord(e.y),n=this._rows.get(o),r=n?.get(i);if(!n||!r)return!1;for(let a=0;a<r.length;a+=3)if(r[a]===t){if(r.length===3)n.delete(i),n.size===0&&this._rows.delete(o);else{for(let l=a+3;l<r.length;l++)r[l-3]=r[l];r.length-=3}return!0}return!1}getNearObject(t){const e=t.x,i=t.y,o=this._getCoord(e-this._radius),n=this._getCoord(i-this._radius);let r=this._sqRadius,a=null;for(let l=0;l<2;l++){const h=this._rows.get(n+l);if(h)for(let d=0;d<2;d++){const c=h.get(o+d);if(c)for(let p=0;p<c.length;p+=3){const f=c[p+1]-e,m=c[p+2]-i,y=f*f+m*m;(y<r||y<=r&&a===null)&&(r=y,a=c[p])}}}return a}_getCoord(t){const e=Math.floor(t/this._cellSize);return isFinite(e)?e:t}}const fn={getDistant(s,t){const e=t[1].lat-t[0].lat;return(t[0].lng-t[1].lng)*(s.lat-t[0].lat)+e*(s.lng-t[0].lng)},findMostDistantPointFromBaseLine(s,t){const e=[];let i=0,o=null,n,r,a;for(n=t.length-1;n>=0;n--){if(r=t[n],a=this.getDistant(r,s),a>0)e.push(r);else continue;a>i&&(i=a,o=r)}return{maxPoint:o,newPoints:e}},buildConvexHull(s,t){const e=this.findMostDistantPointFromBaseLine(s,t);return e.maxPoint?[...this.buildConvexHull([s[0],e.maxPoint],e.newPoints),...this.buildConvexHull([e.maxPoint,s[1]],e.newPoints)]:[s[0]]},getConvexHull(s){if(s.length===0)return[];let t=-1/0,e=1/0,i=-1/0,o=1/0,n=s[0],r=s[0],a=s[0],l=s[0],h,d,c;for(c=s.length-1;c>=0;c--){const p=s[c];p.lat>t&&(n=p,t=p.lat),p.lat<e&&(r=p,e=p.lat),p.lng>i&&(a=p,i=p.lng),p.lng<o&&(l=p,o=p.lng)}return e!==t?(d=r,h=n):(d=l,h=a),[...this.buildConvexHull([d,h],s),...this.buildConvexHull([h,d],s)]}},mn=ai.startsWith("1."),k=new WeakMap,gn=.5;function _n(s){const t=s?.getElement();return t instanceof SVGGeometryElement?t:null}const q="leaflet.markercluster",Jt=250,li="cubic-bezier(0,0,0.25,1)";let Me;function hi(){return Me??=window.matchMedia("(prefers-reduced-motion: reduce)"),Me.matches}function di(s){const t=s._shadow;return[s.getElement(),t].filter(e=>e!=null)}function R(s){return(s instanceof j||s instanceof Gt)&&!!s.getElement()}function _t(s){return s instanceof j?s.options.opacity??1:1}function Ee(s){return s?Array.isArray(s)?new u(s[0],s[1]):new u(s.x,s.y):new u(0,0)}function Oe(s){return`${s.x}px ${s.y}px`}function O(s,t,e,i,o,n=!1){const r=new u(0,0);for(const a of di(s))(t||e)&&!hi()&&a.animate({translate:[Oe(t??r),Oe(e??r)]},n?{duration:Jt,easing:li,id:q}:{duration:o,easing:"ease-out",id:q}),i!==void 0&&a.animate([{opacity:i,offset:0}],{duration:o,easing:"ease-in",id:q})}function ci(s,t=!1){for(const e of s)for(const i of e.getAnimations({subtree:t}))i.id===q&&i.cancel()}function wt(s){R(s)&&ci(di(s))}function It(s,t,e,i=!1){const o=s.options.opacity;t||s.setStyle({opacity:0});const n=_n(s);if(n){if(!hi()){const r=`${n.getTotalLength()+.1}`,a={strokeDasharray:r,strokeDashoffset:r},l={strokeDasharray:r,strokeDashoffset:"0"};n.animate(t?[a,l]:[l,a],i?{duration:Jt,easing:li,id:q}:{duration:e,easing:"ease-out",id:q})}n.animate([{strokeOpacity:t?0:o,offset:0}],{duration:e,easing:"ease-in",id:q})}}function mt(s,t,e){return t.subtract(s.latLngToLayerPoint(e.getLatLng()).round())}class T extends j{constructor(t,e,i,o){super(i?i.getLatLng():new g(0,0),{pane:t.options.clusterPane}),this._gridPoint=void 0,this.options.icon=this,this._group=t,this._zoom=e,this._markers=[],this._childClusters=[],this._childCount=0,this._iconNeedsUpdate=!0,this._boundsNeedUpdate=!0,this._fading=!1,this._bounds=new v,this._parent=void 0,this._iconObj=void 0,i&&this._addChild(i),o&&this._addChild(o)}getAllChildMarkers(t,e){return this._getChildren(t||[],e)}_getChildren(t=[],e=!1){for(let o=this._childClusters.length-1;o>=0;o--)this._childClusters[o]._getChildren(t,e);const i=this._group._dragging;for(let o=this._markers.length-1;o>=0;o--)e&&i.has(this._markers[o])||t.push(this._markers[o]);return t}getChildCount(){return this._childCount}zoomToBounds(t){let e=this._childClusters.slice(),i=this._zoom+1;const o=this._group._map,n=t??{},r=Ee(n.paddingTopLeft||n.padding).add(Ee(n.paddingBottomRight||n.padding)),a=o.getBoundsZoom(this._bounds,!1,r),l=o.getZoom();for(;e.length>0&&a>i;)i++,e=e.flatMap(h=>h._childClusters);a>i?o.setView(this.getLatLng(),i):a<=l?o.setView(this.getLatLng(),l+1):o.fitBounds(this._bounds,t)}getBounds(){const t=new v;return t.extend(this._bounds),t}getConvexHull(){return fn.getConvexHull(this._getChildren().map(t=>t.getLatLng()))}_updateIcon(){this._iconNeedsUpdate=!0,this.getElement()&&this.setIcon(this.options.icon)}createIcon(){return(this._iconNeedsUpdate||!this._iconObj)&&(this._iconObj=this._group.options.iconCreateFunction(this),this._iconNeedsUpdate=!1),this._iconObj.createIcon()}createShadow(){return this._iconObj.createShadow()}_getPopupAnchor(){return this._withIconObj(()=>super._getPopupAnchor())}_getTooltipAnchor(t){return this._withIconObj(()=>super._getTooltipAnchor(t))}_withIconObj(t){const e=this.options,i=e.icon;this._iconObj??=this._group.options.iconCreateFunction(this),e.icon=this._iconObj;try{return t()}finally{e.icon=i}}_initIcon(){super._initIcon();const t=this._group,e=this._icon;e.setAttribute("aria-label",t.options.clusterLabel(this)),t._spiderfiesOnClick(this)?e.setAttribute("aria-expanded",`${t._spiderfied===this}`):e.removeAttribute("aria-expanded"),t.options.showCoverageOnHover&&_(e,{focus:this._showCoverage,blur:this._hideCoverage},this)}_removeIcon(){this._icon?.contains(document.activeElement)&&this._map?.getContainer().focus({preventScroll:!0}),super._removeIcon()}_showCoverage(){this._group._showCoverage({layer:this})}_hideCoverage(){this._group._hideCoverage()}_setExpanded(t){const e=this._icon;if(!e)return;e.setAttribute("aria-expanded",`${t}`);const i=document.activeElement;!t&&i&&this._getChildren().some(o=>o.getElement?.()?.contains(i))&&e.focus({preventScroll:!0})}_addChild(t){let e=1;t instanceof T?(this._childClusters.push(t),t._parent=this,e=t._childCount):this._markers.push(t);let i=this;for(;i;)i._childCount+=e,i._iconNeedsUpdate=!0,i._boundsNeedUpdate=!0,i=i._parent}_recalculateBounds(){const t=this._markers,e=this._childClusters,i=this._childCount;let o=0,n=0;if(this._bounds=new v,i!==0){for(let r=0;r<t.length;r++){const a=t[r].getLatLng();this._bounds.extend(a),o+=a.lat,n+=a.lng}for(let r=0;r<e.length;r++){const a=e[r];a._boundsNeedUpdate&&a._recalculateBounds(),this._bounds.extend(a._bounds);const l=a._wLatLng,h=a._childCount;o+=l.lat*h,n+=l.lng*h}this._wLatLng=new g(o/i,n/i),this._latlng=this._wLatLng,this._boundsNeedUpdate=!1}}_addToMap(){this._group._featureGroup.addLayer(this)}_recursivelyAnimateChildrenIn(t,e,i){const o=this._group._map,n=r=>{if(R(r)){const a=_t(r);r.clusterHide(),O(r,null,mt(o,e,r),a,this._group.options.animationDuration)}};this._recursively(t,this._group._minZoom,i-1,r=>{for(let a=r._markers.length-1;a>=0;a--)n(r._markers[a])},r=>{for(let a=r._childClusters.length-1;a>=0;a--)n(r._childClusters[a])})}_recursivelyAnimateChildrenInAndAddSelfToMap(t,e,i,o,n){this._recursively(t,n,i,r=>{r._recursivelyAnimateChildrenIn(t,r._group._map.latLngToLayerPoint(r.getLatLng()).round(),o),r._addToMap(),r._isSingleParent()&&o-1===n?r._recursivelyRemoveChildrenFromMap(e,i,o):O(r,null,null,0,r._group.options.animationDuration)})}_recursivelyAddChildrenToMap(t,e,i){const o=this._group,n=t&&o._map.latLngToLayerPoint(t).round();this._recursively(i,o._minZoom-1,e,r=>{if(e!==r._zoom)for(let a=r._markers.length-1;a>=0;a--){const l=r._markers[a];i.contains(l.getLatLng())&&(o._featureGroup.addLayer(l),n&&R(l)&&O(l,mt(o._map,n,l),null,0,o.options.animationDuration))}},r=>{r._addToMap(),n&&O(r,mt(o._map,n,r),null,void 0,o.options.animationDuration)})}_recursivelyRemoveChildrenFromMap(t,e,i,o,n){this._recursively(t,e-1,i-1,r=>{for(let a=r._markers.length-1;a>=0;a--){const l=r._markers[a];(!o||!o.contains(l.getLatLng()))&&!(n&&r._group._keepForPopup(l))&&(r._group._featureGroup.removeLayer(l),l.clusterShow&&l.clusterShow())}},r=>{for(let a=r._childClusters.length-1;a>=0;a--){const l=r._childClusters[a];(!o||!o.contains(l.getLatLng()))&&!(n&&r._group._keepForPopup(l))&&(r._group._featureGroup.removeLayer(l),l.clusterShow&&l.clusterShow())}})}_recursively(t,e,i,o,n){const r=this._childClusters,a=this._zoom;if(e<=a&&(o&&o(this),n&&a===i&&n(this)),a<e||a<i)for(let l=r.length-1;l>=0;l--){const h=r[l];h._boundsNeedUpdate&&h._recalculateBounds(),t.intersects(h._bounds)&&h._recursively(t,e,i,o,n)}}_isSingleParent(){return this._childClusters.length>0&&this._childClusters[0]._childCount===this._childCount}spiderfy(){const t=this._group;if(t._spiderfied===this||t._inZoomAnimation)return;const e=this._getChildren([],!0),i=t._map.latLngToLayerPoint(this.getLatLng()),o=this;let n;t._unspiderfy(),t._spiderfied=this,this._setExpanded(!0),t.options.spiderfyShapePositions?n=t.options.spiderfyShapePositions(e.length,i):e.length>=o._circleSpiralSwitchover?n=o._generatePointsSpiral(e.length,i):(i.y+=10,n=o._generatePointsCircle(e.length,i)),this._animationSpiderfy(e,n);const r=this._icon;if(r){const a=e.map(l=>l.getElement?.());r.after(...a.filter(l=>l?.parentNode===r.parentNode))}}unspiderfy(){this._unspiderfy()}_unspiderfy(t=!1){if(this._fading){this._noanimationUnspiderfy();return}this._group._inZoomAnimation||(this._setExpanded(!1),this._animationUnspiderfy(t),this._group._spiderfied=null)}_generatePointsCircle(t,e){const i=this._group.options.spiderfyDistanceMultiplier*this._circleFootSeparation*(2+t),o=this._2PI/t,n=[];let r=i/this._2PI;r=Math.max(r,35),n.length=t;for(let a=0;a<t;a++){const l=this._circleStartAngle+a*o;n[a]=new u(e.x+r*Math.cos(l),e.y+r*Math.sin(l)).round()}return n}_generatePointsSpiral(t,e){const i=this._group.options.spiderfyDistanceMultiplier,o=i*this._spiralFootSeparation,n=i*this._spiralLengthFactor*this._2PI,r=[];let a=i*this._spiralLengthStart,l=0;r.length=t;for(let h=t;h>=0;h--)h<t&&(r[h]=new u(e.x+a*Math.cos(l),e.y+a*Math.sin(l)).round()),l+=o/a+h*5e-4,a+=n/l;return r}_fadeUnspiderfy(){const t=this._group,e=t.options.animationDuration;this._fading=!0,this.setOpacity(1),O(this,null,null,t.options.spiderfiedClusterOpacity,e);for(const i of this._getChildren([],!0)){const o=t._spiders.get(i);if(o){if(i.closePopup(),R(i)){const n=_t(i);i.clusterHide(),O(i,null,null,n,e)}It(o.leg,!1,e)}}}_noanimationUnspiderfy(){const t=this._group,e=t._map,i=t._featureGroup,o=t._spiders,n=this._getChildren([],!0);this._setExpanded(!1),this._fading=!1,t._ignoreMove=!0,this.setOpacity(1);for(let r=n.length-1;r>=0;r--){const a=n[r],l=o.get(a);l&&(wt(a),a.clusterShow?.()),i.removeLayer(a),l&&(o.delete(a),l.latlng&&a.setLatLng(l.latlng),a.setZIndexOffset&&a.setZIndexOffset(0),e.removeLayer(l.leg))}t.fire("unspiderfied",{cluster:this,markers:n}),t._ignoreMove=!1,t._spiderfied=null}_animationSpiderfy(t,e){const i=this._group,o=i._map,n=i._featureGroup,r=this.getLatLng(),a=o.latLngToLayerPoint(r).round(),l=i.options.animationDuration,h={...i.options.spiderLegPolylineOptions};h.opacity??=gn,i._ignoreMove=!0,i._animationStart();for(let d=0;d<t.length;d++){const c=t[d],p=o.layerPointToLatLng(e[d]),f=new Kt([r,p],h);o.addLayer(f),i._spiders.set(c,{leg:f,latlng:c.getLatLng()}),It(f,!0,l),c.setZIndexOffset&&c.setZIndexOffset(1e6),c.setLatLng(p),n.addLayer(c),R(c)&&O(c,mt(o,a,c),null,0,l)}this.setOpacity(i.options.spiderfiedClusterOpacity),O(this,null,null,1,l),i._ignoreMove=!1,setTimeout(()=>{i._animationEnd(),i.fire("spiderfied",{cluster:this,markers:t})},l)}_animationUnspiderfy(t){const e=this._group,i=e._map,o=e._featureGroup,n=e._spiders,r=t?Jt-50:e.options.animationDuration,a=this._getChildren([],!0),l=d=>i.latLngToLayerPoint(d).round(),h=l(this.getLatLng());e._ignoreMove=!0,e._animationStart(),this.setOpacity(1),O(this,null,null,e.options.spiderfiedClusterOpacity,r);for(let d=a.length-1;d>=0;d--){const c=a[d],p=n.get(c),f=p?.latlng;if(!p||!f)continue;c.closePopup();const m=l(f),y=t?m:l(c.getLatLng());if(c.setLatLng(f),p.latlng=null,R(c)){const z=_t(c);c.clusterHide(),O(c,y.subtract(m),h.subtract(m),z,r,t)}else o.removeLayer(c);It(p.leg,!1,r,t)}e._ignoreMove=!1,setTimeout(()=>{let d=0;for(let c=a.length-1;c>=0;c--)n.has(a[c])&&d++;for(let c=a.length-1;c>=0;c--){const p=a[c],f=n.get(p);f&&(p.clusterShow&&p.clusterShow(),wt(p),p.setZIndexOffset&&p.setZIndexOffset(0),d>1&&o.removeLayer(p),i.removeLayer(f.leg),n.delete(p))}e._animationEnd(),e.fire("unspiderfied",{cluster:this,markers:a})},r)}}mn&&(T.prototype.options=Object.create(j.prototype.options));T.mergeOptions(xt.defaultOptions??xt.prototype.options);Object.assign(T.prototype,{_2PI:Math.PI*2,_circleFootSeparation:25,_circleStartAngle:0,_spiralFootSeparation:28,_spiralLengthStart:11,_spiralLengthFactor:5,_circleSpiralSwitchover:9});class vn extends T{_animationSpiderfy(t,e){const i=this._group,o=i._map,n=i._featureGroup,r=this._group.options.spiderLegPolylineOptions;i._ignoreMove=!0;for(let a=0;a<t.length;a++){const l=o.layerPointToLatLng(e[a]),h=t[a],d=new Kt([this.getLatLng(),l],r);o.addLayer(d),i._spiders.set(h,{leg:d,latlng:h.getLatLng()}),h.setLatLng(l),h.setZIndexOffset&&h.setZIndexOffset(1e6),n.addLayer(h)}this.setOpacity(i.options.spiderfiedClusterOpacity),i._ignoreMove=!1,i.fire("spiderfied",{cluster:this,markers:t})}_animationUnspiderfy(){this._noanimationUnspiderfy()}_fadeUnspiderfy(){this._noanimationUnspiderfy()}}j.include({clusterHide(){const s=this.options.opacity;return this.setOpacity(0),this.options.opacity=s,this},clusterShow(){return this.setOpacity(this.options.opacity)},refreshIconOptions(s,t){const e=this.options.icon;return P(e,s),this.setIcon(e),t&&k.get(this)?._group.refreshClusters(this),this}});Gt.include({clusterHide(){return this._path&&(this._path.style.opacity="0"),this},clusterShow(){return this._path&&(this._path.style.opacity=""),this}});const dt=ai.startsWith("1."),Se=dt?"clusterclick clusterkeypress":"clusterclick",bn=dt?{}:{pointerover:"mouseover",pointerout:"mouseout"};function Ze(s){return`cluster${bn[s]??s}`}function st(s){return!!s.getLatLng}function vt(s){const t=[];for(const e of s)e instanceof W?t.push(...vt(e.getLayers())):t.push(e);return t}const yn=new v(new g(-1/0,-1/0),new g(1/0,1/0));function Ae(s,t){const e=this._getExpandedVisibleBounds(),i=o=>{this._featureGroup.removeLayer(o),o.clusterShow?.()};this._topClusterLevel._recursively(this._currentShownBounds,this._minZoom-1,s-1,o=>{for(const n of o._markers)(o._zoom>=t||!e.contains(n.getLatLng()))&&i(n)},o=>o._childClusters.forEach(i)),this._topClusterLevel._recursivelyAddChildrenToMap(null,t,e),this.fire("animationend")}const xn={_animationStart(){},_animationZoomIn:Ae,_animationZoomOut:Ae,_animationAddLayer(s,t){this._animationAddLayerNonAnimated(s,t)}};class K extends B{static initHooks=!0;constructor(t){super(dt?t:void 0),dt||(this._initGroup(t),this.callInitHooks())}_initGroup(t){P(this,t),this.options.iconCreateFunction||(this.options.iconCreateFunction=this._defaultIconCreateFunction),this._featureGroup=new B,this._featureGroup.addEventParent(this),this._nonPointGroup=new B,this._nonPointGroup.addEventParent(this),this._inZoomAnimation=0,this._ignoreMove=!1,this._needsClustering=new Set,this._queue=[],this._queueTimeout=null,this._spiderfied=null,this._spiders=new Map,this._shownPolygon=null,this._dragging=new Set,this._moving=null,this._keptForPopup=new Set,this._generation=0;const e=this.options.animate;e||Object.assign(this,xn),this._markerCluster=e?T:vn}addLayer(t){if(t instanceof W)return this.addLayers([t]);const e=t;if(!st(e))return this._nonPointGroup.addLayer(e),this.fire("layeradd",{layer:e}),this;if(this.hasLayer(e))return this;if(k.get(e)?._group.removeLayer(e),!this._map)return this._needsClustering.add(e),this.fire("layeradd",{layer:e}),this;let i=this._addLayer(e);this._unspiderfyIfIn(i),this.fire("layeradd",{layer:e}),this._topClusterLevel._recalculateBounds(),this._refreshClustersIcons();const o=this._zoom;let n=e;for(;i&&i._zoom>=o;)n=i,i=i._parent;const r=this._currentShownBounds.contains(n.getLatLng());return e===this._moving&&!(r&&n===e)&&this._featureGroup.removeLayer(e),r&&(this.options.animateAddingMarkers?this._animationAddLayer(e,n):this._animationAddLayerNonAnimated(e,n)),this}removeLayer(t){if(typeof t=="number"){const o=this.getLayer(t);return o?this.removeLayer(o):this}if(t instanceof W)return this.removeLayers([t]);const e=t;if(!st(e))return this._nonPointGroup.removeLayer(e),this.fire("layerremove",{layer:e}),this;if(this._unbindChild(e),this._needsClustering.delete(e))return this.fire("layerremove",{layer:e}),this;const i=k.get(e);return i?._group!==this?this:(this._unspiderfyLayer(e),this._removeLayer(e,!0,void 0,i),this.fire("layerremove",{layer:e}),this._topClusterLevel._recalculateBounds(),this._refreshClustersIcons(),this._featureGroup.hasLayer(e)&&(e===this._moving?wt(e):this._featureGroup.removeLayer(e),e.clusterShow&&e.clusterShow()),this)}addLayers(t,e){if(!Array.isArray(t))return this.addLayer(t);const i=vt(t),o=i.length,n=this._nonPointGroup;if(!this._map){const y=!e&&this.listens("layeradd");for(const z of i){if(!st(z))n.addLayer(z);else if(!this.hasLayer(z))k.get(z)?._group.removeLayer(z),this._needsClustering.add(z);else continue;y&&this.fire("layeradd",{layer:z})}return this}const r=this._featureGroup,a=this._needsClustering,l=this._generation,{chunkedLoading:h,chunkInterval:d,chunkProgress:c}=this.options,p=performance.now();let f=0;const m=()=>{if(l!==this._generation)return;if(!this._map){this.addLayers(i.slice(f));return}const y=performance.now(),z=f,ct=!e&&this.listens("layeradd"),pt=new Set;for(;f<o&&!(h&&f>z&&f%200===0&&performance.now()-y>d);f++){const E=i[f];if(!st(E)){n.addLayer(E),ct&&this.fire("layeradd",{layer:E});continue}const nt=k.get(E);if(nt){if(nt._group===this)continue;nt._group.removeLayer(E)}else if(a.has(E))continue;const X=this._addLayer(E,pt);if(this._unspiderfyIfIn(X),ct&&this.fire("layeradd",{layer:E}),X.getChildCount()===2){const M=X.getAllChildMarkers(),H=M[0]===E?M[1]:M[0];H._map&&r.removeLayer(H)}}this._removeFromTop(pt),c&&c(f,o,performance.now()-p),f===o?(this._topClusterLevel._recalculateBounds(),this._refreshClustersIcons(),this._topClusterLevel._recursivelyAddChildrenToMap(null,this._zoom,this._currentShownBounds)):setTimeout(m,this.options.chunkDelay)};return m(),this}removeLayers(t){if(!Array.isArray(t))return this.removeLayer(t);const e=vt(t),i=this._featureGroup,o=this._nonPointGroup;for(const a of e)this._unbindChild(a);for(const a of e)this._unspiderfyLayer(a);const n=this.listens("layerremove"),r=new Set;for(const a of e){const l=k.get(a);this._needsClustering.delete(a)?n&&this.fire("layerremove",{layer:a}):l?l._group===this&&(this._removeLayer(a,!0,r,l),n&&this.fire("layerremove",{layer:a}),i.hasLayer(a)&&(i.removeLayer(a),a.clusterShow&&a.clusterShow())):(o.removeLayer(a),n&&this.fire("layerremove",{layer:a}))}return this._topClusterLevel?(this._removeFromTop(r),this._topClusterLevel._recalculateBounds(),this._refreshClustersIcons(),this._map&&this._topClusterLevel._recursivelyAddChildrenToMap(null,this._zoom,this._currentShownBounds),this):this}clearLayers(){if(this._generation++,this._noanimationUnspiderfy(),this._featureGroup.clearLayers(),this._nonPointGroup.clearLayers(),this.eachLayer(t=>{const e=t;this._unbindChild(e),k.delete(e)}),this._needsClustering.clear(),this._map)this._generateInitialClusters();else{const t=this;delete t._gridClusters,delete t._gridUnclustered,delete t._points,delete t._topClusterLevel}return this}getBounds(){const t=new v;this._topClusterLevel&&t.extend(this._topClusterLevel._bounds);for(const e of this._needsClustering)t.extend(e.getLatLng());return t.extend(this._nonPointGroup.getBounds()),t}eachLayer(t,e){const i=[...this._needsClustering];this._topClusterLevel&&this._topClusterLevel._getChildren(i);for(let o=i.length-1;o>=0;o--)t.call(e,i[o]);return this._nonPointGroup.eachLayer(t,e),this}getLayers(){const t=[];return this.eachLayer(e=>{t.push(e)}),t}getLayer(t){let e;return t=Number(t),this.eachLayer(i=>{w(i)===t&&(e=i)}),e}hasLayer(t){if(typeof t=="number")return!!this.getLayer(t);if(t instanceof W){const e=vt([t]);return e.length>0&&e.every(i=>this.hasLayer(i))}return t?st(t)?this._needsClustering.has(t)||k.get(t)?._group===this:this._nonPointGroup.hasLayer(t):!1}zoomToShowLayer(t,e){const i=this._map;if(!i||!this.hasLayer(t))return;const o=t,n=typeof e=="function"?e:()=>{},r=k.get(o);let a=!1;const l=()=>{const h=this._map!==i||!this.hasLayer(t);if(h||(i.hasLayer(o)||r&&i.hasLayer(r))&&!this._inZoomAnimation){if(i.off("moveend",l,this),this.off("animationend",l,this),h)return;i.hasLayer(o)?n():r&&(this.once("spiderfied",n,this),r.spiderfy())}else r&&!a&&!this._inZoomAnimation&&(a=!0,i.setView(o.getLatLng(),r._zoom+1))};i.hasLayer(o)&&i.getBounds().contains(o.getLatLng())?n():!r||r._zoom<Math.round(this._map.getZoom())?(this._map.on("moveend",l,this),this._map.panTo(o.getLatLng())):(this._map.on("moveend",l,this),this.on("animationend",l,this),r.zoomToBounds())}onAdd(t){if(this._map=t,!isFinite(this._map.getMaxZoom()))throw new Error("Map has no maxZoom specified");if(this._featureGroup.addTo(t),this._nonPointGroup.addTo(t),!this._gridClusters)this._generateInitialClusters();else if(this._zoomRangeChanged()){const i=this._topClusterLevel._getChildren();for(const o of i)k.delete(o),this._needsClustering.add(o);this._generateInitialClusters()}this._maxLat=t.options.crs.projection.MAX_LATITUDE,this._zoom=Math.round(this._map.getZoom()),this._currentShownBounds=this._getExpandedVisibleBounds(),this._map.on("zoomstart",this._stopAnimations,this),this._map.on("zoomend",this._zoomEnd,this),this._map.on("moveend",this._moveEnd,this),this._map.on("zoomlevelschange",this._zoomLevelsChange,this),this._featureGroup.on("popupclose",this._popupClose,this),this._spiderfierOnAdd(),this._bindEvents();const e=[...this._needsClustering];this._needsClustering.clear(),this.addLayers(e,!0)}onRemove(t){t.off("zoomstart",this._stopAnimations,this),t.off("zoomend",this._zoomEnd,this),t.off("moveend",this._moveEnd,this),t.off("zoomlevelschange",this._zoomLevelsChange,this),this._featureGroup.off("popupclose",this._popupClose,this),this._keptForPopup.clear();for(const e of this._dragging)e.off("dragend",this._childMarkerDragEnd,this);this._dragging.clear(),this._unbindEvents(),t.getPane("mapPane").classList.remove("leaflet-cluster-anim"),this._spiderfierOnRemove(),delete this._maxLat,this._hideCoverage(),this._featureGroup.remove(),this._nonPointGroup.remove(),this._featureGroup.clearLayers(),this._map=null}getVisibleParent(t){if(this._featureGroup.hasLayer(t))return t;let e=k.get(t);for(;e&&!this._featureGroup.hasLayer(e);)e=e._parent;return e||null}getParent(t){const e=t instanceof T?t._parent:k.get(t);return e?._group===this&&e!==this._topClusterLevel?e:null}_removeFromTop(t){if(t.size){const e=this._topClusterLevel;e._markers=e._markers.filter(i=>!t.has(i)),e._childClusters=e._childClusters.filter(i=>!t.has(i))}}_arraySplice(t,e){for(let i=t.length-1;i>=0;i--)if(t[i]===e)return t.splice(i,1),!0;return!1}_removeFromGridUnclustered(t,e){const i=this._gridUnclustered,o=this._points.get(t);for(;e>=this._minZoom&&i[e].removeObject(t,o);e--);}_unbindChild(t){t.off("move",this._childMarkerMoved,this),this._dragging.delete(t)&&(t.off("dragend",this._childMarkerDragEnd,this),t!==this._moving&&this._featureGroup.removeLayer(t))}_childMarkerMoved(t){const e=t.target;if(!this._dragging.has(e)){if(t.originalEvent)this._startDrag(e);else if(!this._ignoreMove){const i=e.isPopupOpen();this._moveChild(e),i&&e.openPopup()}}}_moveChild(t){const e=this._spiders.get(t);e&&(e.latlng=null);const i=this._moving;this._moving=t,this.removeLayer(t),this.addLayer(t),this._moving=i}_startDrag(t){const e=this._spiders.get(t);this._dragging.add(t),t.on("dragend",this._childMarkerDragEnd,this),e&&(this._spiders.delete(t),this._map.removeLayer(e.leg),t.setZIndexOffset?.(0),this._unspiderfy()),this._removeLayer(t,!0),this._needsClustering.add(t),this._topClusterLevel._recalculateBounds(),this._refreshClustersIcons()}_childMarkerDragEnd(t){this._moveChild(t.target)}_removeLayer(t,e,i,o=k.get(t)){const n=this._gridClusters,r=this._gridUnclustered,a=this._points,l=this._featureGroup,h=this._minZoom;for(e&&(this._removeFromGridUnclustered(t,this._maxZoom),a.delete(t)),i&&o===this._topClusterLevel?i.add(t):this._arraySplice(o._markers,t);o&&(o._childCount--,o._boundsNeedUpdate=!0,!(o._zoom<h));){if(e&&o._childCount<=1){const d=o._markers[0]===t?o._markers[1]:o._markers[0],c=o._parent;n[o._zoom].removeObject(o,o._gridPoint),r[o._zoom].addObject(d,a.get(d)),i&&c===this._topClusterLevel?i.add(o):this._arraySplice(c._childClusters,o),c._markers.push(d),k.set(d,c),o.getElement()&&(l.removeLayer(o),i||l.addLayer(d))}else o._iconNeedsUpdate=!0;o=o._parent}k.delete(t)}fire(t,e,i){if(e&&e.layer instanceof T){const o=e.originalEvent?.relatedTarget;if(o instanceof Node&&e.layer.getElement()?.contains(o))return this;t=Ze(t)}return super.fire(t,e,i)}listens(t,...e){return super.listens(t,...e)||super.listens(Ze(t),...e)}_defaultIconCreateFunction(t){const e=t.getChildCount();let i=" marker-cluster-";return e<10?i+="small":e<100?i+="medium":i+="large",new qo({html:`<div><span>${e}</span></div>`,className:`marker-cluster${i}`,iconSize:new u(40,40)})}_bindEvents(){const t=this._map,e=this.options.spiderfyOnMaxZoom,i=this.options.showCoverageOnHover,o=this.options.zoomToBoundsOnClick,n=this.options.spiderfyOnEveryZoom;(e||o||n)&&this.on(Se,this._zoomOrSpiderfy,this),i&&(this.on("clustermouseover",this._showCoverage,this),this.on("clustermouseout",this._hideCoverage,this),t.on("zoomend",this._hideCoverage,this))}_zoomOrSpiderfy(t){const e=t.layer,i=t.originalEvent;if(!(t.type==="clusterkeypress"&&i&&i.key!=="Enter"||i?.defaultPrevented)){if(this._spiderfied===e){e.unspiderfy();return}this.options.zoomToBoundsOnClick&&!(this.options.spiderfyOnMaxZoom&&this._neverSplits(e))&&e.zoomToBounds(),this._spiderfiesOnClick(e)&&e.spiderfy()}}_neverSplits(t){let e=t;for(;e._childClusters.length===1;)e=e._childClusters[0];return e._zoom===this._maxZoom&&e._childCount===t._childCount}_spiderfiesOnClick(t){return this.options.spiderfyOnEveryZoom||this.options.spiderfyOnMaxZoom&&this._neverSplits(t)}_showCoverage(t){const e=this._map,i=t.layer;if(!this._inZoomAnimation&&(this._shownPolygon&&e.removeLayer(this._shownPolygon),i!==this._spiderfied)){const o=this.options.polygonOptions;this._shownPolygon=new Vo(i.getConvexHull(),typeof o=="function"?o(i):o),e.addLayer(this._shownPolygon)}}_hideCoverage(){this._shownPolygon&&(this._map.removeLayer(this._shownPolygon),this._shownPolygon=null)}_unbindEvents(){this.off(Se,this._zoomOrSpiderfy,this),this.off("clustermouseover",this._showCoverage,this),this.off("clustermouseout",this._hideCoverage,this),this._map.off("zoomend",this._hideCoverage,this)}_stopAnimations(){ci([this._map.getContainer()],!0)}_zoomEnd(){this._map&&(this._unspiderfyZoomOff(),this._noanimationUnspiderfy(),this._mergeSplitClusters(),this._zoom=Math.round(this._map.getZoom()),this._currentShownBounds=this._getExpandedVisibleBounds())}_moveEnd(){this._updateShownLayers(this._zoom)}_updateShownLayers(t){if(this._inZoomAnimation)return;const e=this._getExpandedVisibleBounds();this._topClusterLevel._recursivelyRemoveChildrenFromMap(this._currentShownBounds,this._minZoom,this._zoom,e,!0),this._topClusterLevel._recursivelyAddChildrenToMap(null,t,e),this._currentShownBounds=e}_keepForPopup(t){const e=t.isPopupOpen()?t.getPopup():this.isPopupOpen()?this.getPopup():null;return e&&e._source===t?(this._keptForPopup.add(t),!0):!1}_popupClose(t){const e=t.sourceTarget;this._keptForPopup.has(e)&&this._removeKeptForPopup(e)}_removeKeptForPopup(t){this._keptForPopup.delete(t),this._featureGroup.hasLayer(t)&&!this._currentShownBounds.contains(t.getLatLng())&&this._featureGroup.removeLayer(t)}_zoomRange(){const t=this._map,{disableClusteringAtZoom:e}=this.options;return[Math.floor(t.getMinZoom()),e!==null?e-1:Math.ceil(t.getMaxZoom())]}_zoomRangeChanged(){const[t,e]=this._zoomRange();return t!==this._minZoom||e!==this._maxZoom}_zoomLevelsChange(){const[t,e]=this._zoomRange();if(isFinite(t)&&isFinite(e)&&this._zoomRangeChanged()){const i=this._map;this._processQueue(),this.onRemove(i),this.onAdd(i)}}_generateInitialClusters(){const t=this._map.options.crs,[e,i]=this._zoomRange(),o=this.options.maxClusterRadius,n=typeof o=="function"?o:()=>o;if(!isFinite(e))throw new Error("Map has no minZoom specified");this._minZoom=e,this._maxZoom=i,this._crs=t,this._gridClusters={},this._gridUnclustered={},this._points=new Map;for(let r=i;r>=e;r--){const a=n(r)*t.scale(i)/t.scale(r);this._gridClusters[r]=new ze(a),this._gridUnclustered[r]=new ze(a)}this._topClusterLevel=new this._markerCluster(this,e-1)}_addLayer(t,e){const i=this._gridClusters,o=this._gridUnclustered,n=this._points,r=this._minZoom,a=this._crs.latLngToPoint(t.getLatLng(),this._maxZoom);this.options.singleMarkerMode&&this._overrideMarkerIcon(t),t.on("move",this._childMarkerMoved,this),n.set(t,a);for(let l=this._maxZoom;l>=r;l--){const h=i[l].getNearObject(a);if(h)return h._addChild(t),k.set(t,h),h;const d=o[l].getNearObject(a);if(d){const c=k.get(d);this._removeLayer(d,!1,e,c);const p=new this._markerCluster(this,l,d,t),f=n.get(d);p._gridPoint=f,i[l].addObject(p,f),k.set(d,p),k.set(t,p);let m=p;for(let y=l-1;y>c._zoom;y--)m=new this._markerCluster(this,y,m),m._gridPoint=f,i[y].addObject(m,f);return c._addChild(m),this._removeFromGridUnclustered(d,l),p}o[l].addObject(t,a)}return this._topClusterLevel._addChild(t),k.set(t,this._topClusterLevel),this._topClusterLevel}_refreshClustersIcons(){this._featureGroup.eachLayer(t=>{t instanceof T&&t._iconNeedsUpdate&&t._updateIcon()})}_enqueue(t){this._queue.push(t),this._queueTimeout||(this._queueTimeout=setTimeout(()=>this._processQueue(),this.options.animationDuration))}_processQueue(){for(const t of this._queue)t();this._queue.length=0,this._queueTimeout!==null&&clearTimeout(this._queueTimeout),this._queueTimeout=null}_mergeSplitClusters(){const t=Math.round(this._map.getZoom());this._processQueue();for(const e of[...this._keptForPopup])(this._zoom>=t||e instanceof T)&&this._removeKeptForPopup(e);this._zoom<t&&this._currentShownBounds.intersects(this._getExpandedVisibleBounds())?(this._animationStart(),this._topClusterLevel._recursivelyRemoveChildrenFromMap(this._currentShownBounds,this._minZoom,this._zoom,this._getExpandedVisibleBounds()),this._animationZoomIn(this._zoom,t)):this._zoom>t?(this._animationStart(),this._animationZoomOut(this._zoom,t)):this._updateShownLayers(t)}_getExpandedVisibleBounds(){if(this.options.removeOutsideVisibleBounds){if(matchMedia("(pointer: coarse)").matches)return this._checkBoundsMaxLat(this._map.getBounds())}else return yn;return this._checkBoundsMaxLat(this._map.getBounds().pad(1))}_checkBoundsMaxLat(t){const e=this._maxLat;if(e===void 0)return t;const i=t.getNorth()>=e?1/0:t.getNorth(),o=t.getSouth()<=-e?-1/0:t.getSouth();return new v([o,t.getWest()],[i,t.getEast()])}_animationAddLayerNonAnimated(t,e){if(!(e instanceof T))this._featureGroup.addLayer(t);else if(e._childCount===2){e._addToMap();const i=e._getChildren();this._featureGroup.removeLayer(i[0]),this._featureGroup.removeLayer(i[1])}else e._updateIcon()}_overrideMarkerIcon(t){const e=t,i={getChildCount(){return 1},getAllChildMarkers(){return[t]}};return e.options.icon=this.options.iconCreateFunction(i),e.options.icon}refreshClusters(t){let e;t?t instanceof K?e=t._topClusterLevel.getAllChildMarkers():t instanceof W?e=t.getLayers():t instanceof T?e=t.getAllChildMarkers():t instanceof ot?e=[t]:e=t:e=this._topClusterLevel.getAllChildMarkers();const i=e;return this._flagParentsIconsNeedUpdate(i),this._refreshClustersIcons(),this.options.singleMarkerMode&&this._refreshSingleMarkerModeMarkers(i),this}_flagParentsIconsNeedUpdate(t){let e,i;for(e in t)for(i=k.get(t[e]);i;)i._iconNeedsUpdate=!0,i=i._parent}_refreshSingleMarkerModeMarkers(t){let e,i;for(e in t)i=t[e],this.hasLayer(i)&&i.setIcon(this._overrideMarkerIcon(i))}unspiderfy(){this._unspiderfy()}_spiderfierOnAdd(){this._map.on("click",this.unspiderfy,this),_(this._map.getContainer(),"keydown",this._onKeyDown,this),this._map.options.zoomAnimation&&this._map.on("zoomstart",this._unspiderfyZoomStart,this)}_spiderfierOnRemove(){this._map.off("click",this.unspiderfy,this),x(this._map.getContainer(),"keydown",this._onKeyDown,this),this._map.off("zoomstart",this._unspiderfyZoomStart,this),this._unspiderfyZoomOff(),this._noanimationUnspiderfy()}_onKeyDown(t){t.key==="Escape"&&!t.defaultPrevented&&this._spiderfied&&!this._map._controlContainer?.contains(t.target)&&(this.unspiderfy(),t.preventDefault())}_unspiderfyZoomStart(){this._map&&(this._map.on("zoomanim",this._unspiderfyZoomAnim,this),this._map.on("zoom",this._unspiderfyZoom,this))}_unspiderfyZoomOff(){this._map.off("zoomanim",this._unspiderfyZoomAnim,this),this._map.off("zoom",this._unspiderfyZoom,this)}_unspiderfyZoomAnim(){this._unspiderfyZoomOff(),queueMicrotask(()=>this._unspiderfy(!0))}_unspiderfyZoom(){this._unspiderfyZoomOff(),this._spiderfied&&this._spiderfied._fadeUnspiderfy()}_unspiderfy(t){this._spiderfied&&this._spiderfied._unspiderfy(t)}_noanimationUnspiderfy(){this._spiderfied&&this._spiderfied._noanimationUnspiderfy()}_unspiderfyIfIn(t){const e=this._spiderfied;if(e){for(let i=t;i&&i._zoom>=e._zoom;i=i._parent)if(i===e){this._unspiderfy();return}}}_unspiderfyLayer(t){const e=this._spiders.get(t);e&&(this._unspiderfy(),this._spiders.delete(t),this._featureGroup.removeLayer(t),t.clusterShow&&t.clusterShow(),e.latlng&&t.setLatLng(e.latlng),t.setZIndexOffset&&t.setZIndexOffset(0),this._map.removeLayer(e.leg))}_animationZoomOutSingle(t,e,i){const o=this._getExpandedVisibleBounds(),n=this._minZoom;t._recursivelyAnimateChildrenInAndAddSelfToMap(o,this._currentShownBounds,n,e+1,i),this._enqueue(()=>{if(t._childCount===1){const r=t._markers[0];wt(r),r.clusterShow&&r.clusterShow()}else t._recursively(o,i,n,r=>{r._recursivelyRemoveChildrenFromMap(o,n,e+1)});this._animationEnd()})}_animationStart(){this._map.getPane("mapPane").classList.add("leaflet-cluster-anim"),this._inZoomAnimation++}_animationZoomIn(t,e){const i=this._getExpandedVisibleBounds(),o=this._featureGroup,n=this._minZoom;let r;this._topClusterLevel._recursively(i,t,n,a=>{const l=a._markers,h=i.contains(a.getLatLng())?a.getLatLng():null;let d;if(a._isSingleParent()&&t+1===e)o.removeLayer(a),a._recursivelyAddChildrenToMap(null,e,i);else{const c=a.options.opacity;a.clusterHide(),O(a,null,null,c,this.options.animationDuration),a._recursivelyAddChildrenToMap(h,e,i)}for(r=l.length-1;r>=0;r--)d=l[r],i.contains(d.getLatLng())||o.removeLayer(d)}),this._enqueue(()=>{this._topClusterLevel._recursively(i,t,n,a=>{o.removeLayer(a),a.clusterShow()}),this._animationEnd()})}_animationZoomOut(t,e){this._animationZoomOutSingle(this._topClusterLevel,t-1,e),this._topClusterLevel._recursivelyAddChildrenToMap(null,e,this._getExpandedVisibleBounds()),this._topClusterLevel._recursivelyRemoveChildrenFromMap(this._currentShownBounds,this._minZoom,t,this._getExpandedVisibleBounds())}_animationAddLayer(t,e){const i=this._featureGroup;if(i.addLayer(t),e instanceof T)if(e._childCount>2){if(e._updateIcon(),this._animationStart(),R(t)){const o=_t(t),n=this._map.latLngToLayerPoint(e.getLatLng()).round(),r=this._map.latLngToLayerPoint(t.getLatLng()).round();t.clusterHide(),O(t,null,n.subtract(r),o,this.options.animationDuration)}this._enqueue(()=>{i.removeLayer(t),t.clusterShow?.(),this._animationEnd()})}else this._animationStart(),this._animationZoomOutSingle(e,this._map.getMaxZoom(),this._zoom)}_animationEnd(){this._map&&this._map.getPane("mapPane").classList.remove("leaflet-cluster-anim"),this._inZoomAnimation--,this.fire("animationend")}}if(dt){const s=K.prototype;s.options=Object.create(B.prototype.options),s.initialize=function(e){this._initGroup(e)};for(const e of["extend","include","mergeOptions","addInitHook"])K[e]=B[e];const t=s.callInitHooks;s._initHooks=[],s.callInitHooks=function(){if(!this._initHooksCalled){t.call(this);for(const e of s._initHooks)e.call(this)}}}K.mergeOptions({maxClusterRadius:80,iconCreateFunction:null,clusterLabel:s=>`${s.getChildCount()} markers`,clusterPane:(j.defaultOptions??j.prototype.options).pane,spiderfyOnEveryZoom:!1,spiderfyOnMaxZoom:!0,showCoverageOnHover:!0,zoomToBoundsOnClick:!0,singleMarkerMode:!1,disableClusteringAtZoom:null,removeOutsideVisibleBounds:!0,animate:!0,animationDuration:300,animateAddingMarkers:!1,spiderfyShapePositions:null,spiderfyDistanceMultiplier:1,spiderLegPolylineOptions:{weight:1.5,color:"#222",opacity:.5},spiderfiedClusterOpacity:.3,chunkedLoading:!1,chunkInterval:200,chunkDelay:50,chunkProgress:null,polygonOptions:{}});class Ie{objs=new Map;#t;#e;get clustered(){return this.#i}set clustered(t){this.setClustering(t),this.#i=t}#i=!0;constructor(t){this.#e=t,this.#i?this.#t=new K:this.#t=new B,this.#e?.addLayer(this.#t)}delete(){this.#e.removeLayer(this.#t)}clear(){this.#t.clearLayers(),this.objs=new Map}addObj(t){const e=crypto.randomUUID();this.objs.set(e,t),this.#t.addLayer(t.leaflet)}removeObj(t){const e=this.objs.get(t);e&&(this.#t.removeLayer(e.leaflet),this.objs.delete(t))}setClustering(t){if(t===this.#i)return;this.#e.removeLayer(this.#t);const e=t?new K:new B;for(const[i,o]of this.objs)e.addLayer(o.leaflet);this.#t=e,this.#e.addLayer(e),this.#i=t}}class Be extends N{width;height=500;layers={};get map(){if(this.#t)return this.#t;throw Error("MapWidget: Map is unintialized")}#t;get objsLayer(){if(this.#e)return this.#e;throw Error("MapWidget: MapLayer is unintialized")}#e;clear(){for(const[t,e]of Object.entries(this.layers))e.delete();this.#e&&this.#e.clear(),this.layers={}}addLayer(t){const e=new Ie(this.map);return this.layers[t]=e,e}deleteLayer(t){const e=this.layers[t];e&&(e.delete(),delete this.layers[t])}addPoint(t){const e=new un(t.lat,t.lng);this.objsLayer.addObj(e)}deleteObj(t){this.#e?.removeObj(t)}addCustomCSS(){const t=new CSSStyleSheet;t.replaceSync(Ni),this.root.adoptedStyleSheets=[t]}renderHTML(){this.root.innerHTML=`
        <div id="map" style="${this.#o()}${this.#n()}"></div>
        `,this.#i()}#i(){if(!this.#t){const t=this.root.querySelector("#map");this.#t=new Yt(t).setView([42.3601,-71.0589],13),new tn("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(this.map),this.#e=new Ie(this.#t)}}#o(){return this.width?`width: ${this.width}px`:""}#n(){return this.height?`height: ${this.height}px`:""}}Be.register("ww-map",Be);const wn="/assets/assets/style-C4FonPJt.css";function Ln(){const s=document.createElement("link");s.rel="stylesheet",s.href=wn,document.head.appendChild(s)}function Pn(s){const t=document.getElementById("navbar");t.navLabel="Primary",t.brandLabel="Canvass Planner App",t.brandLogoSrc="./logo.jpeg",t.brand="Canvass Planner",t.brandHref="/home",t.links=[{label:"Home",href:"/",current:s==0},{label:"Canvass Viewer",href:"/canvasses",current:s==1},{label:"Canvass Planners",href:"/planners",current:s==2,subnav:kn()}],t.links.push()}function kn(){return{label:"Canvass Planners",links:[{label:"EDC Canvass Planner",href:"planners/edc",current:!0},{label:"Custom Canvass Planner",href:"planners/custom"},{label:"Navigation",href:"components/navigation/"},{label:"Content",href:"components/content/"},{label:"Container",href:"components/container/"},{label:"Overlay",href:"components/overlay/"},{label:"Data",href:"components/data/"},{label:"Form",href:"components/form/"},{label:"Feedback",href:"components/feedback/"}]}}export{Ln as a,Pn as s};
