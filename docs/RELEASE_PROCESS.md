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

1. `<module-id>-v<version>-src.zip`, the source repository, including Git history with a reconstructed, credential-free Git configuration. Developer identity, signing keys, remotes, and credential helpers are not archived.
2. `<module-id>-v<version>-mod.zip`, the runtime-only install archive. Its top-level directory remains the module ID.
3. `<module-id>-v<version>-doc.zip`, the documentation, reports, audits, changelog, and test-results archive.
4. SHA-256 checksum file.

## Git release

```bash
git status --short
git log --oneline --decorate -20
git tag -s v1.0.4 -m "Release: Runyth Order: Class Heavenly Restriction v1.0.4"
git push github master
git push github v1.0.4
```

The repository's tagged-release workflow reruns all checks and publishes the runtime archive and manifest.

## Release verification

- Inspect archive file lists.
- Extract each archive into a temporary directory.
- Parse every JSON file.
- Confirm the `-mod` ZIP has one top-level module-ID directory.
- Confirm the `-src` ZIP contains `.git/HEAD`, a credential-free `.git/config`, and no generated release archives, developer identity, or workstation paths.
- Confirm the `-doc` ZIP contains no runtime secrets or Git object database.
- Compare SHA-256 checksums after transfer.
