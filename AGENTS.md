# Agent Guidelines

All AI agents working on this repository must adhere to the following rules and instructions.

## Git Commit Style: Conventional Commits (Angular Specification)

You must use **Conventional Commits** following the Angular specification for all git commits.

### Format
```
<type>(<scope>): <subject>

[optional body]

[optional footer(s)]
```

### Types
- **feat**: A new feature (e.g., adding a new page, printable layout)
- **fix**: A bug fix (e.g., fixing mobile overflow, correcting styling/alignment)
- **docs**: Documentation-only changes (e.g., updating README.md, AGENTS.md)
- **style**: Changes that do not affect the meaning of the code (white-space, formatting, missing semi-colons, etc.)
- **refactor**: A code change that neither fixes a bug nor adds a feature
- **perf**: A code change that improves performance
- **test**: Adding missing tests or correcting existing tests
- **build**: Changes that affect the build system or external dependencies (e.g., npm packages, scripts)
- **ci**: Changes to CI/CD configuration files and scripts (e.g., GitHub Actions workflows)
- **chore**: General repository chores that don't modify source or test files

### Examples
- `feat(cv): add printable CV layout`
- `fix(contact): prevent email address text overflow on mobile`
- `docs(readme): update build instructions`
- `ci(deploy): add GitHub Actions workflow`
- `style(nav): fix margin and padding alignment`
