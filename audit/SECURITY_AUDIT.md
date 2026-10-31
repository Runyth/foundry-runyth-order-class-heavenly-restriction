# Security Audit

## Threat model

Reviewed risks include unauthorised world mutation, unauthorised actor mutation, malformed imports, duplicate creation, content deletion scope, stale feature access, code injection, HTML injection, unbounded logs, and developer-file leakage.

## Controls

| Risk | Control | Result |
|---|---|---|
| Player world mutation | Explicit Game Master assertion | Pass |
| Unowned actor mutation | Owner/Game Master assertion | Pass |
| Higher-level feature use | Server-side Fighter level check | Pass |
| Missing feature use | Managed embedded Item presence check | Pass |
| Exhausted resources | Immutable consume-at-zero guard | Pass |
| Malformed or foreign JSON | Envelope and content validation | Pass |
| Duplicate world Items | Source-flag idempotent upsert | Pass |
| Overbroad deletion | Canonical source-flag filter | Pass |
| Injection | Escaped dynamic chat content; no dynamic evaluation; regex compilation guarded | Pass |
| Deleted picker folder | Fail-closed empty result prevents accidental actor-scope expansion | Pass |
| Log growth | 50-entry retention limit | Pass |
| Installer leakage | Runtime allowlist and forbidden-file checks | Pass |
| Source-archive identity leakage | Staged Git config is rewritten; publication scan rejects credentials and workstation paths | Pass |

## Residual risk

Third-party modules can alter D&D 5e Items, hooks, Active Effect semantics, or free-form requirement structures. The module fails closed for its own privileged operations but cannot guarantee behavior after arbitrary external mutation.
