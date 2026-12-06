---
title: Commands
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

## Version and Help

```bash
mise --version
```

```bash
mise --help
```

## mise use

Install a tool and add it to configuration.

**Use it to:** Install missing tool versions and record the requests in a config file.

**Example:**

```bash
mise use node@24 python@3.13
```

<details>
<summary>Arguments</summary>

- `[<TOOL@VERSION>]`: Tool to add to the config file.
  - **Note:** Repeat it to add several tools. With no tool, `mise use` opens an interactive selector. Without a version, mise requests `latest` but reuses the newest installed version.

</details>

<details>
<summary>Options</summary>

- `-g`,`--global`: Write to the global config instead of the project config.
  - **Note:** Updates the global config file that already declares the tool, otherwise the file set by the `write_targets.tools` setting, otherwise `~/.config/mise/config.toml`.
- `--pin`: Write the resolved version, such as `20.19.5` for `node@20`.
- `-e <ENV>`,`--env <ENV>`: Write `mise.<ENV>.toml` in the current directory, or `.mise.<ENV>.toml` if that exists.
  - **Note:** Not the same as the global `-E`, which only chooses which config files are loaded.
- `-p <PATH>`,`--path <PATH>`: Write to this config file, or to the config file in this directory.
- `-n`,`--dry-run`: Show what would change without changing anything.
- `--postinstall <COMMAND>`: Command to run after installing the tool.
  - **Note:** Repeat `--postinstall` before each tool to give each tool its own command.
- `--minimum-release-age <MINIMUM_RELEASE_AGE>`: Only install versions released before this date or older than this duration.
  - **Valid values:** Absolute dates (such as `2024-06-01`), Relative durations (such as `90d` or `1y`).

</details>
