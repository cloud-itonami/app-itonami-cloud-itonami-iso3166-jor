import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-jor under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCountryCultureCatalog = defineObject({
  apiName: "CountryCultureCatalog",
  displayName: "Country Culture Catalog",
  pluralDisplayName: "Country Culture Catalogs",
  description: "A country-level regional-culture catalog entry (national dishes, protected products, beverages, crafts, festivals, heritage sites) keyed by uppercase ISO3 code, with provenance dis",
  primaryKeyPropertyApiName: "catalogEntryId",
  titlePropertyApiName: "catalogEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    catalogEntryId: str(),
    iso3Code: str(),
    category: str(),
    nameEn: str(),
    nameAr: str(),
    summary: str(),
    sourceUrl: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A discrete phase in the public-sector market-entry compliance workflow for Jordanian entities, tracking progression through required steps.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    phaseOrder: int(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    isBlocking: bool(),
    verificationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementRegistryEntry = defineObject({
  apiName: "ProcurementRegistryEntry",
  displayName: "Procurement Registry Entry",
  pluralDisplayName: "Procurement Registry Entrys",
  description: "An entry in the public-sector procurement registry for Jordanian entities seeking market access, with compliance verification status.",
  primaryKeyPropertyApiName: "registryEntryId",
  titlePropertyApiName: "registryEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registryEntryId: str(),
    entityName: str(),
    entityType: str(),
    registrationDate: ts(),
    complianceStatus: str(),
    taxClassification: str(),
    crossBorderEligible: bool(),
    catalogEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceOversightRecord = defineObject({
  apiName: "GovernanceOversightRecord",
  displayName: "Governance Oversight Record",
  pluralDisplayName: "Governance Oversight Records",
  description: "A governance oversight record managed by the market-entry-compliance-governor, tracking decisions, audits, and policy enforcement.",
  primaryKeyPropertyApiName: "oversightId",
  titlePropertyApiName: "oversightId",
  implementsInterfaces: interfaceMapping,
  properties: {
    oversightId: str(),
    decisionType: str(),
    decisionRationale: str(),
    decidedAt: ts(),
    auditTrailHash: str(),
    policyVersion: str(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentityVerification = defineObject({
  apiName: "IdentityVerification",
  displayName: "Identity Verification",
  pluralDisplayName: "Identity Verifications",
  description: "An identity verification record for entities entering the Jordanian public-sector market, ensuring required identity checks are satisfied.",
  primaryKeyPropertyApiName: "verificationId",
  titlePropertyApiName: "verificationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    verificationId: str(),
    entityRef: str(),
    verificationMethod: str(),
    verifiedAt: ts(),
    verificationResult: str(),
    confidenceScore: dbl(),
    registryEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable entry in the audit ledger recording compliance actions, decisions, and state transitions for transparency.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    actionType: str(),
    actorId: str(),
    occurredAt: ts(),
    payloadHash: str(),
    immutable: bool(),
    oversightId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCountryHasCatalogEntries = defineLink({
  apiName: "countryHasCatalogEntries",
  one: {
    object: objCountryCultureCatalog,
    metadata: {
      apiName: "catalogEntries",
      displayName: "catalogEntries",
      pluralDisplayName: "catalogEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRegistryEntry,
    metadata: {
      apiName: "registryEntry",
      displayName: "registryEntry",
      pluralDisplayName: "registryEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "catalogEntryId",
});

export const linkMarketEntryPhaseHasOversight = defineLink({
  apiName: "marketEntryPhaseHasOversight",
  one: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "oversightRecords",
      displayName: "oversightRecords",
      pluralDisplayName: "oversightRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceOversightRecord,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkProcurementEntryRequiresIdentity = defineLink({
  apiName: "procurementEntryRequiresIdentity",
  one: {
    object: objProcurementRegistryEntry,
    metadata: {
      apiName: "identityVerifications",
      displayName: "identityVerifications",
      pluralDisplayName: "identityVerifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentityVerification,
    metadata: {
      apiName: "registryEntry",
      displayName: "registryEntry",
      pluralDisplayName: "registryEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registryEntryId",
});

export const linkGovernanceDecisionLoggedInAudit = defineLink({
  apiName: "governanceDecisionLoggedInAudit",
  one: {
    object: objGovernanceOversightRecord,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "oversightRecord",
      displayName: "oversightRecord",
      pluralDisplayName: "oversightRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "oversightId",
});

export const linkIdentityVerificationTriggersPhase = defineLink({
  apiName: "identityVerificationTriggersPhase",
  one: {
    object: objIdentityVerification,
    metadata: {
      apiName: "triggeredPhases",
      displayName: "triggeredPhases",
      pluralDisplayName: "triggeredPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "verification",
      displayName: "verification",
      pluralDisplayName: "verification",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "verificationId",
});

export const actionRegisterCultureCatalogEntry = defineCreateObjectAction({
  objectType: objCountryCultureCatalog,
  apiName: "register-culture-catalog-entry",
  displayName: "Register Culture Catalog Entry",
  description: "Register a new country-level cultural catalog entry with mandatory source URL and retrieval timestamp, enforcing the no-fabrication rule.",
  status: "active",
  parameterConfiguration: {
    catalogEntryId: reqStr(),
    iso3Code: reqStr(),
    category: reqStr(),
    nameEn: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market-Entry Phase",
  description: "Transition a market-entry phase from pending to in-progress or completed, validating that no blocking predecessor phases remain incomplete.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitProcurementRegistration = defineCreateObjectAction({
  objectType: objProcurementRegistryEntry,
  apiName: "submit-procurement-registration",
  displayName: "Submit Procurement Registration",
  description: "Submit a new entity for public-sector procurement registration, initiating compliance verification and tax classification assignment.",
  status: "active",
  parameterConfiguration: {
    registryEntryId: reqStr(),
    entityName: reqStr(),
    entityType: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceOversightRecord,
  apiName: "record-governance-decision",
  displayName: "Record Governance Decision",
  description: "Record a governance decision (approval, rejection, escalation, or waiver) with rationale and policy version, writing to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    oversightId: reqStr(),
    decisionType: reqStr(),
    decisionRationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyEntityIdentity = defineCreateObjectAction({
  objectType: objIdentityVerification,
  apiName: "verify-entity-identity",
  displayName: "Verify Entity Identity",
  description: "Initiate or complete an identity verification for a registered entity using the specified verification method.",
  status: "active",
  parameterConfiguration: {
    verificationId: reqStr(),
    entityRef: reqStr(),
    verificationMethod: reqStr(),
    verifiedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Append an immutable entry to the audit ledger recording a compliance action with cryptographic payload hash.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
