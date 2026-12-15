import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-sre under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMonitoredApplication = defineObject({
  apiName: "MonitoredApplication",
  displayName: "Monitored Application",
  pluralDisplayName: "Monitored Applications",
  description: "An Etzhayyim application endpoint that is subject to periodic liveness and smoke monitoring.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    appSlug: str(),
    endpointUrl: str(),
    isicCode: str(),
    lastProbeTimestamp: ts(),
    probeIntervalSeconds: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHealthCheckResult = defineObject({
  apiName: "HealthCheckResult",
  displayName: "Health Check Result",
  pluralDisplayName: "Health Check Results",
  description: "The outcome of a single liveness or smoke probe against a monitored application.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    status: str(),
    responseTimeMs: dbl(),
    httpStatusCode: int(),
    probeTimestamp: ts(),
    isSmokeTest: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMatrixIssueRoom = defineObject({
  apiName: "MatrixIssueRoom",
  displayName: "Matrix Issue Room",
  pluralDisplayName: "Matrix Issue Rooms",
  description: "A Matrix room where SRE-detected issues are filed and tracked.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    roomId: str(),
    roomName: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSreToolbarExtension = defineObject({
  apiName: "SreToolbarExtension",
  displayName: "SRE Toolbar Extension",
  pluralDisplayName: "SRE Toolbar Extensions",
  description: "A browser extension component that surfaces SRE health data inline via a Svelte toolbar.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    extensionId: str(),
    manifestVersion: int(),
    buildTimestamp: ts(),
    isBuildPassing: bool(),
    svelteVersion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMcpBackendMethod = defineObject({
  apiName: "McpBackendMethod",
  displayName: "MCP Backend Method",
  pluralDisplayName: "MCP Backend Methods",
  description: "A method exposed by the Go MCP backend for SRE operations such as health_check_all.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    methodName: str(),
    isAvailable: bool(),
    avgLatencyMs: dbl(),
    invocationCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCustodyRecord = defineObject({
  apiName: "CustodyRecord",
  displayName: "Custody Record",
  pluralDisplayName: "Custody Records",
  description: "A cryptographic custody attestation verifying file integrity against the source repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceCommit: str(),
    fileCount: int(),
    totalBytes: int(),
    verifiedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasHealthCheckResult = defineLink({
  apiName: "hasHealthCheckResult",
  one: {
    object: objMonitoredApplication,
    metadata: {
      apiName: "healthCheckResults",
      displayName: "healthCheckResults",
      pluralDisplayName: "healthCheckResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHealthCheckResult,
    metadata: {
      apiName: "monitoredApplication",
      displayName: "monitoredApplication",
      pluralDisplayName: "monitoredApplication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFilesIssueToRoom = defineLink({
  apiName: "filesIssueToRoom",
  one: {
    object: objHealthCheckResult,
    metadata: {
      apiName: "issueRooms",
      displayName: "issueRooms",
      pluralDisplayName: "issueRooms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMatrixIssueRoom,
    metadata: {
      apiName: "healthCheckResult",
      displayName: "healthCheckResult",
      pluralDisplayName: "healthCheckResult",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExposesMethod = defineLink({
  apiName: "exposesMethod",
  one: {
    object: objMonitoredApplication,
    metadata: {
      apiName: "mcpMethods",
      displayName: "mcpMethods",
      pluralDisplayName: "mcpMethods",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMcpBackendMethod,
    metadata: {
      apiName: "monitoredApplication",
      displayName: "monitoredApplication",
      pluralDisplayName: "monitoredApplication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSurfacesHealthData = defineLink({
  apiName: "surfacesHealthData",
  one: {
    object: objSreToolbarExtension,
    metadata: {
      apiName: "monitoredApplications",
      displayName: "monitoredApplications",
      pluralDisplayName: "monitoredApplications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMonitoredApplication,
    metadata: {
      apiName: "sreToolbarExtension",
      displayName: "sreToolbarExtension",
      pluralDisplayName: "sreToolbarExtension",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAttestsCustodyOf = defineLink({
  apiName: "attestsCustodyOf",
  one: {
    object: objCustodyRecord,
    metadata: {
      apiName: "monitoredApplications",
      displayName: "monitoredApplications",
      pluralDisplayName: "monitoredApplications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMonitoredApplication,
    metadata: {
      apiName: "custodyRecord",
      displayName: "custodyRecord",
      pluralDisplayName: "custodyRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRunLivenessProbe = defineCreateObjectAction({
  objectType: objMonitoredApplication,
  apiName: "run-liveness-probe",
  displayName: "Run Liveness Probe",
  description: "Executes a liveness probe against the monitored application endpoint and records the result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    appSlug: reqStr(),
    endpointUrl: reqStr(),
    isicCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileIssueToMatrix = defineCreateObjectAction({
  objectType: objMatrixIssueRoom,
  apiName: "file-issue-to-matrix",
  displayName: "File Issue to Matrix",
  description: "Creates a new issue message in the specified Matrix room based on a failed health check.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    roomId: reqStr(),
    roomName: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCustodyAttestation = defineCreateObjectAction({
  objectType: objCustodyRecord,
  apiName: "verify-custody-attestation",
  displayName: "Verify Custody Attestation",
  description: "Re-runs the cryptographic integrity check against the source repository commit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceCommit: reqStr(),
    fileCount: reqInt(),
    totalBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMcpMethod = defineCreateObjectAction({
  objectType: objMcpBackendMethod,
  apiName: "register-mcp-method",
  displayName: "Register MCP Method",
  description: "Registers or updates an MCP backend method in the monitoring catalog.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    methodName: reqStr(),
    isAvailable: reqBool(),
    avgLatencyMs: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTriggerSmokeTestSuite = defineCreateObjectAction({
  objectType: objMonitoredApplication,
  apiName: "trigger-smoke-test-suite",
  displayName: "Trigger Smoke Test Suite",
  description: "Runs the full smoke test suite (Playwright e2e) against the monitored application.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    appSlug: reqStr(),
    endpointUrl: reqStr(),
    isicCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
