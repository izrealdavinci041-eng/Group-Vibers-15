# BU Ride: Product Requirements Document

Nov 25, 2026 · By COS209 Group 15

BU Ride lets students, staff and lecturers request a registered campus keke from their phone at a fixed fare, so nobody has to wait, haggle or walk.

## 1. Document Overview

- **Product name:** BU Ride
- **Version:** 1.0 (MVP)
- **Date:** 25 November 2026
- **Summary:** A request-based app that matches riders with nearby, school-registered kekes, shows the fare before the trip, and gives drivers the full trip details before they accept.

## 2. Problem Statement and Opportunity

### Core problem

Getting a keke on campus is unreliable, and both passengers and drivers lose time and money because of it. The main pain points:

- **Long waits:** passengers spend a long time looking for a keke, especially on the common hostel-to-lecture-hall trip.
- **Inconsistent prices:** the fare is fixed at 200 naira, but some drivers raise it for their own benefit.
- **Kekes waiting to fill up:** drivers hold back until the keke is full, which delays everyone already on board.
- **Refused destinations:** drivers refuse trips that are too far, especially when they notice few people are going that way.
- **Walking as the fallback:** when no keke is available or the price is too high, passengers often end up walking, which costs time and risks a late arrival to lectures.

These behaviours are not random. Drivers protect their income: a full keke on a busy route pays, and an empty trip to a distant, quiet place does not.

### Opportunity

Campus kekes are registered and organized by the school, fares are fixed, and students and drivers have smartphones with good mobile data. That makes it realistic for BU Ride to:

- Show riders which kekes are available nearby and let them pick the closest.
- Show the fare before the trip, so the price cannot change at the roadside.
- Give drivers the passengers count, luggage and payment method up front, so accepting or declining is easy and nobody is ignored.
- Send ratings and reports to the school administrator in charge of transport, who has real authority over registered drivers.

## 3. Goals and Success Metrics

### Primary objectives

- Get a passenger a confirmed keke in under 5 minutes.
- Show the fixed fare before the rider confirms, with no surprise charges.
- Let drivers see full trip details and accept or decline with one tap.
- Let passengers rate every trip and report bad experiences to the transport administrator.

### Key performance indicators

These targets are agreed. Repeat passengers has no target yet.

| Metric | Target | How it is measured | Why it matters |
| --- | --- | --- | --- |
| Time to confirmed keke | Under 5 minutes | Request sent to driver accepted, tracked weekly | The core promise of the app |
| Requests accepted by a driver | 85% or more | Accepted requests divided by all requests, weekly | Shows whether driver supply and trip details fit |
| Overcharge reports | Falling month over month | Reports sent to the administrator | Tests whether fixed pricing is working |
| Repeat passengers&#32; | To be agreed | Passengers who request more than one trip a week | Shows the app is useful every day |

## 4. Users and Personas

**Persona 1: The Passenger**** (student)**

- **Context:** travels between hostel and lecture hall, often at the same time as many other students.
- **Goals:** find a keke quickly, pay the correct fare, and arrive on time.
- **Pain points:** long waits, inflated prices, drivers who will not go to certain places, and walking when nothing is available.

**Persona 2: The P****assenger****(staff or lecturer)**

- **Context:** staff and lecturers of the school who travel around campus.
- **Goals:** the same as students: a predictable pickup and a fair fare.
- **Note:** they pay the same fares as students.

**Persona 3: The Keke Driver**

- **Context:** a driver registered and organized by the school.
- **Goals:** a full keke, trips worth taking, and clear requests they can accept or decline without hassle.
- **Pain points:** no way to see where passengers are, empty trips to distant places, and calls from riders that they cannot answer.

**Persona 4: The Transport Administrator**

- **Context:** the school official in charge of transport.
- **Goals:** know which drivers are doing well and act on reports of bad experiences.
- **Pain points:** no direct way today to receive passengers feedback about drivers.

## 5. User Stories and Functional Requirements

### Epic 1: Find and request a keke

**User story:** As a passenger, I want to see nearby available kekes and pick the closest one, so that I do not wait or walk.

| ID | Feature | Description | Priority |
| --- | --- | --- | --- |
| FR1.1 | Nearby kekes | On opening, show available kekes around the rider’s location, updated live. | P0 (Must have) |
| FR1.2 | Pick a keke | Passenger selects a keke, with the closest one highlighted. | P0 (Must have) |
| FR1.3 | Ride options | Passenger enters the number of people riding and whether there is luggage. | P0 (Must have) |
| FR1.4 | Fare preview | App calculates and shows the fare before the rider confirms. | P0 (Must have) |
| FR1.5 | Payment choice | Passenger chooses cash or transfer for each trip. | P0 (Must have) |
| FR1.6 | Send request | The request goes to the chosen driver with all trip details. | P0 (Must have) |
| FR1.7 | Pickup pin | Passenger drops a pin anywhere on the map to set the pickup point. | P0 (Must have) |

### Epic 2: Driver response

**User story:** As a driver, I want to see all the trip details and accept or decline easily, so that riders are not left ignored and I only take trips I can do.

| ID | Feature | Description | Priority |
| --- | --- | --- | --- |
| FR2.1 | Request details | Driver sees pickup point, number of riders, luggage, fare and payment method. | P0 (Must have) |
| FR2.2 | Accept or decline | One-tap accept or decline. | P0 (Must have) |
| FR2.3 | Passenger notified | When a driver accepts, the passenger gets a notification, and the driver can contact the rider by notification or call. | P0 (Must have) |
| FR2.4 | Automatic re-routing | If the driver declines or does not respond within 4 minutes, the request goes to the next nearest keke automatically. | P0 (Must have) |
| FR2.5 | Online and offline | Driver switches availability on and off. | P0 (Must have) |

### Epic 3: Fixed fare and payment

**User story:** As a rider, I want to know the exact fare before I ride, so that no driver can change the price afterwards.

The fare follows the school’s fixed prices:

| Trip | Fare |
| --- | --- |
| 1 person, no luggage | 200 naira |
| 3 people, no luggage | 600 naira (200 each) |
| 1 person with luggage | 500 naira |
| 2 people, one with luggage | 700 naira (500 plus 200) |

The rule: 200 naira per person; a person with luggage pays 500 naira instead of 200, and each additional person adds 200.

| ID | Feature | Description | Priority |
| --- | --- | --- | --- |
| FR3.1 | Fare calculator | Calculate the fare automatically from the Passenger count and luggage. | P0 (Must have) |
| FR3.2 | Cash payment | Passenger pays the driver in cash at the end of the trip. | P0 (Must have) |
| FR3.3 | Transfer payment | Passenger pays by bank transfer; the app shows the driver’s account details but does not process the payment. | P0 (Must have) |
| FR3.4 | Mark as paid | Driver confirms that payment was received (assumption). | P1 (Should have) |

### Epic 4: Trust and safety

**User story:** As a Passenger, I want to know who is picking me up and be able to report a bad experience, so that I feel safe and drivers are held accountable.

| ID | Feature | Description | Priority |
| --- | --- | --- | --- |
| FR4.1 | Driver identity card | Once matched, show the driver’s name, photo, keke number and rating. | P0 (Must have) |
| FR4.2 | Trip rating | After every trip, the passengers  can rate it, good or bad, or skip the rating. | P0 (Must have) |
| FR4.3 | Report a bad experience | Passengers reports a problem and gives a bad rating; the report goes to the transport administrator. | P0 (Must have) |
| FR4.4 | Administrator inbox | The administrator receives an inbox of all reports and ratings. | P0 (Must have) |
| FR4.5 | Registered drivers only | Only drivers registered by the school can go online in the app. | P0 (Must have) |

## 6. Non-Functional Requirements

All numbers in this section are proposals to confirm.

### Performance and reliability

- **Request speed:** a new request reaches the driver in under 5 seconds.
- **Location accuracy:** keke positions are within about 30 metres of their real position.
- **Connectivity:** mobile data on campus is good, but the app retries quietly and shows the time of the last update if the connection drops.

### Privacy and security

- A passenger’s location is used only while a request is active.
- A driver’s location is shared only while the driver is online.
- Version 1 stores no card or bank payment data, because payments are cash or transfer outside the app.

### Accessibility

- Readable text sizes, high contrast, and simple screens that work with one hand.

## 7. User Flow and UX Considerations

### Core flow: open to pickup

1. Passenger opens BU Ride and sees available kekes nearby.
2. Passenger picks the closest keke.
3. Passenger enters the number of people and whether there is luggage; the app shows the fare.
4. Passenger chooses cash or transfer and sends the request.
5. Driver sees pickup point, passenger count, luggage, fare and payment method, then accepts or declines.
6. If the driver declines or does not respond within 4 minutes, the request goes automatically to the next nearest keke, and the flow returns to step 5.
7. When a driver accepts, the rider is notified and sees the driver’s name, photo, keke number and rating.
8. The trip happens, and the rider pays the fixed fare in cash or by transfer.
9. The passenger rates the trip or skips it, or reports a bad experience, which goes to the transport administrator.

### UX guidelines

- **Few taps:** a passenger can send a request in no more than 4 taps from opening the app (proposal).
- **Price first:** the fare is always visible before the rider confirms.
- **Clear status:** the passenger always knows whether the request is waiting, accepted or moving to another driver.
- **Tone:** short, friendly and free of jargon.

## 8. Out of Scope (v1.0) and Future Roadmap

### Out of scope for v1.0

- In-app payment processing (cash and transfer details only).
- Scheduling a keke for a later time.
- Ride history.

### Future roadmap

The order below is a proposal.

- **v1.1:** ride history for riders and drivers.
- **v1.2:** scheduling a keke for later.
- **v2.0:** in-app payments.
- **Idea:** showing drivers where passengers are waiting, to make quiet or distant trips worth taking.

## 9. Risks and Mitigation

| Category | Risk | Impact | Mitigation |
| --- | --- | --- | --- |
| Adoption | Drivers ignore requests or do not use the app. | High | The school registers and organizes drivers, so onboarding can go through it; accepting or declining takes one tap; requests re-route automatically. |
| Pricing | Drivers still ask for more than the fixed fare. | Medium | The fare is shown before confirming, and riders can report overcharging to the administrator. |
| Driver incentives | Drivers decline far trips or low-demand routes. | Medium | Drivers see destination, passenger count and fare up front; declined requests re-route; the administrator can see patterns (assumption). |
| Trust | A passenger gets into the wrong keke or an unregistered one. | High | The driver identity card shows name, photo and keke number; only registered drivers can go online. |
| Technical | Keke locations are inaccurate or out of date. | Medium | Show the time of the last update, and let riders adjust their pickup point (assumption). |

## 10. Acceptance Criteria

Each epic is accepted when every check below passes. Items marked (proposal) need your confirmation.

### Epic 1: Find and request a keke

- Given a passenger opens the app with location on, when the map loads, then available kekes nearby are shown and the closest one is highlighted.
- Given a passenger drops a pin anywhere on the map, when they confirm it, then that point is used as the pickup point.
- Given a passenger enters the number of people and whether there is luggage, when they continue, then the fare shown follows the pricing rule. For example, 3 people without luggage show 600 naira, and 2 people with one carrying luggage show 700 naira.
- Given the fare is shown, when the passenger sends the request, then the fare does not change afterwards.
- Given a passenger chooses cash or transfer, when they send the request, then the driver sees that payment method together with the pickup point, number of people, luggage and fare.
- Given a passenger opens the app, when they send a request, then it takes no more than 4 taps (proposal).

### Epic 2: Driver response

- Given a request arrives, when the driver opens it, then the driver sees the pickup point, number of people, luggage, fare and payment method.
- Given a request is open, when the driver taps accept or decline, then the answer is recorded with that one tap.
- Given a driver accepts, when the acceptance is recorded, then the passenger receives a notification, and the driver can contact the passenger by notification or call.
- Given a driver declines or does not respond within 4 minutes, when the time is up, then the request goes automatically to the next nearest keke and the passenger sees the new status.
- Given a driver switches offline, when the switch is made, then their keke no longer appears on the passenger’s map.
- Given a passenger sends a request, when the whole flow is tested, then the time from request to confirmed keke is under 5 minutes.

### Epic 3: Fixed fare and payment

- Given any number of people and any luggage combination, when the fare is calculated, then it equals 200 naira per person, with 500 naira instead of 200 for a person with luggage.
- Given the passenger chose cash, when the trip ends, then no payment is taken in the app and the passenger pays the driver the fare shown.
- Given the passenger chose transfer, when the driver accepts, then the driver’s account details are shown and the app does not process the payment.
- Given a transfer was made, when the driver marks the trip as paid, then the trip shows as paid (proposal).

### Epic 4: Trust and safety

- Given a driver accepts, when the passenger is matched, then the driver’s name, photo, keke number and rating are shown.
- Given a trip has ended, when the rating prompt appears, then the passenger can rate it good or bad or skip it, and skipping does not block the next request.
- Given a passenger reports a bad experience, when they submit it, then the report and a bad rating are sent to the transport administrator’s inbox.
- Given the administrator opens the inbox, when it loads, then all reports and ratings are listed.
- Given a driver is not registered by the school, when they try to go online, then they are not allowed to.

## 11. Assumptions and Open Questions

### Assumptions

- Campus kekes are registered and organized by the school.
- Fares are fixed: 200 naira per person, and 500 naira instead for a person with luggage.
- Students and drivers have smartphones, and mobile data on campus is good.
- BU Ride is a smartphone app, built for both Android and iOS.
- The KPI targets in Section 3 are agreed, except repeat passengers, which has no target yet.
- The administrator receives an inbox of all reports and ratings.
- Drivers switch themselves online and offline.
- For transfers, the app only shows the driver’s account details.
- Passengers drop a pin anywhere to set the pickup point.
- Staff and lecturers pay the same fares as students.
- If a driver does not accept or decline within 4 minutes, the request automatically moves to a nearby keke.

### Open questions

- Will the school’s transport office agree to register drivers in the app and receive reports? Not sure yet, since this is a class project.
- Is a 4-minute driver response window short enough to meet the 5-minute goal for a confirmed keke? It may need shortening after testing.
- How will drivers’ bank account details be collected for transfers?
