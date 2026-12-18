# Implementation Guides

This section maps each implementation milestone to exact repository paths, setup commands, source code and verification steps.

## Current source baseline
The repository contains the Phase 02 starter scaffold, Phase 03 database foundation and an initial Phase 04 authentication implementation:
- React/Vite frontend.
- Express API with health endpoint.
- Environment configuration.
- Optional MongoDB connection hook.
- Central 404/error middleware.
- Premium dark dashboard shell.

The MongoDB connection is optional at this initial scaffold stage; no business collections or authentication have been implemented.

## Guides
- [Phase 02 — Project setup and first run](phase-02-project-setup.md)

## How implementation documentation will be organized
Each phase guide should include:
1. Goal and prerequisites.
2. Exact PowerShell commands.
3. Exact file paths to create or update.
4. Complete source code for each file.
5. Explanation of important decisions.
6. How to run the feature.
7. Positive and negative test cases.
8. Common errors and fixes.
9. Acceptance checklist.
10. Git commit command.

Planned guides will be added in dependency order: database foundation, authentication, authorization, institution setup, students, faculty, academics, attendance, examinations, finance and remaining modules. A module is marked implemented only after its source and tests are present and verified.
