import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace triggerSmokeTestSuite {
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
   * Runs the full smoke test suite (Playwright e2e) against the monitored application.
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
     * Runs the full smoke test suite (Playwright e2e) against the monitored application.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: triggerSmokeTestSuite.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<triggerSmokeTestSuite.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the full smoke test suite (Playwright e2e) against the monitored application.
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
export interface triggerSmokeTestSuite extends ActionDefinition<triggerSmokeTestSuite.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'triggerSmokeTestSuite';
    description: 'Runs the full smoke test suite (Playwright e2e) against the monitored application.';
    displayName: 'Trigger Smoke Test Suite';
    modifiedEntities: {
      MonitoredApplication: {
        created: true;
        modified: false;
      };
    };
    parameters: triggerSmokeTestSuite.ParamsDefinition;
    rid: 'ri.action.trigger-smoke-test-suite';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'trigger-smoke-test-suite';

    signatures: triggerSmokeTestSuite.Signatures;
  };
  apiName: 'triggerSmokeTestSuite';
  type: 'action';
  unsanitizedApiName: 'trigger-smoke-test-suite';
  osdkMetadata: typeof $osdkMetadata;
}

export const triggerSmokeTestSuite: triggerSmokeTestSuite = {
  apiName: 'triggerSmokeTestSuite',
  type: 'action',
  unsanitizedApiName: 'trigger-smoke-test-suite',
  osdkMetadata: $osdkMetadata,
};
