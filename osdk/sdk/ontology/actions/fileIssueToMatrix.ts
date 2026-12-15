import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileIssueToMatrix {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    roomId: {
      displayName: 'RoomId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    roomName: {
      displayName: 'RoomName';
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
   * Creates a new issue message in the specified Matrix room based on a failed health check.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly roomId: ActionParam.PrimitiveType<'string'>;

    readonly roomName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new issue message in the specified Matrix room based on a failed health check.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileIssueToMatrix.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileIssueToMatrix.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new issue message in the specified Matrix room based on a failed health check.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"string">} roomId
 * @param {ActionParam.PrimitiveType<"string">} roomName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileIssueToMatrix extends ActionDefinition<fileIssueToMatrix.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileIssueToMatrix';
    description: 'Creates a new issue message in the specified Matrix room based on a failed health check.';
    displayName: 'File Issue to Matrix';
    modifiedEntities: {
      MatrixIssueRoom: {
        created: true;
        modified: false;
      };
    };
    parameters: fileIssueToMatrix.ParamsDefinition;
    rid: 'ri.action.file-issue-to-matrix';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-issue-to-matrix';

    signatures: fileIssueToMatrix.Signatures;
  };
  apiName: 'fileIssueToMatrix';
  type: 'action';
  unsanitizedApiName: 'file-issue-to-matrix';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileIssueToMatrix: fileIssueToMatrix = {
  apiName: 'fileIssueToMatrix',
  type: 'action',
  unsanitizedApiName: 'file-issue-to-matrix',
  osdkMetadata: $osdkMetadata,
};
