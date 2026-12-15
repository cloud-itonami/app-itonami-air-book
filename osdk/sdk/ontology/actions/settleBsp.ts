import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settleBsp {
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
    isReconciled: {
      displayName: 'IsReconciled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    settlementAmount: {
      displayName: 'SettlementAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    settlementReference: {
      displayName: 'SettlementReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    settlementTimestamp: {
      displayName: 'SettlementTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Processes BSP settlement for issued tickets and ancillary services.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReconciled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly settlementAmount: ActionParam.PrimitiveType<'double'>;

    readonly settlementReference: ActionParam.PrimitiveType<'string'>;

    readonly settlementTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Processes BSP settlement for issued tickets and ancillary services.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settleBsp.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settleBsp.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Processes BSP settlement for issued tickets and ancillary services.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isReconciled]
 * @param {ActionParam.PrimitiveType<"double">} settlementAmount
 * @param {ActionParam.PrimitiveType<"string">} settlementReference
 * @param {ActionParam.PrimitiveType<"timestamp">} settlementTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleBsp extends ActionDefinition<settleBsp.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleBsp';
    description: 'Processes BSP settlement for issued tickets and ancillary services.';
    displayName: 'Settle BSP';
    modifiedEntities: {
      BspSettlementRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: settleBsp.ParamsDefinition;
    rid: 'ri.action.settle-bsp';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-bsp';

    signatures: settleBsp.Signatures;
  };
  apiName: 'settleBsp';
  type: 'action';
  unsanitizedApiName: 'settle-bsp';
  osdkMetadata: typeof $osdkMetadata;
}

export const settleBsp: settleBsp = {
  apiName: 'settleBsp',
  type: 'action',
  unsanitizedApiName: 'settle-bsp',
  osdkMetadata: $osdkMetadata,
};
