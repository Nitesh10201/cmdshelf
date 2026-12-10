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

- `[<TOOL@VERSION>]...`: Tool to add to the config file.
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

## mise install

Install the tools in your config, or specific tool versions.

**Use it to:** Install the tools your config requests that are not installed yet, or install specific tool versions.

**Example:**

```bash
mise install -v node@24 python@3.13
```

<details>
<summary>Arguments</summary>

- `[<TOOL@VERSION>]...`: Tools to install.
  - **Note:** Repeat it to install several tools. With no arguments, installs every tool version your config requests that is not installed yet. Installing does not add a tool to your config, so a tool you have not configured is not on `PATH`.

</details>

<details>
<summary>Options</summary>

- `-f`,`--force`: Reinstall even if already installed.
  - **Note:** With no `TOOL` arguments, reinstalls every configured tool.
- `-n`,`--dry-run`: Show what would be installed, without installing anything.
- `-v`,`--verbose`: Show installer output.
  - **Note:** Prints each backend's download, configure, and compile output.
- `--minimum-release-age <AGE>`: Only install versions released before a date or at least a duration ago.
  - **Valid values:** Absolute dates (such as `2024-06-01`), Relative durations (such as `90d` or `1y`).
- `-j <JOBS>`,`--jobs <JOBS>`: How many tools to install in parallel.
  - **Default:** `jobs` setting.
  - **Note:** Values below 1 are treated as 1.
- `--include-task-tools`: Also install tools required by tasks in the current scope.
  - **Note:** This prepares task tools without running task commands or dependencies.
- `--include-lazy`: Also install tools configured with `lazy = true`.
  - **Note:** By default, a bare `mise install` leaves lazy tools to be installed the first time you run one of their commands.
- `--monorepo`: Also install tools from every config root in `[monorepo].config_roots`.
  - **Note:** Requires `monorepo_root = true` and an explicit `config_roots` list in the monorepo root's config. Uses the active `MISE_ENV`.

</details>

## mise unuse

Remove tool requests from config files and prune unused installations.

**Use it to:** Remove a tool's version request from your config, uninstalling it if nothing else still needs it.

**Example:**

```bash
mise unuse --no-prune node@24 python@3.13
```

<details>
<summary>Arguments</summary>

- `<INSTALLED_TOOL@VERSION>...`: Tools to remove from the config, with the version written as in the config.
  - **Note:** Repeat it to remove several tools.

</details>

<details>
<summary>Options</summary>

- `--no-prune`: Do not also prune the installed version.
  - **Note:** Without `--no-prune`, the installed versions the arguments name are pruned, but only when no remaining tracked config or tool stub needs them; mise says which file keeps one. A tool named without a version has all of its unused versions pruned.
- `-g`,`--global`: Remove tools from global config file (`~/.config/mise/config.toml`) instead of the local one.
- `-e <ENV>`,`--env <ENV>`: Edit mise.<ENV>.toml in the current directory, or .mise.<ENV>.toml if that exists.
  - **Note:** Not the same as the global -E, which only chooses which config files are loaded.
- `-p <PATH>`,`--path <PATH>`: Remove tools from this config file, or the config file in this directory.

</details>

## mise uninstall

Remove installed tool versions.

**Use it to:** Remove installed tool versions without editing your config files.

**Example:**

```bash
mise uninstall node@22.0.0
```

<details>
<summary>Arguments</summary>

- `[<INSTALLED_TOOL@VERSION>]...`: Tools to uninstall.
  - **Note:** Repeat it to uninstall several tools. Removes installed versions but does not edit `mise.toml`. `TOOL` can be left out when you pass `--all` or `--project`.

</details>

<details>
<summary>Options</summary>

- `-n`,`--dry-run`: Show what would change without changing anything.
- `--project`: Remove the installed versions the nearest project config requests.
  - **Note:** The project is the nearest directory, starting at the current one and moving up, that has a mise config file. It lists what it will remove and asks for confirmation unless `--yes` or a `--dry-run` is given. Tools set to a `path:` or `system` version are never removed.
- `-a`,`--all`: Remove every installed version of the named tools, or of every tool when none is named.
  - **Note:** Without `--all` a tool name or version prefix must match exactly one installed version.

</details>
