# Information architecture

## Approved routes

| Route | Audience | Job |
| --- | --- | --- |
| `/` | Everyone | English personal-brand route chooser |
| `/work` | Recruiters | English work evidence |
| `/for/recruiters` | Recruiters | English hiring path |
| `/for/businesses` | Business owners | Indonesian general business path |
| `/for/vet-clinics` | Veterinary owners | Indonesian, indexable generic veterinary path |
| `/proposal/sema-pet-care` | Sema Pet Care | Indonesian, `noindex` proposal |
| `/posts` | Readers | Browse English editorial writing |
| `/posts/:slug` | Readers | Read one post |
| unmatched routes | Everyone | Recover via 404 |

## Visitor journeys

**Recruiter:** `/` → `/for/recruiters` → `/work` → stated contact CTA.

**Business owner:** `/` → `/for/businesses` → `/for/vet-clinics` when relevant → stated contact CTA.

**Named subject:** `/proposal/sema-pet-care` → recognize workflow friction → inspect bounded improvement → choose the stated contact CTA. This is a `noindex` proposal, not a client case study.

**Reader:** `/posts` → `/posts/:slug` → return to `/` when work context matters.

Language and claim boundaries are canonical in [copywriting](copywriting.md); proposal publication rules are in [microsite template](microsite-template.md).
