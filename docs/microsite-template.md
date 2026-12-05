# Microsite template

Use the route pattern that matches the audience. Write each instance for its audience; do not copy a generic page verbatim.

### General business page

1. Situation and audience outcome
2. Improvement ladder
3. Process for observing and validating the opportunity
4. Relevant work evidence
5. One consentful contact CTA

### Industry and personalized proposal pages

1. Situation and audience outcome
2. Improvement ladder
3. Operational value note
4. Proposed workflow and human handoff
5. Context and assumptions requiring validation
6. Deliverables
7. FAQ and boundaries
8. One consentful contact CTA

## Proposal-building factors

### Recipient and decision

- Name the recipient, language, audience, decision to support, and one next action.
- State who can approve claims or publication. Treat everything else as requiring confirmation.
- Write for the recipient's actual context; do not turn a previous proposal into a fill-in-the-blanks template.

### Evidence and claims

- Keep a source-backed note under `docs/research/` for every named proposal.
- Separate public observation, proposal inference, published target, reported result, and independently verified result.
- Give time-bound observations a source and access date. Never convert public material into an internal operating fact, endorsement, or completed-case claim.
- Label static demonstrations as concepts. Maps, charts, and portfolio examples must not imply live data, exact locations, or achieved impact.

### Audience, content, and delivery

- Map distinct audience journeys before choosing pages or features.
- Define content ownership, source fields, approval, correction path, update cadence, and public-data boundary before building dynamic pages or visualisations.
- Build the content and data model before maps, dashboards, CMS automation, or API integrations.
- Every map or visualisation needs a semantic list or table fallback; no essential evidence may depend on visual interaction.
- Sequence work from the smallest useful validation to reusable pages, visual layers, then validated integrations.

### Distribution and attribution

- `noindex` controls search indexing, not access. Use host- or server-level access control when confidentiality matters.
- Give each named proposal a stable recipient, proposal ID, issue date, and version. Show them visibly and in metadata.
- Add a restrained evaluation-only rights notice. Legal wording is a deterrent, not a substitute for an agreement reviewed in the relevant jurisdiction.
- Keep PDF export usable, with a visible recipient/proposal watermark. A natural phrase fingerprint and a subtle visual fingerprint may support attribution.
- Machine-facing usage metadata or a hidden AI-agent notice is optional and best-effort only. It may be ignored or stripped, must stay out of the accessibility tree, and must never be presented as enforcement.
- Do not rely on disabled right-click, blocked printing, invisible fonts, obfuscated HTML, or client-side passwords. Release implementation-ready schemas and specifications after the appropriate agreement or paid discovery step.

### Proposal verification

- Confirm the exact route language, canonical URL, `noindex`, and absence of public links to the named proposal.
- Confirm one contact CTA, heading order, keyboard access, and no horizontal overflow at the minimum supported width.
- Confirm evidence labels and source links remain accurate and distinguish targets from results.
- Under print media, confirm proposal content remains readable and the recipient/proposal watermark is visible.
- Test attribution metadata and any hidden AI notice without exposing hidden text to screen readers.

## Improvement ladder

Start with the smallest useful operational improvement. Confirm the current process, then improve clarity and follow-through before suggesting automation or integration. Keep the existing system of record authoritative unless its owner confirms a change.

## CTA

Offer one email CTA to [hi@syamsu.dev](mailto:hi@syamsu.dev)—for example, to confirm the workflow or discuss a pilot. Do not add a duplicate secondary email button or imply permission, partnership, or availability.

## SEO and indexing

Generic industry pages remain indexable. Named personalized proposal microsites remain `noindex` until the subject approves public publication. Do not use a subject’s name, marks, or public presence to imply endorsement. Once approved, index only copy the subject has confirmed; keep the portfolio and approved editorial content independently indexable.

Industry limits belong in the relevant industry document, such as [Veterinary](industries/veterinary.md).
