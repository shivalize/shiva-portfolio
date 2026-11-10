# VERDE
## Designing a calmer way to discover indoor plants

**Live product:** https://bespoke-toffee-06e752.netlify.app/  
**Project type:** Self-initiated UX/UI and web experience  
**Role:** Product concept, UX/UI design and AI-assisted website implementation (confirm exact role before publishing)  
**Status:** Live deployed experience  
**Research status:** No interviews or formal usability testing were conducted. This case study uses a review of the implemented product, content and interaction structure. Recommendations are design hypotheses.

---

## 01. Overview

VERDE is an editorial botanical discovery experience built around a simple premise: the right plant should fit the person, the space and the way they live. Instead of treating plant discovery as a basic product grid, VERDE connects plant selection to three practical dimensions: natural light, care and available space.

The live experience brings together a brand-led homepage, a guided Plant Finder, a curated botanical collection and an editorial Journal.

**Problem framing (design premise):** choosing an indoor plant can involve several connected considerations—light conditions, room size, care expectations, placement and pet safety. A conventional catalogue can make visitors compare these details manually. VERDE explores a more guided and editorial way to approach that decision.

**Design goal:** make plant discovery feel calm and considered while helping visitors move from broad inspiration toward a more informed plant choice.

[IMAGE FRAME: cs01_hero_home.png — Full homepage hero, desktop]

## 02. Product scope

The live website contains four primary routes:

- Home — brand introduction and routes into discovery.
- Find Your Plant — a guided three-step experience labelled Light, Care and Space.
- Collection — a botanical archive with category filters and plant-detail information.
- Journal — editorial stories and care-oriented content.

The homepage uses the headline “Let your space breathe” and explains that the right plant should fit the person, the space and their way of living. It also links visitors to the collection and Plant Finder.

[IMAGE FRAME: cs02_home_fullpage.png — Full homepage page capture]
[IMAGE FRAME: cs03_navigation.png — Header/navigation showing all primary routes]

## 03. Experience architecture

VERDE supports two complementary discovery modes:

1. Guided discovery: visitors use Find Your Plant to consider Light, Care and Space.
2. Exploratory discovery: visitors browse the Collection, use category filters and inspect a specimen's detail panel.

The Journal provides a supporting content route for botanical inspiration and care guidance.

[IMAGE FRAME: cs04_discovery_modes.png — Diagram showing guided vs exploratory discovery]

## 04. Information architecture

Home
- Brand proposition / hero
- Plant-living editorial sections
- Collection entry point
- Find Your Plant entry point
- Footer / newsletter

Find Your Plant
- Intro and explanation
- Step 1: Light
- Step 2: Care
- Step 3: Space
- Back / Continue controls
- Adjust answers / Start again controls
- Recommendation/result state (capture and verify actual result UI)

Collection
- Botanical archive intro
- Consultation advisory / Plant Finder entry point
- Category filters
- Specimen cards/grid (capture actual content)
- Plant detail panel
  - Natural Light
  - Care Cadence
  - Scale & Proportion
  - Pet Safety
  - Suggested Architectural Placement
  - Save Specimen to Care Notes action
  - Compare with Plant Finder Questionnaire action
- Botanical commitment content

Journal
- Journal issue/hero
- Topic filters
- Featured editorial story
- Field observations
- Care guides
- Newsletter

[IMAGE FRAME: cs05_ia_diagram.png — IA diagram]

## 05. Plant Finder — guided discovery

The live Find Your Plant route describes a three-step process: Light, Care and Space. The first visible question asks how much natural light the visitor's space receives. The interface exposes Back and Continue controls, plus Adjust answers and Start again controls.

The design intent is to translate environmental and lifestyle considerations into a more approachable sequence rather than asking visitors to evaluate every plant at once.

**What is confirmed:** the three step labels, first question theme and visible navigation controls.

**What must be verified in the live browser:** exact answer choices, validation, progress indicator behaviour, whether answers persist when navigating back, recommendation criteria, result presentation and whether the final result links to matching collection items.

[IMAGE FRAME: cs06_finder_intro.png — Plant Finder intro]
[IMAGE FRAME: cs07_finder_light_step.png — Light step and answer options]
[IMAGE FRAME: cs08_finder_care_step.png — Care step and answer options]
[IMAGE FRAME: cs09_finder_space_step.png — Space step and answer options]
[IMAGE FRAME: cs10_finder_results.png — Final recommendation/result state]
[IMAGE FRAME: cs11_finder_adjust_restart.png — Adjust answers and restart states]

## 06. Collection — browse and evaluate

The Collection page is introduced as a botanical archive. Its visible category controls include All Specimens (30), Architectural & Floor, Tabletop & Credenza, Trailing & Plinths, Low Light Thrivers and Collector Cultivars, plus Reset.

The page communicates specimen information through the detail panel. The visible information groups are Natural Light, Care Cadence, Scale & Proportion, Pet Safety and Suggested Architectural Placement. The panel also presents a Save Specimen to Care Notes action and a Compare with Plant Finder Questionnaire link.

This creates a useful bridge between browsing and more guided discovery: visitors can inspect a plant in context, then move to the questionnaire if they want a more tailored path.

**Verification note:** do not claim that saved specimens persist across sessions until you test it. Capture the confirmation popup and test whether the saved item remains after refresh or navigation.

[IMAGE FRAME: cs12_collection_overview.png — Collection page overview]
[IMAGE FRAME: cs13_collection_filters.png — Category filters in default state]
[IMAGE FRAME: cs14_collection_filtered.png — A selected filter and resulting grid]
[IMAGE FRAME: cs15_specimen_detail.png — Open detail panel]
[IMAGE FRAME: cs16_specimen_care_pet.png — Detail panel showing care and pet safety]
[IMAGE FRAME: cs17_save_confirmation.png — Save action confirmation]
[IMAGE FRAME: cs18_compare_finder.png — Compare with Plant Finder action]

## 07. Journal — editorial support

The Journal route is titled “Living with Light” and includes topic filters for Spaces & Living, Light & Placement, Botanical Care and Species Notes. The page also features an editorial story, field observations, care guides and a newsletter invitation.

The Journal extends the experience beyond choosing a specimen: it gives the brand a place to explain plant care and the relationship between plants, light and interiors.

[IMAGE FRAME: cs19_journal_overview.png — Journal page overview]
[IMAGE FRAME: cs20_journal_filters_guides.png — Journal topic filters and care guides]

## 08. UX rationale and design interpretation

The following are design interpretations based on the implemented structure, not validated research findings:

- **Progressive guidance:** Light, Care and Space break a broad choice into smaller considerations.
- **Two discovery modes:** a guided questionnaire supports visitors who want direction; a filterable archive supports visitors who prefer browsing.
- **Decision-support detail:** the detail panel groups information relevant to evaluating a plant in a real home.
- **Editorial brand layer:** the Journal supports learning and creates a more complete brand experience.
- **Calm presentation:** the homepage's concise language and botanical framing position the experience as considered rather than transactional.

[IMAGE FRAME: cs21_decision_support_map.png — Map of user questions to VERDE features]

## 09. Heuristic review — initial design review

This is a first-pass review of the visible product structure, not a formal usability test.

| Heuristic area | What to inspect | Improvement opportunity |
|---|---|---|
| Visibility of system status | Finder step/progress state; active filter; save feedback | Make progress, selected state and save outcome unmistakable |
| Match to real-world language | Light, Care, Space; Natural Light; Care Cadence | Explain terms in plain language where needed |
| User control and freedom | Back, Adjust answers, Start again, Reset, close detail panel | Ensure previous answers and browsing context are retained |
| Consistency | Shared navigation, button labels, filter states and panel patterns | Keep interaction conventions consistent across routes |
| Error prevention | Finder answers and newsletter input | Validate inputs and explain what is required |
| Recognition over recall | Plant attributes in the detail panel | Keep key care and placement facts visible during evaluation |
| Accessibility | Keyboard operation, focus, contrast, alt text, reduced motion | Test manually and address any failures |

[IMAGE FRAME: cs22_heuristic_review.png — Annotated screenshot with callouts]

## 10. User flows

### Flow A — Guided discovery
Home → Find Your Plant → Light → Care → Space → Results → Inspect recommended specimen in Collection (verify whether this transition exists in the implementation).

### Flow B — Exploratory discovery
Home → Collection → Choose category filter → Browse specimens → Open detail panel → Review light/care/scale/pet safety/placement → Save or compare with Plant Finder.

### Flow C — Editorial learning
Home or footer navigation → Journal → Choose topic → Read featured story or care guide.

[IMAGE FRAME: cs23_user_flow_diagram.png — Three user flows]

## 11. Reconstructed wireframes

No pre-build wireframes were supplied for this project. If wireframes are included in the portfolio, label them **“Reconstructed wireframes based on the implemented interface”**. They explain the current information hierarchy; they are not evidence of an earlier design process.

Recommended wireframe frames:
- Home structure
- Plant Finder step layout
- Collection grid + detail panel
- Journal editorial layout

[IMAGE FRAME: cs24_reconstructed_wireframes.png — Reconstructed wireframes]

## 12. Visual system and implementation

Use screenshots and inspect the actual CSS/design tokens before documenting exact colours, typography, spacing, grid, breakpoints or motion values. Do not copy an assumed palette from this brief if it does not match the deployed website.

Tools and workflow to document accurately:
- Google AI Studio — initial website structure and AI-assisted generation (confirm exact contribution)
- Antigravity — code integration/refinement (confirm exact contribution)
- Figma — include only if it was used for this project's actual design work
- Google Flow / Nano Banana / Pinterest — include only for the assets or inspiration actually used; describe each role accurately.

[IMAGE FRAME: cs25_visual_system.png — Real colour/type/component samples from implementation]
[IMAGE FRAME: cs26_responsive_mobile.png — Mobile screenshots of Home, Finder and Collection]

## 13. Outcome and reflection

VERDE is a deployed multi-route botanical discovery experience combining brand storytelling, guided discovery, collection browsing and editorial care content.

A meaningful next step would be to validate whether visitors understand the Finder questions, whether the category filters help them narrow choices, and whether the specimen details provide enough confidence to choose a plant. These are proposed validation questions—not completed research.

**Reflection:** the project explores how a product catalogue can become a more supportive discovery experience by connecting environmental fit, care expectations and spatial context.

## 14. Live experience

Embed the live site at:
https://bespoke-toffee-06e752.netlify.app/

Provide an “Open live website” link as a fallback if embedding is blocked. Do not claim the embedded preview is interactive unless it is actually working in the published portfolio.
