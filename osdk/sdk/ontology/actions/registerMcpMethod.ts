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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
      nullable: false;
      type: 'integer';
    };
    lastInvokedAt: {
      displayName: 'LastInvokedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    methodName: {
      displayName: 'MethodName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
  };

  /**
   * Registers a new MCP backend method for SRE monitoring operations.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly invocationCount: ActionParam.PrimitiveType<'integer'>;

    readonly lastInvokedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly methodName: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new MCP backend method for SRE monitoring operations.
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
 * Registers a new MCP backend method for SRE monitoring operations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} invocationCount
 * @param {ActionParam.PrimitiveType<"timestamp">} lastInvokedAt
 * @param {ActionParam.PrimitiveType<"string">} methodName
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMcpMethod extends ActionDefinition<registerMcpMethod.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMcpMethod';
    description: 'Registers a new MCP backend method for SRE monitoring operations.';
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
