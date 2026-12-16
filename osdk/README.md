<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-za — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-za-v1`
- **Display Name**: Za Actor Coordination Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `zaActorZaCoordinationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `zaActorZaCoordinationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ZaAgentNode` (PK: `entityId`) — A registered agent node in the za coordination substrate that holds a lease and participates in the work graph.
- `ZaProposal` (PK: `entityId`) — A proposal emitted by the coordinator intelligence node indicating which pending agent-write to advance next.
- `ZaGovernorVerdict` (PK: `entityId`) — The independent censor verdict on a coordinator proposal, enforcing the invariant that proposals materialize only if the proposing agent holds a valid lease.
- `ZaWorkUnit` (PK: `entityId`) — A discrete unit of agent work tracked in the za coordination substrate.
- `ZaStateGraph` (PK: `entityId`) — A langgraph-clj StateGraph instance deployed for the za-actor coordination substrate.
- `ZaAuditLedgerEntry` (PK: `entityId`) — An append-only audit ledger entry recording governance events in the za coordination substrate.
