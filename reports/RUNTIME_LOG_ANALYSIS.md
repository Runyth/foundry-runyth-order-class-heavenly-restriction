# Runtime Log Analysis

## Module-specific finding

The supplied log records this error for Runyth Order 1.0.5 and Heavenly Restriction 1.0.1:

```text
ProviderValidationError: provider.coreApi must be an object.
```

The stack identifies both `runyth-order` and `runyth-order-class-heavenly-restriction`. Version 1.0.1 registered a provider descriptor without the required API compatibility object. Version 1.0.2 supplies `coreApi.minimum` and `coreApi.maximum` as `1.0.0`, adds canonical naming and capability metadata, and catches registration failures so the ready hook continues.

## Performance evidence

The log does not contain a stack trace or timing record tied to dashboard resizing. The resize diagnosis therefore comes from the reproducible configuration and code-path analysis, not from an unsupported claim that the log proves a particular layout function was slow.

## Unrelated entries

The same log includes errors and compatibility warnings explicitly attributed to other packages, including:

- a scene-control collection contract error;
- deprecated global FilePicker access;
- V1 Application construction;
- deprecated global template loading;
- missing external configuration or storage directories;
- font and Active Effect warnings.

These are not changes in this release and are not attributed to Heavenly Restriction without a matching package stack.
