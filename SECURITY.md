# Security policy

This repository is a local-first educational prototype, not a managed security service.

- Do not paste production secrets, real credentials, protected health information, or confidential client data into sample workflows.
- The application does not intentionally transmit or persist inputs. The optional public CISA feed fetch (where offered) contacts a third-party public endpoint; review your own network and privacy requirements.
- No live scanning, exploitation, credential collection, or intrusion capability is included.
- Never treat a zero-findings state as proof of safety or a readiness percentage as certification.
- Report possible vulnerabilities privately to the repository maintainer using GitHub's private vulnerability reporting feature, if available. Do not post credential material in public issues.
- Check and patch dependencies in any derivative production deployment. This example ships with no runtime package dependencies.
