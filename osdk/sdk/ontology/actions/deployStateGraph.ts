import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deployStateGraph {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    edgeCount: {
      displayName: 'EdgeCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    graphVersion: {
      displayName: 'GraphVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastDeployedAt: {
      displayName: 'LastDeployedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    nodeCount: {
      displayName: 'NodeCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Deploys a new version of the langgraph-clj StateGraph that orchestrates the coordination flow.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly edgeCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly graphVersion: ActionParam.PrimitiveType<'string'>;

    readonly lastDeployedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly nodeCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deploys a new version of the langgraph-clj StateGraph that orchestrates the coordination flow.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deployStateGraph.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deployStateGraph.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deploys a new version of the langgraph-clj StateGraph that orchestrates the coordination flow.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} edgeCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} graphVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastDeployedAt]
 * @param {ActionParam.PrimitiveType<"integer">} nodeCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deployStateGraph extends ActionDefinition<deployStateGraph.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deployStateGraph';
    description: 'Deploys a new version of the langgraph-clj StateGraph that orchestrates the coordination flow.';
    displayName: 'Deploy State Graph';
    modifiedEntities: {
      ZaStateGraph: {
        created: true;
        modified: false;
      };
    };
    parameters: deployStateGraph.ParamsDefinition;
    rid: 'ri.action.deploy-state-graph';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deploy-state-graph';

    signatures: deployStateGraph.Signatures;
  };
  apiName: 'deployStateGraph';
  type: 'action';
  unsanitizedApiName: 'deploy-state-graph';
  osdkMetadata: typeof $osdkMetadata;
}

export const deployStateGraph: deployStateGraph = {
  apiName: 'deployStateGraph',
  type: 'action',
  unsanitizedApiName: 'deploy-state-graph',
  osdkMetadata: $osdkMetadata,
};
