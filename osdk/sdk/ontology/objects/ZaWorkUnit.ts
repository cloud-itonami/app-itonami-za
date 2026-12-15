import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ZaProposal } from './ZaProposal.js';
import type { ZaAgentNode } from './ZaAgentNode.js';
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

export namespace ZaWorkUnit {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isProtected'
    | 'leaseExpiry'
    | 'priorityScore'
    | 'targetPath'
    | 'updatedAt'
    | 'validationDigest'
    | 'workUnitName';

  export interface Links {
    readonly holdingAgent: $SingleLinkAccessor<ZaAgentNode>;
    readonly proposals: ZaProposal.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'IsProtected'
     */
    readonly isProtected: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LeaseExpiry'
     */
    readonly leaseExpiry: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PriorityScore'
     */
    readonly priorityScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetPath'
     */
    readonly targetPath: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WorkUnitName'
     */
    readonly workUnitName: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ZaWorkUnit, ZaWorkUnit.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ZaWorkUnit.Props = keyof ZaWorkUnit.Props,
  > = $Osdk.Instance<ZaWorkUnit, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ZaWorkUnit.Props = keyof ZaWorkUnit.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ZaWorkUnit extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ZaWorkUnit';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ZaWorkUnit.ObjectSet;
    props: ZaWorkUnit.Props;
    linksType: ZaWorkUnit.Links;
    strictProps: ZaWorkUnit.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ZaWorkUnit';
    description: 'A discrete unit of agent work governed by a lease; represents a pending agent-write that the coordinator may propose to advance.';
    displayName: 'Work Unit';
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
      holdingAgent: $ObjectMetadata.Link<ZaAgentNode, false>;
      proposals: $ObjectMetadata.Link<ZaProposal, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'IsProtected'
       */
      isProtected: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LeaseExpiry'
       */
      leaseExpiry: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PriorityScore'
       */
      priorityScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetPath'
       */
      targetPath: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WorkUnitName'
       */
      workUnitName: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ZaWorkUnit';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ZaWorkUnit = {
  type: 'object',
  apiName: 'ZaWorkUnit',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ZaWorkUnit',
  },
} satisfies ZaWorkUnit & { internalDoNotUseMetadata: { rid: string } } as ZaWorkUnit;
