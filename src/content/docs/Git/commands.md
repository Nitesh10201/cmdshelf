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

- `-b <name>`,`--branch <name>`: Starts the new repository on the branch you name instead of the one the remote's `HEAD` points to.
  - **Note:** In a normal repository, this is the branch that gets checked out. You can also give a tag, which leaves `HEAD` detached at that commit.
- `--depth <depth>`: Copies only the most recent commits, as many as you give, instead of the full history.
  - **Note:** This turns on `--single-branch`; add `--no-single-branch` to get the recent history of every branch. Submodules are not shallow unless you also pass `--shallow-submodules`.
- `--recurse-submodules[=<pathspec>]`: Initializes and clones submodules right after the clone, limited to the paths you give.
  - **Note:** Without `=<pathspec>`, every submodule is initialized and cloned. You can repeat the option to give several paths.
- `--single-branch`,`--no-single-branch`: Fetches the history of only one branch, either the one from `--branch` or the one the remote's `HEAD` points to.
  - **Note:** If the remote's `HEAD` points at no branch, no remote-tracking branch is created. `--no-single-branch` turns this off.
- `--filter=<filter-spec>`: Asks the server to send only some of the objects now and let Git fetch the rest later when it needs them (a partial clone).
  - **Valid values:**
    - `blob:none`: Leaves out all file contents until Git needs them.
    - `blob:limit=<size>`: Leaves out every file whose size is `<size>` or larger. The size is in bytes and can end in `k`, `m` or `g`.
    - `tree:<depth>`: Limits how many folder levels Git downloads, counted from the top. `tree:0` skips every folder and file, and `tree:1` keeps only the top folder and the files directly in it.
    - `object:type=<type>`: Keeps only objects of the chosen type, which is `tag`, `commit`, `tree` or `blob`, and leaves out the rest.
    - `sparse:oid=<blob-ish>`: Uses a sparse-checkout rules file stored in Git to leave out the files that checkout would not need.
- `-q`,`--quiet`: Runs without showing progress output.
- `--bare`: Creates a repository that holds only Git's data, with the folder itself as the Git directory instead of a `.git` subfolder inside it.
  - **Note:** It implies `--no-checkout`, since there are no working files. Remote branches are copied directly as local branches, and no remote-tracking branches or related settings are created.
- `--mirror`: Copies every ref from the source, not only the branches, so the new repository mirrors it exactly.
  - **Note:** It implies `--bare`. A later `git remote update` overwrites all of those refs to match the source.
- `-n`,`--no-checkout`: Skips checking out files after the clone, so the folder has no working files.
- `-o <name>`,`--origin <name>`: Uses `<name>` instead of `origin` as the remote name for the source repository.
- `--sparse`: Checks out only the files in the top-level folder at first.
  - **Note:** Run `git sparse-checkout` later to bring more folders into the working directory.
- `--shallow-submodules`,`--no-shallow-submodules`: Makes every submodule that gets cloned shallow, with a depth of 1.
- `--shallow-since=<date>`: Copies only the history made after the given date.
- `--shallow-exclude=<ref>`: Copies the history but leaves out commits reachable from the given remote branch or tag.
  - **Note:** You can repeat the option to exclude several refs.
- `--also-filter-submodules`: Applies the `--filter` choice to the submodules as well.
  - **Requires:** `--filter` and `--recurse-submodules`.

</details>
