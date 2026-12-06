---
title: Commands
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

## Version and Help

```bash
git --version
```

```bash
git --help
```

## git init

Create an empty Git repository or reinitialize an existing one.

**Use it to:** Start tracking a project folder with Git by creating its repository.

**Example:**

```bash
git init -b main
```

<details>
<summary>Arguments</summary>

- `[<directory>]`: The directory to initialize.
  - **Default:** The current directory.
  - **Note:** If the directory does not exist, it is created.

</details>

<details>
<summary>Options</summary>

- `-b <branch-name>`,`--initial-branch=<branch-name>`: Use `<branch-name>` for the initial branch in the newly created repository.
  - **Default:** `master`.
- `--bare`: Create a bare repository.
- `-q`,`--quiet`: Only print error and warning messages; all other output will be suppressed.
- `--shared[=<permissions>]`: Specify that the Git repository is to be shared amongst several users in a group.
  - **Valid values:** `umask` (same as `false`), `group` (same as `true`), `all` (same as `world` and `everybody`), or a 3-digit octal mode prefixed with `0`, such as `0660`.
  - **Default:** `umask`.
  - **Note:** `--shared` with no value means `group`.
- `--separate-git-dir=<git-dir>`: Instead of initializing the repository as a directory to either `$GIT_DIR` or `./.git/`, create a text file there containing the path to the actual repository.
  - **Note:** If this is a reinitialization, the repository will be moved to the specified path.
- `--template=<template-directory>`: Specify the directory from which templates will be used.

</details>
