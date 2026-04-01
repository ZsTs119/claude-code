# Patch-X Local Runnable Branch

This branch, `codex/runnable-local-cli`, is the **locally runnable** branch of this repository.

- `main`: keep the source snapshot
- `codex/runnable-local-cli`: maintain the runnable local CLI build

If you want the version that can boot locally and talk to an Anthropic-compatible provider, use this branch.

## Clone This Branch

Clone this branch directly:

```bash
git clone -b codex/runnable-local-cli https://github.com/ZsTs119/claude-code.git
cd claude-code
```

If you already cloned the repository:

```bash
git fetch origin
git checkout codex/runnable-local-cli
```

## Requirements

- Linux, macOS, or WSL is recommended
- [Bun](https://bun.sh/) 1.3.11 or newer
- A provider that exposes an **Anthropic-compatible** endpoint

If Bun is installed but not yet in your shell path:

```bash
export PATH="$HOME/.bun/bin:$PATH"
```

## Install Dependencies

```bash
bun install
```

## Configure `baseURL`, Key, and Model

Create your local config file:

```bash
cp .claude/settings.local.example.json .claude/settings.local.json
```

Use [`.claude/settings.local.example.json`](./.claude/settings.local.example.json) as the template, then edit your local `.claude/settings.local.json`.

Example:

```json
{
  "env": {
    "ANTHROPIC_AUTH_TOKEN": "YOUR_PROVIDER_KEY",
    "ANTHROPIC_BASE_URL": "https://your-provider.example/apps/anthropic",
    "ANTHROPIC_MODEL": "glm-5",
    "ANTHROPIC_DEFAULT_HAIKU_MODEL": "glm-5",
    "ANTHROPIC_DEFAULT_SONNET_MODEL": "glm-5",
    "ANTHROPIC_DEFAULT_OPUS_MODEL": "glm-5",
    "ANTHROPIC_REASONING_MODEL": "glm-5"
  }
}
```

Notes:

- Use either `ANTHROPIC_AUTH_TOKEN` or `ANTHROPIC_API_KEY`, depending on your provider.
- This branch is designed for **Anthropic-compatible** APIs. A pure OpenAI-compatible endpoint is not enough by itself.
- `.claude/settings.local.json` is gitignored and should stay local.

## Start Patch-X

Recommended interactive startup:

```bash
bun run --silent start
```

This branch's `start` script already includes:

- local runnable entrypoint
- `--bare`
- `--settings ./.claude/settings.local.json`
- full-screen no-flicker mode

## Verify It Works

```bash
bun run --silent start -- --version
bun run --silent start -- --help
bun run --silent start -- --print "hello"
```

If the provider is configured correctly:

- `--version` should print `Patch-X`
- `--help` should print the CLI help
- `--print` should return a model response
- `bun run --silent start` should open the interactive terminal UI

## Branch Scope

This branch focuses on a **runnable local CLI build**, not a perfect upstream rebuild.

What is included:

- local startup scripts
- local provider configuration flow
- interactive CLI screen
- `Patch-X` branding and welcome screen adjustments

What is intentionally not fully restored:

- full upstream OAuth flow
- internal-only services
- every original production integration

## Current Compatibility Notes

- The runtime still uses `CLAUDE.md` internally for instruction loading.
- We did **not** rename the instruction file to `PATCH.md`, because that change touches multiple loading and memory paths and would increase breakage risk.
- If you want a safer instruction workflow, keep using `CLAUDE.md` on this branch for now.

## Recommended Daily Commands

```bash
bun run --silent start
bun run --silent start -- --print "hello"
bun run --silent start -- --version
```
