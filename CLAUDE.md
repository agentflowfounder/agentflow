# CLAUDE.md: rules for every Claude Code session in this repo

Repo: `agentflow` (the studio). Part of AgentFlow HQ: Agent Flow sells, PaintersMax is the product.
This repo is for agentflowllc.com (static, hosted on Cloudflare), custom premium client sites, and shared design assets.
Owner: Rogelio "Leo" Rios. He is a painter learning software: talk plainly, short steps, exact clicks.
Read first: STATUS.md in the AgentFlow HQ project, then this file. Prices: PRICING.md. Past decisions: DECISIONS.md.
Marks: **Verified** = checked in this repo on 2026-12-13. **Inferred** = from project notes, not checked live.

## Workflow (every change)
1. Work on a temporary branch, never on `main`.
2. Tests and typecheck for the app you touched must be green (see Repo map for commands).
3. Open a PR and give Leo a preview link he can open on his phone.
4. Merge only when Leo says so ("merge").
5. Nothing is done until it is live, tested on a phone, and written in STATUS.md.
6. No production database migration until Leo types **"run it"**.

## Hard rules
- Write **"Agent Flow"**, never "Agent Flow LLC" or "LLC" (Dallas DBA, no LLC filed yet). Contact: leo@agentflowllc.com.
- Every "Start" button on agentflowllc.com goes to `https://paintersmax.app/start?src=agentflow`.
- No secrets in code, chat or docs. Keys live in Cloudflare secrets, never in committed files.
- Prices come only from PRICING.md. The AI never sets prices; code does. Agent Flow prices marked ⚠ there are
  proposals: never show them to a client or the public until Leo approves them.
- PaintersMax plan names only: **Local Pro, Contractor, Commercial**. Never the retired names or prices.
- Dates stored `YYYY-MM-DD`, shown `MM/DD/YYYY`.
- Plain-language copy. One language per screen (English or Spanish, "usted").
- Full links everywhere (`https://agentflowllc.com/...`, never a bare path).
- No claims like "best", "#1", "guaranteed", "licensed". No fake reviews. Facts come from Leo only.
- AI images are labeled "Sample photo" and swapped for the client's real photos before launch.
- Privacy: no home address, no past-customer info, no Google Places content stored.
- Legal pages and agreements (Agent Flow and PaintersMax) are plain statements of how we operate, written from
  approved facts and decisions (D29, Leo). No "not reviewed by an attorney" lines; attorney review is optional, later.
  Templates a client hands to their own customers say "not legal advice".
- Sample and demo sites are noindex until the client approves launch.
- One host (Cloudflare), one email sender (Resend). No new platform without a numbered decision in DECISIONS.md.
  agentflowllc.com is coded and hosted on Cloudflare, not Framer and not Lovable (D11).
- Payments go through PaintersMax Stripe. Agent Flow add-ons use Stripe payment links until the Agency view exists.
  This repo never takes card details itself.

## Repo map (Verified 2026-12-13, main at 97a80ed)
| Path | What it is |
| --- | --- |
| `agentflowllc-preview/index.html` | One-page design preview for agentflowllc.com (3 theme switcher). Not live yet. |
| `jerrypippinshow-cloudflare/` | Jerry Pippin Show memorial site: React + TanStack Start on a Cloudflare Worker, D1 `jerrypippin-db`, R2 `jerrypippin-media`. `npm ci`, `npm test`, `npm run typecheck`. Uses no PaintersMax resources. |
| `jerrypippinshow/` | The original Lovable source of the same site (Supabase). Kept for reference only. |

Notes on the map:
- The Jerry Pippin pitch is in the STATUS.md parking lot. Don't work on it during a sprint unless Leo moves it in.
- `jerrypippinshow/.env` was removed on 2026-12-13 and `.env` files are now ignored (root `.gitignore`).
  It held only Supabase publishable values (no secret keys), but it still sits in old git history (commit aff04cd).

## Planned moves (do NOT do these without their own approved item)
- Old Lovable code moves to `/legacy` (approved architecture). Today the only Lovable code here is
  `jerrypippinshow/` (Verified). The Lovable code for agentflowllc.com is not in this repo; per notes it sits in
  `AgentFlowLLC/agentflow` (Inferred).
- agentflowllc.com simple v1 (one page + pricing + quote form) is a Sprint 3 item (D18).
- Both repos move to the AgentFlowLLC GitHub org after Sprint 2 (D17); Cloudflare builds must be reconnected then.

## How to report to Leo
Start with the outcome in plain words. Then: what changed, how to test it on a phone, the updated STATUS.md
lines, and 2 to 4 concrete suggestions. New ideas go to the STATUS.md parking lot, not into the current work.
