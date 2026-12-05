# OG Images CI — Design Document

## Workflow File

`.github/workflows/og-images.yml` — written and ready.

---

## 1. Design Decisions

### Trigger Strategy
- **`push` to `main` with `paths` filter**: `posts/**` and `scripts/og-template.html`. The workflow only fires when the inputs to OG generation actually change. Non-post changes (app code, config, CSS) won't trigger it.
- **`workflow_dispatch`**: Manual trigger for re-generation on demand or after infra changes (e.g., Playwright version bump).

### Idempotency
Idempotency is handled by `peter-evans/create-pull-request` itself. The action checks whether there are any changes to commit (dirty working tree). If not, it exits cleanly without opening a PR. The generation step always runs, and the action is the gate.

This is correct because:
- Same posts + same template → same JPEG output (Chromium JPEG encoding is deterministic for identical inputs on the same version)
- Same JPEG output → no diff in `public/meta/` → no commit → no PR

If Chromium JPEG output proves non-deterministic in practice (rare), see Risk Assessment item #2.

### Branch Strategy
- Fixed branch name: `og-images/auto-generate`
- `delete-branch: true` means the branch is deleted when the PR is merged
- If a PR is already open, the action force-pushes to the same branch, updating the existing PR instead of creating a duplicate
- `GITHUB_TOKEN` is used (not a PAT) to avoid triggering recursive workflows (GitHub Actions won't trigger on pushes from `GITHUB_TOKEN`)

### Concurrency
- `group: og-images` with `cancel-in-progress: true` ensures only one OG generation runs at a time
- If a second push arrives mid-generation, the first run is cancelled and the second starts fresh
- This prevents race conditions from concurrent pushes

### Caching
- Reuses the exact same Playwright browser cache key as `playwright.yml`: `pw-browsers-${{ runner.os }}-${{ hashFiles('pnpm-lock.yaml') }}`
- This means both workflows share the same cache, saving ~500MB download per run
- pnpm store cache via `actions/setup-node` with `cache: 'pnpm'`

### SHA-Pinned Actions
All actions are pinned to full-length commit SHAs, matching the repo's security policy. SHAs verified against `playwright.yml` for consistency:

| Action | Tag | SHA |
|---|---|---|
| `actions/checkout` | v4 | `34e114876b0b11c390a56381ad16ebd13914f8d5` |
| `pnpm/action-setup` | v4 | `f40ffcd9367d9f12939873eb1018b921a783ffaa` |
| `actions/setup-node` | v4 | `49933ea5288caeca8642d1e84afbd3f7d6820020` |
| `actions/cache` | v4 | `0057852bfaa89a56745cba8c7296529d2fc39830` |
| `peter-evans/create-pull-request` | v7.0.10 | `d4f3be6ce6f4083b7ac7490ab98b48a62db1ee41` |

---

## 2. Automated Test Plan

### Manual Trigger Test (after merging to main)

**Step 1 — Baseline run:**
```bash
gh workflow run og-images.yml --ref main
```
Wait for completion. A PR titled "Generate OG images" should appear.

**Step 2 — Idempotency check:**
```bash
gh workflow run og-images.yml --ref main
```
Wait for completion. **No new PR should be created.** The existing PR should remain unchanged (no force-push either, since no diff). The workflow run should show green.

**Step 3 — Change detection:**
- Create a test branch, modify a post's `title` in its TOML frontmatter
- Open a PR, squash-merge it to main
- Verify the OG workflow fires automatically
- Verify the OG PR updates with the changed image

**Step 4 — New post detection:**
- Add a new `.md` file to `posts/` with valid TOML frontmatter
- Merge to main
- Verify the OG PR includes the new image

### Assertions
| # | Assertion | How to verify |
|---|---|---|
| 1 | Workflow triggers on post change to main | Merge a post edit; check Actions tab |
| 2 | Workflow does NOT trigger on non-post change | Merge app code change; verify no run |
| 3 | PR created with changed images | Check PR diff for JPEG changes |
| 4 | Idempotent: second run with no changes = no PR | Run `workflow_dispatch` twice; second run produces no PR |
| 5 | Race condition: concurrent runs cancel first | Push twice rapidly; only latest run completes |
| 6 | `og-images` label appears on PR | Check PR labels |
| 7 | Branch is deleted after PR merge | Verify `og-images/auto-generate` gone after merge |
| 8 | Static page images included | `homepage.jpeg` and `posts.jpeg` in `public/meta/` |

---

## 3. Risk Assessment

### Risk 1: Silent Playwright screenshot failure
**Scenario:** Google Fonts CDN is unreachable (timeout). Fonts don't load. The template falls back to system serif/monospace fonts. Screenshot is generated with wrong fonts — no error thrown, but visually broken.

**Likelihood:** Low (Google Fonts CDN has 99.99%+ uptime), but catastrophic when it happens.

**Impact:** Broken OG images deployed to production.

**Mitigation options (not implemented in v1 — noted for follow-up):**
- Download fonts locally and serve from `file://` (remove CDN dependency entirely)
- Add `page.waitForFunction(() => document.fonts.ready)` before screenshot
- Add a post-generation visual check (e.g., verify the title element is visible at expected coordinates)
- The template already uses a 500ms timeout as a weak heuristic

**Current defense:** Human review of the PR before merge. If the OG images look wrong, the reviewer won't approve.

### Risk 2: Non-deterministic JPEG output
**Scenario:** Chromium produces slightly different JPEG bytes for the same inputs (e.g., due to system library differences, font rendering subpixel variation). This would cause a "changed" diff every run, creating an infinite PR update loop.

**Likelihood:** Very low. Chromium's JPEG encoder and Skia renderer are deterministic for given inputs and flags. The GitHub Actions `ubuntu-latest` runner uses identical images per run.

**Impact:** Annoying but not breaking — the PR keeps getting force-pushed. Still creates noise.

**Mitigation (if needed):**
- Add a pre-generation hash check: compute SHA-256 of all posts + template, compare against stored hash. Only run generation if hash differs.
- Or: use ImageMagick `compare` with a 1% fuzz threshold instead of byte-identical comparison.

### Risk 3: Infinite PR loops
**Scenario:** The workflow creates a PR which, when merged, triggers the workflow again (because the merge commit touches main). Then the merge of THAT PR triggers another, etc.

**Why this won't happen:** `peter-evans/create-pull-request` uses `GITHUB_TOKEN` for all git operations. GitHub Actions explicitly suppresses workflow triggers for pushes made with `GITHUB_TOKEN` to prevent recursive loops. Additionally, the PR only changes files in `public/meta/`, and the workflow only triggers on `posts/**` or `scripts/og-template.html` changes — so even without the token guard, a merge that only touches `public/meta/` wouldn't re-trigger.

**Verdict:** No infinite loop risk.

### Risk 4: Deploy before OG PR merge
**Scenario:** User merges a post PR to main. Fly Deploy fires immediately, deploying the site. The OG images PR is created ~2 minutes later but hasn't been merged yet. The deployed site is missing OG images for the new post until the OG PR is merged and re-deployed.

**Impact:** Low. The site works fine; it just has no OG image for the new post during the gap window. A second deploy will fire when the OG PR is merged.

**Mitigation (optional, not in scope):**
- Add a `fly-deploy.yml` check: skip deploy if an open PR with label `og-images` exists
- Or: include OG generation as a pre-deploy step in `fly-deploy.yml`

### Risk 5: TOML frontmatter parsing failure
**Scenario:** A post has malformed TOML frontmatter that crashes the test script's regex-based parser.

**Impact:** The Playwright test throws an uncaught error. The workflow fails (red X). No PR created. The human is notified by the failed check.

**Mitigation:** The test script already skips posts with no frontmatter (`if (!fm) continue`). For malformed-but-present frontmatter, the regex match succeeds but key-value parsing might produce garbled data. The test could be hardened, but it's an existing script (not in scope for this workflow design).

---

## 4. Rollback Strategy

### Disable the workflow
```bash
# Option A: Rename (GitHub ignores non-.yml files)
mv .github/workflows/og-images.yml .github/workflows/og-images.yml.disabled

# Option B: Delete
rm .github/workflows/og-images.yml
```
Commit and push to main. The workflow stops immediately. Existing OG PRs remain open but won't get updated.

### Handle a bad batch of generated images
1. **Don't merge the PR.** Just close it. The bad images never reach main.
2. **If already merged:** Revert the merge commit. Or manually restore `public/meta/` from a known-good commit.
3. **Regenerate from known-good state:**
   ```bash
   gh workflow run og-images.yml --ref main
   ```
   This creates a fresh PR from the current main state. Review carefully before merging.

### Recovery from font CDN issues
If the workflow starts producing font-broken images:
1. Disable the workflow (rename `.yml`)
2. Fix the root cause (e.g., switch to local fonts in `og-template.html`)
3. Re-enable the workflow
4. Trigger manually to regenerate

---

## 5. Scope Boundary

### What this workflow touches:
- `public/meta/*.jpeg` — generated OG images (writes)
- Git branch `og-images/auto-generate` — temporary PR branch (creates/deletes)
- GitHub Pull Requests — creates/updates one PR with label `og-images`

### What this workflow does NOT touch:
- **Deployment** (`fly-deploy.yml`) — not modified, not blocked
- **Other CI** (`playwright.yml`) — runs independently; both workflows share the Playwright cache but don't interact
- **Application code** — no changes to `src/`, `app/`, `routes/`, configs
- **Posts content** — reads posts but never modifies them
- **`pnpm-lock.yaml`** — no dependency changes
- **The HTML template** — reads `scripts/og-template.html` but never modifies it
- **Secrets** — uses only `GITHUB_TOKEN` (auto-provided), no additional secrets needed

---

## 6. Edge Cases

### Post with no frontmatter
The test script (`tests/og-images.spec.ts`) skips posts where the TOML frontmatter regex doesn't match: `if (!fm) { console.error(...); continue; }`. No OG image generated. No error in the workflow (the test still passes, it just logs a warning). The post simply won't have an OG image.

### Very long title (>160 chars)
The template applies `font-size: 52px` to the title element with no `overflow: hidden` or `text-overflow: ellipsis`. Long titles will overflow the 1200x630 canvas vertically. The description field has a `max-width: 720px` but the title does not. This is a **template issue** (not a workflow issue) — the workflow would faithfully generate a visually-broken image. Mitigation: add `overflow: hidden` or a character limit to the template CSS, or clamp title length in the test script.

### Special characters in title/description
Characters like `<`, `>`, `&`, `"` in TOML frontmatter values (when quoted) are handled correctly by the test script's `textContent` assignment — `textContent` escapes HTML entities automatically. Markdown formatting in descriptions is stripped by `getFirstParagraph()`. **No known issues.**

### Unicode / non-ASCII content
The test script reads files as UTF-8 (`fs.readFileSync(path, 'utf-8')`). The template uses `<meta charset="UTF-8">`. Indonesian text (e.g., "Burnout dalam Pekerjaan, Bagaimana Mengatasinya ?") renders correctly. Google Fonts (Instrument Serif, Newsreader, Space Mono) support Latin and Latin Extended characters. **No known issues.**

### Race conditions (multiple rapid pushes)
Handled by `concurrency: group: og-images, cancel-in-progress: true`. If push A is generating images and push B arrives, A is cancelled mid-run. Push B starts fresh with the latest code. The `cancel-in-progress` flag means we always generate from the latest state. If push B arrives while push A is creating its PR, the PR from push A might be briefly visible before being force-updated by push B's run. This is acceptable.

### Post deletion
If a post is removed from `posts/`, the next OG workflow run regenerates images only for the remaining posts. The `public/meta/` directory is fully wiped and repopulated (`rm -rf public/meta`), so the deleted post's OG image is removed. The PR diff shows the deletion.

### Template change
Changing `scripts/og-template.html` triggers the workflow (paths filter includes it). All existing images are regenerated with the new template. The PR shows all images as changed. This is correct behavior — a template change should regenerate all images.
