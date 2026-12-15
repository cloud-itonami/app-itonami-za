import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ZaWorkUnit } from './ZaWorkUnit.js';
import type { ZaGovernorVerdict } from './ZaGovernorVerdict.js';
import type { ZaStateGraph } from './ZaStateGraph.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ZaProposal {
  export type PropertyKeys =
    | 'confidence'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'proposedAt'
    | 'proposedWorkUnitId'
    | 'rationale'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly orchestratingGraph: $SingleLinkAccessor<ZaStateGraph>;
    readonly verdicts: ZaGovernorVerdict.ObjectSet;
    readonly workUnit: $SingleLinkAccessor<ZaWorkUnit>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Confidence'
     */
    readonly confidence: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposedAt'
     */
    readonly proposedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposedWorkUnitId'
     */
    readonly proposedWorkUnitId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Rationale'
     */
    readonly rationale: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ZaProposal, ZaProposal.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ZaProposal.Props = keyof ZaProposal.Props,
  > = $Osdk.Instance<ZaProposal, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ZaProposal.Props = keyof ZaProposal.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ZaProposal extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ZaProposal';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ZaProposal.ObjectSet;
    props: ZaProposal.Props;
    linksType: ZaProposal.Links;
    strictProps: ZaProposal.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ZaProposal';
    description: 'A proposal emitted by the contained intelligence node (coordinator) to advance a specific pending agent-write; proposals are advisory only and never directly mutate state.';
    displayName: 'Coordinator Proposal';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      orchestratingGraph: $ObjectMetadata.Link<ZaStateGraph, false>;
      verdicts: $ObjectMetadata.Link<ZaGovernorVerdict, true>;
      workUnit: $ObjectMetadata.Link<ZaWorkUnit, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Confidence'
       */
      confidence: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposedAt'
       */
      proposedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposedWorkUnitId'
       */
      proposedWorkUnitId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Rationale'
       */
      rationale: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ZaProposal';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ZaProposal = {
  type: 'object',
  apiName: 'ZaProposal',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ZaProposal',
  },
} satisfies ZaProposal & { internalDoNotUseMetadata: { rid: string } } as ZaProposal;
