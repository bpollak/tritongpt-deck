# TritonAI Audience Contracts

This file defines the editorial contract and canonical sequence for each supported audience. The manager’s **Entire library** view contains every managed slide. The `audience=all` URL selects the separate **Default presentation**, containing only slides explicitly tagged `all`. Neither is a recommended substitute for an audience-specific presentation.

## December 2026 cleanup

On December 2, 2026 the deck was reviewed slide by slide. Sequences below are regenerated from `slideManagerState.js`.

- Removed from every view (restorable from the slide manager's removed list): slides their authors had marked hidden (`ai-strategy-and-engagement`, `efficiency-ai-vs-opportunity-ai`, `preparing-the-ai-ready-graduate`, `ucsd-ai-by-the-numbers`, `training-and-outreach`); past-dated content (`ai-engagement-at-scale`, `ai-roadmap-2026-q3`); the weekly Harness charts superseded by `tritonai-harness-usage-analytics` (`tritonai-harness-sessions`, `tritonai-harness-prompts`), which now also appears in the internal, technical, and regent views; `cabinet-harness-06-already-in-toolbox` (broken logo, dated vendor figures); and six demo clips that repeated another slide (`video-screen-recording-1`, `video-screen-recording-2`, `video-media2`, `video-media9`, `video-media11`, `video-tritongpt-class-scheduling-agent`).
- Removed from the default presentation only: `ai-roadmap-2026` and `ai-roadmap-2026-q2` (the ecosystem timeline covers them) and `uc-san-diego-ai-strategy-2026` (repeats the principles on `key-takeaways`).

## Routing principles

- Each audience has one opening, a cumulative narrative, and one purposeful closing.
- Slides are included because they advance the audience’s communication job, not because they are broadly interesting.
- Sensitive performance material is internal-only.
- Stable slugs remain the routing contract for direct links.
- Counts are validated from the canonical sequences below.

## technical

**Communication job:** Understand how TritonAI’s secure architecture, integrations, memory, and guardrails fit together so technical teams can design and operate supported solutions.

**Canonical count:** 26

**Sequence:**

1. `the-ai-enabled-university`
2. `tritongpt-origin`
3. `tritongpt-platform`
4. `tritongpt-secure-scalable-ai-platform`
5. `tritongpt-initiative`
6. `video-media1`
7. `scaling-engagement-the-tritongpt-widget`
8. `video-tritongpt-mobile-app`
9. `instructional-ai-socratic-tutor-faculty-assistant`
10. `tritongpt-to-tritonai-comparison`
11. `contract-reviewer-consolidated`
12. `transcript-matching-validation`
13. `llm-api-usage-attribution`
14. `tritonai-developer-api-program`
15. `campus-app-hosting-intake`
16. `harness-memory-architecture`
17. `harness-memory-scale-ucsd`
18. `a-meeting-becomes-memory-and-then-action`
19. `memory-quality-is-an-operational-service`
20. `the-agentic-ai-stack`
21. `tritongpt-adoption-synthesis`
22. `tritonai-harness-usage-analytics`
23. `cabinet-harness-09b-context-management`
24. `cabinet-harness-08e-tools-hooks-safety`
25. `cabinet-harness-11-ucsd-safe-path`
26. `thank-you`

## executive

**Communication job:** Choose where TritonAI should scale next based on platform readiness, governed delivery paths, measured adoption, and representative outcomes.

**Canonical count:** 23

**Sequence:**

1. `the-ai-enabled-university`
2. `uc-san-diego`
3. `tritongpt-origin`
4. `tritongpt-platform`
5. `tritongpt-secure-scalable-ai-platform`
6. `tritongpt-initiative`
7. `video-media1`
8. `scaling-engagement-the-tritongpt-widget`
9. `video-tritongpt-mobile-app`
10. `instructional-ai-socratic-tutor-faculty-assistant`
11. `tritongpt-to-tritonai-comparison`
12. `uc-san-diego-ai-strategy-2026`
13. `contract-reviewer-consolidated`
14. `transcript-matching-validation`
15. `dsmlp-datahub-shared-compute`
16. `dsmlp-tritonai-complementary-layers`
17. `tritonai-developer-api-program`
18. `campus-app-hosting-intake`
19. `tritongpt-adoption-synthesis`
20. `from-tritongpt-to-tritonai`
21. `the-flywheel-in-action-pdf-remediator`
22. `the-team-behind-tritonai`
23. `thank-you`

## cabinet

**Status:** Fresh Cabinet demonstration framework, requested October 8, 2026. This replaces the retired May briefing; no old Cabinet footage is restored.

**Communication job:** Show staff and faculty becoming builders, supported by UCSD-managed AI. Business outcomes and fresh demonstrations lead; the platform follows.

**Canonical count:** 26

**Sequence:** 20 minutes plus 10 minutes Q&A. Timing and dependencies are in `CABINET-RUN-OF-SHOW.md`.

1. `cabinet-citizen-developer-story`
2. `cabinet-verticals-impact`
3. `cabinet-cash-receipts-demo`
4. `cabinet-transcript-matching-demo`
5. `cabinet-contract-review-demo`
6. `cabinet-servicenow-routing-demo`
7. `cabinet-ai-tutor-demo`
8. `cabinet-college-assistant-demo`
9. `cabinet-divider-harness`
10. `cabinet-chat-and-harness`
11. `cabinet-harness-in-action`
12. `cabinet-governance`
13. `cabinet-harness-11d-campus-app-hosting-intake`
14. `cabinet-divider-outcomes`
15. `cabinet-personal-productivity-list`
16. `cabinet-mobile-briefing-demo`
17. `cabinet-directory-demo`
18. `cabinet-passport-demo`
19. `cabinet-class-planner-demo`
20. `cabinet-class-planner-utilization`
21. `cabinet-spa2-demo`
22. `cabinet-department-builders`
23. `cabinet-scale`
24. `cabinet-sovereign-ai`
25. `senate-product-or-gateway`
26. `cabinet-harness-discovery-demo`

The optional `cabinet-berkeley-quote` placeholder is removed until approved. Original website component graphics are available as the removed `cabinet-harness-components-backup`. Cabinet contains no BioBib content, old recordings, or unverified usage and savings statistics.

## smt

**Status:** ITS Senior Management Team retreat, Tuesday, October 20, 2026. Built from the Cabinet framework; the hands-on exercise runs between the assignment and decision slides.

**Communication job:** Show SMT what the Harness does and what has been built with it, then have each member use it on their own work and leave with commitments.

**Canonical count:** 23

**Sequence:** about 30 minutes of content, 25 minutes of exercise, 10 minutes of show and tell, 5 minutes of decisions. Reused Cabinet slides carry `audienceOverrides.smt.section` so their footer follows the SMT five-part structure without changing the Cabinet view.

1. `smt-title`
2. `smt-since-may`
3. `cabinet-chat-and-harness`
4. `cabinet-harness-in-action`
5. `cabinet-governance`
6. `cabinet-harness-11d-campus-app-hosting-intake`
7. `smt-divider-mine`
8. `cabinet-personal-productivity-list`
9. `cabinet-mobile-briefing-demo`
10. `smt-built-by-me`
11. `smt-divider-others`
12. `cabinet-directory-demo`
13. `cabinet-passport-demo`
14. `cabinet-spa2-demo`
15. `cabinet-department-builders`
16. `smt-divider-its`
17. `smt-its-implications`
18. `cabinet-harness-discovery-demo`
19. `smt-divider-try`
20. `smt-exercise-howto`
21. `smt-exercise-assignments`
22. `smt-decisions`
23. `smt-thank-you`

Per-person exercise prompts live outside this public repository.

## tech-community

**Status:** UC San Diego Tech Community (technical staff outside central IT: academic IT, libraries, research IT, and departmental IT), requested October 31, 2026. Demonstration- and diagram-led; replaces the short-lived `sysadmin` draft.

**Communication job:** Build bottom up for distributed technical staff: the TritonAI Gateway and the models and API keys under every tool; the vertical AI solutions IT Services builds on it (most of the Cabinet deck, as demos); the TritonAI Harness (one chat-vs-agent slide, then demos rather than explanations of what a harness is); what people across campus build with it; and PARASOL (formerly DSMLP).

**Canonical count:** 23

**Sequence:** about 21 minutes plus Q&A, in five parts (The foundation, Vertical AI solutions, The Harness, What people build, PARASOL and next steps). Every slide is owned by this view: demo and diagram slides are copies of Cabinet, citizen, and technical slides with their own slugs, so the order is independent of other views. New diagrams (`slide.figure`) are inline SVGs in `src/assets/figures/`. PARASOL figures match parasol.ucsd.edu; the PARASOL press release is embargoed until November 3, 2026.

1. `techcom-title`
2. `techcom-tools`
3. `techcom-api-and-recharge`
4. `techcom-scale`
5. `techcom-gateway`
6. `techcom-verticals-impact`
7. `techcom-transcript-matching-demo`
8. `techcom-contract-review-demo`
9. `techcom-servicenow-routing-demo`
10. `techcom-ai-tutor`
11. `techcom-college-assistant-demo`
12. `techcom-chat-and-harness`
13. `techcom-governance`
14. `techcom-harness-at-work`
15. `techcom-personal-productivity-list`
16. `techcom-directory-demo`
17. `techcom-passport-demo`
18. `techcom-class-planner-demo`
19. `techcom-class-planner-utilization`
20. `techcom-spa2`
21. `techcom-hosting`
22. `techcom-learn-and-connect`
23. `techcom-thank-you`

## citizen

**Communication job:** Understand the paved path from harness to hosting so a domain expert can build, govern, and share a useful agentic solution.

**Canonical count:** 22

**Sequence:**

1. `the-ai-enabled-university`
2. `cabinet-harness-03-question`
3. `tritonai-developer-api-program`
4. `campus-app-hosting-intake`
5. `harness-memory-architecture`
6. `harness-memory-scale-ucsd`
7. `a-meeting-becomes-memory-and-then-action`
8. `memory-quality-is-an-operational-service`
9. `cabinet-harness-02-convergence`
10. `cabinet-harness-08b-component-framework`
11. `cabinet-harness-04b-fixed-architecture`
12. `cabinet-harness-08c-while-loop`
13. `cabinet-harness-09b-context-management`
14. `cabinet-harness-08e-tools-hooks-safety`
15. `cabinet-harness-10-subagents`
16. `video-harness-api-demo-2026-06-25-810`
17. `cabinet-harness-11-ucsd-safe-path`
18. `cabinet-harness-11a-two-environments`
19. `the-flywheel-in-action-biobib-formatter`
20. `the-flywheel-in-action-ai-use-case-meeting`
21. `the-team-behind-tritonai`
22. `thank-you`

## internal

**Communication job:** Align delivery teams around the platform, operating model, roadmap, and repeatable patterns required to scale TritonAI responsibly.

**Canonical count:** 36

**Sequence:**

1. `the-ai-enabled-university`
2. `tritongpt-origin`
3. `tritongpt-platform`
4. `tritongpt-secure-scalable-ai-platform`
5. `tritongpt-initiative`
6. `video-media1`
7. `scaling-engagement-the-tritongpt-widget`
8. `video-tritongpt-mobile-app`
9. `instructional-ai-socratic-tutor-faculty-assistant`
10. `tritongpt-to-tritonai-comparison`
11. `uc-san-diego-ai-strategy-2026`
12. `administrative-ai-the-efficiency-imperative`
13. `contract-reviewer-consolidated`
14. `transcript-matching-validation`
15. `dsmlp-datahub-shared-compute`
16. `dsmlp-tritonai-complementary-layers`
17. `llm-api-usage-attribution`
18. `tritonai-developer-api-program`
19. `campus-app-hosting-intake`
20. `harness-memory-architecture`
21. `harness-memory-scale-ucsd`
22. `a-meeting-becomes-memory-and-then-action`
23. `memory-quality-is-an-operational-service`
24. `agent-engineering-strategy`
25. `the-agentic-ai-stack`
26. `key-takeaways`
27. `ai-roadmap-2026`
28. `ai-roadmap-2026-q2`
29. `tritongpt-adoption-synthesis`
30. `tritonai-harness-usage-analytics`
31. `from-tritongpt-to-tritonai`
32. `the-flywheel-in-action-pdf-remediator`
33. `the-flywheel-in-action-ai-use-case-meeting`
34. `cabinet-harness-13-recap`
35. `the-team-behind-tritonai`
36. `thank-you`

## public

**Communication job:** Understand how UC San Diego applies AI to real university needs through practical tools, responsible architecture, and measurable service improvements.

**Canonical count:** 24

**Sequence:**

1. `the-ai-enabled-university`
2. `triton-ai-website`
3. `tritongpt-origin`
4. `tritongpt-platform`
5. `tritongpt-initiative`
6. `video-media1`
7. `scaling-engagement-the-tritongpt-widget`
8. `video-tritongpt-mobile-app`
9. `ai-driven-search-blink-integration`
10. `instructional-ai-socratic-tutor-faculty-assistant`
11. `tritongpt-to-tritonai-comparison`
12. `uc-san-diego-ai-strategy-2026`
13. `contract-reviewer-consolidated`
14. `transcript-matching-validation`
15. `dsmlp-datahub-shared-compute`
16. `dsmlp-tritonai-complementary-layers`
17. `tritonai-developer-api-program`
18. `campus-app-hosting-intake`
19. `agent-engineering-strategy`
20. `the-agentic-ai-stack`
21. `key-takeaways`
22. `from-tritongpt-to-tritonai`
23. `the-flywheel-in-action-ai-use-case-meeting`
24. `thank-you`

## conference

**Communication job:** See a portable institutional AI journey from platform foundation to agentic delivery and leave with patterns another university can adapt.

**Canonical count:** 21

**Sequence:**

1. `the-ai-enabled-university`
2. `tritongpt-origin`
3. `tritongpt-platform`
4. `video-media1`
5. `video-screen-recording-2026-05-27`
6. `class-planner-student-schedule`
7. `scaling-engagement-the-tritongpt-widget`
8. `video-tritongpt-mobile-app`
9. `instructional-ai-socratic-tutor-faculty-assistant`
10. `tritongpt-to-tritonai-comparison`
11. `contract-reviewer-consolidated`
12. `transcript-matching-validation`
13. `cabinet-harness-03-question`
14. `llm-api-usage-attribution`
15. `tritonai-developer-api-program`
16. `campus-app-hosting-intake`
17. `from-tritongpt-to-tritonai`
18. `the-flywheel-in-action-pdf-remediator`
19. `the-flywheel-in-action-biobib-formatter`
20. `the-flywheel-in-action-dissertation-formatter`
21. `thank-you`

## PK

**Communication job:** Review adoption, delivery, and roadmap evidence and leave with explicit operating decisions and follow-up questions.

**Canonical count:** 17

**Sequence:**

1. `ai-operating-review-title`
2. `tritonai-operating-review-summary`
3. `llm-api-usage-attribution`
4. `tritonai-developer-api-program`
5. `video-tritonai-harness-walkthrough`
6. `tritonai-harness-capabilities`
7. `instructional-ai-tutor`
8. `instructional-ai-tutor-demo`
9. `class-planner-indexed-comparison`
10. `tritongpt-usage-analytics`
11. `tritongpt-user-growth`
12. `tritonai-harness-usage-analytics`
13. `tritongpt-established-assistants`
14. `ai-portfolio-at-scale`
15. `ai-portfolio-pilots`
16. `ai-portfolio-skunkworks`
17. `tritonai-collaborations`

## regent

**Communication job:** Understand the institutional value, safeguards, and strategic implications of TritonAI without implementation-level overload.

**Canonical count:** 27

**Sequence:**

1. `the-ai-enabled-university`
2. `uc-san-diego`
3. `tritongpt-origin`
4. `tritongpt-platform`
5. `tritongpt-secure-scalable-ai-platform`
6. `tritongpt-initiative`
7. `video-media1`
8. `video-tritongpt-mobile-app`
9. `instructional-ai-socratic-tutor-faculty-assistant`
10. `tritongpt-to-tritonai-comparison`
11. `uc-san-diego-ai-strategy-2026`
12. `contract-reviewer-consolidated`
13. `transcript-matching-validation`
14. `cabinet-harness-03-question`
15. `dsmlp-datahub-shared-compute`
16. `dsmlp-tritonai-complementary-layers`
17. `llm-api-usage-attribution`
18. `tritonai-developer-api-program`
19. `campus-app-hosting-intake`
20. `the-agentic-ai-stack`
21. `key-takeaways`
22. `tritongpt-adoption-synthesis`
23. `tritonai-harness-usage-analytics`
24. `from-tritongpt-to-tritonai`
25. `cabinet-harness-11-ucsd-safe-path`
26. `the-team-behind-tritonai`
27. `thank-you`

## LMU

**Communication job:** Learn from UC San Diego’s journey, design principles, and transferable patterns for moving from campus chat to governed agentic AI.

**Canonical count:** 37

**Sequence:**

1. `lmu-title`
2. `uc-san-diego`
3. `triton-ai-website`
4. `tritongpt-origin`
5. `tritongpt-platform`
6. `tritongpt-secure-scalable-ai-platform`
7. `tritongpt-initiative`
8. `video-media1`
9. `video-media4`
10. `video-media3`
11. `scaling-engagement-the-tritongpt-widget`
12. `video-tritongpt-mobile-app`
13. `ai-driven-search-blink-integration`
14. `instructional-ai-socratic-tutor-faculty-assistant`
15. `tritongpt-to-tritonai-comparison`
16. `uc-san-diego-ai-strategy-2026`
17. `contract-reviewer-consolidated`
18. `transcript-matching-validation`
19. `dsmlp-datahub-shared-compute`
20. `dsmlp-tritonai-complementary-layers`
21. `llm-api-usage-attribution`
22. `tritonai-developer-api-program`
23. `campus-app-hosting`
24. `campus-app-hosting-intake`
25. `harness-memory-architecture`
26. `harness-memory-scale-ucsd`
27. `agent-engineering-strategy`
28. `the-agentic-ai-stack`
29. `key-takeaways`
30. `tritongpt-adoption-synthesis`
31. `cabinet-harness-02-convergence`
32. `cabinet-harness-08b-component-framework`
33. `cabinet-harness-04b-fixed-architecture`
34. `cabinet-harness-11-ucsd-safe-path`
35. `the-flywheel-in-action-pdf-remediator`
36. `the-team-behind-tritonai`
37. `lmu-thank-you`

## Approval status

These contracts are approved for implementation under the active remediation goal. Material changes to an audience sequence should update this file and the slide-manager state together.
