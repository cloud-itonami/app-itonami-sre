import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { HealthCheckResult } from './HealthCheckResult.js';
import type { McpBackendMethod } from './McpBackendMethod.js';
import type { SreToolbarExtension } from './SreToolbarExtension.js';
import type { CustodyRecord } from './CustodyRecord.js';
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

export namespace MonitoredApplication {
  export type PropertyKeys =
    | 'appSlug'
    | 'createdAt'
    | 'egressPermitted'
    | 'endpointUrl'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isicCode'
    | 'lastProbeTimestamp'
    | 'probeIntervalSeconds'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly custodyRecord: $SingleLinkAccessor<CustodyRecord>;
    readonly healthCheckResults: HealthCheckResult.ObjectSet;
    readonly mcpMethods: McpBackendMethod.ObjectSet;
    readonly sreToolbarExtension: $SingleLinkAccessor<SreToolbarExtension>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AppSlug'
     */
    readonly appSlug: $PropType['string'] | undefined;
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
     *   display name: 'EndpointUrl'
     */
    readonly endpointUrl: $PropType['string'] | undefined;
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
     *   display name: 'IsicCode'
     */
    readonly isicCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastProbeTimestamp'
     */
    readonly lastProbeTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProbeIntervalSeconds'
     */
    readonly probeIntervalSeconds: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MonitoredApplication, MonitoredApplication.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MonitoredApplication.Props = keyof MonitoredApplication.Props,
  > = $Osdk.Instance<MonitoredApplication, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MonitoredApplication.Props = keyof MonitoredApplication.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MonitoredApplication extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MonitoredApplication';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MonitoredApplication.ObjectSet;
    props: MonitoredApplication.Props;
    linksType: MonitoredApplication.Links;
    strictProps: MonitoredApplication.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MonitoredApplication';
    description: 'An Etzhayyim application endpoint that is subject to periodic liveness and smoke monitoring.';
    displayName: 'Monitored Application';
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
      custodyRecord: $ObjectMetadata.Link<CustodyRecord, false>;
      healthCheckResults: $ObjectMetadata.Link<HealthCheckResult, true>;
      mcpMethods: $ObjectMetadata.Link<McpBackendMethod, true>;
      sreToolbarExtension: $ObjectMetadata.Link<SreToolbarExtension, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AppSlug'
       */
      appSlug: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EndpointUrl'
       */
      endpointUrl: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsicCode'
       */
      isicCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastProbeTimestamp'
       */
      lastProbeTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProbeIntervalSeconds'
       */
      probeIntervalSeconds: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.MonitoredApplication';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MonitoredApplication = {
  type: 'object',
  apiName: 'MonitoredApplication',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MonitoredApplication',
  },
} satisfies MonitoredApplication & { internalDoNotUseMetadata: { rid: string } } as MonitoredApplication;
