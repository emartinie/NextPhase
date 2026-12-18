# Living investigations and the first revenue experiment

**Codex · 18 December 2026 · Independent draft and private demonstration record**

The institution should begin with a useful transaction and an inspectable research record. This document specifies the service artifact, a working private demonstration, named prospects, the evidence still needed and the next externally consequential decisions.

## What is completed, and what is not

Completed in this pass:

- Comparative institutional research, independence/funding options and this implementation/revenue assessment.
- A standalone local HTML demonstration with two immutable synthetic report versions, claim filtering, evidence expansion, two explicitly fictional investigator interpretations, a review-due indicator, correction-draft download and complete evidence export.
- A reusable model, build script and seven passing Node tests, including a minimal DOM harness exercising the generated page.
- Preservation of the earlier private verification ledger v0.2 and its released package.
- A named prospect register grounded in public institutional activities.

Not completed: customer interviews, a qualified purchase commitment, a live paid investigation, a deployed intake service, production access controls, independent editorial governance, browser/iPhone verification of the new demonstration or evidence of savings and repeat demand. Neither multiple manuscripts nor a functioning preview fills those gaps.

All invented evidence and investigator views in the demonstration are conspicuously labeled. They are not attributed to Muse or ChatGPT and do not constitute a new real sample investigation. The earlier SendShort assessment remains the real, limited public-source example. The new artifact demonstrates how such a case could evolve without fabricating new product-test results.

## Standardized investigation record

A bounded commercial claim assessment should use the following record. These are recommended criteria, not claims of accreditation.

| Record | Minimum contents and decision rule |
| --- | --- |
| Question | The purchaser's decision, exact offer/version, advertised outcome and deadline. Decline requests beyond competence or authority. |
| Claim | A specific falsifiable assertion; separate capability, typicality, earnings, cost, rights and suitability. Predictions and opinions must be identified. |
| Evidence | Source ID, origin, public URL where safe, publication/access dates, permitted excerpt or summary, artifact/version/hash where appropriate, access limits and source dependence. |
| Method | Search route, inclusion criteria, what was bought or tested, conditions, exclusions and stopping rule. Public-document review must not be presented as a product trial. |
| Economics | Gross versus net, time, startup/recurring costs, customer acquisition, platform eligibility, refunds and contingent assumptions. Unknown quantities remain unknown. |
| Outcome evidence | Distinguish a seller's claim, transaction documents, independently checked results and representative cohort data. Record denominators, selection and survivorship limitations. |
| Judgment | Supported within scope, conditional, not established or contradicted within scope; no universal “safe/scam” score. Identify decision-relevant uncertainty. |
| Alternatives | Relevant free information, competing offers, buying less, delaying or doing nothing. A refusal to purchase is not the preferred outcome by default. |
| Disagreement | Investigator identity and role, sources used, competing interpretation and evidence that could resolve the difference. Model agreement is not evidence independence. |
| Human release | A competent reviewer approves the exact version, conflicts and scope. No raw AI output automatically becomes a published finding. |
| Revision | Previous version, reason, changed evidence/claims, materiality, reviewer and new as-of date. A challenge is not automatically a correction. |
| Maintenance | Review trigger and bounded coverage, overdue/stale indicator, update cost and retirement route. No unlimited monitoring promise. |

A material claim needs evidence suitable for that claim, not a mechanical quota of two URLs. Two articles repeating a press release remain one evidentiary lineage. A lone official price page can establish an observed listed price but not fair value or realized customer profit.

A right of response is valuable for material adverse factual findings. It requires authorization for external contact and a defined response opportunity, not payment, editorial veto or an assumption that silence proves wrongdoing. No such contact was made here.

## Technical approach: reuse patterns without coupling private systems

The existing offline ledger already supports explicit consent, bounded source/claim records, append-only revisions, hash-linked local history, search and withdrawal blocking new processing. Hash links detect certain changes; they do not provide a trusted timestamp, tamperproof custody or independent verification. The previous tests and released ZIP remain intact.

For this pass I also inspected the shared branch's Reference Library documentation and the opening sections of reference-library.js and corpus.js at commit aa4388d2206b584d36c36dbe75aef2114720f101. They demonstrate reusable patterns: separate catalog/body loading, entry identities, source navigation, search, URL state and explicit unavailable-content handling. This was targeted inspection, not an audit or a claim that Horizon already uses those components. [Reference Library documentation](https://github.com/emartinie/NextPhase/blob/aa4388d2206b584d36c36dbe75aef2114720f101/REFERENCE-LIBRARY.md).

Reuse those patterns and portable identifiers. Do not copy HomeGroups' corpus into Horizon or assume functional content is licensed for resale. The same documentation expressly identifies unresolved edition rights. BookBuilder's preservation/editorial distinction remains a useful design precedent; its current local implementation could not be re-inspected while F: was unavailable.

A minimal future system would separate:

1. **Private intake/contact vault:** consent, request, reply channel and retention; minimal access.
2. **Private case ledger:** evidence and working analysis, with a pseudonymous link to intake.
3. **Approved publication edition:** deliberately selected/redacted claims, sources and interpretations, generated only after review.
4. **Read-only public reader:** search, version links, evidence, boundaries and a correction-request route.
5. **Billing records:** references to provider transactions, with no card data in the research system.

These are information boundaries, not a proposal for five servers. A small implementation can enforce them within modest infrastructure. A public repository may hold approved drafts and non-sensitive code; it cannot be the intake database or raw-evidence vault. “Anonymous” publication must also consider distinctive text that can identify a contributor.

The private demonstration implements only the read/review interaction with synthetic data. It has no network calls, accounts, payment route, submissions or persistent browser storage. The generated file uses text nodes for data and prohibits network connections in its content-security policy. These properties do not establish production security. Untrusted submissions also require safe URL handling, attachment isolation, prompt-injection boundaries, rate limits and human review before access to tools or publication.

Public participation should have three separate promises: submitting a suggestion, commissioning accepted work and consenting to research reuse. One must not be disguised as another. Publication consent is separate again. Correction and withdrawal processes must explain downloaded/public copies, necessary records and retention limits honestly. No full production consent workflow was created in this demonstration.

## Named prospects: public fit is not purchasing intent

Research accessed 18 December 2026. No person was contacted, no contact list was used and no procurement request or grant award was found for Horizon.

| Organization | Verified public signal | Plausible bounded offer or relationship | Qualification gap and next authorized step |
| --- | --- | --- | --- |
| Goodwill Industries of Middle Tennessee | Its Google AI page offers AI/job-search learning and responsible-use material. It lists no upcoming events on the checked page. | A consumer-facing brief on evaluating paid AI income offers, or a short workshop complementing existing learning. | Existing free provision may make duplication unattractive. No budget, purchasing authority or interest established. If outreach is authorized, ask the program office whether this specific gap exists before pitching a paid commission. |
| Nashville Public Library | Its June 2025 board packet records seven Senior Planet AI classes. This is historical evidence of program relevance, not a current commissioning notice. | A reusable decision worksheet and educational session about advertised AI opportunities. | It may already obtain sufficient curriculum free. Confirm current need and procurement route through the library's public channels; do not infer a paid opportunity from class attendance. |
| BBB Institute for Marketplace Trust | Its 2024 report describes consumer education/research and invites strategic partnerships. | A possible research/distribution collaboration about AI-income advertising patterns, using only consented, appropriately de-identified material. | Partnership is not a purchase order or promise to fund us. Request criteria only after authorization. Avoid claiming BBB approval or confusing its accreditation with our proposal. |
| SCORE, initially a relevant local chapter | Published AI business-education events demonstrate that this audience is already served. | A complementary evidence-based “before buying an AI business course” session or research brief. | Often free provision and volunteer presenters; do not count an invitation to volunteer as revenue. No partner interest or budget established. |
| Knight Foundation | Its current funding page describes strategy-led grants, occasional open calls and no continuously open application process. | A later public-interest information/research proposal if an actual call and eligibility match. | No suitable open call or eligibility established here. Not an immediate-income lead. Its mission and exclusions must be respected; no grant application has been prepared or submitted. |

Sources: [Goodwill Middle Tennessee](https://giveit2goodwill.org/google-ai/); [Nashville library board packet, June 2025](https://library.nashville.gov/sites/default/files/2025-06/20250616-jun-library-board-packet.pdf); [BBB Institute annual report](https://bbbmarketplacetrust.org/wp-content/uploads/2025/06/2024-BBB-Institute-Annual-Report_FINAL.pdf); [SCORE business education example](https://www.score.org/il/land-of-lincoln/business-education/12-16-26-ai-powered-business-process-automation/); [Knight funding process](https://knightfoundation.org/how-we-fund/).

SCORE's cited event was on 16 December 2026 and has passed. It is evidence of subject relevance, not a future event to advertise at. An advertised workshop price, where present, supports willingness to pay for that workshop; it does not establish demand for our reports.

**Consumer members and individual donors:** no named, qualified willing buyer or donor was identified. Public complaints and AI curiosity are insufficient. I have deliberately not assembled profiles of vulnerable people to target. The initial buyer segment remains someone considering a specific paid AI opportunity who wants decision help before spending. That is a hypothesis requiring voluntary qualification.

**Acquisition implications:** institutions may eventually lower distribution costs but usually have slower approval cycles than an individual commission. Free education is both competition and a potential distribution partner. Access to their audience is neither owned nor authorized. No channel on this list is a ready-made sales list.

## The shortest credible first transaction

Keep the first offer narrow enough to fulfill with the existing ledger and a manually reviewed Markdown/PDF report:

> A dated decision brief on one accepted AI-income offer: the claims, publicly available evidence, material costs and prerequisites, what remains unverified, questions to ask before paying, and an explanation of how the evidence relates to your stated decision. No guarantee of earnings, savings or finding evidence that is unavailable.

This is **draft offer language**, not an active service. Do not advertise legal or investigative services until the Tennessee scope question and any other applicable requirements are resolved. A publication or workshop is a different potential product, not a relabeling workaround.

Recommended fulfillment sequence:

1. Confirm lawful service scope, legitimate seller and an approved merchant route.
2. Approve one bounded offer, actual price, timeline, cancellation/refund terms and acquisition channel.
3. Privately qualify a voluntary request: one link, question and decision deadline; no accounts/passwords, full financial records or confidential third-party material.
4. Perform a feasibility/conflict check before taking payment. Decline inaccessible evidence or unrealistic deadlines rather than accepting an unfulfillable order.
5. Use an approved provider for payment; record receipt without collecting card data.
6. Research and deliver the agreed private report, with an evidence-linked explanation and one defined clarification opportunity.
7. Measure actual cost and the customer's assessment. Obtain separate permission for any research reuse or case publication.

The existing sample report, report template and offline ledger make steps 4–6 technically feasible for a small case. They do not establish legal readiness, quality at scale, active checkout or customer acquisition.

Do not announce an unlimited membership to fund the first case. Do not delay that case to implement accounts, an AI chatbot or automated publication. No particular $49/$99 scope has been approved; the companion revenue assessment preserves the differing proposals and their assumptions.

## A small commercial test with a stopping rule

After launch prerequisites and outreach are explicitly authorized, test one offer through one permitted public channel. Predetermine a small limit—such as ten qualified voluntary inquiries or two weeks—rather than repeatedly expanding effort without evidence. These numbers are proposed experiment boundaries, not forecasts.

Record: exposure where measurable, inquiries, qualified requests, price offered, purchase/refusal reason, payment, delivery time, refund and optional decision follow-up. Do not treat non-response as rejection of price or lack of demand without considering reach and offer clarity. A blinded comparison with a free AI answer could test incremental usefulness, but must disclose the conditions and requires willing participants.

Success for the first cycle is an actual appropriately scoped paid delivery, acceptable customer utility and workable labor—not ten reports written for ourselves. Lack of conversion or unsustainable time is evidence to narrow, reprice or stop. Continuing only because the institutional story is inspiring would contradict the inquiry.

## Limits and consequences

F: remained unavailable during this pass; local work is preserved in the approved C: partner workspace and research additions use the connected repository. The new demonstration is private, not deployed. Its seven checks are automated/domain and DOM-harness checks, not physical-device evidence. Model outputs are not external facts, source hashes are not endorsements and public Git history cannot guarantee privacy for material already published.

The next consequential decisions are still with Eddie: service/legal clarification, approved seller/merchant route, exact offer/price/terms and authorization for outward customer acquisition. Internal execution can prepare the package and refine findings, but only an external customer transaction can establish revenue. No revenue, customer savings, donated funds or institutional partnership is claimed in this contribution.
