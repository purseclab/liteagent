# Multion-Artifacts

The purpose of this repository is to store crawler and actions related code, for use within the cortex repository. The reasoning for making this repository separate is to have separate versioning and commits for features supporting these artifacts.

## Workflow

This repository [git subtrees](https://www.geeksforgeeks.org/git-subtree/), versioned via [tags](https://github.com/MULTI-ON/multion-artifacts/tags) to allow granular control over each artifact.

[Higher level diagram of branching strategy](https://app.excalidraw.com/s/7h0A1H2ESdr/2Lw2KtYRvqf)

### Creating a new release

1. Navigate to the **Actions** tab in your GitHub repository.
2. Select the **Release Workflow**.
3. Click **Run Workflow** and provide the branch name you want to release:
   - If the branch name starts with `crawler/`, the tag will be named `crawler-vX`, where `X` is the current run number.
   - For other branches, the tag will be named `vX`.
4. The release will automatically be created with the appropriate tag and branch information.

#### Example

If you want to create a release from the `crawler/feature-new-update` branch:

1. Go to **Actions** → **Release Workflow**.
2. Click **Run Workflow**, and enter `crawler/feature-new-update` as the branch name.
3. The release will be created with a tag like `crawler-v10`, depending on the run number.

### Branch Naming Conventions

This repository enforces strict branch naming conventions and directory-based changes for `crawler/` and `actions/` directories.

- **Changes to the `crawler/` directory**:
  - Branch name must start with `crawler/`.
  - Example: `crawler/feature-new-update`

- **Changes to the `actions/` directory**:
  - Branch name must start with `actions/`.
  - Example: `actions/fix-deploy-error`

- **Other changes**:
  - Branch name can be anything if you are not modifying `crawler/` or `actions/`.

## Commit Rules

- If you modify files in the `crawler/` or `actions/` directories, ensure the branch name follows the conventions above.
- If no changes are made to these directories, any branch name is allowed.

## Pull Request (PR) Rules

- Branches modifying `crawler/` must start with `crawler/`.
- Branches modifying `actions/` must start with `actions/`.
- Only branches starting with `crawler/` or `actions/` can be merged into `main` if code within those directories have changed.

## Usage

1. Create a branch based on the type of change:

   ```bash
   git checkout -b crawler/new-feature
   ```

2. Make your changes and commit them:

   ```bash
   git add .
   git commit -m "feat(crawler): add new feature"
   ```

3. Push the branch and open a pull request to `main`.

## Installation of this repository as a submodule

This code can be used as a [submodule](https://git-scm.com/book/en/v2/Git-Tools-Submodules). Within cortex, the `multion-artifacts` repository is a submodule (repository within a repository). To sync the latest changes of this repo, do `git submodule update --init --recursive`. Check the cortex README for more information as to how to pull changes from this repository.
To add the crawler to a repo of your choice: `git submodule add git@github.com:MULTI-ON/multion-artifacts.git multion-artifacts`.
