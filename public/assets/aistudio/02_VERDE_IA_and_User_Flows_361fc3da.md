# VERDE — Information Architecture, User Flows & Interaction Inventory

Source of truth: deployed website at https://bespoke-toffee-06e752.netlify.app/

## 1. Route map

- `/` — Home
- `/find-your-plant` — Find Your Plant
- `/collection` — Collection
- `/journal` — Journal

## 2. IA outline

Home
- Header navigation
- Hero: “Let your space breathe.”
- Plant-living editorial content
- Collection CTA
- Find Your Plant CTA
- Footer: brand philosophy, navigation, newsletter

Find Your Plant
- Header/navigation
- Intro: “Find the plant that fits your life.”
- Three steps: Light → Care → Space
- Question/answer interface
- Back / Continue
- Adjust answers / Start again
- Result state (capture and verify)

Collection
- Header/navigation
- Botanical archive intro
- Consultation advisory / Plant Finder CTA
- Filter controls:
  - All Specimens (30)
  - Architectural & Floor
  - Tabletop & Credenza
  - Trailing & Plinths
  - Low Light Thrivers
  - Collector Cultivars
  - Reset
- Specimen cards
- Detail panel:
  - Natural Light
  - Care Cadence
  - Scale & Proportion
  - Pet Safety
  - Suggested Architectural Placement
  - Save Specimen to Care Notes
  - Compare with Plant Finder Questionnaire
- Botanical commitment content
- Footer/newsletter

Journal
- Header/navigation
- Journal issue hero
- Topic filters:
  - Spaces & Living
  - Light & Placement
  - Botanical Care
  - Species Notes
- Featured story
- Curated index / field observations
- Care guides
- Monthly dispatch/newsletter
- Footer

## 3. User flows (Mermaid)

### Guided plant discovery
```mermaid
flowchart TD
 A[Home] --> B[Find Your Plant]
 B --> C[Step 1: Light]
 C --> D[Step 2: Care]
 D --> E[Step 3: Space]
 E --> F[Recommendation result]
 F --> G[Review suitable specimen]
 G --> H[Collection detail panel]
```
Note: confirm the exact result screen and whether result cards link into Collection before describing this as a tested end-to-end flow.

### Exploratory collection browsing
```mermaid
flowchart TD
 A[Home or navigation] --> B[Collection]
 B --> C[Choose a category filter]
 C --> D[Browse specimen cards]
 D --> E[Open specimen detail]
 E --> F[Review light, care, scale, pet safety and placement]
 F --> G[Save to Care Notes]
 F --> H[Compare with Plant Finder]
 H --> I[Find Your Plant]
```
Note: test the save behaviour and verify whether the detail is a side panel on desktop and how it behaves on mobile.

### Editorial learning
```mermaid
flowchart TD
 A[Home or navigation] --> B[Journal]
 B --> C[Choose topic]
 C --> D[Open featured story or care guide]
 D --> E[Continue learning]
```

## 4. Interaction inventory and verification

| Element | Visible in live page | Verify manually |
|---|---|---|
| Header route navigation | Yes | Mobile menu, active state, keyboard access |
| Home collection CTA | Yes | Destination and scroll/route behaviour |
| Home Finder CTA | Yes | Destination |
| Finder Light/Care/Space steps | Yes | Exact options and selection states |
| Finder Back/Continue | Yes | Validation, state retention |
| Finder Adjust answers/Start again | Yes | Exact reset behaviour |
| Collection category filters | Yes | Correct filtered results, active state, empty state |
| Collection Reset | Yes | Restores all specimens |
| Specimen detail panel | Yes | Open/close, content accuracy, mobile layout |
| Save Specimen to Care Notes | Yes | Confirmation, persistence after refresh/session |
| Compare with Plant Finder | Yes | Destination and state behaviour |
| Journal topic filters | Yes | Actual filtering behaviour |
| Journal Read Essay / Read Guide | Visible content | Destination and article state |
| Newsletter form | Yes | Validation, success/error feedback, backend delivery |

## 5. Design hypotheses (not research findings)
- Some visitors may need help understanding what plant suits their room.
- Visitors may differ: some prefer guided questions, others prefer direct browsing.
- Light, care, size and pet safety are potentially useful comparison attributes.
- Editorial guidance may help visitors feel more confident about plant care.

Do not present these as interview findings, validated personas or measured user needs.
