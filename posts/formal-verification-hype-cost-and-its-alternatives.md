+++
date = 2026-12-14T09:00:00
description = "AI may make formal proofs cheaper, but seL4 still took about 20 person-years. The six cheaper verification approaches I give my coding agents instead, each with its expected-value source and its limits."
draft = false
slug = "formal-verification-hype-cost-and-its-alternatives"
tags = ["ai", "agentic-coding", "testing", "verification", "opencode"]
title = "Formal Verification Hype Cost and Its Alternatives"
layout = "layouts/blog.tsx"
+++

*Reading time: about 18 minutes.*

Last month, in November 2026, formal verification was hyped on tech Twitter. The claim was everywhere: AI agents write the proofs, a proof checker rejects the wrong ones, and provably correct software becomes cheap. I take that seriously. I tried it, but I do not use it in my daily work. It still costs a lot, and my apps have no formal specification to prove against.

My coding agents still need to show that their code works. A coding agent that says "done, all tests pass" gives me a claim, not evidence. Often, the agent wrote those tests too. It ran the new code, copied the output into the assertions, and then watched the assertions pass. That test proves only that the code does what the code does. So I wrote rules that make my agents show evidence that they did not produce themselves. This post covers what formal verification costs, then the six verification approaches I use instead, each with its source of truth and its limits.

## TL;DR

- **Formal verification:** a proof covers all inputs, but the seL4 kernel verification took about 20 person-years in total, 11 of them for the seL4-specific proof, for 8,700 lines of C. AI may cut that cost. The specification stays the hard part. I tried Quint Studio: it took a very long time and burned through my token limits, so I removed it from my agentic workflow. I keep formal verification for systems that are critical and costly to break.
- **Claims:** every material claim is a fact with a source, a calculated result, an assumption, or a hypothesis. A value without a check is `Unknown`.
- **Expected values:** each expected value comes from a requirement, a fixed example, an independent model, or a trusted reference. The code under test never supplies it.
- **Approaches:** each claim gets one or more of six approaches: data-driven, property, metamorphic, differential, state-transition, or an end-to-end journey. Each approach answers "who says this result is correct?" in a different way.
- **Generated inputs:** each run uses a fixed seed. The output prints the seed and the case count, and a pass counts as sampled evidence only.

## Formal verification: the promise and the cost

In December 2025, Martin Kleppmann predicted that [AI will make formal verification go mainstream][kleppmann]. His argument: proofs were "both very difficult (requiring PhD-level training) and very laborious" to write. An AI agent can write them instead, and "it doesn't matter if they hallucinate nonsense, because the proof checker will reject any invalid proof and force the AI agent to retry." In February 2026, Leonardo de Moura, who created Lean, [reported][demoura] that Claude, "with no special training for theorem proving", converted production software to a verified form. He wrote: "AI changes the economics. Proof is becoming practical at scale."

The cost that they expect AI to remove is real. The seL4 team verified an operating-system kernel that "comprises 8,700 lines of C code and 600 lines of assembler". The proof is "200,000 lines of Isabelle script". Its cost was "in total about 20 py" (person-years), and "the seL4-specific proof was 11 py" ([Klein et al., 2009][sel4]). That is approximately 23 lines of proof for each line of C (200,000 ÷ 8,700 ≈ 23). The same paper argues that this was still cheaper than the industry rule of thumb for Common Criteria EAL6 certification, which "would be $87M for seL4".

![A tall, careful stack of 23 books and scrolls of proof, each layer as high as the small smiling red kernel at its foot. Cheerful people carry more scrolls up a ladder, and a red tape measure from the top shows the stack is about twenty-three kernels tall. To the right, one person works happily at a small, cozy workbench with six simple tools.](/images/fv-proof-tower.webp)

*About 23 lines of proof for each line of code.*

Lighter formal methods also pay off. Amazon engineers wrote that TLA+ found "subtle bugs we are sure we would not have found by other means". One DynamoDB bug needed an error trace of "35 high-level steps" ([Newcombe et al., 2015][aws]).

Three facts keep formal verification out of my default workflow:

1. **The specification is the hard part, and AI does not remove it.** Kleppmann says so himself: "the challenge will move to correctly defining the specification". A study of three formally verified distributed systems found 16 bugs, caused by "violations of a wide-range of assumptions on which the verified components relied". It concluded that "specification bugs partially void verification guarantees" ([Fonseca et al., 2017][fonseca]).
2. **My code has no specification to prove against.** I build Android apps, web pages, and this blog. Most of my claims are about what a user sees on a screen. A theorem prover cannot check "the post list shows the newest post first" until someone writes the screen, the data, and "newest" down in logic.
3. **I tried it, and the cost was too high for my work.** I set up and used [Quint Studio][quint] for formal verification. In Quint Studio, agents write a Quint specification of the code and check it. For me, it took a very long time, and it burned through my token limits too fast. This is my experience, not a benchmark. After I learned these costs, I removed Quint from my agentic workflow.

For me, the cost of formal verification is not justifiable unless the system is critical and costly to break: a payment system, a rocket, or a flight system.

So I use alternatives: testing approaches that answer the question a proof also answers, which is "what result is correct, and which source says so?", at a cost that fits an app. A proof covers all inputs against its specification. My checks cover named or sampled inputs against named sources. The rest of this post describes the rules that enforce those checks.

## Where the rules live

My [OpenCode](https://opencode.ai) agents read two Markdown files: a global `AGENTS.md` and a role file, `roles/orchestrator.md`, for the agent that plans the work. Both files use [ASD-STE100 Simplified Technical English](https://asd-ste100.org/). Each sentence holds one rule. That makes each rule easy to cite and easy to check. When I audit a session, I can point at the exact sentence that the agent followed or skipped.

## 1. Before a decision: name what you know

**Failure:** the agent reads a function name, guesses what it does, and reports the guess as a fact.

The global file says:

- Label each material claim as a fact, a calculated result, an assumption, or a hypothesis.
- A fact needs a source: a `path:line`, a URL, or a command.
- Write `Unknown` when you cannot verify a value. Do not write "probably", "likely", or "seems" instead of a check.
- Inspect the implementation before you decide. A name, a label, or a common pattern is not evidence when you can read the code.
- Check for an existing function, component, dependency, or configuration before you add a new one.
- When two sources disagree, say so, and use the source that controls the behavior. Code usually beats its docs.
- When a missing value can change correctness, stop and ask one focused question.

The role file adds a short procedure for each material decision. First, identify the evidence, the calculated results, and the remaining assumptions. Then, try to verify each assumption with read-only inspection. Ask me only about an assumption that can still change the correct implementation. "It is simpler" and "it is the usual convention" are not enough as reasons by themselves.

Two more rules address debugging and numbers:

- **Competing hypotheses.** Keep each hypothesis separate. Do not swap one unverified hypothesis for another. For each one, name the evidence that can confirm or reject it, and inspect that evidence before you choose.
- **Calculations.** Use only verified inputs. Show the calculation when it affects a decision. Do not report more precision than the evidence supports. Write "approximately" for an approximate value. Do not convert units without a known conversion rule, and state the rule when correctness depends on it.

The ban on "probably" has a simple reason. A hedge word lets an agent skip a check and still sound careful. `Unknown` makes the missing check visible.

## 2. Before a change: plan, then stay inside the plan

**Failure:** the agent fixes three extra things that I did not ask for, and one of them breaks a feature.

My agent may read anything without approval. Before it changes files, Git data, installed software, or external services, it presents a plan and waits for my explicit approval. My approval covers only the presented scope.

The important part for verification is the definition of a *material scope change*: an unplanned file, behavior, risk, external effect, **or verification method**. If the agent needs a new kind of check halfway through, it stops and asks again. One more rule: when I ask the agent to review test cases, that does not authorize it to write tests.

## 3. Six approaches, one question: who says the result is correct?

**Failure:** the test calls the code, and the code supplies the expected answer.

This section is the core of my setup. It uses two terms:

- A **claim** is a behavior that a change must make true or keep true.
- An **expected-value source** is where the expected result of a check comes from.

Each plan lists every claim, its approach, its expected-value source, and the stage where its check runs. Each check is one plain sentence that a test can assert. Testing research calls the underlying difficulty the *test oracle problem*: how do you know the correct output of a test? [Barr and colleagues surveyed it in 2015][oracle]. The six approaches below are six answers to that question. None of them is my invention. My rules choose between them for each claim and force the choice into the plan, where I can see it.

| Approach | Who says the result is correct | It cannot catch |
| --- | --- | --- |
| Data-driven | A person or system outside the code, one row at a time | Inputs that no row covers |
| Property | A rule that holds for every valid input | Wrong output that still obeys the rule |
| Metamorphic | A relation between the outputs of related inputs | An error that is consistent across both inputs |
| Differential | A second, independent implementation | A misreading that both implementations share |
| State-transition | A model of the allowed states and transitions | A model that is as wrong as the code |
| End-to-end journey | What a user can observe on the integrated build | Paths that no journey walks |

The examples below come from this blog's repository. Where an example is only an illustration and not a test in the repository, I say so.

### 3.1. Data-driven: a person wrote the answer down

**Use it when** a requirement, a spreadsheet, a manual derivation, an external system, or an older known-good version gives the exact result.

**Contract sentence:** `parsePrice("1,50 €")` returns `150`. Source: requirement R-3.

**On this blog:** the excerpt test lists each post with the first line of its body. Its header records the source:

```ts
// Expected values: the first text line of each post body, copied from
// posts/<slug>.md. A leading image line is not text, so an image-led post
// starts at the line after the image.
```

The theme test does the same for colors: "Expected values come from the token table in src/styles/app.css." A person wrote the Markdown file and the token table. The excerpt function and the theme code are only the code under test.

**Where the answer must come from:**

- Write the expected values **before** the production code that they check. An agent that writes the table after the code is tempted to copy the output.
- Put the values in a table, JSON, CSV, or golden file, and record the source in the file or next to it. A golden file without a source turns into "whatever the code printed last time".
- Use an older known-good version as a source only when that version does not contain the change.

**Where it breaks:** a table covers only its rows. It also costs the most to maintain, because a person must write and update each row.

### 3.2. Property: a rule that holds for every input

**Use it when** a rule holds for all valid inputs: a round trip, idempotence, monotonicity, conservation, or a non-negative output. Property-based testing comes from [QuickCheck][quickcheck].

**Contract sentence:** for every valid `User`, `decode(encode(u)) == u`.

**On this blog (illustration):** `getPostExcerpt` cuts text at 200 characters and joins lines. Two properties follow for any Markdown input: `excerpt.length <= 200`, and the excerpt contains no `\n` character.

**How to make a pass mean something:**

- Use the property library that the project already has: `fast-check` for TypeScript, `pgregory.net/rapid` for Go, `io.kotest:kotest-property` for Kotlin, or Hypothesis for Python. Ask before adding one. This blog has none, so an agent must ask me first.
- With no maintained library for the stack, write a random loop with a fixed seed.
- Print the seed and the case count. When a generated input fails, reduce it to a minimal failing input and add that input as a fixed regression case. QuickCheck calls this shrinking. [Zeller and Hildebrandt][ddmin] describe a general version as delta debugging.
- Report a pass as *sampled* evidence, with its seed and case count.

**Where it breaks:** a weak property passes wrong code. A function that always returns an empty string satisfies both excerpt properties above. So I pair a property with at least one data-driven row that pins down a real value. A round trip is stronger, because a broken encoder rarely has a decoder that undoes the same mistake.

### 3.3. Metamorphic: compare two runs when you cannot know one answer

**Use it when** you cannot know the exact result, but you know how the results of two related inputs must relate. Metamorphic testing comes from [Chen, Cheung, and Yiu][metamorphic].

**Contract sentence:** adding a zero-amount line does not change `total()`.

**On this blog (illustration, probed):** I cannot predict every excerpt, but one relation looks obvious: when a post's plain text is already longer than 200 characters, appending text at the end must not change the excerpt. I ran both versions through the real `getPostExcerpt`. Appending a plain paragraph left the excerpt unchanged. Appending a Markdown link reference definition, `[d]: https://example.com`, changed it. The excerpt went from `See \[the docs]\[d] for details` to `See the docs for details`. That is correct Markdown behavior: a definition at the end changes how a reference near the start renders. The relation was wrong, not the code.

**Write the relation first:** it goes into the plan as one exact sentence before the check exists, so a reviewer can attack it. In the probe above, the sentence had to become "appending a plain-text paragraph", not "appending text".

**Where it breaks:** a metamorphic check finds inconsistency, not error. A function that always returns an empty string passes this relation too. Pair it with a data-driven row.

### 3.4. Differential: two implementations, one input stream

**Use it when** the logic is pure and a bug costs a lot: pricing, authorization rules, state transitions, serializers, and calculations. [McKeeman described differential testing][differential] in 1998.

**Contract sentence:** `fastTax(x) == refTax(x)` for the same generated inputs. `refTax` is at `test/ref/RefTax.kt`.

**On this blog (probed):** the repository already has two readers for the post title. `src/lib/posts.ts` scans for a line that starts with `title = "`. `tests/og-images.spec.ts` parses the whole `+++` block. They work in different ways, so they make a natural pair. I gave copies of both the same five title lines. They agreed on three. They disagreed on two, and both lines are valid [TOML][toml]:

| Input | `posts.ts` | `og-images.spec.ts` |
| --- | --- | --- |
| `title="No spaces"` | empty | `No spaces` |
| `title = 'Single quotes'` | empty | `'Single quotes'` |

Every current post uses `title = "..."`, so no published page is affected today. But a disagreement does not tell you which side is wrong. Here, neither side is right for the single-quote case. The tie-break needs a third source, the TOML specification, which is a data-driven row.

**Keep the two sides independent:**

- Make the second implementation simpler than the production code, or algorithmically different.
- Write it in a separate agent session that receives only the requirement and the interface. It never sees the production code, so it cannot copy a bug from it.
- Give both implementations the same random, fuzzed, or table-driven inputs, and assert that their outputs agree.

**Where it breaks:** two implementations can share a misreading of the requirement. [Knight and Leveson][nversion] showed in 1986 that independently written program versions fail together more often than independence predicts. Two sessions on the same model family can share a misreading too. A differential test lowers this risk. It does not remove it.

### 3.5. State-transition: random event sequences against a model

**Use it when** concurrent events, retries, or event order can change state.

**Contract sentence:** over random `play/pause/seek/stop` sequences, each transition starts from a state that `PlayerState.kt` allows.

**On this blog (illustration):** the theme has a small state space: a stored choice (none, light, or dark) and a system preference (light or dark). The events are toggle, reload, and a change of system preference. The theme test walks one fixed path: load, toggle, reload. A state-transition check generates random sequences of those events. After each event, it compares the page with a model of three lines: on each load, a stored choice wins; with no stored choice, the system preference wins; a toggle shows and stores the opposite of the current theme.

**How a failure becomes a regression test:** the check generates random event sequences and asserts that each transition starts from an allowed prior state. It runs with a fixed seed. When it fails, it shrinks the failure to the shortest event sequence that still fails, and that sequence becomes a fixed regression case.

**Where it breaks:** the model comes from the requirement, and it can be as wrong as the code. The model must not be a copy of the production logic. If the model is copied from the code, the check compares the code with itself.

### 3.6. End-to-end journey: what a user can see

**Use it when** a user can observe the claim.

**Contract sentence:** initial state, actions, expected visible result, failure condition.

**On this blog:** a reader once broke the site by navigating from a post back to the homepage. The page failed on client-side navigation, as I described in [an earlier post][bugpost]. The journey test that guards it now reads like the contract:

1. **Initial state:** the homepage, fully loaded.
2. **Action:** click the "View all writing" link.
3. **Expected result:** the URL contains `/posts`, the heading "Writing" is visible, and at least one post link exists.
4. **Failure condition:** any `/_serverFn/` response with a status of 400 or higher.

**What the agent writes before it clicks:**

- Write the four parts **before** implementation.
- Run journeys last, on the integrated build, after the fast checks pass.
- For the web, use Playwright Test with locator assertions and `trace: 'retain-on-failure'`. When a journey fails, the [trace][trace] shows the page at each step.
- For Android, perform each action with `adb shell input`, and run `android layout` before and after each action. That output is the observed state. When a required element is off-screen, stop and ask me. Before the journey, confirm with me that it needs no scrolling, because a scrolling list can hide a step.
- For other platforms, ask me which developer tools can drive and observe the app. Do not invent a way.
- For a manual test, record the initial state, the exact actions, the expected result, and the failure condition **before** the test, and record the observations **after** it.

**Where it breaks:** a journey proves one path. It is also the slowest and least stable check. So it comes last, and it never replaces the checks above it.

## 4. Rules that apply to every approach

**Failure:** the agent reports "verified" with evidence that nobody can inspect.

- Never generate an expected value with the code under test.
- Run data-driven, property, metamorphic, and differential checks first. Run end-to-end journeys last.
- Reject three kinds of evidence: an operator's conclusion without observable evidence ("I checked, it works"), a visual check with no stated target ("looks good"), and evidence that only the code under test produces.
- Before diagnostics in a Git worktree, sync uncommitted files, and confirm that the result comes from the intended source state.
- Run the project's formatter, linter, and applicable tests at the end. Do not report completion while a required check fails.

**Codemods** follow their own procedure, because a bulk edit can hit the wrong files. The agent lists the target set with a read-only search and records the count. It samples the matches, previews the change as a dry run, and makes the script stop when the actual count differs from the expected count. After the change, it runs `git diff --stat` to confirm that only the target files changed.

## 5. Bugs I did not ask to fix

**Failure:** the agent finds an unrelated bug, "fixes" it, and the diff grows past what I can review.

When a check finds a defect in existing code and I did not request a fix, the agent writes a deterministic reproduction test that fails on the current code. It records the failed assertion. It marks the test with the project's expected-failure mechanism and reports it as a known failure, not as a failed check. Production code stays unchanged until I ask for the fix. The bug is now documented and reproducible, and my diff stays small.

## What these rules do not prove

- **No check here is a proof.** A proof covers all inputs against its specification. My checks cover the inputs that I name or sample. Where a failure is critical and costly, as in a payment system, a rocket, or a flight system, formal verification is worth its cost.
- **A generated-input pass is a sample.** A fixed seed makes it reproducible, not complete.
- **The rules are prompt text.** Nothing enforces them mechanically. An agent can skip a rule, and only a review catches that. The `path:line` citations exist to make that review fast.
- **Requirements can be wrong.** An expected value is only as good as its source, in the same way that a proof is only as good as its specification. These rules make the source visible, so I can challenge it.
- **The cost is real.** Plans and extra checks take more tokens and more time than "write code, run tests". I have no measured defect rate for my sessions before and after these rules, so I make no claim about a percentage improvement.

## Start with three rules

If you want to try this, do not copy all of my rules on day one. Start with these three:

1. **`Unknown` instead of "probably".** It makes missing checks visible.
2. **No expected value from the code under test.** It removes the most common fake test.
3. **One approach and one expected-value source for each claim, in the plan.** It makes the agent answer "who says this is correct?" before it writes code.

Add the other approaches when your agents start to write tests that you cannot trust.

[kleppmann]: https://martin.kleppmann.com/2025/12/08/ai-formal-verification.html
[demoura]: https://leodemoura.github.io/blog/2026-2-28-when-ai-writes-the-worlds-software-who-verifies-it/
[sel4]: https://sigops.org/s/conferences/sosp/2009/papers/klein-sosp09.pdf
[aws]: https://doi.org/10.1145/2699417
[quint]: https://quint.sh
[fonseca]: https://doi.org/10.1145/3064176.3064183
[oracle]: https://doi.org/10.1109/TSE.2014.2372785
[quickcheck]: https://doi.org/10.1145/351240.351266
[metamorphic]: https://www.cse.ust.hk/faculty/scc/publ/CS98-01-metamorphictesting.pdf
[differential]: https://shiftleft.com/mirrors/www.hpl.hp.com/hpjournal/dtj/vol10num1/vol10num1art9.pdf
[ddmin]: https://doi.org/10.1109/32.988498
[nversion]: https://doi.org/10.1109/TSE.1986.6312924
[trace]: https://playwright.dev/docs/trace-viewer
[toml]: https://toml.io/en/v1.0.0
[bugpost]: /posts/from-bug-report-to-orchestration-framework
