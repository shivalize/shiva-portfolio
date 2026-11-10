# VERDE — Screenshot & Recording Capture Plan

Capture from the deployed website at desktop width (1440px or 1366px) and mobile width (390px). Use browser screenshots at 100% zoom. Keep the original image dimensions and do not crop/stretch source UI. Use the named empty frames in the `screenshots/` folder.

## Priority 1 — essential portfolio evidence
1. `cs01_hero_home.png` — Home hero, full viewport.
2. `cs02_home_fullpage.png` — Full homepage, stitched only if needed; keep sections in order.
3. `cs06_finder_intro.png` — Finder introduction and three-step indicator.
4. `cs07_finder_light_step.png` — Light step with all answer choices visible.
5. `cs08_finder_care_step.png` — Care step with all answer choices visible.
6. `cs09_finder_space_step.png` — Space step with all answer choices visible.
7. `cs10_finder_results.png` — Completed questionnaire and result state.
8. `cs12_collection_overview.png` — Collection first viewport.
9. `cs13_collection_filters.png` — All filter controls.
10. `cs14_collection_filtered.png` — Selected filter + changed grid.
11. `cs15_specimen_detail.png` — Detail panel open.
12. `cs17_save_confirmation.png` — Save action and confirmation.
13. `cs19_journal_overview.png` — Journal first viewport.

## Priority 2 — explain the UX
14. `cs03_navigation.png` — Header navigation.
15. `cs04_discovery_modes.png` — Create a simple diagram showing guided vs exploratory discovery.
16. `cs05_ia_diagram.png` — IA diagram.
17. `cs11_finder_adjust_restart.png` — Adjust answers and restart states.
18. `cs16_specimen_care_pet.png` — Detail panel with care/pet-safety content visible.
19. `cs18_compare_finder.png` — Compare CTA and destination.
20. `cs20_journal_filters_guides.png` — Journal topics and care guide cards.
21. `cs21_decision_support_map.png` — Annotated mapping: visitor question → product information.
22. `cs22_heuristic_review.png` — 4–6 concise callouts on a real screenshot.
23. `cs23_user_flow_diagram.png` — Flow diagram.
24. `cs24_reconstructed_wireframes.png` — Clearly label as reconstructed.
25. `cs25_visual_system.png` — Real design tokens sampled from CSS.
26. `cs26_responsive_mobile.png` — Mobile Home/Finder/Collection.

## Short screen recordings (optional but valuable)
- Finder: start → choose each answer → back → adjust → result → restart.
- Collection: choose filter → open specimen → inspect details → close → compare with Finder.
- Save: click save → record confirmation → refresh → check whether saved state persists.
- Mobile: open menu/navigation → Finder → Collection → detail panel.

## Manual verification checklist
- [ ] Capture exact answer options and question copy for all three Finder steps.
- [ ] Verify whether step progression requires an answer.
- [ ] Verify Back retains previous answers.
- [ ] Verify Adjust answers returns to prior state.
- [ ] Verify Start again resets all responses.
- [ ] Record the actual result/recommendation screen.
- [ ] Verify how recommendations are matched to plants; do not infer rules.
- [ ] Test every Collection filter and Reset.
- [ ] Open at least two different specimen detail panels.
- [ ] Check pet safety wording and care data for accuracy.
- [ ] Test Save action; check persistence after refresh.
- [ ] Test Compare with Plant Finder destination.
- [ ] Test Journal topic filters and article links.
- [ ] Test newsletter validation and submission feedback.
- [ ] Test keyboard navigation, visible focus, image alt text and reduced motion.
- [ ] Capture mobile layouts; check whether the detail panel becomes a drawer/page.
