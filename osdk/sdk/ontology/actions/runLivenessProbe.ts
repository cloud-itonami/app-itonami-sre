import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runLivenessProbe {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appSlug: {
      displayName: 'AppSlug';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    endpointUrl: {
      displayName: 'EndpointUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isicCode: {
      displayName: 'IsicCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastProbeTimestamp: {
      displayName: 'LastProbeTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    probeIntervalSeconds: {
      displayName: 'ProbeIntervalSeconds';
      multiplicity: false;
      nullable: true;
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
   * Executes a liveness probe against the monitored application endpoint and records the result.
   */
  export interface Params {
    readonly appSlug: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endpointUrl: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicCode: ActionParam.PrimitiveType<'string'>;

    readonly lastProbeTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly probeIntervalSeconds?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a liveness probe against the monitored application endpoint and records the result.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runLivenessProbe.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runLivenessProbe.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes a liveness probe against the monitored application endpoint and records the result.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} appSlug
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} endpointUrl
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} isicCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastProbeTimestamp]
 * @param {ActionParam.PrimitiveType<"integer">} [probeIntervalSeconds]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runLivenessProbe extends ActionDefinition<runLivenessProbe.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runLivenessProbe';
    description: 'Executes a liveness probe against the monitored application endpoint and records the result.';
    displayName: 'Run Liveness Probe';
    modifiedEntities: {
      MonitoredApplication: {
        created: true;
        modified: false;
      };
    };
    parameters: runLivenessProbe.ParamsDefinition;
    rid: 'ri.action.run-liveness-probe';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-liveness-probe';

    signatures: runLivenessProbe.Signatures;
  };
  apiName: 'runLivenessProbe';
  type: 'action';
  unsanitizedApiName: 'run-liveness-probe';
  osdkMetadata: typeof $osdkMetadata;
}

export const runLivenessProbe: runLivenessProbe = {
  apiName: 'runLivenessProbe',
  type: 'action',
  unsanitizedApiName: 'run-liveness-probe',
  osdkMetadata: $osdkMetadata,
};
