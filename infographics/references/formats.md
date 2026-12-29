# Layouts and formats
Read when you choose a layout or a format. Moved here from SKILL.md without changing the rules: the Layout decision table, Core design rules, Default format for guides, Format variants, Patterns for hierarchies and rules, and Step 0 items 5 to 7.

## Layout decision table (pick per subtopic)
| Subtopic question or content shape | Visual form | How to build it |
|---|---|---|
| What is it, what are the parts | Anatomy or layered stack | Central icon or logo with callout pills, or stacked horizontal bands |
| How does it work, ordered steps | Flow with numbered badges | Logos as nodes, dashed connectors, step badges 1, 2, 3 |
| Several actors exchanging messages | Sequence diagram | Lifelines, numbered messages, monospace packets |
| Who does what, with handoffs | Swimlane | One lane per actor, logo at the lane head |
| X versus Y | Parallel columns or row table | Identical rows in each column, a check, cross or pill per cell |
| When, how it evolved | Timeline | Horizontal axis, milestone cards above and below |
| How much, how many | Simple bars or proportional blocks | Bars inside a card, avoid pie charts |
| Where it runs, what talks to what | Architecture map, hub and spoke | Container boxes for cloud, network or region with logos inside |
| Parts within parts | Nested containers or tree | Nested rounded rectangles, or a tree for taxonomies |
| Repeats or reinforces | Cycle | Ring of 3 to 6 nodes with a center hub |
| Narrowing or ranking | Funnel or pyramid | Stacked trapezoids with counts |
| Overlap between ideas | Venn | 2 or 3 circles at most |
| Two dimensions of tradeoff | 2 by 2 matrix | Logos placed as points |
| Before and after | Split panel | Same layout twice, changes highlighted |
| Root causes | Fishbone | Spine with 4 to 6 category ribs |
| A list of tools or items | Logo strip plus mini cards | Uniform cards: logo, name, one line (only for true lists) |
| Several parallel topics for a beginner guide | One sheeter row table | Label cell, mini diagram, short icon note per row (see Default format for guides) |
| Terms, strategies or problems with definitions | Definition table | Term, mini diagram, short definition, example or best for |
| Top N techniques or patterns | Numbered card grid | 2 by 3 or 3 by 3 cards, numbered pill, mini diagram, one line |
| Many labeled parts of one thing (folders, anatomy) | Spine list | Two columns of chips joined to a center spine |

## Core design rules (apply to every diagram)
- Mini diagrams over text. Ideas become icon, arrow and caption diagrams, and a text only box gets redrawn or cut.
- Logos as nodes. Real logos sit inside the flows as stations, hubs, actors or endpoints. A logo strip or a row of mini cards only when the topic itself is a list of tools or items.
- One look inside, a new look per topic. Everything in one diagram shares one palette, font, line weight and icon style. Nothing carries over from the last diagram by default.
- One icon style. Icons come from one set, and generated art is limited to a single hero tile.
- Fixed in every look: real logos, a light and dark version, sources, accurate facts, readable text, no em or en dashes.
- Density comes from mini diagrams, logos and short captions inside the structure. Add a separate panel only when a subtopic needs its own picture, and split an area only when it gets too crowded to read.
- Coherence: no decorative icon that carries no meaning, and no paragraphs. Labels are 12 words or fewer, with key terms in bold.
- Signaling: numbered badges set reading order, and the accent color is saved for the focal points. One accent color per meaning (for example green for success paths, red for failure or retry, dashed lines for optional or async paths).
- Spatial contiguity: a label sits on or beside the thing it names. No legend unless hues carry meaning that cannot be shown directly.
- Segmenting: for beginner topics, add a small Key terms pill row near the top that introduces the vocabulary before the flows use it.
- Reading order is obvious: a clear entry point (title, then badge 1), and a title that states the idea.

## Default format for guides: the one sheeter (a fallback for parallel topics, not a hard rule and never the first choice for a process; the user's feedback and taste still win)
The default is compact: one card, one idea, readable on a phone. This section is the default for a guide with several parallel topics, built as a row table. It is one format among several (see Format variants below). Pick the format that fits the content and never force a topic into rows when another shape fits better.
1. Canvas: a 1080px wide rounded card (22px radius) on a neutral page. Rows and stacks run about 1000 to 1350px tall (4:5 portrait). Wide tables and grids may be landscape or square. Never a long scroll. Up to 8 rows, or up to 12 tiles in a grid. If there are more topics, cut the least useful or offer a second sheet.
2. Structure is a row table. Each row is a rounded 14px tinted box with three cells split by thin lines: a label cell (about 128px: icon in a white circle with an ink outline, then a bold 16px title), a mini diagram cell (flexible), and a note cell (about 188px). One row per subtopic, in teaching order, 90 to 170px tall. The user's focus topic goes first and gets the tallest rows.
3. Note cell in a guide row table, strictly short (a definition table is different, see Format variants): a bold headline of 3 to 6 words, then 2 or 3 fact lines of 3 to 6 words each, every line led by a small round icon (22px circle, 1.5px hue border, 13px Lucide icon). No sentences, no paragraphs. Commands go in as inline mono chips inside a line. Where a fact goes: verbs, commands and short rules stay in the notes, while numbers, exceptions, plan details and caveats go in the footer or get cut. If a note still feels heavy, turn a fact into a graphic in the diagram cell instead.
4. Title: a 7px green accent bar on the left (#3BB78F), title in Poppins 800 at about 34px, the key phrase in a filled pill with a 2.5px ink outline and a 0 3px 0 hard shadow.
5. Pills and labels: 2px ink outline, hard bottom shadow, pastel fill, ink text. Never white text on a mid tone fill in light. One hue per row. When items have an identity (models, tiers, tools), reuse one hue per identity inside the mini diagrams as tiles with a 2px hue border and a tint fill.
6. Mini diagram patterns that worked: a staircase of identity tiles with growing top offsets (small to big); ascending bars with a pill and a one line caption under each; task chip, dashed arrow, result chip pairs; two small flows split by a dark VS medallion (seat versus usage); stacked input chips, arrow, a hub node with a logo, arrow, stacked output chips (projects); numbered flow nodes plus a single line strip of surface logos.
7. Encode direction with shape, not extra rows: staircase offsets or rising bars plus a short note line. No separate axis row, no tip bar, no legend row unless hue carries a meaning that cannot be shown directly.
8. Compactness pass, every time: after the first build, do a second pass that cuts about 25 percent of the height and about half the words. Shrink paddings (row cells 8px 11px, row gap 7px), drop subtitles and captions that repeat the note, shrink icons, merge strips into one line, shorten footers, then measure the rendered height and say it in the reply.
9. Footer: one source line at 12px with links, plus one honest line about simplifications and anything that is a rule of thumb.
10. Light is the default theme, with a dark counterpart from the same tokens. Deliver the published artifact (with the Light and Dark toggle) and 2x PNGs of each theme.
11. Build notes: arrows are small inline dashed SVGs between flex children, so no overlay is needed. Notes come from a small helper that takes a lead and a list of (icon, short text) pairs. On phones stack label, diagram and note, use minmax(0,1fr) in every grid so nothing overflows, and let pills wrap at 12px when columns get narrow.

## Format variants (choose by content shape, each stays compact and short)
- Definition table (AI Terms, Chunking Strategies, Caches problem and solution): a row table with 3 or 4 text columns, for example term, mini diagram, definition, example or best for. These columns may hold short sentences of 12 words or fewer, because the content is reference material. The icon line note rule does not apply here.
- Versus columns, 2 or 3 (RAG vs Agentic RAG, Ollama vs vLLM vs SGLang, MCP vs RAG vs AI Agents, Single vs Multi Agent, HTTP vs HTTPS): a colored header pill per column, identical numbered steps in each, mini diagrams with logos, and an optional best for strip at the bottom. Stack two panels for a single versus multi comparison.
- Numbered card grid, 2 by 3 or 3 by 3 (Top 6 techniques, Top 9 patterns): a numbered pill title, a mini diagram and a one line caption per card.
- Logo tile grid, up to 12 tiles (12 popular tools): rank badge, pill name, one big real logo, one line. Use only when the topic is a true list of tools.
- Stacked numbered steps (AI Evals 3 step recipe): one band per step with a big numbered badge, and each band gets its own mini layout.
- Anatomy (Anatomy of an AI Agent): side panels around a central loop, plus a bottom band for guardrails or outputs.
- Architecture flow (Guardrails in production): a client at the top, a grid of numbered checks in the middle, colored output boxes at the side.
- Sequence diagram, usually dark (HTTP vs HTTPS): lifelines with numbered messages in monospace.
- Mind map, black (API concepts): a central node with curved branches and leaf chips.
- Spine list (Linux directory structure): two columns of labeled chips joined by dashed lines to a center spine.
- Dark neon problem table (How caches go wrong): a dark row table with a problem column and a solution column.

## Patterns for hierarchies and rules (starting points, never required)
Two topics that had no recipe before. Invent better ones freely.

Hierarchy, who leads whom:
- Tree: one SVG with a fixed viewBox, or CSS elbow connectors. Parent centered over its children, a horizontal bus line, short vertical drops with round joints. Draw connectors first so boxes sit on top. Never leave a stem that points at nothing.
- When a tree feels too stiff, try a subway map (leaders as lines, agents as stations), a building with floors, a solar system with the decider at the center, nested rings, a kitchen brigade or newsroom layout, or a family tree. Choose by what the hierarchy means (who approves, who reports, who delegates) and make that kind of edge visible.
- Show model, tier or cost right on the node (logo plus the word Haiku or Sonnet), not as a letter with a key.
- Use equal columns only when the groups really are equal. Let size follow importance, or merge a tiny group into a neighbor so there are no empty holes.

Rules, policies and guardrails:
- Gate: the action on the left, a checkpoint in the middle that says who approves, outcomes on the right (passes, blocked). The checkpoint carries the rule.
- Do and don't pair: two matched columns with the same example in each.
- Checkpoint line: a normal flow with stop signs, locks or turnstiles placed exactly where each rule fires.
- Escalation ladder: what an agent may do alone, what needs a leader, what needs the human.
- Hard rules that always win can run across the top as a bold band, or run through the whole picture as one color, instead of ending up in a footer.
- Give each rule a small picture of the thing it protects (a branch, a key, a trash can, a token), in the same icon family.

## Step 0 items moved here
5. Pick the delivery that fits each shape, and mix shapes on one canvas when the subtopics differ. Show ideas as mini diagrams (icon nodes, dashed arrows, tiny captions, real logos as nodes in the flow) instead of sentences. If a box is only text, redraw it as a diagram or cut it. Node icons come from one icon set so the style stays consistent. Custom generated art is for one hero tile at most, never mixed in as a second icon style.
6. Choose the canvas to fit the content. For a guide with several parallel topics that are not a process, the compact one sheeter row table is a fallback (see Default format for guides and Step 0a). Use a dense landscape or square poster for maps, hub layouts and wide tables, and a tall scroll only when the content is a real sequence the user asked to keep whole.
7. Structure library: row table (colored label tab, mini flow, result column), parallel versus (same numbered steps in each column), split poster (two brand tinted halves with a center spine of row labels and one mini diagram per side per row), transit map (inbound lines converge at an interchange, outbound routes fan out, stations carry logos), sequence diagram (lifelines with numbered messages, for protocols and handoffs), swimlanes (work moving between people or teams), hub and spoke, mind map, layered stack, loop, ladder or timeline, annotated scene, grid of tiles with a one line job.
