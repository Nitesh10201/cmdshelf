# Adding a tool

Checklist for adding to CommandShelf. The build checks formatting, types and internal links, so most mistakes show up before you push.

## Rules

1. **Use it first.** Add a tool only after using it for at least 5 to 7 days and deciding it stays in your toolkit.
2. **Start plain.** The first commit for a tool adds only:
   - `index.md`: frontmatter, one short paragraph, and the official docs link. No "I want to..." list yet.
   - `commands.md`: frontmatter and the "Version and Help" block (the version and help commands, no output).
3. **One entry per commit.** Each command entry is its own commit. Tiny, closely related entries can share a commit. Each new page (`config.md`, `troubleshooting.md`, `notes.md`) is created together with its first entry or group, in a commit named after that topic, never after the page itself.
4. **Links come with their targets.** When you add a command entry, add its "I want to..." link in the same commit. The build rejects links to anchors that do not exist.
5. **Files exist only with content.** Never commit an empty `config.md`, `troubleshooting.md` or `notes.md`.

## Naming

- Folder name is the hyphenated display name, with the official casing: `Git`, `VS-Code`, `Nodejs`.
- Non-alphanumeric characters become plain letters (`C++` becomes `Cpp`). Keep the rest of the casing (`.NET` becomes `dotNET`).
- URLs come out lowercase. Check with `ls dist` after the first build of a new tool.

## Frontmatter

- `index.md`: `title` (display form, for example "VS Code") and `description` (one line, 120 characters or fewer, shown on the home card). Say what the tool is or does. Do not write about your own use of it ("I use", "my").
- Every other page: `title` only. Two exceptions add `tableOfContents` with `minHeadingLevel: 2` and `maxHeadingLevel: 2`, so the right-hand contents list shows only `##` headings: `commands.md` from its first entry on (the list shows command names), and `config.md` from its second group on (the list shows group names). `troubleshooting.md` and `notes.md` stay title only.
- Sidebar order is automatic: index, commands, config, troubleshooting, notes. It is set in `src/routeData.ts`, so pages need no sidebar fields.

## Links

- Internal links look like `/cmdshelf/<tool>/<page>/#anchor`: all lowercase, trailing slash before the `#`.
- Anchors come from headings in lowercase with hyphens: `## git status` becomes `#git-status`.

## Writing entries

- **Command entry:** the heading is the full command as typed, including the tool name and any subcommand, for example `## git status` or `## git remote add`. Flags never go in the heading. Under it, outside any HTML tag: a one-line description, a **Use it to:** purpose line, and an **Example:** code block with one to three real commands. Then a collapsed `<details>` block with the summary "Arguments", only if the command has arguments (`<required>`, `[optional]`), and a collapsed `<details>` block with the summary "Options" holding the 3 to 8 major options. Never put the heading inside `<details>`, because its anchor is what links point to.
- **Option and argument lines:** the name in backticks, a colon, then a one-line description. Short and long forms are separate backtick spans, joined by a comma and a space outside the backticks: `-b <name>`, `--branch=<name>`. A negated pair is written the same way: `--single-branch`, `--no-single-branch`. Add facts as nested sub-bullets, only when they matter, always with these labels in this order: **Valid values:**, **Default:**, **Note:**, **Config:**. The **Config:** fact is a link to the setting's entry in `config.md`, added in the same commit as that entry. Put everything literal in backticks: placeholders, values, variables and paths. A bare `<name>` disappears from the page, because the browser reads it as an HTML tag. Do not use raw HTML for layout, such as line breaks or bold tags.
- **Config entry:** `config.md` opens with one paragraph on where the configuration lives and how scopes apply, once for the whole page. Settings are grouped by relation and use case: one `##` heading per group, named after the topic, and one `###` heading per setting, named exactly as it is written in the config (`init.defaultBranch`). Under each setting: a one-line description, a **Use it to:** line, an **Example:** showing the file form or the command that sets it, then the labelled facts (**Valid values:**, **Default:**, **Note:**) and **Used by:**, a link to the command or option that reads it. Check the heading's anchor in the build, because characters such as dots are dropped from ids.
- **Tools you run directly** (`pytest`, `curl`): the first entry is named after the tool, for example `## pytest`. Its path or file arguments go in the Arguments block, and flags like `-v` go in the Options block.
- **Tools with subcommands** (`git`, `docker`): each subcommand is its own entry, headed by the full command (`## git status`). Options that apply to every subcommand go in one extra entry headed `## git (global options)`, the only heading that is not a typed command. It has the usual description, purpose line and example, then an Options block and no Arguments block. Its anchor should be `#git-global-options`. Confirm it when you write the first link to it.
- **Version and help flags:** `--version` and `--help` stay in the "Version and Help" block and are never separate entries.
- **Troubleshooting entry:** symptom as the heading, then **Cause** (why it happens) and **Fix**. State the cause, not only the fix.
- **Badges:** no badge means it works on any machine. Syntax is in the comment at the top of `templates/tool/commands.md`, and the colors are explained on the legend page.

## Safety

Never commit secrets, tokens, internal hostnames, company details, or personal paths (including your Windows username). Check pasted errors and outputs before saving them.

## Commits

Format: `Tool: Title Case Message`. Prefixes for non-tool work: `Site`, `CI`, `Deps`, `Repo`. One tool per commit.

| What                    | Example                                  |
| ----------------------- | ---------------------------------------- |
| First commit for a tool | `Git: Add Index And Version Help`        |
| A command entry         | `Git: Add Status Entry`                  |
| A config group          | `Git: Add Init Config`                   |
| A troubleshooting entry | `Git: Add Rejected Push Troubleshooting` |
| A correction            | `Git: Fix Commit Options`                |

## Before every commit

```bash
pnpm format
pnpm format-check
pnpm check
pnpm build
git status
```

For a tool's first commit, also run `ls dist` and confirm the folder name is lowercase.
