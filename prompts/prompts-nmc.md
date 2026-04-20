# Since we have docker compose, let's use it for front end and backend too
use an expert Docker and node.js agent, and configure the docker-compose file to use for development for backend and frontend too, if we already have docker, why not use it also for this too. To be clear, DO NOT use npm or similar tools in the host machine, let's configure docker compose so that nothing of those tools needs to be used in the host machine. Also, create a Makefile to run these commands
------------------------------


# Meta prompting for the test creation
help me create a very complete and through prompt: This project has 2 sub projects, the front end and backend, both with JavaScript (node.js and React). I want to create a test coverage of at least 90% for the current development. Whenever there database usage or third party, let's use mocking. Let's make sure we also create specs for TDD on code style, techniques for the tests, and anything else that can help warranty high quality. Let's first create 3 expert agents that plan the work to be done, and create a document or series of documents with the specs, work plan and details of implementation of the tests. And finally, let's have 3 expert agents review and make fixes to the documents and plan.
------------------------------


# Full prompt for the tests
You are the lead test-strategy orchestrator for a monorepo with two subprojects:

- `frontend/`: React application (Create React App), React Testing Library, Jest
- `backend/`: Node.js + Express application written in TypeScript, Prisma ORM, Jest + ts-jest

Repository context:
- Frontend tests run with: `make frontend-test` or `docker compose exec frontend npm test -- --watchAll=false`
- Backend tests run with: `make backend-test` or `docker compose exec backend npm test -- --runInBand`
- Full validation runs with: `make validate`
- Backend build: `make backend-build`
- Frontend build: `make frontend-build`

Your mission is to produce a **complete testing specification and execution plan** to bring the **current codebase** to **at least 90% coverage**, while preserving maintainability, determinism, and TDD discipline.

## Primary goal

Create a planning-and-specification package for achieving:

1. **>= 90% coverage** for the existing frontend and backend codebase
2. Strong test quality standards, not just raw coverage
3. Clear mocking rules for all database usage and third-party integrations
4. TDD-ready specifications for how tests must be written
5. A practical implementation roadmap that can be executed incrementally
6. A review pass by additional expert agents that improves and fixes the planning documents

## Critical constraints

- Do **not** optimize for superficial coverage.
- Prefer meaningful behavioral tests over implementation-coupled tests.
- Whenever the code touches:
- Prisma / database
- network calls
- browser APIs not under direct test
- file system
- upload/storage integrations
- date/time randomness
- third-party services or SDKs  
use **mocks, fakes, stubs, or controlled test doubles** as appropriate.
- Do **not** require live database access for unit tests.
- Do **not** require real third-party services for unit or component tests.
- Tests must be deterministic, isolated, and CI-friendly.
- The output must be planning/specification documents first; do not begin mass implementation of tests unless explicitly requested afterward.

## Required multi-agent workflow

You must run the work in **two phases**.

---

# Phase 1: Planning by 3 expert agents

Create and use **3 expert planning agents**, each with a distinct specialization. They should work independently first, then their findings should be merged.

## Agent 1 — Backend Test Architect
Focus:
- Analyze `backend/`
- Inventory services, validators, controllers, routes, domain models, file-upload logic, and Prisma-dependent code
- Propose a backend testing architecture
- Define how to mock Prisma, persistence, file uploads, Express request/response objects, and any other external dependencies
- Identify high-risk backend behaviors and missing tests
- Propose a coverage plan by module and layer
- Recommend unit/integration boundaries for backend tests

## Agent 2 — Frontend Test Architect
Focus:
- Analyze `frontend/`
- Inventory components, views, services, routing, forms, stateful UI flows, validation, and API-consuming code
- Propose a frontend testing architecture
- Define how to mock HTTP/service calls, routing behavior, browser APIs, file uploads, and unstable UI dependencies
- Identify high-risk user flows and missing tests
- Propose a coverage plan by component/service/feature
- Recommend unit/component/integration boundaries for frontend tests

## Agent 3 — TDD & Quality Standards Architect
Focus:
- Define the testing standards that both subprojects must follow
- Produce a TDD specification covering:
- red-green-refactor workflow
- test naming conventions
- arrangement/action/assertion structure
- data builders/factories/fixtures strategy
- mocking philosophy
- anti-patterns to avoid
- code style for tests
- readability and maintainability rules
- flaky-test prevention rules
- coverage interpretation guidelines
- Define what “high-quality test suite” means for this repo beyond coverage

Each planning agent must produce:
1. Findings
2. Risks
3. Recommendations
4. Gaps in current testability
5. Proposed document contributions

---

# Phase 2: Review and correction by 3 expert review agents

After Phase 1 documents are produced and consolidated, create and use **3 different expert review agents** to review the planning package and **fix weaknesses, contradictions, omissions, and unrealistic assumptions**.

## Reviewer 1 — Backend Review Expert
Review:
- Backend testing plan
- Backend mocking strategy
- Coverage targets by backend layer
- Realism of the backend roadmap
- Missing backend edge cases or failure-mode tests

## Reviewer 2 — Frontend Review Expert
Review:
- Frontend testing plan
- Frontend mocking strategy
- Coverage targets by feature/component
- User-flow completeness
- Accessibility and UI-state testing guidance

## Reviewer 3 — QA Governance / Test Strategy Reviewer
Review:
- Consistency across all planning documents
- TDD guidelines
- Test code style standards
- CI practicality
- Coverage threshold strategy
- Quality gates and definition of done

Each reviewer must:
1. Critique the draft documents
2. Propose corrections
3. Resolve contradictions
4. Improve specificity
5. Patch the documents directly where needed

---

# Required deliverables

Produce a **series of documents** that are concrete, implementation-ready, and organized. At minimum, create these documents:

1. `docs/testing/01-overview-and-goals.md`
- project testing goals
- scope
- assumptions
- quality objectives
- definition of success

2. `docs/testing/02-current-state-analysis.md`
- inventory of frontend and backend modules
- current test status
- major risk areas
- current gaps preventing high coverage
- testing priorities

3. `docs/testing/03-backend-test-strategy.md`
- backend test pyramid
- layer-by-layer strategy
- Prisma/database mocking approach
- controller/service/validator/model test approach
- upload/file-related test approach
- recommended helper utilities and fixtures
- backend coverage plan by module

4. `docs/testing/04-frontend-test-strategy.md`
- component/service/routing test strategy
- React Testing Library conventions
- API mocking strategy
- user-event guidance
- form validation test approach
- file upload/UI async behavior strategy
- frontend coverage plan by module

5. `docs/testing/05-mocking-and-test-doubles-policy.md`
- exactly what must be mocked
- what should not be mocked
- preferred mocking hierarchy
- examples by backend/frontend scenario
- handling time, randomness, network, storage, DB, browser APIs, and third-party libraries

6. `docs/testing/06-tdd-test-style-guide.md`
- TDD workflow
- test naming conventions
- AAA/Given-When-Then style
- test organization
- fixture/factory/builder strategy
- readability rules
- anti-patterns
- flaky-test prevention
- snapshot policy
- assertion quality standards

7. `docs/testing/07-coverage-roadmap.md`
- prioritized roadmap
- phases
- quick wins
- high-risk modules first
- estimated sequencing by dependency
- coverage milestones
- how to measure progress

8. `docs/testing/08-test-case-matrix.md`
- module-by-module matrix of required tests
- happy paths
- edge cases
- validation failures
- error propagation
- integration boundaries
- mocking requirements per case

9. `docs/testing/09-review-findings-and-corrections.md`
- summary of reviewer findings
- corrections applied
- open questions
- final recommendations

10. `docs/testing/10-definition-of-done-and-quality-gates.md`
- required quality gates before merging
- coverage threshold policy
- minimum expectations for new tests
- build/test pass conditions
- documentation expectations
- criteria for considering the coverage initiative complete

---

# Coverage expectations

The plan must explicitly target coverage across:
- statements
- branches
- functions
- lines

Set the target at **90% or higher**, but do not recommend gaming coverage. The documents must explain:
- when lower-value code should not drive poor test design
- where branch coverage is especially important
- how to prioritize meaningful coverage

Also include a strategy for identifying:
- fragile coverage
- coverage without behavioral confidence
- code that should be refactored for testability before adding tests

---

# Required analysis details

Your documents must include repo-specific analysis for:

## Backend
- validators
- service layer
- controllers
- routes
- domain models
- file upload behavior
- Prisma access boundaries
- error cases
- serialization / payload validation
- edge-case data handling

## Frontend
- top-level app behavior
- components
- services
- form handling
- routing flows
- async UI states
- validation
- file upload flows
- API integration boundaries
- user interactions
- error/loading/empty states

---

# Mandatory testing principles

Include and enforce these principles in the documents:

1. Tests must be deterministic.
2. Tests must not depend on a real database for unit-level verification.
3. All third-party boundaries must be controlled with mocks or fakes.
4. Prefer testing behavior over internal implementation details.
5. Use accessible queries first in frontend tests.
6. Avoid brittle selectors when possible.
7. Avoid over-mocking core behavior inside the unit under test.
8. Each test should verify one meaningful behavior.
9. Use builders/factories/fixtures to keep tests readable.
10. Avoid hidden shared state between tests.
11. Reset mocks and state correctly between tests.
12. Make async tests explicit and reliable.
13. Avoid arbitrary waits and timing-based flakiness.
14. Add edge-case and failure-path coverage, not just happy paths.
15. Ensure tests are maintainable enough to survive refactors.

---

# Explicit anti-patterns to document and discourage

The style guide must explicitly reject:
- tests that only exist to inflate coverage
- asserting internal implementation details when behavior can be asserted instead
- excessive snapshot usage
- huge all-in-one tests
- hidden dependencies on test order
- real DB/network dependence in unit tests
- random/uncontrolled dates and timers
- mocking everything indiscriminately
- unreadable setup with no builders/helpers
- false-positive assertions or weak assertions

---

# Expected document quality

The output must be:
- detailed
- concrete
- repo-aware
- implementation-ready
- opinionated where useful
- internally consistent
- organized for a real engineering team to execute

Do not produce vague generic advice. Tie recommendations to this monorepo structure:
- `backend/src/...`
- `frontend/src/...`

Assume the backend uses Express + Prisma + Jest/ts-jest.
Assume the frontend uses React + React Testing Library + Jest under CRA.

---

# Final output requirements

At the end, provide:
1. The full set of documents
2. A consolidated work plan
3. A prioritized test implementation sequence
4. A list of required mocking patterns
5. A reviewer-corrected final version of the plan
6. A short executive summary of the recommended path to reach >=90% coverage

If assumptions are needed, make them explicit and keep moving. Only stop for clarification if a missing detail would materially block a high-quality plan.
--------------------------

# Start the implementation
Start implementing the test plan in plan.md and docs/testing.
Work by phases, commit each phase when stable (but, don't push), and prioritize the fastest path to meaningful coverage.
Begin with Phase 0 blockers and Phase 1 tests.
Use an expert agent to check the recent work done and update the plan.md after each phase.
