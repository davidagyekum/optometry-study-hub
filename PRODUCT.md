# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The primary users are KNUST optometry students reviewing course material, preparing for assessments, and identifying topics that need more study. They may study on phones or larger screens and need to move easily between lecture-aligned reading, practice, answer review, and progress checks.

## Product Purpose

Optometry Study Hub turns supplied course materials into structured study notes, attributed instructional figures, course-aligned practice, and private device-local progress. It exists to give KNUST optometry students one focused place to understand material, practise recall and application, and decide what to study next.

Success means a learner can find the relevant course material, study it clearly, complete an appropriate practice session, understand the result and its limitations, and return later without needing an account.

## Positioning

An independent KNUST optometry study aid that combines supplied lecture material, structured self-teaching notes, deterministic course-aligned practice, and private device-local progress in one workflow. It is not an official KNUST product and must not imply institutional, lecturer, examination, expert, or clinical approval that has not been documented.

## Operating Context

Learners move among six optometry course areas covering visual science, anatomy, dispensing, pharmacology, and pathology. The usual workflow is to choose a course, read a module, mark reading progress, start or resume curated practice, review responses, and use the Progress Hub to choose the next study action.

The educational content is derived from supplied lecture decks, documents, registered references, and original answer-neutral diagrams. Course codes, lecturer or source attribution, source limitations, and documented ambiguities are part of the learning context and must remain visible where relevant.

## Capabilities and Constraints

- Provides responsive structured notes, attributed figures, course and module navigation, reading completion, curated practice, answer review, and module-level progress.
- Supports Quick, Standard, Full, Custom, targeted, and manual-only Written practice where the relevant module definition permits them.
- Stores reading progress, attempts, answers, results, flags, and question history in the learner's browser. It has no student account, learner database, leaderboard, or cross-device synchronization.
- Treats clearing browser data or using the confirmed reset action as destructive to saved study progress.
- Keeps analytics separate from learner study records, consent-based, and limited to allowlisted anonymous traffic and learning-stage events. It must not send answers, scores, question IDs, attempt IDs, or device-local study records.
- Treats lecture-derived material as a curriculum aid rather than automatically authoritative clinical guidance. Draft questions and objectives remain draft until the documented independent review process changes their status.
- Preserves stable course, module, route, content, assessment, and storage identities when evolving the product so existing learner records remain understandable and recoverable.
- Does not automatically score open responses; they remain a manual or self-review boundary unless a reviewed grading workflow is added.

## Brand Commitments

- The product name is **Optometry Study Hub**.
- **KNUST Optometry Review** may identify the intended audience and course context, but must not present the product as an official KNUST service.
- Use clear, direct, learner-centred language and neutral evidence claims such as “course-aligned practice,” “built from the supplied course materials,” and “progress is stored on this device.”
- Preserve accurate course codes, source attribution, documented lecturer attribution, and explicit source or review qualifications.
- Never fabricate approval, clinical validation, exam authorization, testimonials, adoption claims, reviewer evidence, or institutional endorsement.

## Evidence on Hand

- The repository contains supplied lecture presentations and documents across the course areas, structured notes, registered sources, question blueprints and banks, review tooling, and original instructional SVG figures.
- The application and its documentation provide implemented evidence for device-local persistence, consent-controlled analytics, accessible assessment renderers, deterministic practice assembly, progress calculation, and legacy-record compatibility.
- The repository documents content ambiguities, source boundaries, draft status, academic review requirements, release checks, and licensing cautions.
- There is no documented official KNUST endorsement, lecturer approval of rewritten material, completed independent expert approval for all draft content, exam authorization, or universal clinical validation. Future work must not invent any of these.

## Product Principles

1. **Course fidelity before invented authority.** Preserve the supplied curriculum context, attribute sources, and disclose ambiguity instead of silently converting course material into universal clinical fact.
2. **Teach, then test.** Help learners understand mechanisms and relationships before using practice and feedback to expose gaps.
3. **Private by design.** Keep study records under the learner's control, avoid accounts by default, and make data loss or analytics choices explicit.
4. **Evidence stays legible.** Keep draft, reviewed, historical, incompatible, manual-review, and current-version states distinct rather than blending them into misleading scores or claims.
5. **Continuity matters.** Evolve content and assessment capabilities without casually breaking stable learner routes, identities, or saved progress.

## Accessibility & Inclusion

Target WCAG 2.2 AA for learner-facing web experiences. Preserve keyboard operation, visible focus, semantic structure, accessible names and instructions, reduced-motion behavior, readable responsive layouts, non-colour-only status cues, accessible tables and figures, and safe focus management. The experience must remain usable on phone and desktop without requiring precise pointer input.
