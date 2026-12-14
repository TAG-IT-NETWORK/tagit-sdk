# SDK review guide

Review the exact PR head against the current base in two separate passes, one for correctness and one for security. Repeat both if either revision changes.
Keep sensitive findings private under the [reporting policy](https://github.com/TAG-IT-NETWORK/.github/blob/main/SECURITY.md). Omit findings and secrets from PRs, issues, logs and artifacts.

## Code Review Rules

- Verify public API and type compatibility. Check chain identifiers, ABI encoding and integer precision against the intended release.
- Keep reads separate from writes. Confirm that rejected requests do not submit transactions and that errors exclude signer material and provider credentials.

## Validation

Use mock providers and synthetic accounts. Exercise success, rejection and wrong-network cases. Check types, tests and build using the current package scripts without publishing.
Use synthetic data and existing free tools only. Never sign, deploy or publish during review. Record what passed and what could not run.
