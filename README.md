# Cloud Security Drift Detection Platform

**Project 57/70 · Advanced · Working educational reference implementation · MIT License**

![Actual browser preview of Cloud Security Drift Detection Platform](assets/preview.png)

> **Demo disclosure:** The screenshot and defaults use **synthetic example inputs**. This project does not include verified client data, a deployed public service, validated scientific findings, formal certification, or evidence of organizational adoption. It is an upload-ready, runnable MVP—not a production security product.

## Overview

Cloud Security Drift Detection Platform is a standalone, local-first web application demonstrating client-side inspection of user-supplied configuration or log text using explainable rules. It focuses on **iam role change**, **public ingress**, and related operational concerns.

**Target audience:** Small business owners, security teams, risk analysts, and MBA cybersecurity students.

**Intended use:** Learning, local demonstrations, responsible experimentation, and preparation for a future validated pilot—not autonomous security decisions or regulatory compliance conclusions.

## Capabilities

- Runs entirely in the browser as a static application, with no paid hosting or backend required.
- Supports an interactive text workflow with immediate, explainable outputs.
- Uses eight project-relevant illustrative focus areas and independent example records.
- Provides responsive visual presentation suitable for desktop or mobile browsing.
- Supports result export where appropriate, so a user can document a scenario or illustrative decision.
- Avoids default telemetry, accounts, and storage of sensitive inputs.

### Included focus areas

- **IAM role change** — included in the demo workflow and its explanatory outputs.
- **Public ingress** — included in the demo workflow and its explanatory outputs.
- **Missing encryption** — included in the demo workflow and its explanatory outputs.
- **Security logging** — included in the demo workflow and its explanatory outputs.
- **Resource tags** — included in the demo workflow and its explanatory outputs.
- **Backup policy** — included in the demo workflow and its explanatory outputs.
- **Storage access** — included in the demo workflow and its explanatory outputs.
- **Configuration baseline** — included in the demo workflow and its explanatory outputs.

## Quick start

**Option A — no installation:** Open [`index.html`](index.html) in a modern browser.

**Option B — local static server:**

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`. Node.js is needed **only** to run the optional tests; it is not a runtime dependency of the application.

**Option C — GitHub Pages:** Upload these files to the root of a GitHub repository. In repository **Settings → Pages**, choose *Deploy from a branch*, the `main` branch and `/ (root)`. After deployment, the site's URL will be shown in Pages settings. Do not publish a link before you verify it works.

## How to use

1. Inspect the sample configuration or insert a sanitized snippet.
2. Run the heuristic scanner and examine its explanations and redacted preview.
3. Download the findings JSON and independently verify any issues.

## Example outputs

The live interface provides client-side inspection of user-supplied configuration or log text using explainable rules. A reproducible example is included in [`sample/sample-data.csv`](sample/sample-data.csv) and an illustrative report in [`sample/example-output.md`](sample/example-output.md).

The preview above is captured from the real running browser application, not a generated mock screenshot. Every shown business or risk value is an **example only**.

## Methodology

The local rule engine checks input against explainable regular-expression patterns for broad access, public resources, disabled controls, potential embedded secrets, and overly broad permissions. It also offers local text redaction for typical identifiers. These are incomplete heuristics, not AST parsing, cloud-provider validation, or proof that unmatched configurations are secure.

Implementation is documented directly in [`assets/engine.js`](assets/engine.js), and project-specific assumptions appear in [`assets/config.js`](assets/config.js). UI styling is in [`assets/style.css`](assets/style.css).

### Data and privacy

- All default records are fabricated for demonstration and are labeled `SAMPLE-*` in the data.
- User-provided text and assessment selections are processed client-side; nothing is posted to this project's server.
- Do not enter real passwords, secrets, private datasets, sensitive healthcare records, or confidential business information.
- Any public data source link is for independent reference; data is **not automatically live** unless the interface explicitly offers an optional feed request.

## Scope and limitations

The sample and algorithms intentionally simplify important real-world variables. Review results with appropriate domain experts before any operational use.

Do not use the outputs as legal advice, compliance certification, audit evidence, medical guidance, incident-response commands, exploitability guarantees, or insurance recommendations. Security and privacy decisions require professional review, appropriate authorization, data quality controls, and validation.

## Evaluation and research extension

Test detection precision and recall on an open, permissioned configuration corpus and quantify false positives and false negatives.

Promising validation measures for this particular project include accuracy or completeness of **iam role change**, usability, time-to-decision, and expert agreement. Formal research would need a clear population, outcomes, responsible consent, ethics review when applicable, and a reproducible protocol. **No such study has been conducted by this repository.**

## Testing

```bash
node --test tests/smoke.test.cjs
# or
npm test
```

The bundled suite verifies metadata integrity, core modeling behavior, deterministic simulation, risk scoring, and included documentation. A GitHub Actions workflow runs the test suite on pushes and pull requests. The tests are checks, **not** security certification or comprehensive verification.

## Repository layout

```text
.
├── index.html                   # Static application
├── assets/
│   ├── config.js                # Project-specific dataset and labels
│   ├── engine.js                # Local workflow and computations
│   ├── style.css                # Responsive visual system
│   ├── preview.png              # Actual browser capture
│   └── favicon.svg
├── sample/
│   ├── sample-data.csv          # Synthetic records
│   └── example-output.md        # Example report
├── tests/smoke.test.cjs         # Node built-in test suite
├── .github/workflows/ci.yml
├── SECURITY.md
├── CONTRIBUTING.md
└── LICENSE
```

## References and conceptual foundations

- [NIST Cybersecurity Framework 2.0](https://www.nist.gov/cyberframework) — official external context to verify independently; not a claim of endorsement.
- [CISA Cybersecurity Resources for Small Businesses](https://www.cisa.gov/audiences/small-and-medium-businesses) — official external context to verify independently; not a claim of endorsement.
- [OWASP Project Resources](https://owasp.org/projects/) — official external context to verify independently; not a claim of endorsement.

References help frame the topic; they do not certify the product, validate assumptions, or imply sponsorship.

## Project status and next steps

- **Available now:** Runnable, self-contained interactive demonstration with sample data, export, tests, and real screenshot.
- **Not yet provided:** Production infrastructure, security audit, statistically validated outcomes, real user adoption, independent peer review, and operational integration.
- **Research direction:** Test detection precision and recall on an open, permissioned configuration corpus and quantify false positives and false negatives.

## License and attribution

MIT-licensed source code. The project author should replace the placeholder contributor information, add their own truthful development log, and credit any external contributions. No claim of external recognition, user count, published research, or U.S. immigration eligibility is made by this software.
