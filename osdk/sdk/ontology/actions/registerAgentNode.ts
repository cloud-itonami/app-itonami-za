import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerAgentNode {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeLeaseCount: {
      displayName: 'ActiveLeaseCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastHeartbeat: {
      displayName: 'LastHeartbeat';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    nodeName: {
      displayName: 'NodeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Registers a new agent node into the za-actor fleet and initializes its lease tracking.
   */
  export interface Params {
    readonly activeLeaseCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastHeartbeat: ActionParam.PrimitiveType<'timestamp'>;

    readonly nodeName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new agent node into the za-actor fleet and initializes its lease tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerAgentNode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerAgentNode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new agent node into the za-actor fleet and initializes its lease tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} activeLeaseCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastHeartbeat
 * @param {ActionParam.PrimitiveType<"string">} nodeName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerAgentNode extends ActionDefinition<registerAgentNode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerAgentNode';
    description: 'Registers a new agent node into the za-actor fleet and initializes its lease tracking.';
    displayName: 'Register Agent Node';
    modifiedEntities: {
      ZaAgentNode: {
        created: true;
        modified: false;
      };
    };
    parameters: registerAgentNode.ParamsDefinition;
    rid: 'ri.action.register-agent-node';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-agent-node';

    signatures: registerAgentNode.Signatures;
  };
  apiName: 'registerAgentNode';
  type: 'action';
  unsanitizedApiName: 'register-agent-node';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerAgentNode: registerAgentNode = {
  apiName: 'registerAgentNode',
  type: 'action',
  unsanitizedApiName: 'register-agent-node',
  osdkMetadata: $osdkMetadata,
};
