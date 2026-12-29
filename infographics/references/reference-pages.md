# Reference pages and cheat sheets

## Lessons for reference pages
Use this when the source is a reference doc (shortcuts, commands, settings, a glossary) and not a process or a concept.
1. Find the hidden axis first. A reference doc is sorted by section, but the content usually has a better organizing rule inside it. For shortcuts it was which keys you hold (one modifier pair moves things, another jumps to them). Sort by that rule, give each group one hue, and make the title state the rule ("Hold a layer, press a key").
2. Draw the real object as the map. If the topic lives on a physical or visible thing (a keyboard, a screen, a command line, a menu bar), draw that thing as the hero and mark it up, with the group legend sitting right above it.
3. The hero must answer "what does this do", not only "is this used". Dots on keys only hinted. The fix was to make the legend chips into buttons: tapping a group lights its keys, fills the keys you hold with the group color, dims the rest and swaps each dot for a one word action (center, widen, quit). Tapping again returns to the full map. The default state stays complete without any tap, so a screenshot still reads. Build it with data attributes on each key, one class on the map for the active group, and action words of 12px or more that are checked for overflow.
4. Show each action as a before and after sketch of the thing it changes. Window shortcuts became tiny screen pictograms (center, widen, narrow, balance, send). One sketch replaces a full sentence. Give every sketch tile the same fixed picture row height so single and double sketches line up.
5. When items follow a rule, draw a grid that exposes the rule. "Add Control for clipboard" and "add Option for all windows" became small tables, so the reader learns one pattern and not six shortcuts.
6. Annotate one real specimen. Editing keys were marked on an actual command line (start, end, delete word, delete line) with brackets under the text they affect.
7. Draw real numbers to scale, even small ones (for example minimum widths as bars).
8. Every command is click to copy (a button with data-copy, a toast, and a select the text fallback when the clipboard is refused). Show the full command on the chip whenever it fits, so the reader can read it before copying. Use a short label that copies a longer command only for one very long or risky command, and say what it does beside it. Say "Click any command to copy it" once at the top.
9. Length: a full reference with every section the user asked for will run past one sheet (often 3,500px or more at 1180 wide). That is fine when they asked for everything. Mark floor item 6 as a knowing fail, say the height in the reply, and offer to split it into two sheets.
10. Never change the source doc. Publish the infographic as a new artifact so the two can be compared, and link the source doc in the footer.
11. If memory and the source doc disagree about an item (something that may have been dropped), follow the doc and flag it in the reply.

Second pass, every time on a multi panel page: after the first render, look at full size crops and hunt for holes (a panel or box stretched taller than its content because its neighbor is taller). Fill each hole with fine print that was cut from the source, or with a small related panel, or make the pictures in that panel larger. Do not leave the hole and do not pad with filler. Also check for arrows that wrap onto their own line and for labels that hide what a button copies.

Long reference pages:
- Give any page past about two screens a sticky top bar with three things: a search box, one jump link per panel in that panel's hue, and the Light and Dark toggle. Jump links are plain #name anchors with scroll-margin-top so headings clear the bar.
- Search dims what does not match and never hides it, so the layout stays still. Build a search string per unit (a key and its caption, a sketch tile, a command box) from its text, the full copied command and the spelled out key names (Control, Option, Command), so "control c" works. If the query equals a key combo exactly, show only that combo. Enter scrolls to the first match, Escape clears, slash focuses the box. Show a match count.
- If the source doc has a feature the infographic lacks (a filter, copy buttons), that is a regression. Carry it over.
- When an infographic is made from a doc that keeps changing, say that the two can drift and agree which one gets updated.

Build lessons:
- Write a template plus a small build script with macros: one for key combos (each key becomes a kbd keycap), one for copyable command chips, one each for logos, icons and arrows. Generate repeated structures such as the keyboard from data. This keeps the template readable and the output consistent.
- Key symbols: use a font stack that ends in Apple Symbols, Segoe UI Symbol and DejaVu Sans, and add a title with the key's name on each symbol keycap. The Escape symbol is missing from DejaVu, so pair it with the word esc.
- Scope label selectors with the child combinator. A rule like `.label span` also hits the spans inside a nested key combo and breaks its layout.
- Pictograms inside a flex row need flex: 1 1 0, or they collapse to nothing.
- Four key combos are about 110px wide. Check they fit before putting two of them side by side in a half width box. Stack the boxes or shrink keycaps on phones.
- Playwright: a clip below the first screen needs fullPage: true.
