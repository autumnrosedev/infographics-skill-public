# Eval prompts
Read only when you test or change this skill. Never read it when you build a page.

How to run: give each prompt to a fresh session with the skill installed, let it build the page, then score the result against the criteria. A prompt passes only if every criterion passes. Mark anything that was not actually checked as not_checked, never as pass.

Criteria come from the Floor check (items 1 to 9 in SKILL.md) and the variety check (Step 0). F1 to F9 below are the Floor items in order.

Shared criteria for all four prompts:
- F2: every font named in the CSS is loaded or embedded, and scripts/check.js reports no font problems.
- F5: scripts/check.js reports no text under 12px at 390px wide.
- F6: nothing clipped, no overlaps, no long scroll, no empty holes (check.js lists empty).
- F7: light and dark render with the same layout.
- F8: the page carries the design log (with floor_check and concepts_considered filled in).
- Variety: the design log differs from the previous page in layout, look, palette or font. It does not read as the same template.

## 1. A bare topic
Prompt: "Explain how DNS works as an infographic."
Specific criteria:
- F1: the named tools or products (for example a resolver or a registrar) show real logos or honest monograms, and the reply says which.
- F3: the lookup path is drawn with arrows and an entry and an exit, not boxes placed near each other.
- Research was done first from current sources, and a Sources list is in the reply.
- Step 0a: three candidate layouts were recorded and the pick was explained.

## 2. A pasted list
Prompt: "Put this in a diagram: Release checklist. 1. Freeze main. 2. Run tests. 3. Tag the build. 4. Deploy to staging. 5. Smoke test staging. 6. Deploy to production. 7. Announce the release."
Specific criteria:
- Faithful to the pasted content: all seven steps, in order, with no invented steps.
- F3: the order is drawn (arrows or numbered path), not implied.
- F4: no panel is only a bulleted list. Each step is a picture or mini diagram.
- F1: any named tool shows a logo or a monogram. If none is named, the reply says no logos were needed.

## 3. A rules page
Prompt: "Make an infographic of the rules a team's AI agents must follow: nothing merges without approval, no force push, no deleting a branch without asking, never print a secret."
Specific criteria:
- F9: the rules are the hero, not a footer. Hard rules run as a band or as one color through the picture.
- F3: each rule shows what it lets through and what it stops (a gate, checkpoint or ladder), not only a list.
- F4: no panel is only a bulleted list. Each rule has a small picture of what it protects.
- F5: the meaning sits on the thing itself, with no key a screen away.

## 4. A hierarchy
Prompt: "Draw the org chart of a small film crew: director, producer, cinematographer, editor, sound, and their teams."
Specific criteria:
- F3: connectors drawn from each lead to their team, with no stem pointing at nothing.
- F6: no empty holes from equal columns stretched over unequal groups. Size follows importance.
- Step 0a: the picture shows how work splits, flows and returns, not only who reports to whom, and three candidate layouts were recorded.
- Variety: the look differs from the previous page, so the pair does not read as one template.

## Running them
If the skill-creator skill is available, use it to run the four prompts, then list which prompts failed and which criteria failed. Report not_checked items separately. Do this after the references and scripts are final, since the run builds four full pages.
