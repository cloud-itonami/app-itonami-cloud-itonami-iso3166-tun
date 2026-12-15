export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-tun" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tunmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Tun" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tunisia Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for public-sector market-entry and procurement compliance in Tunisia, covering entity registration, statute verification, regional-culture cataloging, and market-entry phase governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tun-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketEntryEntity": "entityId",
  "StatuteRecord": "statuteId",
  "CultureCatalogEntry": "catalogEntryId",
  "MarketEntryPhase": "phaseId",
  "ComplianceRegistry": "registryId",
  "GovernanceDirective": "directiveId"
} as const;
export const ACTION_BINDINGS = {
  "register-market-entry-entity": {
    "objectType": "MarketEntryEntity",
    "primaryKey": "entityId"
  },
  "verify-statute-source": {
    "objectType": "StatuteRecord",
    "primaryKey": "statuteId"
  },
  "advance-entity-phase": {
    "objectType": "MarketEntryEntity",
    "primaryKey": "entityId"
  },
  "issue-governance-directive": {
    "objectType": "GovernanceDirective",
    "primaryKey": "directiveId"
  },
  "sync-compliance-registry": {
    "objectType": "ComplianceRegistry",
    "primaryKey": "registryId"
  },
  "add-culture-catalog-entry": {
    "objectType": "CultureCatalogEntry",
    "primaryKey": "catalogEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
