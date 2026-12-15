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
  description: "Common governed interface for cloud-itonami/app-itonami-air-book under ADR-2608130100 and ADR-0093.",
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

export const objPassengerRecord = defineObject({
  apiName: "PassengerRecord",
  displayName: "Passenger Record",
  pluralDisplayName: "Passenger Records",
  description: "An individual passenger associated with a booking, containing personal and travel details.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    givenName: str(),
    familyName: str(),
    dateOfBirth: ts(),
    travelClass: str(),
    nationality: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBookingRecord = defineObject({
  apiName: "BookingRecord",
  displayName: "Booking Record",
  pluralDisplayName: "Booking Records",
  description: "A reservation record (PNR) containing flight segments, passengers, and booking status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pnrCode: str(),
    bookingStatus: str(),
    createdTimestamp: ts(),
    totalFareAmount: dbl(),
    isConfirmed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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
    carrierCode: str(),
    flightNumber: str(),
    originAirport: str(),
    destinationAirport: str(),
    departureTimestamp: ts(),
    arrivalTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTicketRecord = defineObject({
  apiName: "TicketRecord",
  displayName: "Ticket Record",
  pluralDisplayName: "Ticket Records",
  description: "An issued electronic ticket linked to a confirmed booking and passenger.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ticketNumber: str(),
    issuanceTimestamp: ts(),
    fareAmount: dbl(),
    isIssued: bool(),
    ticketStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAncillaryService = defineObject({
  apiName: "AncillaryService",
  displayName: "Ancillary Service",
  pluralDisplayName: "Ancillary Services",
  description: "An optional add-on service such as extra baggage, seat selection, or in-flight meals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serviceCode: str(),
    serviceDescription: str(),
    serviceAmount: dbl(),
    isRefundable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBspSettlementRecord = defineObject({
  apiName: "BspSettlementRecord",
  displayName: "BSP Settlement Record",
  pluralDisplayName: "BSP Settlement Records",
  description: "A settlement record for fare collection and remittance through the BSP (Billing and Settlement Plan).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    settlementReference: str(),
    settlementAmount: dbl(),
    settlementTimestamp: ts(),
    isReconciled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBookingContainsPassenger = defineLink({
  apiName: "bookingContainsPassenger",
  one: {
    object: objBookingRecord,
    metadata: {
      apiName: "passengers",
      displayName: "passengers",
      pluralDisplayName: "passengers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPassengerRecord,
    metadata: {
      apiName: "booking",
      displayName: "booking",
      pluralDisplayName: "booking",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBookingContainsSegment = defineLink({
  apiName: "bookingContainsSegment",
  one: {
    object: objBookingRecord,
    metadata: {
      apiName: "segments",
      displayName: "segments",
      pluralDisplayName: "segments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlightSegment,
    metadata: {
      apiName: "booking",
      displayName: "booking",
      pluralDisplayName: "booking",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBookingIssuesTicket = defineLink({
  apiName: "bookingIssuesTicket",
  one: {
    object: objBookingRecord,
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
      apiName: "booking",
      displayName: "booking",
      pluralDisplayName: "booking",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBookingIncludesAncillary = defineLink({
  apiName: "bookingIncludesAncillary",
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
      apiName: "booking",
      displayName: "booking",
      pluralDisplayName: "booking",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBookingSettlesViaBsp = defineLink({
  apiName: "bookingSettlesViaBsp",
  one: {
    object: objBookingRecord,
    metadata: {
      apiName: "settlementRecords",
      displayName: "settlementRecords",
      pluralDisplayName: "settlementRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBspSettlementRecord,
    metadata: {
      apiName: "booking",
      displayName: "booking",
      pluralDisplayName: "booking",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreatePnr = defineCreateObjectAction({
  objectType: objBookingRecord,
  apiName: "create-pnr",
  displayName: "Create PNR",
  description: "Creates a new Passenger Name Record (PNR) with initial flight segments and passenger details.",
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
  description: "Confirms a pending booking, locking inventory and transitioning status to CONFIRMED.",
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
  description: "Issues an electronic ticket for a confirmed booking and passenger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ticketNumber: reqStr(),
    issuanceTimestamp: reqTs(),
    fareAmount: reqDbl(),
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
  description: "Cancels an existing booking, releasing inventory and triggering refund calculations.",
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
  description: "Rebooks a passenger onto alternative flights due to schedule change or cancellation.",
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
  description: "Processes BSP settlement for issued tickets and ancillary services.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    settlementReference: reqStr(),
    settlementAmount: reqDbl(),
    settlementTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
