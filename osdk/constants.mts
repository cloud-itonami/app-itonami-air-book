export const REPO_FULL_NAME = "cloud-itonami/app-itonami-air-book" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-air-book-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.airbookreservationticketing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAirBook" as const;
export const ONTOLOGY_DISPLAY_NAME = "Air Book Reservation & Ticketing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for airline reservation and ticketing operations including PNR creation, booking confirmation, ticket issuance, seat assignment, ancillary services, cancellations, reprotection, and BSP settl" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/air-book-reservation-ticketing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PassengerRecord": "entityId",
  "BookingRecord": "entityId",
  "FlightSegment": "entityId",
  "TicketRecord": "entityId",
  "AncillaryService": "entityId",
  "BspSettlementRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-pnr": {
    "objectType": "BookingRecord",
    "primaryKey": "entityId"
  },
  "confirm-booking": {
    "objectType": "BookingRecord",
    "primaryKey": "entityId"
  },
  "issue-ticket": {
    "objectType": "TicketRecord",
    "primaryKey": "entityId"
  },
  "cancel-booking": {
    "objectType": "BookingRecord",
    "primaryKey": "entityId"
  },
  "reprotect-booking": {
    "objectType": "BookingRecord",
    "primaryKey": "entityId"
  },
  "settle-bsp": {
    "objectType": "BspSettlementRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
