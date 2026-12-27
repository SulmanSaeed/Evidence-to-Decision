# Evidence-to-Decision (E2D) | Research software — V3.2 and V3.1
Sulman Saeed • December 2026 • MIT (see LICENSE)
Baseline: https://doi.org/10.5281/zenodo.25122695

## Researcher and current research programme

**Sulman Saeed — Research Consultant, Applied Innovation Research Ltd, UK.**

E2D research explores evidence sufficiency, digital prototyping, innovation management and accountable engineering decisions.

- [Researcher profile](https://appliedinnovationresearch.co.uk/researchers/sulman-saeed/)
- [Open research](https://appliedinnovationresearch.co.uk/open-research/)
- [Google Scholar](https://scholar.google.com/citations?user=JE0BopMAAAAJ)
- [ORCID](https://orcid.org/0009-0002-7673-8725)
- [LinkedIn](https://www.linkedin.com/in/sulmansaeed/)
- [E2D 3.2 public software and source files on GitHub](v3.2/)
- [E2D 3.2 citable archive on Figshare](https://doi.org/10.6084/m9.figshare.35471101)
- [Open research records on Zenodo](https://doi.org/10.5281/zenodo.25643639)

## Latest release: E2D V3.2

- [Software, licence, citation metadata and verification script](v3.2/)
- [Online research prototype](https://appliedinnovationresearch.co.uk/e2d/v3-2/)
- [Version-specific archival DOI](https://doi.org/10.6084/m9.figshare.35471101)

V3.2 is a research prototype for supporting accountable human review, not an operational authorisation system. The original V3.1 documentation and files are retained below.

## Earlier release: E2D V3.1

## Try the prototype
Extract the ZIP, open E2D_Assessment_Tool_v3_1.html locally in a modern browser and import examples/A.json. It represents a fictional workflow pilot. Use the expanded view to inspect all 14 criteria. Ready means the record passes selected rules. Only an authorised human can decide. Never enter sensitive data or rely on this prototype for operational release.

Import B.json and download the concise handover. Expect an approval conflict at the top with a missing owner, a coded decision maker and escalation guidance. The software records dissent. It does not stop an external action. In C.json, open the verification field and compare its Met status with the text. Verify the original source before changing any entry. The included Task U example instead illustrates a component change.

## Changes and limits
* A role or coded ID is now required for an approval. This field is separate from the accountable owner. Earlier JSON formats 1.0–3.0 load without inventing this value. Recheck decisions after import. Save a new copy and retain the original.
* Conflicting approvals now receive a leading alert on both exports. Edited inputs invalidate the visible report. Separate structured owner and deadline fields replace prompts to repeat those details in free text.
* Selected English phrases in Met notes prompt source review. Mandatory criteria block readiness, optional ones trigger review. This cannot authenticate evidence. Historical statements may be flagged and paraphrases missed. The exact rule is needsSourceCheck in the HTML.
* All examples and reconstructions are synthetic. The public release excludes the evaluator’s screenshots and report. Feedback arose from a commissioned professional assessment of V3.0. OpenAI ChatGPT assisted extensively with implementation, test design, execution and writing.

## Reproduce in a fresh copy
From this directory run python E2D_Verify_v3.py (Python 3 and Node.js), then node check_cases.cjs. For side-by-side output run node check_cases.cjs /path/to/E2D_Assessment_Tool_v3.html using the trusted original. The harness executes local scripts, simulates DOM controls and intercepts downloads. It is not a browser. A–C use only new synthetic data. B supplies a synthetic decision maker for 3.1. The original version ignores it.
verification/ contains full rule logs, observed handovers and check results. The root SHA256SUMS.txt covers files as packaged. Reruns may overwrite logs.

Browser check (21 December 2026): the supplied Microsoft Edge 159 log shows 15/15 passed. Open verification/E2D-Browser-Check.html locally to repeat the embedded build checks. Save the resulting JSON separately. The HTML embeds an exact copy of this release. Exports are checked in memory. Narrow width is a layout check only. The separate Playwright suite E2D_Browser_Check.py was not completed. It requires Python Playwright and Chromium. No independent validation of V3.1 is claimed.

## Figshare records
Software: https://doi.org/10.6084/m9.figshare.35458645

Accompanying technical report: https://doi.org/10.6084/m9.figshare.35458675
