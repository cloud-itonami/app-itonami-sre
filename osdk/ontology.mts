import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMonitoredApplication = defineObject({
  apiName: "MonitoredApplication",
  displayName: "Monitored Application",
  pluralDisplayName: "Monitored Applications",
  description: "An application under SRE liveness and smoke monitoring within the etzhayyim portfolio.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    appName: str(),
    endpointUrl: str(),
    isicCode: str(),
    lastProbeAt: ts(),
    isLive: bool(),
    smokePassRate: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHealthCheckResult = defineObject({
  apiName: "HealthCheckResult",
  displayName: "Health Check Result",
  pluralDisplayName: "Health Check Results",
  description: "A single liveness probe outcome for a monitored application.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    probeTimestamp: ts(),
    responseTimeMs: int(),
    statusCode: int(),
    isHealthy: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMatrixIssueRoom = defineObject({
  apiName: "MatrixIssueRoom",
  displayName: "Matrix Issue Room",
  pluralDisplayName: "Matrix Issue Rooms",
  description: "A Matrix room where SRE-detected issues are triaged and discussed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    roomAlias: str(),
    issueTitle: str(),
    severity: str(),
    openedAt: ts(),
    isResolved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMcpBackendMethod = defineObject({
  apiName: "McpBackendMethod",
  displayName: "MCP Backend Method",
  pluralDisplayName: "MCP Backend Methods",
  description: "A method exposed by the Go MCP backend for SRE monitoring operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    methodName: str(),
    lastInvokedAt: ts(),
    invocationCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCustodyRecord = defineObject({
  apiName: "CustodyRecord",
  displayName: "Custody Record",
  pluralDisplayName: "Custody Records",
  description: "Cryptographic custody attestation binding repository artifacts to their source origin.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceOrigin: str(),
    fileCount: int(),
    totalBytes: int(),
    attestedAt: ts(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSreToolbarExtension = defineObject({
  apiName: "SreToolbarExtension",
  displayName: "SRE Toolbar Extension",
  pluralDisplayName: "SRE Toolbar Extensions",
  description: "A browser extension component providing SRE toolbar UI for operator interaction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    extensionId: str(),
    version: str(),
    isInstalled: bool(),
    lastDeployedAt: ts(),
    mcpConnectionActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkRaisedInIssueRoom = defineLink({
  apiName: "raisedInIssueRoom",
  one: {
    object: objMonitoredApplication,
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
      apiName: "monitoredApplication",
      displayName: "monitoredApplication",
      pluralDisplayName: "monitoredApplication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInvokesMcpMethod = defineLink({
  apiName: "invokesMcpMethod",
  one: {
    object: objSreToolbarExtension,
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
      apiName: "attestedApplications",
      displayName: "attestedApplications",
      pluralDisplayName: "attestedApplications",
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

export const linkMonitorsViaExtension = defineLink({
  apiName: "monitorsViaExtension",
  one: {
    object: objMonitoredApplication,
    metadata: {
      apiName: "toolbarExtensions",
      displayName: "toolbarExtensions",
      pluralDisplayName: "toolbarExtensions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSreToolbarExtension,
    metadata: {
      apiName: "monitoredApplication",
      displayName: "monitoredApplication",
      pluralDisplayName: "monitoredApplication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "sreMonitoringToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "sreMonitoringGovernedRecords",
      displayName: "sreMonitoringGovernedRecords",
      pluralDisplayName: "sreMonitoringGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMonitoredApplication,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "sreMonitoringToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "sreMonitoringDomainItems",
      displayName: "sreMonitoringDomainItems",
      pluralDisplayName: "sreMonitoringDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMonitoredApplication,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRunLivenessProbe = defineCreateObjectAction({
  objectType: objHealthCheckResult,
  apiName: "run-liveness-probe",
  displayName: "Run Liveness Probe",
  description: "Executes a liveness probe against a monitored application and records the result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    probeTimestamp: reqTs(),
    responseTimeMs: reqInt(),
    statusCode: reqInt(),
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
  description: "Initiates a full smoke test suite run against the target application.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    appName: reqStr(),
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
  description: "Creates a new issue room entry in Matrix when a monitored application fails health checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    roomAlias: reqStr(),
    issueTitle: reqStr(),
    severity: reqStr(),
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
  description: "Runs cryptographic verification of the custody attestation against the source origin.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceOrigin: reqStr(),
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
  description: "Registers a new MCP backend method for SRE monitoring operations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    methodName: reqStr(),
    lastInvokedAt: reqTs(),
    invocationCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
