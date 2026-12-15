import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace censorProposalVerdict {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    gatePassed: {
      displayName: 'GatePassed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    leaseValid: {
      displayName: 'LeaseValid';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rejectionReason: {
      displayName: 'RejectionReason';
      multiplicity: false;
      nullable: true;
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
    verdictAt: {
      displayName: 'VerdictAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Issues a governor verdict on a pending proposal, checking lease validity and gate passage.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gatePassed: ActionParam.PrimitiveType<'boolean'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly leaseValid: ActionParam.PrimitiveType<'boolean'>;

    readonly proposalId: ActionParam.PrimitiveType<'string'>;

    readonly rejectionReason?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verdictAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues a governor verdict on a pending proposal, checking lease validity and gate passage.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: censorProposalVerdict.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<censorProposalVerdict.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issues a governor verdict on a pending proposal, checking lease validity and gate passage.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} gatePassed
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} leaseValid
 * @param {ActionParam.PrimitiveType<"string">} proposalId
 * @param {ActionParam.PrimitiveType<"string">} [rejectionReason]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verdictAt]
 */
export interface censorProposalVerdict extends ActionDefinition<censorProposalVerdict.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'censorProposalVerdict';
    description: 'Issues a governor verdict on a pending proposal, checking lease validity and gate passage.';
    displayName: 'Censor Proposal Verdict';
    modifiedEntities: {
      ZaGovernorVerdict: {
        created: true;
        modified: false;
      };
    };
    parameters: censorProposalVerdict.ParamsDefinition;
    rid: 'ri.action.censor-proposal-verdict';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'censor-proposal-verdict';

    signatures: censorProposalVerdict.Signatures;
  };
  apiName: 'censorProposalVerdict';
  type: 'action';
  unsanitizedApiName: 'censor-proposal-verdict';
  osdkMetadata: typeof $osdkMetadata;
}

export const censorProposalVerdict: censorProposalVerdict = {
  apiName: 'censorProposalVerdict',
  type: 'action',
  unsanitizedApiName: 'censor-proposal-verdict',
  osdkMetadata: $osdkMetadata,
};
