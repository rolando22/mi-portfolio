# Curriculum component extraction

## Objective and scope

Refactor the existing Curriculum page into page, list, and card responsibilities,
following ProjectList/ProjectCard without changing content, DOM, appearance, or reveal behavior.
The original Curriculum implementation record remains in `odd/tasks/curriculum-page.md`.

- Authorized source: `src/pages/Curriculum/index.jsx`, `src/pages/Curriculum/Curriculum.css`,
  `src/components/index.js`, and new `src/components/CurriculumList/` and `src/components/CurriculumCard/`.
- Preserve all five data entries, IDs, Spanish text, classes, semantic associations,
  breakpoints, single list reveal target, routing, and current menu order.
- No dependency/configuration changes, installs, remote operations, deployment, staging,
  commits, or branches. Git delivery remains user-owned as in the preceding feature work.
- Baseline: clean `main`, HEAD `7bc7715`.
- TDD activation is unverified; no configured test runner exists. Use existing functional
  checks, without inventing TDD activation or installing test tooling.
- RDD: off/default, observed through `gentle-ai review mode status`; do not start review.

## Tasks and acceptance criteria

- [x] CUR-01: Extract list mapping/reveal and card markup/props, relocate CSS to its owner,
  reduce the page to composition, and export both components from the barrel.
  Route: delegated direct; mapping spans more than four files and writing spans multiple
  non-trivial files. Keep the existing hook API and CSS specificity; add no DOM wrapper.
  Checks: exact content/DOM/style parity, foreground `npm run lint`, `npm run build`,
  `git diff --check`, and whitespace checks covering new files.
- [x] CUR-02: Independently verify extraction and inspect the final diff. Record actual
  evidence and unavailable checks, then synchronize this full document to Engram.
  Route: delegated functional verification if native risk is high/unassessable; parent
  structural readback and one rerun remain required. No adversarial review or SDD.

## Delivery and verification

- Forecast: 210–240 authored source additions plus deletions, generated output excluded.
  About 400 lines per task is advisory only; do not compress or omit checks to fit it.
- Strategy: ask-on-risk; no PR planned and no commit authorized.
- Rollback: restore only the two page files and component barrel to baseline and remove
  the two new component directories; retain this evidence and unrelated work.
- Required commands: `node --version`, `npm --version`, `npm run lint`, `npm run build`,
  `git diff --check`. Builds may write normal ignored output; no manual generated edits.
- Browser/layout regression is pending unless a fresh bounded check is actually run.
- Progress: CUR-01 and CUR-02 complete for bounded static/build verification. Independent
  checks passed; parent structural readback and lint/diff-check rerun were supplied as handoff
  evidence. Browser/layout checks remain NOT RUN.
- Mirror: project `mi-portfolio`, topic `odd/curriculum-components-refactor/tasks`.
- Repository-relative locator: `odd/tasks/curriculum-components-refactor.md`.
- Mirror identity: Engram observation **#786**; full-document mirror, not a summary.
- Commit evidence: none; no Git mutations authorized or performed.

## CUR-01 implementation evidence

- `Curriculum` now composes `CurriculumList`; the list owns mapping and the single
  `Curriculum-container` reveal ref; `CurriculumCard` owns the original article markup.
  Both named exports use adjacent CSS and the component barrel, following Project conventions.
- The card receives `id` separately from its React key and all five content props explicitly.
  The page retains its section, heading/ID, accessibility association, data import, and CSS import.
- CSS rules were moved without changing selectors, declarations, or media queries.
  Page padding stays in page CSS; list layout stays in list CSS; card details/text and
  card responsive rules stay in card CSS. No DOM wrapper or new library API was added.
- Actual authored source: **203 changed lines = 116 additions + 87 deletions**, including
  all four new component files; generated build output and this document are excluded.
  The initial forecast was not a target; no formatting or checks were compressed to meet it.
- The original `odd/tasks/curriculum-page.md`, all data, routing, Header/current menu order,
  hook implementation, dependencies, and configuration remain untouched.

### Observed checks

All commands ran in the foreground from the repository root after the final source edit:

| Command | Observed result |
| --- | --- |
| `node --version` | Exit 0; `v22.20.0`. |
| `npm --version` | Exit 0; `10.9.3`. |
| `npm run lint` | Exit 0; no diagnostics. |
| `npm run build` | Exit 0; Vite `v4.4.8`, 98 modules transformed, built in 786 ms. Normal ignored output only. |
| `git diff --check` | Exit 0; no whitespace diagnostics for tracked changes. |
| `python3 /tmp/opencode/curriculum_refactor_parity.py` | Exit 0; all focused static parity, scope, and whitespace assertions passed, including new files. |

The temporary parity script uses basic Python/standard-library facilities, not a new runner.
Its initial heading-ID check rejected JSX brace-wrapped attribute syntax; the script was
corrected outside the repository and rerun successfully without changing source files.

### Parity evidence against HEAD `7bc7715`

- Expanding the new component boundaries reproduces the original JSX elements, attributes,
  text expressions, and list ref after excluding React-only keys and formatting whitespace.
- Curriculum data is byte-identical: five stable IDs and 25 Spanish content fields.
  Expanded output retains six unique heading IDs and matching `aria-labelledby` associations.
- All **15 CSS rules** retain their selectors, declarations, and media conditions.
  Applicable declaration ordering matches for every expanded element at widths
  **1280, 769, 768, 431, 430, and 320**; this is a static cascade check, not browser layout.
- The list retains `className="Curriculum-container"` and the exact hook argument
  `'Curriculum-container effect'`. The hook is unchanged; built CSS still places `.effect`
  after `.Curriculum-container`, retaining its opacity/left override.
- Scope assertion and Git diff/status inspection found only the seven authorized source
  paths plus this task document. New files have final newlines and no trailing whitespace
  or space-before-tab indentation.

### Limits, rollback, and next step

- Browser/layout, animation timing, and interactive route/navigation checks were **not run
  for this refactor**: no browser/server authorization was supplied. Historical checks are
  not claimed as fresh evidence. Static parity and a successful build do not prove browser behavior.
- No configured test runner was used or installed; TDD activation remains unverified.
  RDD remains off/default; no SDD or review lifecycle was started.
- Rollback boundary: restore only `src/pages/Curriculum/index.jsx`,
  `src/pages/Curriculum/Curriculum.css`, and `src/components/index.js` to the baseline;
  remove `src/components/CurriculumList/` and `src/components/CurriculumCard/`.
  Preserve this evidence document, the original feature, and unrelated work. Rollback was not executed.
- Next step: the parent/independent verifier completes CUR-02, performs structural readback
  and one rerun, records only observed results, and synchronizes the full updated document.
- Skill resolution: **paths-injected**; exact `work-unit-commits/SKILL.md` and
  `cognitive-doc-design/SKILL.md` files under `/home/rolando22/.config/opencode/skills/`
  were read before task-specific work. The explicit no-commit restriction overrides commit guidance.

## CUR-02 independent functional verification

**Result: PASS within the authorized static/build boundary; no source defects found.**
This is independent bounded functional verification, not native/adversarial review or SDD.
The writer evidence above is retained as historical implementation evidence; the checks below
were performed separately without running or relying solely on the writer's parity script.

### Independent inspection

- Read the actual page, list, card, their three CSS files, component barrel, Curriculum data,
  reveal hook, ProjectList/ProjectCard, App/CSS, global CSS, Header, routes, and package manifest.
  Compared the tracked diff and original page/CSS/data obtained with `git show HEAD:<path>`.
- HEAD remains `7bc7715137936b1b3d47f7f9c6040cae40cca51c`. Git status/diff/untracked inventory
  contains only the seven authorized source paths and this recovery document. The verifier
  edited only this document; the build wrote normal ignored output, not source/configuration.
- Data is unchanged against HEAD, including ordered IDs `southteams-qurable`, `dazlabs`,
  `aq-vision`, `kitchenita`, and `consejo-microempresa`. An independent inline Node assertion
  confirmed five entries, all 25 populated string fields, and six unique derived heading IDs.
- Manual component expansion reproduces the section, h2, one list div, five article trees,
  their classes, text expressions, and attributes without an added wrapper. All five fields
  reach each card unchanged; `id` is explicitly forwarded separately from the list key.
  `curriculum-title` and all five `${id}-title` values still pair with the same
  `aria-labelledby` associations. This checks source-derived output, not a browser DOM.
- Only the list calls `useEffectElement`, exactly once with
  `styles: 'Curriculum-container effect'`, and attaches its ref to the original
  `className="Curriculum-container"` div. The unchanged hook replaces the class attribute,
  so preserving that base class in the reveal argument is essential. No per-card reveal was added.
- All **15 CSS rules** match HEAD selectors, declarations, and media conditions: three page
  rules, one list rule, and eleven card rules. The 768px details/metadata changes and 430px
  page padding/card padding/h3 changes retain their inclusive breakpoints. Moving the rules
  changes file order but not competing declarations: the page/list/card targets are distinct,
  `.Curriculum h3`/`.Curriculum p` retain their ancestor, and
  `.Curriculum .Curriculum-description` retains its higher-specificity margin override.
  Source-level cascade reasoning covers 1280, 769, 768, 431, 430, and 320px; no layout was rendered.
- Inspected freshly built `dist/assets/index-deb3f7db.css`: all Curriculum rules are present,
  and `.effect{opacity:1;left:0;transition:1s linear}` follows `.Curriculum-container`.
  This preserves the equal-specificity reveal override after bundling.
- Named exports, explicit props, adjacent CSS, and barrel imports follow the actual
  ProjectList/ProjectCard convention. The successful build resolves the import graph.
  Data, hook, Header, routes, original feature document, dependencies, and configuration
  remain unchanged. The current Header still places Curriculum after Habilidades.

### Independently executed commands

Commands ran in the foreground from the repository root. Exit statuses were explicitly
captured for all five new-file whitespace comparisons and the final tracked diff check.

| Command | Observed result |
| --- | --- |
| `node --version`; `npm --version` | Exit 0; `v22.20.0` and `10.9.3`. |
| `npm run lint` | Exit 0; no diagnostics. |
| `npm run build` | Exit 0; Vite `v4.4.8`, 98 modules transformed, built in 770 ms. |
| `git diff --check` | Exit 0; no tracked whitespace diagnostics. |
| `git diff --exit-code HEAD -- src/data/curriculum.js src/hooks/useEffectElement.js src/components/Header/index.jsx src/routes/AppRoutes.jsx odd/tasks/curriculum-page.md package.json vite.config.js` | Exit 0; no changes. |
| `git diff --exit-code HEAD -- src/index.css src/App.css src/App.jsx src/pages/index.js` | Exit 0; no changes. |
| `git diff --no-index --check /dev/null <path>` for each of the four new component files and this document | All five exited 1 with no whitespace diagnostics; these comparisons contain added-file differences. A separate loop captured every status rather than treating a short-circuited chain as five executions. |
| `git status --short --untracked-files=all`; `git diff --name-only HEAD`; `git ls-files --others --exclude-standard`; `git diff --numstat` | Only authorized paths; tracked source 4 additions + 87 deletions, new source 112 lines: 203 total changed lines. |
| `git ls-files '*test*' '*spec*' '*vitest*' '*jest*'` and package-manifest inspection | No tracked test/runner files returned and no configured test script/runner identified. |
| `grep -oE '\.Curriculum[^{}]*\{[^{}]*\}|@media screen and \(max-width:(768\|430)px\)|\.effect\{[^{}]*\}' dist/assets/index-deb3f7db.css` | Exit 0; inspected emitted Curriculum rules, breakpoints, and later reveal override. |
| `node --input-type=module -e '<inline data/ID assertions>'` | Exit 0; five ordered IDs, 25 populated fields, six unique heading IDs. Uses only existing data and core language facilities, not a test runner. |

The built-CSS extraction initially attempted `rg --only-matching`, which was unavailable
(`rg: command not found`, exit 127). Dedicated search had truncated the minified line, so
`grep -oE` was used successfully as a read-only fallback; no dependency was installed.

### Parent evidence, limits, and next step

- **Parent-provided spot check:** the handoff states the parent independently read both new
  JSX files and the tracked diff, then reran `npm run lint` and `git diff --check` successfully.
  This fulfills the parent structural readback/rerun requirement; it is attributed evidence,
  not claimed as another command execution by this verifier.
- Native risk assessment is **unavailable/unassessable**, conservatively treated as high
  only for selecting this functional verification: assessment refused because untracked files
  require an explicit inventory. No assessment retry, native review, or lifecycle was started.
- Browser/layout, animation timing, and interactive navigation checks: **NOT RUN**. No server
  or browser was launched. Static parity/build do not establish runtime layout or animation.
- No configured test runner; none installed or invented. TDD activation remains unverified.
  RDD stays off/default from supplied context; no native/adversarial review or SDD was invoked.
- No source/config/dependency edits, remote work, Git mutations, commits, or rollback were
  performed. The rollback boundary remains the three modified source files plus the two new
  component directories, preserving both task documents and unrelated work.
- **Next step:** user inspection of the extraction and, when separately authorized, runtime
  layout/reveal/navigation checks. CUR-02 completion does not claim those checks passed.
- Skill resolution: **paths-injected**. Read
  `/home/rolando22/.config/opencode/skills/work-unit-commits/SKILL.md` and
  `/home/rolando22/.config/opencode/skills/cognitive-doc-design/SKILL.md` before verification.
  The explicit no-Git-mutation restriction overrides work-unit commit guidance.
