# Example output — Cloud Security Drift Detection Platform

> **DEMONSTRATION ONLY — not collected field evidence.**

Project #57 · Advanced

## Example scenario

The demonstration uses eight fabricated sample focus areas:

- IAM role change
- Public ingress
- Missing encryption
- Security logging
- Resource tags
- Backup policy
- Storage access
- Configuration baseline

## Interpretation

The local rule engine checks input against explainable regular-expression patterns for broad access, public resources, disabled controls, potential embedded secrets, and overly broad permissions. It also offers local text redaction for typical identifiers. These are incomplete heuristics, not AST parsing, cloud-provider validation, or proof that unmatched configurations are secure.

## Suggested next steps

Test detection precision and recall on an open, permissioned configuration corpus and quantify false positives and false negatives.

**Important:** Do not report these sample values as measured performance, third-party use, academic publication, or material for an immigration filing.
