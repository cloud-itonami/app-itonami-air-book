import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBookingRecord = defineObject({
  apiName: "BookingRecord",
  displayName: "Booking Record",
  pluralDisplayName: "Booking Records",
  description: "A PNR (Passenger Name Record) representing a single airline reservation containing one or more flight segments and passenger records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pnrCode: str(),
    bookingStatus: str(),
    createdTimestamp: ts(),
    confirmedTimestamp: ts(),
    totalFareAmount: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFlightSegment = defineObject({
  apiName: "FlightSegment",
  displayName: "Flight Segment",
  pluralDisplayName: "Flight Segments",
  description: "An individual leg of a booked itinerary with departure and arrival details.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flightNumber: str(),
    carrierCode: str(),
    originAirportCode: str(),
    destinationAirportCode: str(),
    departureTimestamp: ts(),
    arrivalTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPassengerRecord = defineObject({
  apiName: "PassengerRecord",
  displayName: "Passenger Record",
  pluralDisplayName: "Passenger Records",
  description: "An individual passenger attached to a booking with name, contact, and ticketing details.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    givenName: str(),
    familyName: str(),
    passengerType: str(),
    contactEmail: str(),
    contactPhone: str(),
    ticketIssued: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTicketRecord = defineObject({
  apiName: "TicketRecord",
  displayName: "Ticket Record",
  pluralDisplayName: "Ticket Records",
  description: "An issued electronic ticket linked to a passenger and booking, containing fare and e-ticket details.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ticketNumber: str(),
    fareAmount: dbl(),
    taxAmount: dbl(),
    issuanceTimestamp: ts(),
    ticketStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAncillaryService = defineObject({
  apiName: "AncillaryService",
  displayName: "Ancillary Service",
  pluralDisplayName: "Ancillary Services",
  description: "An optional add-on service (extra baggage, seat selection, in-flight meal, etc.) attached to a booking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serviceCode: str(),
    serviceDescription: str(),
    serviceAmount: dbl(),
    isRefundable: bool(),
    attachedTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBspSettlementRecord = defineObject({
  apiName: "BspSettlementRecord",
  displayName: "BSP Settlement Record",
  pluralDisplayName: "BSP Settlement Records",
  description: "A BSP (Billing and Settlement Plan) settlement record tracking fare remittance between airline and travel agency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    settlementBatchId: str(),
    totalSettlementAmount: dbl(),
    settlementDate: ts(),
    settlementStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBookingContainsFlightSegment = defineLink({
  apiName: "bookingContainsFlightSegment",
  one: {
    object: objBookingRecord,
    metadata: {
      apiName: "flightSegments",
      displayName: "flightSegments",
      pluralDisplayName: "flightSegments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlightSegment,
    metadata: {
      apiName: "parentBooking",
      displayName: "parentBooking",
      pluralDisplayName: "parentBooking",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBookingContainsPassenger = defineLink({
  apiName: "bookingContainsPassenger",
  one: {
    object: objBookingRecord,
    metadata: {
      apiName: "passengerRecords",
      displayName: "passengerRecords",
      pluralDisplayName: "passengerRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPassengerRecord,
    metadata: {
      apiName: "parentBooking",
      displayName: "parentBooking",
      pluralDisplayName: "parentBooking",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPassengerHasTicket = defineLink({
  apiName: "passengerHasTicket",
  one: {
    object: objPassengerRecord,
    metadata: {
      apiName: "tickets",
      displayName: "tickets",
      pluralDisplayName: "tickets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTicketRecord,
    metadata: {
      apiName: "passenger",
      displayName: "passenger",
      pluralDisplayName: "passenger",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBookingHasAncillaryService = defineLink({
  apiName: "bookingHasAncillaryService",
  one: {
    object: objBookingRecord,
    metadata: {
      apiName: "ancillaryServices",
      displayName: "ancillaryServices",
      pluralDisplayName: "ancillaryServices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAncillaryService,
    metadata: {
      apiName: "parentBooking",
      displayName: "parentBooking",
      pluralDisplayName: "parentBooking",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBookingSettledViaBsp = defineLink({
  apiName: "bookingSettledViaBsp",
  one: {
    object: objBookingRecord,
    metadata: {
      apiName: "bspSettlementRecords",
      displayName: "bspSettlementRecords",
      pluralDisplayName: "bspSettlementRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBspSettlementRecord,
    metadata: {
      apiName: "settledBooking",
      displayName: "settledBooking",
      pluralDisplayName: "settledBooking",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "airBookReservationTicketingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "airBookReservationTicketingGovernedRecords",
      displayName: "airBookReservationTicketingGovernedRecords",
      pluralDisplayName: "airBookReservationTicketingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBookingRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "airBookReservationTicketingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "airBookReservationTicketingDomainItems",
      displayName: "airBookReservationTicketingDomainItems",
      pluralDisplayName: "airBookReservationTicketingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBookingRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreatePnr = defineCreateObjectAction({
  objectType: objBookingRecord,
  apiName: "create-pnr",
  displayName: "Create PNR",
  description: "Creates a new booking record (PNR) with initial flight segments and passenger records in DRAFT status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pnrCode: reqStr(),
    bookingStatus: reqStr(),
    createdTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmBooking = defineCreateObjectAction({
  objectType: objBookingRecord,
  apiName: "confirm-booking",
  displayName: "Confirm Booking",
  description: "Transitions a booking from DRAFT to CONFIRMED status, locking flight segments and validating passenger details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pnrCode: reqStr(),
    bookingStatus: reqStr(),
    createdTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueTicket = defineCreateObjectAction({
  objectType: objTicketRecord,
  apiName: "issue-ticket",
  displayName: "Issue Ticket",
  description: "Issues an electronic ticket for a confirmed passenger, generating ticket number and recording fare/tax breakdown.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ticketNumber: reqStr(),
    fareAmount: reqDbl(),
    taxAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCancelBooking = defineCreateObjectAction({
  objectType: objBookingRecord,
  apiName: "cancel-booking",
  displayName: "Cancel Booking",
  description: "Cancels an existing booking, triggering refund calculations and voiding any issued tickets.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pnrCode: reqStr(),
    bookingStatus: reqStr(),
    createdTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReprotectBooking = defineCreateObjectAction({
  objectType: objBookingRecord,
  apiName: "reprotect-booking",
  displayName: "Reprotect Booking",
  description: "Rebooks a cancelled or schedule-changed booking onto new flight segments, preserving passenger records.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pnrCode: reqStr(),
    bookingStatus: reqStr(),
    createdTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleBsp = defineCreateObjectAction({
  objectType: objBspSettlementRecord,
  apiName: "settle-bsp",
  displayName: "Settle BSP",
  description: "Creates or finalizes a BSP settlement record for fare remittance between airline and travel agency.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    settlementBatchId: reqStr(),
    totalSettlementAmount: reqDbl(),
    settlementDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
