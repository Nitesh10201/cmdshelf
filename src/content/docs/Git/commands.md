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

- `--bare`: Create a bare repository.
- `--object-format=<format>`: Specify the given object `<format>` (hash algorithm) for the repository.
  - **Valid values:** `sha1` and (if enabled) `sha256`.
  - **Default:** `sha1`.
  - **Note:** A SHA-256 repository at present cannot share work with regular SHA-1 repositories.
- `--template=<template-directory>`: Specify the directory from which templates will be used.
- `--separate-git-dir=<git-dir>`: Instead of initializing the repository as a directory to either `$GIT_DIR` or `./.git/`, create a text file there containing the path to the actual repository.
  - **Note:** If this is a reinitialization, the repository will be moved to the specified path.
- `-b <branch-name>, --initial-branch=<branch-name>`: Use `<branch-name>` for the initial branch in the newly created repository.
  - **Default:** `master`.
- `-q, --quiet`: Only print error and warning messages; all other output will be suppressed.

</details>
