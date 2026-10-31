# Security Policy

## Supported version

| Version | Supported |
|---|---|
| 1.0.x | Yes |
| Earlier | No |

## Security design

- World-level content mutations and exports require a Game Master.
- Actor mutations require actor ownership or Game Master access.
- Feature controls verify installation state, level, feature Item presence, and resources.
- Imported JSON is parsed and validated against module identity and schema contracts before document creation.
- Destructive dashboard actions require confirmation by default.
- Operation-log retention is bounded to 50 entries.
- Runtime code does not use `eval`, the `Function` constructor, direct `innerHTML` assignment, or known private Foundry APIs.
- The installation archive excludes tests, tools, Git metadata, package metadata, reports, and development files.

## Reporting

Report suspected vulnerabilities privately through GitHub's private vulnerability reporting:

```text
https://github.com/Runyth/foundry-runyth-order-class-heavenly-restriction/security/advisories/new
```

Do not include world exports, access tokens, private keys, or player information in a public issue. Include the module version, Foundry build, D&D 5e system version, reproduction steps, and relevant console output. Do not publish exploit details before a fix is available.
