export const REPO_FULL_NAME = "cloud-itonami/app-itonami-sre" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-sre-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sremonitoring" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSre" as const;
export const ONTOLOGY_DISPLAY_NAME = "SRE Monitoring Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for monitoring application liveness, smoke testing, and issue triage across the etzhayyim application portfolio via MCP backend integration." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "sreMonitoringToRepositoryAnchor",
    "fromObject": "MonitoredApplication",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "sreMonitoringToCanonicalParent",
    "fromObject": "MonitoredApplication",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 5 as const;
export const SDK_PACKAGE_NAME = "@itonami/sre-monitoring-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MonitoredApplication": "entityId",
  "HealthCheckResult": "entityId",
  "MatrixIssueRoom": "entityId",
  "McpBackendMethod": "entityId",
  "CustodyRecord": "entityId",
  "SreToolbarExtension": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "run-liveness-probe": {
    "objectType": "HealthCheckResult",
    "primaryKey": "entityId"
  },
  "trigger-smoke-test-suite": {
    "objectType": "MonitoredApplication",
    "primaryKey": "entityId"
  },
  "file-issue-to-matrix": {
    "objectType": "MatrixIssueRoom",
    "primaryKey": "entityId"
  },
  "verify-custody-attestation": {
    "objectType": "CustodyRecord",
    "primaryKey": "entityId"
  },
  "register-mcp-method": {
    "objectType": "McpBackendMethod",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
