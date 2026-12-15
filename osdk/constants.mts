export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-jor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.jordanmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Jor" as const;
export const ONTOLOGY_DISPLAY_NAME = "Jordan Public-Sector Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Jordan's public-sector market-entry compliance service, covering country-level cultural catalog, market-entry phases, procurement registry, and governance oversight for Jordanian SMEs." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/jordan-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CountryCultureCatalog": "catalogEntryId",
  "MarketEntryPhase": "phaseId",
  "ProcurementRegistryEntry": "registryEntryId",
  "GovernanceOversightRecord": "oversightId",
  "IdentityVerification": "verificationId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "register-culture-catalog-entry": {
    "objectType": "CountryCultureCatalog",
    "primaryKey": "catalogEntryId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "phaseId"
  },
  "submit-procurement-registration": {
    "objectType": "ProcurementRegistryEntry",
    "primaryKey": "registryEntryId"
  },
  "record-governance-decision": {
    "objectType": "GovernanceOversightRecord",
    "primaryKey": "oversightId"
  },
  "verify-entity-identity": {
    "objectType": "IdentityVerification",
    "primaryKey": "verificationId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
