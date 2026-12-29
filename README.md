# infographics skill

A Claude skill that turns a topic or pasted notes into a learning infographic:
one self contained HTML page with light and dark versions and real brand logos.

The skill is in `infographics/`. This repository is a read only copy built from
a private master, so changes are not made here.

## Install in the Claude app or claude.ai

1. On this page choose **Code**, then **Download ZIP**, and unzip it.
2. Compress the `infographics` folder on its own into a zip file.
3. In Claude, go to **Customize > Skills**, add a skill and upload that zip.
   Turn on code execution if Claude asks for it.

## Install in Claude Code

From the unzipped folder:

```bash
mkdir -p ~/.claude/skills && cp -R infographics ~/.claude/skills/
```

Then start a new session.

## Use it

Ask in plain words, for example:

- "Make an infographic that explains how DNS works."
- "Put this in a diagram:" followed by your notes.
- "Turn this list of shortcuts into a cheat sheet."
- "Same diagram, animated."

## Optional tools for the checks

The skill's scripts use these when they are available:

```bash
pip install playwright && playwright install chromium
```

```bash
npm install simple-icons @iconify-json/logos
```

Brand logos belong to their owners and are used only to name their products.
