# Import and Export

## World import

The canonical package is validated before any document write. The import uses module source flags rather than names, making it repeatable across renamed folders and translated interfaces.

Expected result:

- 7 feature Items
- 1 subclass Item
- 8 managed world Items total

## Export envelope

The export includes:

- Export schema version.
- Module ID and version.
- ISO timestamp.
- Foundry and D&D 5e version metadata.
- Canonical subclass content.
- Imported world Item summary.
- Actor installation summary.

The export does not contain full actor documents, secrets, chat logs, or user credentials.

## Import validation

An imported file is rejected when:

- It is not valid JSON.
- Its schema version is unsupported.
- Its module ID differs.
- Its content package has the wrong module identity.
- It does not target Fighter.
- It does not contain exactly the seven canonical feature records.
- Feature IDs, levels, or required content fields are invalid.

## Compatibility guarantees

Exports are designed for the same module schema. Future schema changes must include an explicit migration rather than silently accepting incompatible content.
