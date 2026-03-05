# claude-skills

Reusable skills for Claude Desktop and VS Code (Claude).

## How skills work

Each skill is a folder containing:
- `SKILL.md` — instructions Claude reads to understand the skill
- `templates/` — scripts and format references used to generate outputs
- `references/` — completed examples Claude uses as training artifacts

## Using a skill

In Claude Desktop or VS Code, tell Claude:
> "Check ~/claude-skills/[skill-name]/SKILL.md before starting"

Or reference a specific skill by name if it's configured in your Claude settings.

## Skills

| Skill | Description |
|---|---|
| [refresh-web-copy](./refresh-web-copy/) | Draft, evaluate, and produce new website copy with a scorecard. Outputs a formatted .docx. |

## Obsidian

A lightweight index of these skills lives in your Obsidian vault at `Skills/index.md`.
That file points here — Obsidian stays a second brain, not a code repo.
