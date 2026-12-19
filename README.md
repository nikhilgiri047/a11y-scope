<div align="center">
  <img src="docs/banner.svg" alt="a11y-scope banner" width="100%" />
</div>

<p align="center">
  <a href="https://github.com/nikhilgiri047/a11y-scope/actions/workflows/ci.yml"><img src="https://github.com/nikhilgiri047/a11y-scope/actions/workflows/ci.yml/badge.svg" alt="CI status" /></a>
  <a href="https://github.com/nikhilgiri047/a11y-scope/releases"><img src="https://img.shields.io/github/v/release/nikhilgiri047/a11y-scope?color=7c3aed&label=release" alt="Latest release" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-22c55e.svg" alt="MIT license" /></a>
  <img src="https://img.shields.io/badge/runtime-Node.js%2018%2B-339933?logo=node.js&logoColor=white" alt="Node.js 18+" />
  <a href="https://github.com/nikhilgiri047/a11y-scope/stargazers"><img src="https://img.shields.io/github/stars/nikhilgiri047/a11y-scope?style=social" alt="GitHub stars" /></a>
</p>

<h3 align="center">Audit any HTML page for WCAG accessibility issues — offline, in one command.</h3>

<p align="center">Offline HTML accessibility auditor: 12 WCAG 2.1 rules, ARIA checks, color contrast analysis, and a 0-100 health score.</p>

<p align="center">
  <a href="#quick-start"><strong>Quick start</strong></a> &middot;
  <a href="#key-features"><strong>Features</strong></a> &middot;
  <a href="#how-it-works"><strong>How it works</strong></a> &middot;
  <a href="https://github.com/nikhilgiri047/a11y-scope/discussions"><strong>Discussions</strong></a>
</p>

<p align="center">
  <img src="docs/screenshots/overview.png" alt="a11y-scope dashboard" width="100%" />
</p>

## Why a11y-scope?

Accessibility bugs are cheap to fix and expensive to miss. Auditing tools are usually browser extensions, paid SaaS, or heavy frameworks. a11y-scope is a single zero-dependency CLI and dashboard that checks HTML against 12 WCAG 2.1 rules, explains every failure, and gives the page a 0-100 health score — fully offline.

| | a11y-scope | Typical alternative |
| --- | :---: | :---: |
| Runs offline with zero installs beyond Node | Yes | Browser extension or SaaS |
| Explains each failure with a fix | Yes | Rule ID only |
| Usable as a CI gate | Yes, CLI + exit codes | Manual review |

## Who it's for

- Front-end developers checking pages before release
- QA and accessibility testers triaging WCAG failures
- Teams adding an accessibility gate to CI

## Key features

- 12 WCAG 2.1 rules covering contrast, alt text, labels, headings, landmarks, and ARIA
- Color contrast analysis with exact ratio and required AA/AAA threshold
- ARIA role and attribute checks with plain-English fixes
- Focus order and semantic HTML checks
- 0-100 accessibility health score with severity breakdown
- Markdown, JSON, and HTML reports
- Local dashboard with rule filters and issue summary
- Zero runtime dependencies; strict CSP; no CDNs in the app UI

## Quick start

**Requirements:** Node.js 18+. Zero runtime dependencies.

```bash
npm install -g a11y-scope
a11y-scope audit index.html
a11y-scope ui
```

A severity-ranked report in the terminal, then a local dashboard at http://127.0.0.1:3004.

## Usage

```bash
a11y-scope audit ./public --format markdown > a11y-report.md
a11y-scope audit page.html --format json
```

## How it works

The analysis is deterministic and explainable. Core building blocks:

- WCAG 2.1 success criteria mapped to deterministic rules
- Relative-luminance contrast formula (WCAG 2.x)
- Health score weighted by rule severity

Every result is computed locally. No cloud calls, no telemetry, no hidden heuristics.

## Documentation

- [PRIOR_ART.md](PRIOR_ART.md) — prior art and where this project adds value
- [SECURITY.md](SECURITY.md) — how to report a vulnerability
- [CONTRIBUTING.md](CONTRIBUTING.md) — development setup and pull request rules
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) — community standards

## Contributing

Issues and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first, run the test suite, and keep changes focused.

## License

MIT &copy; [nikhilgiri047](https://github.com/nikhilgiri047/a11y-scope). See [LICENSE](LICENSE).
