# Release Process

## Preconditions

- Working tree clean.
- `master` checked out.
- Version aligned in `package.json`, `package-lock.json`, `module.json`, and `scripts/constants.mjs`.
- Changelog updated.
- Documentation and audits updated.

## Local release

```bash
npm ci
npm run check
npm run package:release
```

The packaging command creates:

1. Full source repository ZIP, including Git history with a reconstructed, credential-free Git configuration. Developer identity, signing keys, remotes, and credential helpers are not archived.
2. Runtime-only install ZIP.
3. Documentation, reports, audits, changelog, and test-results ZIP.
4. SHA-256 checksum file.

## Git release

```bash
git status --short
git log --oneline --decorate -20
git tag -a v1.0.2 -m "Release: Runyth Order: Class Heavenly Restriction v1.0.2"
git push origin master
git push origin v1.0.2
```

The repository's tagged-release workflow reruns all checks and publishes the runtime archive and manifest.

## Release verification

- Inspect archive file lists.
- Extract each archive into a temporary directory.
- Parse every JSON file.
- Confirm the install ZIP has one top-level module-ID directory.
- Confirm the source ZIP contains `.git/HEAD`, a credential-free `.git/config`, and no generated release archives, developer identity, or workstation paths.
- Confirm the documentation ZIP contains no runtime secrets or Git object database.
- Compare SHA-256 checksums after transfer.
