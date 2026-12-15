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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-tun under ADR-2608130100 and ADR-0093.",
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

export const objMarketEntryEntity = defineObject({
  apiName: "MarketEntryEntity",
  displayName: "Market-Entry Entity",
  pluralDisplayName: "Market-Entry Entitys",
  description: "A business entity registered for public-sector market entry in Tunisia, tracked through the compliance pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    iso3166Code: str(),
    registrationDate: ts(),
    complianceStatus: str(),
    isSme: bool(),
    registryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteRecord = defineObject({
  apiName: "StatuteRecord",
  displayName: "Statute Record",
  pluralDisplayName: "Statute Records",
  description: "A regulatory statute or legal provision relevant to market-entry compliance, sourced from official Tunisian legal publications.",
  primaryKeyPropertyApiName: "statuteId",
  titlePropertyApiName: "statuteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    statuteId: str(),
    statuteTitle: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    verificationStatus: str(),
    effectiveDate: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureCatalogEntry = defineObject({
  apiName: "CultureCatalogEntry",
  displayName: "Culture Catalog Entry",
  pluralDisplayName: "Culture Catalog Entrys",
  description: "A single entry in the national regional-culture catalog for Tunisia, covering dishes, crafts, festivals, and heritage sites.",
  primaryKeyPropertyApiName: "catalogEntryId",
  titlePropertyApiName: "catalogEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    catalogEntryId: str(),
    category: str(),
    name: str(),
    summary: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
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
  description: "A defined phase in the market-entry compliance pipeline, such as application, review, approval, or post-entry monitoring.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    isTerminal: bool(),
    governorPolicy: str(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceRegistry = defineObject({
  apiName: "ComplianceRegistry",
  displayName: "Compliance Registry",
  pluralDisplayName: "Compliance Registrys",
  description: "The authoritative registry tracking all market-entry entities and their compliance state transitions.",
  primaryKeyPropertyApiName: "registryId",
  titlePropertyApiName: "registryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registryId: str(),
    registryName: str(),
    totalEntities: int(),
    lastSyncedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDirective = defineObject({
  apiName: "GovernanceDirective",
  displayName: "Governance Directive",
  pluralDisplayName: "Governance Directives",
  description: "A governance directive issued by the market-entry compliance governor to control entity processing or phase transitions.",
  primaryKeyPropertyApiName: "directiveId",
  titlePropertyApiName: "directiveId",
  implementsInterfaces: interfaceMapping,
  properties: {
    directiveId: str(),
    directiveType: str(),
    issuedAt: ts(),
    rationale: str(),
    isBinding: bool(),
    phaseId: str(),
    statuteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEntityHasStatute = defineLink({
  apiName: "entityHasStatute",
  one: {
    object: objMarketEntryEntity,
    metadata: {
      apiName: "statuteRecords",
      displayName: "statuteRecords",
      pluralDisplayName: "statuteRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteRecord,
    metadata: {
      apiName: "marketEntryEntities",
      displayName: "marketEntryEntities",
      pluralDisplayName: "marketEntryEntities",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEntityInPhase = defineLink({
  apiName: "entityInPhase",
  one: {
    object: objMarketEntryEntity,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "marketEntryEntities",
      displayName: "marketEntryEntities",
      pluralDisplayName: "marketEntryEntities",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseGovernedByDirective = defineLink({
  apiName: "phaseGovernedByDirective",
  one: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "governanceDirectives",
      displayName: "governanceDirectives",
      pluralDisplayName: "governanceDirectives",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDirective,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkRegistryTracksEntity = defineLink({
  apiName: "registryTracksEntity",
  one: {
    object: objComplianceRegistry,
    metadata: {
      apiName: "trackedEntities",
      displayName: "trackedEntities",
      pluralDisplayName: "trackedEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryEntity,
    metadata: {
      apiName: "complianceRegistries",
      displayName: "complianceRegistries",
      pluralDisplayName: "complianceRegistries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registryId",
});

export const linkStatuteInformsDirective = defineLink({
  apiName: "statuteInformsDirective",
  one: {
    object: objStatuteRecord,
    metadata: {
      apiName: "informedDirectives",
      displayName: "informedDirectives",
      pluralDisplayName: "informedDirectives",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDirective,
    metadata: {
      apiName: "statuteRecords",
      displayName: "statuteRecords",
      pluralDisplayName: "statuteRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "statuteId",
});

export const actionRegisterMarketEntryEntity = defineCreateObjectAction({
  objectType: objMarketEntryEntity,
  apiName: "register-market-entry-entity",
  displayName: "Register Market-Entry Entity",
  description: "Creates a new market-entry entity record and initiates the compliance pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    iso3166Code: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyStatuteSource = defineCreateObjectAction({
  objectType: objStatuteRecord,
  apiName: "verify-statute-source",
  displayName: "Verify Statute Source",
  description: "Marks a statute record as verified after confirming the source URL was fetched and read.",
  status: "active",
  parameterConfiguration: {
    statuteId: reqStr(),
    statuteTitle: reqStr(),
    sourceUrl: reqStr(),
    retrievedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceEntityPhase = defineCreateObjectAction({
  objectType: objMarketEntryEntity,
  apiName: "advance-entity-phase",
  displayName: "Advance Entity Phase",
  description: "Transitions a market-entry entity to the next phase in the compliance pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    iso3166Code: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGovernanceDirective = defineCreateObjectAction({
  objectType: objGovernanceDirective,
  apiName: "issue-governance-directive",
  displayName: "Issue Governance Directive",
  description: "Issues a binding or non-binding directive to control entity processing or phase transitions.",
  status: "active",
  parameterConfiguration: {
    directiveId: reqStr(),
    directiveType: reqStr(),
    issuedAt: reqTs(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncComplianceRegistry = defineCreateObjectAction({
  objectType: objComplianceRegistry,
  apiName: "sync-compliance-registry",
  displayName: "Sync Compliance Registry",
  description: "Synchronizes the compliance registry with the latest entity state from the store.",
  status: "active",
  parameterConfiguration: {
    registryId: reqStr(),
    registryName: reqStr(),
    totalEntities: reqInt(),
    lastSyncedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAddCultureCatalogEntry = defineCreateObjectAction({
  objectType: objCultureCatalogEntry,
  apiName: "add-culture-catalog-entry",
  displayName: "Add Culture Catalog Entry",
  description: "Adds a new entry to the national regional-culture catalog with mandatory source citation.",
  status: "active",
  parameterConfiguration: {
    catalogEntryId: reqStr(),
    category: reqStr(),
    name: reqStr(),
    summary: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
