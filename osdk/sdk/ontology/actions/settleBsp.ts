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
    settlementBatchId: {
      displayName: 'SettlementBatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    settlementDate: {
      displayName: 'SettlementDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    settlementStatus: {
      displayName: 'SettlementStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalSettlementAmount: {
      displayName: 'TotalSettlementAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Creates or finalizes a BSP settlement record for fare remittance between airline and travel agency.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly settlementBatchId: ActionParam.PrimitiveType<'string'>;

    readonly settlementDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly settlementStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalSettlementAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or finalizes a BSP settlement record for fare remittance between airline and travel agency.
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
 * Creates or finalizes a BSP settlement record for fare remittance between airline and travel agency.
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
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} settlementBatchId
 * @param {ActionParam.PrimitiveType<"timestamp">} settlementDate
 * @param {ActionParam.PrimitiveType<"string">} [settlementStatus]
 * @param {ActionParam.PrimitiveType<"double">} totalSettlementAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleBsp extends ActionDefinition<settleBsp.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleBsp';
    description: 'Creates or finalizes a BSP settlement record for fare remittance between airline and travel agency.';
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
