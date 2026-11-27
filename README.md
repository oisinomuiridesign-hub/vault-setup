# Vault Setup — Claude Skill

Start every product design project in the same structure, so you and your agent always know where things go.

Ask Claude to set up a project and it fills an empty folder with a vault template built on the double diamond:

- **`raw/`** holds what you collected: the brief, research notes, screenshots of products you admire, photos and logos. The agent reads it and never changes it.
- **`wiki/`** holds what you decided, one folder per stage: a Discover research plan; Define notes for themes, insights, opportunity areas and How Might We questions, followed by templates for the problem statement, hypothesis, value proposition and product goal; a design system and concept for Develop; and a five-person test plan for Deliver.
- **`output/`** holds what you made: design directions, the prototype and a changelog.
- **`CLAUDE.md`** is the agent's map of the vault. It describes each stage, holds the four statements once they're written, and sets the prototype rules.
- **`PROMPTS.md`** has one prompt for each step, and tells you what to add to `raw/` before you send it.
- **`check.mjs`** checks the prototype: every size must sit on the 4 pt grid, and every colour must come from a token.

Setup never overwrites an existing file. It also leaves every note empty, because a Define note written before any research exists invents users and numbers.

Open the folder as an Obsidian vault to see the stages in colour on the graph.

## Install

**Claude Code**

```bash
git clone https://github.com/oisinomuiridesign-hub/vault-setup.git ~/.claude/skills/vault-setup
```

Update it later with `git -C ~/.claude/skills/vault-setup pull`.

**Skills CLI (Claude Code, Codex, Cursor and other agents)**

```bash
npx skills add oisinomuiridesign-hub/vault-setup -g
```

## Use

Start Claude Code in an empty project folder and ask:

- "Set up the project vault"
- "Vault setup for Acme Checkout. Here's the brief: …"

Then put your brief in `raw/brief/` and send the first Discover prompt from `PROMPTS.md`.

## License

MIT
