# a11y-scope

> **12 WCAG 2.1 rules. Zero dependencies. Runs offline. Gives your page a 0-100 health score.**

Audit any HTML page for WCAG accessibility issues — offline, in one command. a11y-scope is a zero-dependency Node.js library and dashboard that checks HTML against 12 WCAG 2.1 rules, explains every failure in plain English, and gives the page a 0-100 health score.

**Who it's for:** front-end developers checking pages before release, QA and accessibility testers triaging WCAG failures, and teams adding an accessibility gate to CI.

<p align="center">
  <a href="https://github.com/nikhilgiri047/a11y-scope/actions/workflows/ci.yml"><img src="https://github.com/nikhilgiri047/a11y-scope/actions/workflows/ci.yml/badge.svg" alt="CI status" /></a>
  <a href="https://github.com/nikhilgiri047/a11y-scope/releases"><img src="https://img.shields.io/github/v/release/nikhilgiri047/a11y-scope?color=7c3aed&label=release" alt="Latest release" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-22c55e.svg" alt="MIT license" /></a>
  <img src="https://img.shields.io/badge/runtime-Node.js%2018%2B-339933?logo=node.js&logoColor=white" alt="Node.js 18+" />
  <img src="https://img.shields.io/badge/dependencies-zero-0ea5e9" alt="Zero dependencies" />
</p>

<p align="center">
  <img src="docs/screenshots/overview.png" alt="a11y-scope dashboard: WCAG score 82/100, rule distribution (85 passed, 12 warnings, 8 failed), and issue summary with severity filters" width="100%" />
</p>

### What you'll get

Run a11y-scope on any HTML page and receive:

- A **0-100 accessibility health score** with severity breakdown
- **12 WCAG 2.1 rule checks** (contrast, alt text, labels, landmarks, ARIA, focus order, tabindex, autoplay)
- **Plain-English findings** with exact element locations and fix hints
- **JSON output** for CI pipelines and report generation
- **Local dashboard** with light/dark themes and filterable issue list

## Contents

- [Why a11y-scope?](#why-a11y-scope)
- [Key features](#key-features)
- [Quick start](#quick-start)
- [Example output](#example-output)
- [Rules](#rules)
- [How it works](#how-it-works)
- [API](#api)
- [Dashboard](#dashboard)
- [Limitations](#limitations)
- [Documentation](#documentation)
- [FAQ](#faq)
- [Getting help](#getting-help)
- [Contributing](#contributing)
- [License](#license)

## Why a11y-scope?

Accessibility bugs are cheap to fix and expensive to miss. Auditing tools are usually browser extensions, paid SaaS, or heavy frameworks. a11y-scope runs fully offline, has zero runtime dependencies, and explains every failure in plain English with a fix.

| | a11y-scope | Typical alternative |
| --- | :---: | :---: |
| Runs offline with zero installs beyond Node | Yes | Browser extension or SaaS |
| Explains each failure with a fix | Yes | Rule ID only |
| Usable in CI | Yes, via Node script | Manual review |
| Zero runtime dependencies | Yes | Often many |

## Key features

- 12 WCAG 2.1 rules covering contrast, alt text, labels, headings, landmarks, and ARIA
- Color contrast analysis with exact ratio and required AA/AAA threshold
- ARIA role and attribute checks with plain-English fixes
- Focus order and semantic HTML checks
- 0-100 accessibility health score with severity breakdown (critical / high / medium / low)
- JSON output for piping into other tools
- Local dashboard with severity filters and issue summary
- Zero runtime dependencies; strict CSP; no CDNs in the app UI
- Works as a library and as a dashboard

## Quick start

**Requirements:** Node.js 18+. Zero runtime dependencies.

1. Install:

   ```bash
   npm install a11y-scope
   ```

2. Audit a page:

   ```js
   const { A11yAuditor } = require('a11y-scope');
   const fs = require('fs');
   const auditor = new A11yAuditor();
   const result = auditor.audit(fs.readFileSync('index.html', 'utf8'));
   console.log(result.score, result.wcagLevel);
   ```

3. Open the dashboard: `ui/dashboard.html` in a browser, or `npx serve ui -l 3004`.

## Example output

```
Score: 45/100  (Fail)
Issues: 6  (critical 1, high 2, medium 3, low 0)
Rules checked: 12

Findings:
  1. [A11Y001 / WCAG 1.1.1] CRITICAL - Image missing alt attribute
     element: <img src=x.jpg>
  2. [A11Y004 / WCAG 3.1.1] HIGH - Document missing lang attribute on <html>
     element: <html>
```

## Rules

| ID | WCAG | Severity | Rule |
| --- | --- | --- | --- |
| A11Y001 | 1.1.1 | Critical | Missing alt text |
| A11Y002 | 1.1.1 | High | Empty alt on meaningful image |
| A11Y003 | 1.3.1 | Critical | Missing form label |
| A11Y004 | 3.1.1 | High | Missing document language |
| A11Y005 | 2.4.2 | High | Missing page title |
| A11Y006 | 1.4.3 | Medium | Low contrast text |
| A11Y007 | 2.4.1 | Medium | Missing skip link |
| A11Y008 | 2.4.4 | High | Empty link text |
| A11Y009 | 1.3.1 | Medium | Missing ARIA landmark |
| A11Y010 | 1.4.2 | High | Autoplay media |
| A11Y011 | 2.4.7 | Medium | Missing focus indicator |
| A11Y012 | 2.1.1 | Medium | Tabindex misuse |

## How it works

The analysis is deterministic and explainable:

- WCAG 2.1 success criteria mapped to deterministic rules
- Relative-luminance contrast formula (WCAG 2.x) for color pairs
- Health score weighted by rule severity: critical -20, high -10, medium -5, low -2
- WCAG level: AAA (90+), AA (70+), A (50+), Fail (below 50)

Every result is computed locally. No cloud calls, no telemetry, no hidden heuristics.

## API

```js
const { A11yAuditor } = require('a11y-scope');

const auditor = new A11yAuditor();
const result = auditor.audit(htmlString);

console.log(result.score);        // 0-100
console.log(result.wcagLevel);    // 'AAA' | 'AA' | 'A' | 'Fail'
console.log(result.issues);       // array of findings
console.log(result.stats);        // { total, critical, high, medium, low, rules }
console.log(auditor.getRules());  // list of all rules
```

Advanced helpers are available on the same instance: `wcagComplianceScore`, `analyzeAccessibilityTree`, `analyzeFocusOrder`, `analyzeAriaUsage`, `semanticAnalysis`, `contrastRatio`, `generateAdvancedReport`.

## Dashboard

The local dashboard (`ui/dashboard.html`) shows the score, rule distribution, issue summary, and WCAG details. It supports light and dark themes and severity filters. It runs fully offline: no CDNs, no network calls.

## Limitations

- Rules are static and pattern-based; they do not run JavaScript or render the page.
- Color contrast checks inline styles only; external CSS is not parsed.
- Input is HTML only; other formats are not supported.
- The dashboard shows sample data; connect it to your own audit results to see real numbers.

## See it in action

```json
{
  "score": 45,
  "wcagLevel": "Fail",
  "stats": { "total": 6, "critical": 1, "high": 2, "medium": 3, "low": 0, "rules": 12 },
  "issues": [
    { "rule": "A11Y001", "name": "Missing alt text", "wcag": "1.1.1", "severity": "critical", "message": "Image missing alt attribute" },
    { "rule": "A11Y004", "name": "Missing document language", "wcag": "3.1.1", "severity": "high", "message": "Document missing lang attribute on <html>" }
  ]
}
```

## Documentation

- [PRIOR_ART.md](PRIOR_ART.md) — prior art and where this project adds value
- [SECURITY.md](SECURITY.md) — how to report a vulnerability
- [CONTRIBUTING.md](CONTRIBUTING.md) — development setup and pull request rules
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) — community standards

## FAQ

**Does it run in a browser?** The dashboard is plain HTML/CSS/JS and works offline. The auditor runs on Node.js.

**Can I use it in CI?** Yes. Call `auditor.audit()` in a Node script and fail the build on a low score.

**Does it send data anywhere?** No. All analysis runs on your machine.

**Why only 12 rules?** The rules are deterministic and explainable. More rules are planned; see Discussions.

## Getting help

- Open an [issue](https://github.com/nikhilgiri047/a11y-scope/issues) for bugs or feature requests.
- Start a [discussion](https://github.com/nikhilgiri047/a11y-scope/discussions) for questions.
- See [SECURITY.md](SECURITY.md) to report a vulnerability privately.

## Contributing

Issues and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first, run the test suite, and keep changes focused.

```bash
npm install
npm test
```

## Roadmap

- [ ] Parse external CSS for contrast checks
- [ ] More rules (keyboard, screen reader, motion)
- [ ] HTML report output
- [ ] GitHub Action for CI
- [ ] VS Code extension

## Star this repo

If a11y-scope helps you catch accessibility issues, please star the repo. It helps others discover the project.

## Star history

<p align="center">
  <a href="https://star-history.com/#nikhilgiri047/a11y-scope&Date"><img src="https://api.star-history.com/svg?repos=nikhilgiri047/a11y-scope&type=Date" alt="Star history chart" width="600" /></a>
</p>

## License

MIT &copy; [nikhilgiri047](https://github.com/nikhilgiri047/a11y-scope). See [LICENSE](LICENSE). This project is free to use, modify, and distribute.
