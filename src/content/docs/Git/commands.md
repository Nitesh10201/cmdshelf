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

Create a new Git repository, or safely initialize an existing one again.

**Use it to:** Start tracking a project folder with Git by creating its repository.

**Example:**

```bash
git init -b main
```

<details>
<summary>Arguments</summary>

- `[<directory>]`: The directory where the Git repository is created.
  - **Default:** The current directory.
  - **Note:** If the directory does not exist, it creates that directory before initializing.

</details>

<details>
<summary>Options</summary>

- `-b <branch-name>`,`--initial-branch=<branch-name>`: Sets the name of the first branch in the new repository.
  - **Default:** `master`.
  - **Note:** Git plans to change the default to `main` in Git 3.0.
- `--bare`: Creates a repository that holds only Git's internal data, with no working files to edit.
- `-q`,`--quiet`: Hides normal output and shows only errors and warnings.
- `--template=<template-directory>`: Copies the starting files for the new repository from this directory instead of the default template directory.

</details>

## git clone

Copy an existing repository into a new local directory.

**Use it to:** Make a local copy of an existing repository and check out its initial branch.

**Example:**

```bash
git clone https://github.com/octocat/Hello-World.git MyFirstRepo
```

<details>
<summary>Arguments</summary>

- `<repository>`: The repository to copy from, given as a remote address or a local path.
- `[<directory>]`: The folder where the copy is placed.
  - **Default:** The repository's name taken from the source, without `.git` (`https://github.com/octocat/Hello-World.git` gives `Hello-World`).
  - **Note:** You can clone into a folder that already exists only if it is empty.

</details>

<details>
<summary>Options</summary>

- `-b <name>`,`--branch <name>`: Instead of pointing the newly created `HEAD` to the branch pointed to by the cloned repository’s `HEAD`, point to `<name>` branch instead.
  - **Note:** In a non-bare repository, this is the branch that will be checked out. `--branch` can also take tags and detaches the `HEAD` at that commit in the resulting repository.
- `--depth <depth>`: Create a shallow clone with a history truncated to the specified number of commits.
  - **Note:** Implies `--single-branch` unless `--no-single-branch` is given to fetch the histories near the tips of all branches. If you want to clone submodules shallowly, also pass `--shallow-submodules`.
- `--recurse-submodules[=<pathspec>]`: After the clone is created, initialize and clone submodules within based on the provided `<pathspec>`.
  - **Note:** If no `=<pathspec>` is provided, all submodules are initialized and cloned. This option can be given multiple times for pathspecs consisting of multiple entries.
- `--single-branch`,`--no-single-branch`: Clone only the history leading to the tip of a single branch, either specified by the `--branch` option or the primary branch remote’s `HEAD` points at.
  - **Note:** If the `HEAD` at the remote did not point at any branch when `--single-branch` clone was made, no remote-tracking branch is created.
- `--filter=<filter-spec>`: Use the partial clone feature and request that the server sends a subset of reachable objects according to a given object filter.
  - **Valid Values:** `blob:none`,`blob:limit=<n>[kmg]`(`<n>` for number of bytes or units and suffixes `k`, `m` and `g` for name units in KiB, MiB, or GiB),`object:type=(tag|commit|tree|blob)`,`sparse:oid=<blob-ish>`,`tree:<depth>`,`sparse:path=<path>`,`combine:<filter1>+<filter2>+...<filterN>`
- `--sparse`: Employ a sparse-checkout, with only files in the toplevel directory initially being present.
- `-o <name>`,`--origin <name>`: Instead of using the remote name `origin` to keep track of the upstream repository, use `<name>`.
- `-n`,`--no-checkout`: No checkout of `HEAD` is performed after the clone is complete.
- `--bare`: Make a bare Git repository. That is, instead of creating `<directory>` and placing the administrative files in `<directory>/.git`, make the `<directory>` itself the `$GIT_DIR`.
  - **Note:** This obviously implies the `--no-checkout` because there is nowhere to check out the working tree. Also the branch heads at the remote are copied directly to corresponding local branch heads, without mapping them to `refs/remotes/origin/`. When this option is used, neither remote-tracking branches nor the related configuration variables are created.
- `--mirror`: Set up a mirror of the source repository.
  - **Note:** This implies `--bare`. Compared to `--bare`, `--mirror` not only maps local branches of the source to local branches of the target, it maps all refs (including remote-tracking branches, notes etc.) and sets up a refspec configuration such that all these refs are overwritten by a git remote update in the target repository.
- `--shallow-submodules`,`--no-shallow-submodules`: All submodules which are cloned will be shallow with a depth of 1.
- `--also-filter-submodules`: Also apply the partial clone filter to any submodules in the repository.
  - **Requires:** `--filter` and `--recurse-submodules`.
- `--shallow-since=<date>`: Create a shallow clone with a history after the specified time.
- `--shallow-exclude=<ref>`: Create a shallow clone with a history, excluding commits reachable from a specified remote branch or tag.
  - **Note:** This option can be specified multiple times.
- `-q`,`--quiet`: Operate quietly. Progress is not reported to the standard error stream.

</details>
