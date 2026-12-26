# Stack Break Lab

**Which parts of a foreign web stack break first in mainland China — measured, not guessed.**

An open lab with tiny, single-dependency demo pages and reproducible network + browser checks from
**real mainland China infrastructure** (Alibaba Cloud behind `launchready.cn`). Each run produces a
machine-readable verdict — `Blocked`, `Degraded`, or `Reachable` — plus screenshots.

Maintained by [Chinaready](https://chinaready.co); evidence runs on
[launchready.cn](https://launchready.cn) mainland infrastructure.

- **Live site:** https://stackbreak.launchready.cn
- **Latest results:** https://stackbreak.launchready.cn/results/
- **Beijing view:** https://stackbreak.launchready.cn/stack/beijing-view.html
- **Companion article:** https://chinaready.co/insights/which-parts-of-your-stack-break-first/

[![license](https://img.shields.io/github/license/chinaready/launchready-stackbreak-lab)](LICENSE)
[![evidence](https://github.com/chinaready/launchready-stackbreak-lab/actions/workflows/evidence.yml/badge.svg)](https://github.com/chinaready/launchready-stackbreak-lab/actions/workflows/evidence.yml)

## What this is

Most teams treat "China access" as one big switch. It is not. A site that loads from London can fail
in a dozen small, independent ways from Shanghai: a blank login button, a hero with no typeface, a
checkout that silently stalls.

This lab isolates each failure. Every page under [`stack/`](stack/) loads **exactly one** third-party
integration the way a normal product would, then reports whether that dependency actually arrived.

| Category | Curated demos | Community probes | Examples |
|---|---:|---:|---|
| Fonts & icons | 5 | 1 | Google Fonts, Material Symbols, Typekit, fonts.gstatic.com, Font Awesome, rsms Inter |
| Auth & identity | 5 | 2 | reCAPTCHA, Auth0, Google Sign-In, Apple Sign-In, Okta, Turnstile, hCaptcha |
| Analytics & tags | 4 | 3 | GTM, GA4, Sentry, PostHog, Segment, Mixpanel, Microsoft Clarity |
| Maps, media, embeds | 4 | 2 | YouTube, Google Maps, Vimeo, Mapbox GL JS, Wistia, OpenStreetMap |
| Payments & checkout | 3 | 1 | Stripe.js, PayPal JS SDK, Paddle.js v2, Lemon Squeezy |
| Public JS & asset CDNs | 3 | 1 | jsDelivr, unpkg, cdnjs, esm.sh |
| Support, forms & scheduling | 3 | 2 | Intercom, HubSpot Forms, Calendly, Zendesk, Crisp |
| AI, LLM & model gateways | 1 | 4 | Hugging Face Hub, OpenAI, Anthropic, Gemini, OpenRouter |
| Consent, privacy & experimentation | 2 | 1 | OneTrust, Cookiebot, Optimizely |
| Realtime, push & client BaaS | 1 | 2 | Pusher Channels, Ably, OneSignal |

Total: **31 curated demos + 19 community network probes = 50 targets**.

The [Beijing view](stack/beijing-view.html) replays the latest mainland snapshot — same evidence for
every visitor, regardless of location or VPN.

## How evidence is collected

```text
GitHub (this repo)  --push-->  self-hosted runner on launchready.cn (mainland China)
                                  |
                                  +-- probe/china-dependency-probe.sh  (curl + dig)
                                  +-- Playwright  (Chromium, network capture + screenshots)
                                  |
                                  +-- writes results/<date>/ and results/latest.json
                                  +-- commits evidence back to GitHub
                                  +-- syncs results/ to the Alibaba OSS bucket (CDN origin)

main branch  --push-->  publish workflow  --ossutil-->  OSS bucket  --CDN-->  visitors
```

1. **Network probe** (`curl` + `dig`) — domain reachability and latency.
2. **Browser checks** (Playwright) — what a real user sees: failed requests, blank players, spinners
   that never resolve — with screenshots.

Every verdict is stamped with test date, cloud region, and host. Results change with carrier, region,
and time; treat each run as a single-node snapshot, not a legal or compliance conclusion.

The [`evidence` workflow](.github/workflows/evidence.yml) runs **weekly** (Mondays 06:00 Asia/Shanghai)
on a mainland self-hosted runner and refreshes:

- `results/latest.json` — 31 curated demos + 19 community probes (50 targets) + Playwright screenshots
- `results/netlify-latest.json` — when Netlify site variables are configured
- `results/vercel-latest.json` — when Vercel site variables are configured
- `results/firebase-latest.json` — when Firebase is configured on the host (see [`deploy/env.example`](deploy/env.example))

You can also trigger a run manually from GitHub Actions → **evidence** → **Run workflow**.

## Quick start (local)

Outside China most demos succeed — that is the point of comparison with the mainland runs.

```bash
git clone https://github.com/chinaready/launchready-stackbreak-lab.git
cd launchready-stackbreak-lab

npm install
npm run serve
# http://localhost:8080/
npx playwright install --with-deps chromium
npm test

./probe/china-dependency-probe.sh   # verdicts only meaningful from China
```

Copy [`.env.example`](.env.example) to `.env` for optional vendor test keys. Every value is optional
for a local build.

## Repository layout

```text
stack/         one HTML page per curated dependency + hub + Beijing view
demos/         legacy redirect stubs to /stack/
probe/         targets.json + targets-community.json + china-dependency-probe.sh
firebase-demo/ Firebase stack probe kit
netlify-demo/  Netlify stack probe kit
vercel-demo/   Vercel stack probe kit
tests/         Playwright specs
results/       published evidence (latest.json + dated snapshots)
public/        /results/ viewer + shared assets
deploy/        runner setup + OSS/CDN cutover checklist (maintainers)
```

## Whole-stack deep dives

Two kits deploy and probe an entire managed backend from the same mainland node:

- [`firebase-demo/`](firebase-demo/) — Auth, Firestore, Storage, Functions, FCM, Remote Config.
  Results: `/results/firebase.html`.
- [`netlify-demo/`](netlify-demo/) — Hosting/CDN, Image CDN, Functions, Edge Functions, Forms,
  Identity, Blobs. Results: `/results/netlify.html`.
- [`vercel-demo/`](vercel-demo/) — Hosting/CDN, Functions, Edge Middleware, Cron, Blob, KV.
  Results: `/results/vercel.html`.

## Contributing

**Open an issue first** to propose a dependency; maintainers confirm scope before you open a PR.
Community-tier targets (URL probe only, no code required) are the fast path — see
[`CONTRIBUTING.md`](CONTRIBUTING.md).

## Community

- [Code of Conduct](CODE_OF_CONDUCT.md)
- [Security policy](SECURITY.md) — report vulnerabilities privately

## License

Copyright 2026 Chinaready. Licensed under the [Apache License, Version 2.0](LICENSE). See [NOTICE](NOTICE)
for attribution. Demos load third-party services for diagnostic purposes only; all trademarks belong to
their respective owners.
