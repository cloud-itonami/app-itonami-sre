<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-sre — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-sre-v1`
- **Display Name**: SRE Monitoring Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `sreMonitoringToRepositoryAnchor` -> `gov.RepositoryAnchor`, `sreMonitoringToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `MonitoredApplication` (PK: `entityId`) — An application under SRE liveness and smoke monitoring within the etzhayyim portfolio.
- `HealthCheckResult` (PK: `entityId`) — A single liveness probe outcome for a monitored application.
- `MatrixIssueRoom` (PK: `entityId`) — A Matrix room where SRE-detected issues are triaged and discussed.
- `McpBackendMethod` (PK: `entityId`) — A method exposed by the Go MCP backend for SRE monitoring operations.
- `CustodyRecord` (PK: `entityId`) — Cryptographic custody attestation binding repository artifacts to their source origin.
- `SreToolbarExtension` (PK: `entityId`) — A browser extension component providing SRE toolbar UI for operator interaction.
