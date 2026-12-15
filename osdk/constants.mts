export const REPO_FULL_NAME = "cloud-itonami/app-itonami-sre" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-sre-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sremonitoring" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSre" as const;
export const ONTOLOGY_DISPLAY_NAME = "Etzhayyim SRE Monitoring Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the app-itonami SRE system that periodically probes application liveness, runs smoke tests, and files issues to Matrix rooms." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "SreToolbarExtension": "entityId",
  "McpBackendMethod": "entityId",
  "CustodyRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "run-liveness-probe": {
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
  },
  "trigger-smoke-test-suite": {
    "objectType": "MonitoredApplication",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
