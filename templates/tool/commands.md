---
title: Commands
---

<!-- Platform badges: <span class="cs-os">Windows</span> (OS or shell), <span class="cs-req">Docker</span> (required software). No badge = works anywhere. -->

## Version and Help

```bash
tool --version
```

```bash
tool --help
```

<!-- Entry skeleton, one entry per commit:

## tool command

One-line description of the command.

**Use it to:** the purpose in one line.

**Example:**

```bash
tool command --flag value
```

<details>
<summary>Arguments</summary>

- `<required-argument>`: what it is.
- `[optional-argument]`: what it is.

</details>

<details>
<summary>Options</summary>

- `-a, --all`: one-line description.
- `-v, --verbose`: one-line description.

</details>

Heading is the full command as typed (tool name plus subcommand), never flags. The one exception is the shared-options entry, "## tool (global options)".
Heading, description, purpose line and example stay outside the details tags, so the heading keeps its anchor.
Leave out the Arguments block when the command has no arguments. Options always has its own block.
Keep blank lines around the content inside details. Add the open attribute only if a block should start expanded.
Tool you run directly (pytest, curl): name the first entry after the tool, with paths in the Arguments block and flags like -v in the Options block.
Tool with subcommands (git, docker): each subcommand is its own entry. Options shared by all subcommands go in "## tool (global options)", with an Options block and no Arguments block.
--version and --help stay in the Version and Help block above, never as entries.
-->
