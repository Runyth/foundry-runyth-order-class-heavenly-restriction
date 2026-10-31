# Contributing

## Licence

The source code is `AGPL-3.0-or-later`. Keep the `SPDX-License-Identifier` header at the top of `.mjs` files. Homebrew subclass content remains [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

## Publication

Do not commit workstation paths, access tokens, private keys, player names, or world exports. The publication scan rejects those patterns. Release archives must not contain a developer Git configuration.

## Branch policy

Use `master` as the default branch. Create focused feature or fix branches only when collaboration requires them. Agent-specific branches are not part of this repository workflow.

## Test-driven workflow

1. Add or update a test that expresses the intended behavior.
2. Run the smallest relevant test command and confirm the new test fails for the expected reason.
3. Commit the test with a capitalised `Test:` message.
4. Implement the smallest complete production change.
5. Run `npm run check`.
6. Commit the implementation with the appropriate capitalised type.
7. Update documentation and audit reports.

## Commit format

Use a capitalised Conventional Commit type and an imperative description.

Examples:

- `Feat: Add actor installation workflow`
- `Fix: Enforce subclass feature level gates`
- `Test: Define permission and installation guards`
- `Docs: Add compatibility and audit reports`
- `Prog: Add reproducible release packaging`
- `Release: Prepare version 1.0.2`

Do not use `Chore:`. Use `Prog:` for progress-oriented repository work.

## Required checks

```bash
npm ci
npm run check
```

`npm run check` runs formatting, tests with coverage, manifest and content validation, static API/security audit, installer build, and installer-purity verification.

## Compatibility policy

- Use public Foundry v13 APIs.
- Use `ApplicationV2` for new applications.
- Do not add ApplicationV1 classes, legacy dialogs, deprecated utilities, private API calls, dynamic evaluation, or direct HTML injection.
- Keep D&D 5e integrations within the declared 5.2–5.3 compatibility line unless a versioned migration is deliberately released.
- Preserve `flags.runyth-order.source` identity and the module ID.

## Localisation policy

All interface strings must be stored in `lang/en.json`. Additional languages should use separate Foundry language files and manifest entries. Do not add a dashboard language selector.
