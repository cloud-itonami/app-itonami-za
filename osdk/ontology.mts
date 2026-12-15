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
  description: "Common governed interface for cloud-itonami/app-itonami-za under ADR-2608130100 and ADR-0093.",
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

export const objZaWorkUnit = defineObject({
  apiName: "ZaWorkUnit",
  displayName: "Work Unit",
  pluralDisplayName: "Work Units",
  description: "A discrete unit of agent work governed by a lease; represents a pending agent-write that the coordinator may propose to advance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workUnitName: str(),
    targetPath: str(),
    isProtected: bool(),
    leaseExpiry: ts(),
    priorityScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objZaProposal = defineObject({
  apiName: "ZaProposal",
  displayName: "Coordinator Proposal",
  pluralDisplayName: "Coordinator Proposals",
  description: "A proposal emitted by the contained intelligence node (coordinator) to advance a specific pending agent-write; proposals are advisory only and never directly mutate state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposedWorkUnitId: str(),
    rationale: str(),
    confidence: dbl(),
    proposedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objZaGovernorVerdict = defineObject({
  apiName: "ZaGovernorVerdict",
  displayName: "Governor Verdict",
  pluralDisplayName: "Governor Verdicts",
  description: "The independent censor's decision on a coordinator proposal; enforces the invariant that a proposal materializes only if the proposing agent holds the lease and the gate passes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalId: str(),
    gatePassed: bool(),
    leaseValid: bool(),
    verdictAt: ts(),
    rejectionReason: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objZaAuditLedgerEntry = defineObject({
  apiName: "ZaAuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only record in the audit ledger capturing every proposal, verdict, and materialized write for full traceability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    relatedEntityId: str(),
    recordedAt: ts(),
    payloadHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objZaAgentNode = defineObject({
  apiName: "ZaAgentNode",
  displayName: "Agent Node",
  pluralDisplayName: "Agent Nodes",
  description: "A deployed agent instance within the za-actor fleet that holds leases on work units and submits proposals through the coordination substrate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeName: str(),
    activeLeaseCount: int(),
    lastHeartbeat: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objZaStateGraph = defineObject({
  apiName: "ZaStateGraph",
  displayName: "State Graph",
  pluralDisplayName: "State Graphs",
  description: "The langgraph-clj StateGraph instance that orchestrates the za-actor coordination flow from proposal through governor censorship to materialized write.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    graphVersion: str(),
    nodeCount: int(),
    edgeCount: int(),
    lastDeployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWorkUnitProposals = defineLink({
  apiName: "workUnitProposals",
  one: {
    object: objZaWorkUnit,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objZaProposal,
    metadata: {
      apiName: "workUnit",
      displayName: "workUnit",
      pluralDisplayName: "workUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalGovernedVerdict = defineLink({
  apiName: "proposalGovernedVerdict",
  one: {
    object: objZaProposal,
    metadata: {
      apiName: "verdicts",
      displayName: "verdicts",
      pluralDisplayName: "verdicts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objZaGovernorVerdict,
    metadata: {
      apiName: "governedProposal",
      displayName: "governedProposal",
      pluralDisplayName: "governedProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAgentNodeHoldsLease = defineLink({
  apiName: "agentNodeHoldsLease",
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
      apiName: "holdingAgent",
      displayName: "holdingAgent",
      pluralDisplayName: "holdingAgent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerdictRecordedInLedger = defineLink({
  apiName: "verdictRecordedInLedger",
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
      apiName: "recordedVerdict",
      displayName: "recordedVerdict",
      pluralDisplayName: "recordedVerdict",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStateGraphOrchestrates = defineLink({
  apiName: "stateGraphOrchestrates",
  one: {
    object: objZaStateGraph,
    metadata: {
      apiName: "orchestratedProposals",
      displayName: "orchestratedProposals",
      pluralDisplayName: "orchestratedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objZaProposal,
    metadata: {
      apiName: "orchestratingGraph",
      displayName: "orchestratingGraph",
      pluralDisplayName: "orchestratingGraph",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionEmitCoordinatorProposal = defineCreateObjectAction({
  objectType: objZaProposal,
  apiName: "emit-coordinator-proposal",
  displayName: "Emit Coordinator Proposal",
  description: "Creates a new proposal on a pending ZaWorkUnit, proposing it for advancement through the governor gate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposedWorkUnitId: reqStr(),
    rationale: reqStr(),
    confidence: reqDbl(),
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
  description: "Issues a governor verdict on a pending proposal, checking lease validity and gate passage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalId: reqStr(),
    gatePassed: reqBool(),
    leaseValid: reqBool(),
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
  description: "Appends a new immutable entry to the audit ledger recording a proposal, verdict, or materialized write event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    relatedEntityId: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterAgentNode = defineCreateObjectAction({
  objectType: objZaAgentNode,
  apiName: "register-agent-node",
  displayName: "Register Agent Node",
  description: "Registers a new agent node into the za-actor fleet and initializes its lease tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeName: reqStr(),
    activeLeaseCount: reqInt(),
    lastHeartbeat: reqTs(),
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
  description: "Deploys a new version of the langgraph-clj StateGraph that orchestrates the coordination flow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    graphVersion: reqStr(),
    nodeCount: reqInt(),
    edgeCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
