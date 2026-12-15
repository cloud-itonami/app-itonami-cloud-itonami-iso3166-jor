import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MarketEntryPhase } from './MarketEntryPhase.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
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

export namespace GovernanceOversightRecord {
  export type PropertyKeys =
    | 'auditTrailHash'
    | 'createdAt'
    | 'decidedAt'
    | 'decisionRationale'
    | 'decisionType'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'oversightId'
    | 'phaseId'
    | 'policyVersion'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditEntries: AuditLedgerEntry.ObjectSet;
    readonly phase: $SingleLinkAccessor<MarketEntryPhase>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuditTrailHash'
     */
    readonly auditTrailHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecidedAt'
     */
    readonly decidedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionRationale'
     */
    readonly decisionRationale: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionType'
     */
    readonly decisionType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'OversightId'
     */
    readonly oversightId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PhaseId'
     */
    readonly phaseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolicyVersion'
     */
    readonly policyVersion: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<GovernanceOversightRecord, GovernanceOversightRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GovernanceOversightRecord.Props = keyof GovernanceOversightRecord.Props,
  > = $Osdk.Instance<GovernanceOversightRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GovernanceOversightRecord.Props = keyof GovernanceOversightRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GovernanceOversightRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GovernanceOversightRecord';
  primaryKeyApiName: 'oversightId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GovernanceOversightRecord.ObjectSet;
    props: GovernanceOversightRecord.Props;
    linksType: GovernanceOversightRecord.Links;
    strictProps: GovernanceOversightRecord.StrictProps;
    requiredProps: 'oversightId';
    apiName: 'GovernanceOversightRecord';
    description: 'A governance oversight record managed by the market-entry-compliance-governor, tracking decisions, audits, and policy enforcement.';
    displayName: 'Governance Oversight Record';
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
      auditEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      phase: $ObjectMetadata.Link<MarketEntryPhase, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'oversightId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuditTrailHash'
       */
      auditTrailHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecidedAt'
       */
      decidedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionRationale'
       */
      decisionRationale: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionType'
       */
      decisionType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'OversightId'
       */
      oversightId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseId'
       */
      phaseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyVersion'
       */
      policyVersion: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.GovernanceOversightRecord';
    status: 'ACTIVE';
    titleProperty: 'oversightId';
    type: 'object';
    visibility: undefined;
  };
}

export const GovernanceOversightRecord = {
  type: 'object',
  apiName: 'GovernanceOversightRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'oversightId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GovernanceOversightRecord',
  },
} satisfies GovernanceOversightRecord & { internalDoNotUseMetadata: { rid: string } } as GovernanceOversightRecord;
