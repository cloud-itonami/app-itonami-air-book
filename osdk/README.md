<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-air-book — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-air-book-v1`
- **Display Name**: Air Book Reservation & Ticketing Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `airBookReservationTicketingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `airBookReservationTicketingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `BookingRecord` (PK: `entityId`) — A PNR (Passenger Name Record) representing a single airline reservation containing one or more flight segments and passenger records.
- `FlightSegment` (PK: `entityId`) — An individual leg of a booked itinerary with departure and arrival details.
- `PassengerRecord` (PK: `entityId`) — An individual passenger attached to a booking with name, contact, and ticketing details.
- `TicketRecord` (PK: `entityId`) — An issued electronic ticket linked to a passenger and booking, containing fare and e-ticket details.
- `AncillaryService` (PK: `entityId`) — An optional add-on service (extra baggage, seat selection, in-flight meal, etc.) attached to a booking.
- `BspSettlementRecord` (PK: `entityId`) — A BSP (Billing and Settlement Plan) settlement record tracking fare remittance between airline and travel agency.
