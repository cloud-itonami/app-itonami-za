export const REPO_FULL_NAME = "cloud-itonami/app-itonami-za" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-za-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.zaactorcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiZa" as const;
export const ONTOLOGY_DISPLAY_NAME = "Za Actor Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Models the sealed za-actor coordination substrate where a contained intelligence node proposes agent-writes that are censored by an independent governor, enforced via lease-based work-unit governance" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/za-actor-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ZaWorkUnit": "entityId",
  "ZaProposal": "entityId",
  "ZaGovernorVerdict": "entityId",
  "ZaAuditLedgerEntry": "entityId",
  "ZaAgentNode": "entityId",
  "ZaStateGraph": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "emit-coordinator-proposal": {
    "objectType": "ZaProposal",
    "primaryKey": "entityId"
  },
  "censor-proposal-verdict": {
    "objectType": "ZaGovernorVerdict",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "ZaAuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "register-agent-node": {
    "objectType": "ZaAgentNode",
    "primaryKey": "entityId"
  },
  "deploy-state-graph": {
    "objectType": "ZaStateGraph",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
