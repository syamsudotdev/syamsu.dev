# syamsu.dev — AI entrypoint

## Purpose

Personal brand and portfolio: help recruiters assess work and help suitable businesses understand a focused workflow proposal. Canonical intent: [vision](docs/vision.md).

## Routes and languages

| Route | Language | Role |
| --- | --- | --- |
| `/` | English | Personal-brand route chooser |
| `/work`, `/for/recruiters` | English | Work evidence and recruiter path |
| `/for/businesses`, `/for/vet-clinics` | Indonesian | Business and veterinary paths |
| `/proposal/sema-pet-care` | Indonesian | First business proposal; `noindex` |
| `/posts`, `/posts/:slug` | English | Editorial writing |
| unmatched routes | English | 404 |

See [information architecture](docs/information-architecture.md) for journeys.

## Ownership and constraints

- Markdown owns intent and decisions; TypeScript owns rendered content; CSS owns tokens; tests own behavior.
- Use Git history for rationale. Do not add stale “last updated” dates.
- Generated files are not manually edited. `.opencode/` is out of scope.
- Preserve Swiss/editorial restraint, accessible responsive behavior, and the proposal safety boundary in [design principles](docs/design-principles.md).
- A business page is not evidence of a client relationship. Generic industry pages are indexable; named personalized proposals remain `noindex` until the subject approves publication. See [microsite rules](docs/microsite-template.md).

## Required verification

```sh
pnpm typecheck
pnpm build
pnpm exec playwright test
git diff --check
```

## Documentation

- [Documentation index](docs/README.md)
- [Roadmap](docs/roadmap.md)
- [Copywriting](docs/copywriting.md)
- [Veterinary opportunity](docs/industries/veterinary.md)
- [Sema Pet Care research notes](docs/research/sema-pet-care.md)
