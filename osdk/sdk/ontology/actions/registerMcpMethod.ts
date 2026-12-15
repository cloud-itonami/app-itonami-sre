import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMcpMethod {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    avgLatencyMs: {
      displayName: 'AvgLatencyMs';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    invocationCount: {
      displayName: 'InvocationCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    isAvailable: {
      displayName: 'IsAvailable';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    methodName: {
      displayName: 'MethodName';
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
   * Registers or updates an MCP backend method in the monitoring catalog.
   */
  export interface Params {
    readonly avgLatencyMs: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly invocationCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly isAvailable: ActionParam.PrimitiveType<'boolean'>;

    readonly methodName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers or updates an MCP backend method in the monitoring catalog.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMcpMethod.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMcpMethod.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers or updates an MCP backend method in the monitoring catalog.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} avgLatencyMs
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [invocationCount]
 * @param {ActionParam.PrimitiveType<"boolean">} isAvailable
 * @param {ActionParam.PrimitiveType<"string">} methodName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMcpMethod extends ActionDefinition<registerMcpMethod.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMcpMethod';
    description: 'Registers or updates an MCP backend method in the monitoring catalog.';
    displayName: 'Register MCP Method';
    modifiedEntities: {
      McpBackendMethod: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMcpMethod.ParamsDefinition;
    rid: 'ri.action.register-mcp-method';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-mcp-method';

    signatures: registerMcpMethod.Signatures;
  };
  apiName: 'registerMcpMethod';
  type: 'action';
  unsanitizedApiName: 'register-mcp-method';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMcpMethod: registerMcpMethod = {
  apiName: 'registerMcpMethod',
  type: 'action',
  unsanitizedApiName: 'register-mcp-method',
  osdkMetadata: $osdkMetadata,
};
