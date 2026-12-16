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

export const objZaAgentNode = defineObject({
  apiName: "ZaAgentNode",
  displayName: "Agent Node",
  pluralDisplayName: "Agent Nodes",
  description: "A registered agent node in the za coordination substrate that holds a lease and participates in the work graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeLabel: str(),
    registrationTimestamp: ts(),
    leaseActive: bool(),
    heartbeatIntervalSeconds: int(),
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

export const objZaProposal = defineObject({
  apiName: "ZaProposal",
  displayName: "Coordinator Proposal",
  pluralDisplayName: "Coordinator Proposals",
  description: "A proposal emitted by the coordinator intelligence node indicating which pending agent-write to advance next.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalDigest: str(),
    emissionTimestamp: ts(),
    confidenceScore: dbl(),
    targetWorkUnitId: str(),
    isApproved: bool(),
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

export const objZaGovernorVerdict = defineObject({
  apiName: "ZaGovernorVerdict",
  displayName: "Governor Verdict",
  pluralDisplayName: "Governor Verdicts",
  description: "The independent censor verdict on a coordinator proposal, enforcing the invariant that proposals materialize only if the proposing agent holds a valid lease.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verdictDigest: str(),
    verdictTimestamp: ts(),
    admitted: bool(),
    rejectionReason: str(),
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

export const objZaWorkUnit = defineObject({
  apiName: "ZaWorkUnit",
  displayName: "Work Unit",
  pluralDisplayName: "Work Units",
  description: "A discrete unit of agent work tracked in the za coordination substrate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workLabel: str(),
    priority: int(),
    createdTimestamp: ts(),
    completed: bool(),
    estimatedDurationMs: int(),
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

export const objZaStateGraph = defineObject({
  apiName: "ZaStateGraph",
  displayName: "State Graph",
  pluralDisplayName: "State Graphs",
  description: "A langgraph-clj StateGraph instance deployed for the za-actor coordination substrate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    graphDigest: str(),
    deploymentTimestamp: ts(),
    nodeCount: int(),
    edgeCount: int(),
    isActive: bool(),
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

export const objZaAuditLedgerEntry = defineObject({
  apiName: "ZaAuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only audit ledger entry recording governance events in the za coordination substrate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventDigest: str(),
    recordedTimestamp: ts(),
    eventType: str(),
    actorNodeId: str(),
    immutable: bool(),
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

export const linkProposesWorkUnit = defineLink({
  apiName: "proposesWorkUnit",
  one: {
    object: objZaProposal,
    metadata: {
      apiName: "targetedWorkUnits",
      displayName: "targetedWorkUnits",
      pluralDisplayName: "targetedWorkUnits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objZaWorkUnit,
    metadata: {
      apiName: "proposingProposals",
      displayName: "proposingProposals",
      pluralDisplayName: "proposingProposals",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCensorsProposal = defineLink({
  apiName: "censorsProposal",
  one: {
    object: objZaGovernorVerdict,
    metadata: {
      apiName: "censoredProposals",
      displayName: "censoredProposals",
      pluralDisplayName: "censoredProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objZaProposal,
    metadata: {
      apiName: "censoringVerdict",
      displayName: "censoringVerdict",
      pluralDisplayName: "censoringVerdict",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHoldsLeaseOnNode = defineLink({
  apiName: "holdsLeaseOnNode",
  one: {
    object: objZaAgentNode,
    metadata: {
      apiName: "leasedWorkUnits",
      displayName: "leasedWorkUnits",
      pluralDisplayName: "leasedWorkUnits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objZaWorkUnit,
    metadata: {
      apiName: "leasingNode",
      displayName: "leasingNode",
      pluralDisplayName: "leasingNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeploysStateGraph = defineLink({
  apiName: "deploysStateGraph",
  one: {
    object: objZaAgentNode,
    metadata: {
      apiName: "deployedStateGraphs",
      displayName: "deployedStateGraphs",
      pluralDisplayName: "deployedStateGraphs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objZaStateGraph,
    metadata: {
      apiName: "deployingNode",
      displayName: "deployingNode",
      pluralDisplayName: "deployingNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRecordsLedgerEntry = defineLink({
  apiName: "recordsLedgerEntry",
  one: {
    object: objZaGovernorVerdict,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objZaAuditLedgerEntry,
    metadata: {
      apiName: "recordedByVerdict",
      displayName: "recordedByVerdict",
      pluralDisplayName: "recordedByVerdict",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "zaActorZaCoordinationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "zaActorZaCoordinationGovernedRecords",
      displayName: "zaActorZaCoordinationGovernedRecords",
      pluralDisplayName: "zaActorZaCoordinationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objZaAgentNode,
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
  apiName: "zaActorZaCoordinationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "zaActorZaCoordinationDomainItems",
      displayName: "zaActorZaCoordinationDomainItems",
      pluralDisplayName: "zaActorZaCoordinationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objZaAgentNode,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterAgentNode = defineCreateObjectAction({
  objectType: objZaAgentNode,
  apiName: "register-agent-node",
  displayName: "Register Agent Node",
  description: "Registers a new agent node in the za coordination substrate with lease and egress posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeLabel: reqStr(),
    registrationTimestamp: reqTs(),
    leaseActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitCoordinatorProposal = defineCreateObjectAction({
  objectType: objZaProposal,
  apiName: "emit-coordinator-proposal",
  displayName: "Emit Coordinator Proposal",
  description: "Emits a new proposal from the coordinator intelligence node targeting a pending work unit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalDigest: reqStr(),
    emissionTimestamp: reqTs(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCensorProposalVerdict = defineCreateObjectAction({
  objectType: objZaGovernorVerdict,
  apiName: "censor-proposal-verdict",
  displayName: "Censor Proposal Verdict",
  description: "Issues a governor verdict on a coordinator proposal, enforcing the lease invariant.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verdictDigest: reqStr(),
    verdictTimestamp: reqTs(),
    admitted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployStateGraph = defineCreateObjectAction({
  objectType: objZaStateGraph,
  apiName: "deploy-state-graph",
  displayName: "Deploy State Graph",
  description: "Deploys a new langgraph-clj StateGraph instance for the coordination substrate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    graphDigest: reqStr(),
    deploymentTimestamp: reqTs(),
    nodeCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objZaAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable entry to the append-only audit ledger recording a governance event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventDigest: reqStr(),
    recordedTimestamp: reqTs(),
    eventType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
