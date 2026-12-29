# Choosing the shape

## Shape lookup (information shape to three candidate layouts)
Use this in Step 0a to get three real candidates fast. Sources: FT Visual Vocabulary, Nielsen Norman Group, Data Visualisation Catalogue, From Data to Viz, Data Viz Project, The Pudding, Mermaid, D2, ByteByteGo, Tufte, Wurman's LATCH.

| If the information is | Consider these 3 layouts |
|---|---|
| Steps in fixed order | Flow chart, pipeline, numbered annotated scene |
| Steps owned by different people or systems | Swim lane, service blueprint, sequence diagram |
| Messages between parties over time | Sequence diagram, swim lane, numbered architecture diagram |
| A choice with branches | Decision tree, flow chart, 2 by 2 matrix |
| Something that changes status | State machine, cycle, metro map |
| A repeating process | Cycle, loop flow chart, radial diagram |
| A customer or user experience | Journey map, metro map, service blueprint |
| Events over a span of time | Timeline, Gantt or span chart, scrollytelling |
| Parallel streams over time | Swim lane timeline, Gantt chart, metro map |
| A whole broken into parts, with values | Treemap, sunburst or nested circles, waterfall |
| A whole broken into parts, no values | Tree or org chart, mind map, nested boxes |
| Ranks or levels of importance | Pyramid, tree, size ranked list |
| Quantity moving between stages | Sankey, funnel, waterfall |
| Quantity dropping off over stages | Funnel, Sankey, bar sequence |
| One center with many related items | Hub and spoke, mind map, concentric rings |
| Layers from core to edge | Concentric rings, nested boxes, exploded view |
| Overlap between groups | Venn or Euler, 2 by 2 matrix, comparison table |
| Items judged on two criteria | 2 by 2 matrix, scatter, comparison table |
| Two or three options side by side | Comparison columns, small multiples, slope chart |
| Many items compared on the same measure | Small multiples, ranked bars, treemap |
| Many connections, no clear top | Network graph, chord diagram, metro map |
| Parts of a physical object | Anatomy diagram, exploded view, cutaway |
| A system with places and actors | Annotated scene, isometric view, architecture diagram |
| Causes behind one effect | Fishbone, tree, flow chart |
| A long story with many reveals | Scrollytelling, metro map, timeline |

## Layout guardrails (check the pick against these)
| Layout | Use when | Avoid when | Common mistake |
|---|---|---|---|
| Flow chart | Logic with decisions a reader must follow | More than about 15 steps, or no decisions (use a pipeline) | Crossing arrows, no clear start or end, all boxes the same size |
| Pipeline | 3 to 7 fixed stages, no branching | Stages branch (flow chart) or lose volume (funnel) | Identical chevrons with nothing inside |
| Swim lane | Handoffs between people, teams or systems | Only one actor | Too many lanes, lanes holding one step, unlabeled lanes |
| Service blueprint | An experience plus the hidden work behind it | A single screen flow | No customer row or line of visibility |
| Sequence diagram | Messages between parties in time order | Broad process overviews | Too many participants, missing return messages |
| State machine | Something that changes status, with retries | One way processes | Unlabeled transitions, missing error states |
| Decision tree | Which one is for me, self diagnosis | Branches that rejoin a lot (use a flow chart) | Missing yes or no labels, lopsided depth |
| Cycle | A process that truly repeats | Linear steps drawn as a circle for looks | No marked starting point |
| Timeline | When and how long matter | Dates do not matter | Equal spacing for unequal gaps, colliding labels |
| Metro or journey map | Several routes sharing stops, a user journey | Real distance matters | Free angles (keep 0, 45 and 90 degrees), uneven station spacing |
| Mind map | Overview of a loose topic | Processes or data | Equal branches, paragraphs on branches |
| Tree or org chart | Reporting lines, taxonomies | Many cross links (use a network) | Very wide shallow trees with tiny text |
| Hub and spoke | One center related to many peers | Satellites relate to each other | More than about 8 spokes, implied order that is not real |
| Concentric or nested | Core to edge, scope, containment | Precise comparison, since area is hard to read | Rings sized for looks, not meaning |
| Treemap | Part to whole with values, many items | More than 3 levels in a static image | Tiny unlabeled cells |
| Sankey | Quantity moving between stages or categories | Flows without values | Many tiny links, colors that change meaning midway |
| Funnel | Quantity dropping off stage by stage | Items skip or reenter stages (use Sankey) | Band widths not tied to data, no conversion rates |
| Pyramid | Levels where lower ones support upper ones | Levels are not really smaller upward | Implying quantities that do not exist |
| Waterfall | A total built from pluses and minuses | Unordered parts | No start and end totals |
| Venn or Euler | Overlap among 2 or 3 groups | More than 3 sets | Empty or joke intersections |
| 2 by 2 matrix | Items judged on two independent criteria | The two axes move together | Correlated axes, unlabeled quadrants |
| Comparison columns | 2 to 4 options on shared attributes | Options share no attributes | Rows not aligned, winner not highlighted |
| Small multiples | The same chart repeated across groups | Panels of different types | Different scales per panel |
| Network or chord | Many to many links, clusters, brokers | Hundreds of unlabeled nodes | No focus node, every link drawn |
| Fishbone | Many causes behind one effect | Causes form a chain (use a flow chart) | Categories with one item |
| Anatomy | Parts of one object | Abstract ideas with no body | Crossing leader lines, labels far from parts |
| Annotated scene | A system in a place (city, kitchen, data center) | Data accuracy matters | Clutter, notes moved into a legend |
| Isometric or exploded | Layers, stacks, what is inside | Flat concepts | Parts pulled so far apart the fit is lost |
| Numbered architecture | How a request moves through a system | Long labels (let a numbered list carry detail) | Unnumbered spaghetti arrows |
| Scrollytelling | A long story where transitions carry meaning | A single sheet or PNG is the deliverable | Effects for show, broken on phones |

## Techniques that make a layout feel designed (draw from these, never all at once)
- Break the grid once, on purpose: let the hero element cross a column or band.
- Size contrast: one element about 3 to 5 times larger than the rest sets the entry point.
- Paths that fork and rejoin, like metro interchanges, with angles kept to 0, 45 and 90 degrees.
- Side entrances: a secondary input that joins the main flow midway.
- Loops back: retry arrows and feedback arcs that show real behavior.
- Layered depth: isometric stacks, exploded layers, frontstage over backstage rows.
- Annotation on the graphic: label line ends directly, and let words and picture each carry part of the meaning.
- Zoom structure: overview, then focus, then back out.
- Two dimensions instead of a long scroll: sequence on one axis, owner, category or size on the other.
- Pictorial metaphor with restraint: embellished charts can be more memorable (Bateman et al., CHI 2010), but that evidence is thin, so decoration must still carry meaning.
- If there is no real data, keep sizes equal and say so. Never let a shape imply numbers that do not exist.

## Craft lessons from published exemplars (study the idea, never copy the drawing)
- Venn: name every overlap, not just the circles (McCandless, Ikigai, informationisbeautiful.net/visualizations/ikigai-japanese-concept-to-enhance-work-life-sense-of-worth/).
- Sankey: give waste or loss its own flow so the reader sees what gets thrown away (LLNL US energy flow, visualcapitalist.com/visualizing-u-s-energy-use-in-one-giant-chart/).
- Pyramid: pair band width with a second number so the mismatch tells the story (Visual Capitalist, global wealth pyramid).
- Big numbers: anchor them to a human scale object, like a stack of bills next to a person (Nigel Holmes).
- Trees and networks: place nodes on a real axis such as time to untangle them, and draw the few entry nodes largest (Nadieh Bremer, Royal Constellations).
- Borrow a grammar readers already know, like a subway map for body systems (Visual Capitalist, subway map of human anatomy).
- Service blueprint: the line of visibility is the one annotation that matters most (NN/g).
- Small multiples: same axes in every panel plus one highlight color that follows the subject across panels (FT coronavirus tracker, John Burn-Murdoch).
- Decision tree: color branches by outcome, and in motion prune branches as choices are made (NYT, 512 Paths to the White House).
- Exploded view: pull parts apart along one axis in assembly order (Reuters Graphics, pager battery).
- Numbered flow: numbered circles sit on the arrows, step text sits below, and the palette stays small (ByteByteGo).
- Scrollytelling: each step adds one comparison, so the reader never faces the full chart cold (The Pudding, Film Dialogue).
- Honesty: if area or spacing is bent to make things fit, say so in the footer, as McCandless does on the Billion Dollar-o-Gram.
