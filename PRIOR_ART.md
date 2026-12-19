# Prior Art and Gap Analysis: a11y-scope

a11y-scope sits next to established tools in this space. This page describes what common
alternatives cover and where a11y-scope adds value.

## Capability comparison

| Capability | a11y-scope | Typical alternative |
| --- | :---: | :---: |
| Runs offline with zero installs beyond Node | Yes | Browser extension or SaaS |
| Explains each failure with a fix | Yes | Rule ID only |
| Usable as a CI gate | Yes, CLI + exit codes | Manual review |

## The gap this project closes

Accessibility bugs are cheap to fix and expensive to miss. Auditing tools are usually browser extensions, paid SaaS, or heavy frameworks. a11y-scope is a single zero-dependency CLI and dashboard that checks HTML against 12 WCAG 2.1 rules, explains every failure, and gives the page a 0-100 health score — fully offline.

## What is intentionally out of scope

- No hosted service, user accounts, or cloud sync.
- No telemetry: all analysis runs locally on your machine.
- Input formats and languages are limited to those listed in the README.

## Status

This gap analysis is reviewed with each release. Comments and corrections are welcome in
[Discussions](https://github.com/nikhilgiri047/a11y-scope/discussions).
