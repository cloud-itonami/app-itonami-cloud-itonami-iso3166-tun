import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MarketEntryEntity } from './MarketEntryEntity.js';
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

export namespace ComplianceRegistry {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'lastSyncedAt'
    | 'registryId'
    | 'registryName'
    | 'totalEntities'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly trackedEntities: MarketEntryEntity.ObjectSet;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastSyncedAt'
     */
    readonly lastSyncedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistryId'
     */
    readonly registryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RegistryName'
     */
    readonly registryName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalEntities'
     */
    readonly totalEntities: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ComplianceRegistry, ComplianceRegistry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceRegistry.Props = keyof ComplianceRegistry.Props,
  > = $Osdk.Instance<ComplianceRegistry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceRegistry.Props = keyof ComplianceRegistry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ComplianceRegistry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ComplianceRegistry';
  primaryKeyApiName: 'registryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ComplianceRegistry.ObjectSet;
    props: ComplianceRegistry.Props;
    linksType: ComplianceRegistry.Links;
    strictProps: ComplianceRegistry.StrictProps;
    requiredProps: 'registryId';
    apiName: 'ComplianceRegistry';
    description: 'The authoritative registry tracking all market-entry entities and their compliance state transitions.';
    displayName: 'Compliance Registry';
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
      trackedEntities: $ObjectMetadata.Link<MarketEntryEntity, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'registryId';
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastSyncedAt'
       */
      lastSyncedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistryId'
       */
      registryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistryName'
       */
      registryName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalEntities'
       */
      totalEntities: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.ComplianceRegistry';
    status: 'ACTIVE';
    titleProperty: 'registryId';
    type: 'object';
    visibility: undefined;
  };
}

export const ComplianceRegistry = {
  type: 'object',
  apiName: 'ComplianceRegistry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'registryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ComplianceRegistry',
  },
} satisfies ComplianceRegistry & { internalDoNotUseMetadata: { rid: string } } as ComplianceRegistry;
