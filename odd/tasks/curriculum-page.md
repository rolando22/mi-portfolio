# Curriculum page

## Current rename intent and status

The user authorized renaming the whole existing feature and every created filename
containing Experience/experience to Curriculum/curriculum, not the five employment
descriptions. This is the same feature, not a new plan. EXP-01–03 remain complete;
their original pre-rename evidence is preserved verbatim below and is not evidence
that the renamed feature has been checked.

- [x] EXP-04: Rename the data module/export, page directory/component/CSS, selectors,
  semantic IDs, imports/barrel, route, shared menu label, and this task document.
  Current route/title/menu: `/curriculum`, `Curriculum`, `CURRICULUM`; place the menu
  item between SOBRE MÍ and HABILIDADES and remove the obsolete commented duplicate.
  Do not add an `/experience` alias. Preserve all five entries, employer IDs,
  breakpoints, styling, animation, existing handlers, and unrelated pending work.
  After source mutations, rerun foreground lint/build/whitespace, exact content and
  stale-identity checks, then the authorized isolated local browser checks.
- Current locator: `odd/tasks/curriculum-page.md`.
- Recovery identity: Engram project `mi-portfolio`, topic `odd/experience-page/tasks`,
  existing observation #773. Keep this topic stable; mirror the full document before
  source edits and again after actual verification, with readback.
- Current source paths: `src/data/curriculum.js`, `src/pages/Curriculum/index.jsx`,
  `src/pages/Curriculum/Curriculum.css`, `src/pages/index.js`,
  `src/routes/AppRoutes.jsx`, `src/components/Header/index.jsx`.
- Current rollback boundary: remove only the new Curriculum data/page/CSS and its
  export/route/menu entry to remove the whole uncommitted feature; to undo EXP-04
  only, reverse the rename and restore the original feature identifiers/menu/heading.
  Preserve other pending work and this evidence document in either case.
- Constraints reconfirmed: CV strictly read-only; no commits, staging, branches,
  installs, dependency/configuration changes, remote operations, PRs, deployment,
  SDD, or native review. RDD remains off/default; TDD activation is unverified and
  there is no configured test runner. No new test mode or command is invented.
- Skill resolution: `paths-injected`; both exact paths were read before work:
  `/home/rolando22/.config/opencode/skills/work-unit-commits/SKILL.md` and
  `/home/rolando22/.config/opencode/skills/cognitive-doc-design/SKILL.md`.
  Explicit no-commit authorization overrides the skill's commit guidance.
- Rename checks: complete. Actual post-rename evidence follows; historical proof
  remains separate below. No requested check is pending.

## Actual rename verification (EXP-04)

All source mutations finished before foreground lint/build/whitespace checks.
The original task document was moved/updated and its full mirror #773 was read
back before source edits. No commit or review lifecycle was started.

| Exact command | Actual post-rename outcome |
| --- | --- |
| `python3 /tmp/opencode/verify-curriculum-rename.py --snapshot` | Exit 0 before source edits; captured original source bytes, repository inventory/hashes, read-only CV hash, and original temporary browser artifact hashes. |
| `rmdir src/pages/Experience` | Exit 0; removed only the inspected empty old page directory after apply_patch moves. |
| `npm run lint` | Exit 0; no diagnostics or warnings. |
| `npm run build` | Exit 0; 94 modules transformed; built in 789ms. Only normal ignored build output was generated. |
| `git diff --check` | Exit 0, including final tracked-diff inspection; no whitespace errors. |
| `python3 /tmp/opencode/verify-curriculum-rename.py` | Exit 0; exact rename-only source delta, all 25 CV fields/order and five employer IDs unchanged, CV hash unchanged, unrelated repository bytes preserved, new-file whitespace passed. |
| `node /tmp/opencode/check-curriculum-browser.mjs` | Exit 0 on first run; all requested browser assertions passed and owned endpoints stopped. |
| `git status --short --untracked-files=all`, `git diff --stat`, `git diff --numstat`, scoped source diff, `git diff --cached --stat` | Exit 0; only the intended six source files and renamed document pending, no staged changes. |

- Repository content/filename search and inventory assertions: no old feature
  filenames, source identifiers/imports/selectors/IDs, menu label, or route remain.
  Remaining old identity mentions exist only in this document's rename intent,
  stable recovery topic, and explicitly labeled original pre-rename evidence.
  The current page heading is exactly `Curriculum`; no old-route alias exists.
- Exact source comparisons allow only identity replacements, the requested heading
  change, and removal of the commented menu duplicate. CSS values/breakpoints,
  markup structure, reveal behavior, handlers, data content, and employer IDs match
  the original bytes. Shared Header CSS and all unrelated inventoried files match.
- The browser checker/config are copies under `/tmp/opencode`, created with
  `apply_patch`; the originals are untouched. An exact transformation assertion
  confirms only feature names changed plus an exact `Curriculum` heading assertion;
  every original browser assertion remains. Existing APIs were reused; no new API
  or package was introduced, so no additional library lookup was needed.
- Controlled child command:
  `npm run dev -- --host 127.0.0.1 --port 41739 --strictPort --clearScreen false --config /tmp/opencode/curriculum-browser.vite.config.mjs`.
  Tested direct URL/reload: `http://127.0.0.1:41739/mi-portfolio/#/curriculum`.
  Fresh isolated profile/cache root: `/tmp/opencode/curriculum-browser-Yq58nr`.
  Only newly started loopback processes were controlled; no ambient sessions,
  credentials, sign-ins, external websites, or remote operations were used.
- Widths 320/430/768/981/1280px, height 900, DPR 1: all five entries revealed and
  hit-tested, all 25 rendered fields exact, role/description text fragments contained,
  no horizontal overflow. Scroll/client widths: 320/320, 430/430, 768/768, 966/966,
  1265/1265. Mobile menu order/open/select/close/inert restoration passed at the first
  three widths; desktop links had one row and no collisions at the last two widths
  (last right edge 931/1109.5). Direct navigation and real document reload passed
  at every width, with exact page heading checked after each load.
- Diagnostics: zero console warnings/errors, runtime exceptions, browser log entries,
  external-origin attempts, or request-interception errors.
- Cleanup: owned Chrome PID 117512 exited 0; npm/Vite process group PID 117478
  stopped via SIGTERM. Both owned HTTP/CDP endpoints were confirmed unreachable;
  the fresh profile/cache root was removed. Temporary check scripts/config remain
  only outside the repository. No broader browser/device/accessibility/production
  or deployment validation is claimed.
- Current source count: 42 data + 31 page + 83 CSS + 6 tracked integration changed
  lines = **162 authored source changed lines** (160 additions, 2 deletions) relative
  to HEAD, including untracked source and excluding documentation/generated output.
  One cohesive uncommitted feature; no cosmetic compression or 400-line workaround.
- Full-document mirror retains topic `odd/experience-page/tasks`, observation #773,
  with current title and locator. Final readback/status is reported in the response.

## Original pre-rename evidence (EXP-01–03)

Everything below this boundary records the original Experience implementation and
its original executed commands, filenames, route, and browser measurements. Old
identifiers and the old document locator in this historical record are intentional,
not current source references or newly executed rename verification.

## Objective and scope

Add a responsive Experience page using the five visible entries from the local CV's
Experiencia Laboral section. The portfolio currently has no dedicated work-history page.
Place Experiencia between Sobre Mí and Habilidades in both navigation layouts.

- Source (read-only): `/home/rolando22/personalProjects/landing-pages/mi-cv/index.html`, lines 62–135.
- Authorized edits: `src/data/experience.js`, `src/pages/Experience/`,
  `src/pages/index.js`, `src/routes/AppRoutes.jsx`, `src/components/Header/index.jsx`,
  and this feature document.
- Preserve Spanish source content, current routing/deployment configuration, existing
  layout, menu behavior, reveal effect, colors, and responsive conventions.
- Do not change the CV, dependencies, generated output manually, or unrelated behavior.
- No commits, staging, push, PR, or deployment: not explicitly requested.

## Tasks and acceptance criteria

- [x] EXP-01: Add the five CV entries as data and render the new page with adjacent CSS.
  Preserve every visible source field and order; use semantic markup, wrapping text,
  content-driven height, rounded dark panels, and mobile-friendly spacing.
  Route: delegated direct; preparation and multiple non-trivial files require one writer.
- [x] EXP-02: Integrate the page export, `/experience` route, and shared menu entry.
  Both menus must show Sobre Mí → Experiencia → Habilidades and retain existing behavior.
  Route: same delegated writer; integration belongs to the same cohesive feature.
- [x] EXP-03: Verify content parity, integration, lint, build, and responsive behavior
  where available. Record actual evidence and unavailable browser checks honestly.
  Route: delegated functional checks, parent spot check, and independent functional
  verification. Required command/static checks and the authorized isolated Chrome
  browser checks passed. RDD remains off; no adversarial/native review was started.

## Checks and delivery

- TDD: no verified activation or configured test runner found; no test command invented.
  Use existing functional checks without introducing a test framework.
- Required commands: `node --version`, `npm --version`, `npm run lint`, `npm run build`.
- Structural checks: exact CV text/order, barrel/route/menu wiring, responsive CSS,
  no fixed content height or new horizontal-overflow source.
- Browser checks if tooling is available: direct hash URL, navigation and menu closing,
  widths 320/430/768/981/1280px, wrapping and document horizontal overflow.
- RDD: off, default source, read by `gentle-ai review mode status`; do not start review.
- Forecast: 140–185 authored source lines, one cohesive uncommitted work unit.
- Delivery strategy: ask-on-risk; no PR planned. Commit evidence: none, not requested.
- Rollback: remove `src/data/experience.js`, `src/pages/Experience/index.jsx`, and
  `src/pages/Experience/Experience.css`; remove only the Experience export in
  `src/pages/index.js`, import/route in `src/routes/AppRoutes.jsx`, and menu item in
  `src/components/Header/index.jsx`. Preserve unrelated edits and this evidence document.

## Progress and next step

Implementation, command/static verification, and bounded isolated Chrome browser checks
are complete. The initial writer status contained only the untracked `odd/`
feature documentation; no source edits were present at that initial boundary.

- Copied all five entries from the read-only CV section at lines 62–135; excluded
  commented-out Logros. Kept original punctuation and role spacing.
- Added named Experience page, data, adjacent CSS, barrel export, route, and shared menu item.
- Used semantic articles/headings, stable data IDs, content-driven height, dark rounded
  panels, teal accents, and the existing reveal hook with its base class retained.
- Metadata stacks at 768px; spacing tightens at 430px. Shared header CSS is unchanged.
- Required skills loaded from their exact paths: `work-unit-commits` and
  `cognitive-doc-design`. Explicit task authorization overrides skill commit guidance:
  no commits, staging, branches, PRs, or native review.
- The writer reported no discoverable browser executable or repository-resolvable
  Playwright/Puppeteer. Independent verification subsequently found an executable cached
  Chrome (details below), correcting the executable/cache portion of that report.
  No connected browser tool is exposed; the follow-up used native Node/CDP instead.
  No installs or remote/authenticated sessions were used.

## Writer verification (historical first attempt)

All commands ran in the foreground from the target repository. Source mutations finished
before verification. No required command failed.

| Exact command | Observed outcome |
| --- | --- |
| `node --version` | Exit 0; `v22.20.0`. |
| `npm --version` | Exit 0; `10.9.3`. |
| `npm run lint` | Exit 0; no diagnostics or warnings. |
| `npm run build` | Exit 0; 94 modules transformed; built in 920ms. Only the build wrote ignored `dist`; no manual output edits. |
| `git diff --check` | Exit 0; no whitespace errors in tracked changes. |
| `python /tmp/opencode/verify-portfolio-experience.py` | Exit 127; `python: command not found`. Retried with available `python3` below. |
| `python3 /tmp/opencode/verify-portfolio-experience.py` | Exit 0; all 25 visible fields match the five actual CV entries in order, comments excluded; integration/CSS assertions passed; new-file whitespace passed. |
| `git status --short && git diff --stat` | Exit 0; initially only untracked `odd/`, no tracked source changes. |
| `git diff --numstat && git diff -- src/pages/index.js src/routes/AppRoutes.jsx src/components/Header/index.jsx` | Exit 0; only the intended export, route/import, and shared menu integration changes. |

Browser availability probe (exit 0; no executable found; all three packages unavailable
from the repository):

```bash
command -v chromium chromium-browser google-chrome firefox playwright || true; node -e "for (const name of ['playwright', 'puppeteer', '@playwright/test']) { try { console.log(name + ': ' + import.meta.resolve(name)); } catch { console.log(name + ': unavailable from repository'); } }"
```

The temporary functional verifier is outside the repository, uses existing Node and Python
only, and does not introduce a test runner or TDD mode. It also checks unique IDs, named
page export, route import/registration, both menus using the shared array and existing
handlers, semantic headings/articles, reveal base-class retention, CSS breakpoints, no
fixed/clamped content height, and unchanged shared header CSS. These are structural checks,
not evidence that browser interaction or layout passed.

## Independent functional verification

**Result:** required commands, independent static checks, and the subsequently authorized
isolated Chrome browser checks passed; no concrete source defect was found. This was
functional verification only: no SDD, adversarial review, or native review lifecycle was started.

- Assessment context supplied by the parent: `gentle-ai review assess --cwd repo --json`
  refused classification because new files are untracked and require explicit inventory
  declaration. Treat assessment as **unassessable/high** for verification; it was not
  rerun and no further native lifecycle was attempted. RDD remains off by default.
- Parent spot-check evidence (parent-reported, not substituted for independent runs):
  `npm run lint` and `git diff --check` passed.
- Read all six affected source files, the actual CV at lines 62–135, shared Header CSS,
  layout, About page conventions, global/effect CSS, reveal hook, App, and package scripts.
  No writer script was executed or used as the sole content-parity evidence.

| CV entry, in source order | Independently compared visible fields | Result |
| --- | --- | --- |
| Southteams / Qurable | Company, role, dates, employment, description | All five match. |
| Dazlabs | Company, role, dates, employment, description | All five match. |
| Aq Vision | Company, role, dates, employment, description | All five match. |
| Kitchenita | Company, role, dates, employment, description | All five match. |
| Consejo de la Microempresa | Company, role, dates, employment, description | All five match. |

The 25-field comparison was a direct read of the two actual files, including punctuation
and role spacing. Commented-out Logros content is excluded. A separate inline Node import
also passed: five entries, five unique IDs, all 25 string fields populated, expected order.

| Independent foreground command | Actual result |
| --- | --- |
| `node --version` | Exit 0; `v22.20.0`. |
| `npm --version` | Exit 0; `10.9.3`. |
| `npm run lint` | Exit 0; no diagnostics or warnings. |
| `npm run build` | Exit 0; 94 modules transformed; built in 798ms. Only normal ignored build output was generated. |
| `git diff --check` | Exit 0; no tracked-change whitespace errors. |
| `git diff --no-index --check /dev/null <path>` | Each of this document and the three new source files produced no whitespace diagnostics; exit 1 reflects new-file differences, not a required-command failure. |

Static integration checks confirm the named page/barrel export and `/experience` route
inside the existing HashRouter composition. Both menu layouts map the same five-item array,
with SOBRE MÍ → EXPERIENCIA → HABILIDADES. The tracked Header diff adds only that item:
the existing toggle/closing handler and both link bindings are unchanged. Selection while
the mobile menu is open still follows the existing true-to-false toggle path by inspection;
actual clicking was initially pending and then passed in the browser follow-up below.
The reveal target retains `Experience-container` when the
hook replaces the class attribute with `Experience-container effect`.

Static CSS checks found content-driven card/page heights, normal wrapping with
`overflow-wrap: break-word`, zero-minimum grid tracks, and no new fixed/minimum width.
Metadata becomes one column and left-aligned at 768px; padding tightens at 430px.
Shared root/layout `100vh` heights are existing and have no clipping rule here. The unchanged
header switches to desktop above 980px; five links add horizontal demand from text, link
margins/padding, and the existing list padding. There is no explicit fit/nowrap guarantee,
so the first pass left header fit at 981px pending browser measurement. The subsequent
runtime checks below confirmed a single desktop link row without collisions or overflow
at both 981px and 1280px; this is bounded evidence, not a guarantee for every font/browser.

Browser availability was independently probed: PATH lookup returned no browser, and
`playwright`, `puppeteer`, and `@playwright/test` remain unresolvable from this repository.
However, a cache glob found `/home/rolando22/.cache/ms-playwright/chromium-1228/chrome-linux64/chrome`;
`test -x` and its `--version` both succeeded (Google Chrome for Testing 149.0.7827.55).
This corrects the earlier claim that no cached executable exists. The first independent pass
had no connected browser-control tool or repository automation package and started no server
under its original no-server/no-install scope. Its browser checks were explicitly pending.
The user subsequently authorized the isolated localhost/headless follow-up below; no automation
package was needed because Node's built-in WebSocket connected to the newly launched CDP endpoint.

## Actual browser verification (authorized follow-up)

**Outcome: PASS.** `node /tmp/opencode/check-experience-browser.mjs` exited 0 on its
first run. The temporary script and temporary Vite config were created with `apply_patch`;
no source, repository dependency/configuration, or Git mutation was performed.

- Documentation consulted before new APIs: Context7 CDP and Node 22 documentation,
  plus primary Chrome headless/remote-debugging and Vite 4 CLI/cache documentation.
  No browser-pane/extension skill applies to this independent headless process.
- Controlled child command from the repository:
  `npm run dev -- --host 127.0.0.1 --port 41739 --strictPort --clearScreen false --config /tmp/opencode/experience-browser.vite.config.mjs`.
  Actual URL: `http://127.0.0.1:41739/mi-portfolio/#/experience`.
  The temporary config imports the unchanged project config and redirects optimizer
  cache into the fresh temporary root, avoiding repository dependency-cache writes.
- Launched the cached Chrome headlessly with a fresh profile below
  `/tmp/opencode/experience-browser-dvFtMU`, isolated HOME/config/cache directories,
  extensions/background services disabled, and a newly assigned loopback-only CDP port.
  No existing browser profiles, sign-ins, sessions, credentials, or external sites were used.
  DNS/proxy restrictions and CDP request interception restricted application requests to
  the owned local origin; no external-origin request was observed.
- Checked 900px viewport height and device scale factor 1 at all five requested widths;
  mobile metrics were enabled at 320/430/768px. Compared all 25 rendered fields to the
  independently inspected data. All five entries had revealed opacity 1 and retained
  base class; each card was scrolled into view and hit-tested for actual visibility.
  Role/description boxes and their rendered text fragments stayed inside each card.
- At 320/430/768px, actual CDP pointer clicks opened the mobile menu, verified all five
  labels in order, selected Experience from About, loaded the Experience page, and
  closed the menu with hidden visibility and inert clipping restored. Open-menu document
  overflow checks also passed. Metadata stacked below role/company and aligned left.
- At 981/1280px, metadata used two columns. All desktop links shared one row and did not
  overlap each other or the logo; the fifth link ended at x=931/1109.5 respectively,
  inside document client widths 966/1265. No fifth-item collision was observed.
- Direct hash navigation and actual document reload (verified by changed
  `performance.timeOrigin`) loaded five revealed entries at every tested width.
- Browser diagnostics: zero console warnings/errors, uncaught runtime exceptions,
  browser log entries, request-interception failures, or external-origin requests.
  No unrelated browser warning needed classification.
- Finally cleanup stopped only launched process groups: Chrome PID 112047 closed with
  code 0; npm/Vite group PID 112008 closed via SIGTERM. Both owned HTTP/CDP endpoints
  were confirmed unreachable, and the temporary profile/cache root was removed.
  Temporary script/config files remain only under `/tmp/opencode`.

## Responsive evidence and limits

| Width | Inspected CSS behavior | Actual Chrome evidence |
| --- | --- | --- |
| 320px | Single-column metadata; compact page/card padding; normal wrapping rules. | PASS: document scrollWidth/clientWidth 320/320; five visible entries, contained text, menu open/select/close, direct navigation/reload. |
| 430px | Single-column metadata; compact page/card padding; normal wrapping rules. | PASS: 430/430; five visible entries, contained text, menu open/select/close, direct navigation/reload. |
| 768px | Single-column metadata, left-aligned dates/employment. | PASS: 768/768; five visible entries, contained text, menu open/select/close, direct navigation/reload. |
| 981px | Two-column details; five-item desktop menu. | PASS: 966/966 (15px scrollbar); contained text, collision-free single-row header, direct navigation/reload. |
| 1280px | Two-column details; five-item desktop menu. | PASS: 1265/1265 (15px scrollbar); contained text, collision-free single-row header, direct navigation/reload. |

The previously pending requested checks are now exercised in actual isolated Chrome.
Remaining limits: this is one local development browser at the listed viewport sizes,
not cross-browser/device, zoom, keyboard/screen-reader, production-preview, or deployment
validation. No shared Header CSS change was needed or made.

## Delivery record

- Source count: 42 new data lines + 31 new page lines + 83 new CSS lines + 5 tracked
  integration changed lines = **161 authored source changed lines** (160 additions,
  1 deletion). Includes untracked files; documentation and ignored build output excluded.
  This fits the 140–185 forecast and stays one cohesive uncommitted feature.
- No CV changes, dependency/config changes, unrelated formatting, commits, staging,
  branches, push, PRs, deployment, installs, or remote operations.
- Skill resolution: both required exact skill files were read; work-unit planning and
  cognitive documentation guidance applied. Independent `skill_resolution`: `paths-injected`
  (`/home/rolando22/.config/opencode/skills/work-unit-commits/SKILL.md` and
  `/home/rolando22/.config/opencode/skills/cognitive-doc-design/SKILL.md`).
  Explicit no-commit authorization takes priority.
- Mirror target: Engram project `mi-portfolio`, topic `odd/experience-page/tasks`;
  repository-relative locator `odd/tasks/experience-page.md`. The independent verifier
  mirrors the full current document with `capture_prompt: false` and reads back both
  local file and full observation. Tool-confirmed identity/status is reported in the
  final response rather than assuming success in this document.
- Next step: no requested functional check remains pending. Optional broader browser/device
  or production/deployment validation requires separate scope; no native review was started.
