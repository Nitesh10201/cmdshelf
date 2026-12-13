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
- `--template=<template-directory>`: Specify the directory from which templates will be used.
- `-q`,`--quiet`: Only print error and warning messages; all other output will be suppressed.

</details>
