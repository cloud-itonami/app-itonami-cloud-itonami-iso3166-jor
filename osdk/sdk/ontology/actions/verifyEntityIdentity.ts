import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyEntityIdentity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: true;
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
    entityRef: {
      displayName: 'EntityRef';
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
    registryEntryId: {
      displayName: 'RegistryEntryId';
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
    verificationId: {
      displayName: 'VerificationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verificationMethod: {
      displayName: 'VerificationMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verificationResult: {
      displayName: 'VerificationResult';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Initiate or complete an identity verification for a registered entity using the specified verification method.
   */
  export interface Params {
    readonly confidenceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityRef: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly registryEntryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationId: ActionParam.PrimitiveType<'string'>;

    readonly verificationMethod: ActionParam.PrimitiveType<'string'>;

    readonly verificationResult?: ActionParam.PrimitiveType<'string'> | null;

    readonly verifiedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate or complete an identity verification for a registered entity using the specified verification method.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyEntityIdentity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyEntityIdentity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate or complete an identity verification for a registered entity using the specified verification method.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [confidenceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityRef
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [registryEntryId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verificationId
 * @param {ActionParam.PrimitiveType<"string">} verificationMethod
 * @param {ActionParam.PrimitiveType<"string">} [verificationResult]
 * @param {ActionParam.PrimitiveType<"timestamp">} verifiedAt
 */
export interface verifyEntityIdentity extends ActionDefinition<verifyEntityIdentity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyEntityIdentity';
    description: 'Initiate or complete an identity verification for a registered entity using the specified verification method.';
    displayName: 'Verify Entity Identity';
    modifiedEntities: {
      IdentityVerification: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyEntityIdentity.ParamsDefinition;
    rid: 'ri.action.verify-entity-identity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-entity-identity';

    signatures: verifyEntityIdentity.Signatures;
  };
  apiName: 'verifyEntityIdentity';
  type: 'action';
  unsanitizedApiName: 'verify-entity-identity';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyEntityIdentity: verifyEntityIdentity = {
  apiName: 'verifyEntityIdentity',
  type: 'action',
  unsanitizedApiName: 'verify-entity-identity',
  osdkMetadata: $osdkMetadata,
};
