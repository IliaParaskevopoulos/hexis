# Hexis lab

The open, 40-skill version of Hexis: https://iliaparaskevopoulos.github.io/hexis/lab/

No email form here: every skill can be read, downloaded as a .zip, or opened as a SKILL.md. The page has `noindex`, so search engines skip it. The main site at /hexis/ is separate and unchanged.

## Edit a skill
1. Open `lab/skills/<slug>/SKILL.md` on GitHub and click the pencil icon, or edit locally.
2. To change the card text (name, one-liner, group, "You give / You get"), edit the skill's entry in `lab/skills.json`.
3. Run `python3 build-downloads.py` inside `lab/` so the .zip files match, then commit and push. The site updates in about a minute.

If you edit on GitHub only, the page shows the new text straight away, but the .zip downloads stay old until the script runs.

## Add a skill
Make a folder `lab/skills/<new-slug>/` with a SKILL.md, add an entry to `lab/skills.json` with the same slug and one of the groups (Strategy and research, Sales enablement, Content templates, Content and design, Operations), then rebuild the downloads. A new skill gets a default icon; add a custom one in `ICONS` in `lab/app.js`.

## Move a skill to the main site
Copy its folder to `skills/` at the repo root, add its entry to the root `skills.json`, and run the root `build-downloads.py`.
