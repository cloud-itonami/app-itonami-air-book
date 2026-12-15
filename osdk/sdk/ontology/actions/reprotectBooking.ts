import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reprotectBooking {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bookingStatus: {
      displayName: 'BookingStatus';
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
    createdTimestamp: {
      displayName: 'CreatedTimestamp';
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
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pnrCode: {
      displayName: 'PnrCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalFareAmount: {
      displayName: 'TotalFareAmount';
      multiplicity: false;
      nullable: true;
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
   * Rebooks a passenger onto alternative flights due to schedule change or cancellation.
   */
  export interface Params {
    readonly bookingStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pnrCode: ActionParam.PrimitiveType<'string'>;

    readonly totalFareAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Rebooks a passenger onto alternative flights due to schedule change or cancellation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reprotectBooking.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reprotectBooking.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Rebooks a passenger onto alternative flights due to schedule change or cancellation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bookingStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConfirmed]
 * @param {ActionParam.PrimitiveType<"string">} pnrCode
 * @param {ActionParam.PrimitiveType<"double">} [totalFareAmount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reprotectBooking extends ActionDefinition<reprotectBooking.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reprotectBooking';
    description: 'Rebooks a passenger onto alternative flights due to schedule change or cancellation.';
    displayName: 'Reprotect Booking';
    modifiedEntities: {
      BookingRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: reprotectBooking.ParamsDefinition;
    rid: 'ri.action.reprotect-booking';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reprotect-booking';

    signatures: reprotectBooking.Signatures;
  };
  apiName: 'reprotectBooking';
  type: 'action';
  unsanitizedApiName: 'reprotect-booking';
  osdkMetadata: typeof $osdkMetadata;
}

export const reprotectBooking: reprotectBooking = {
  apiName: 'reprotectBooking',
  type: 'action',
  unsanitizedApiName: 'reprotect-booking',
  osdkMetadata: $osdkMetadata,
};
