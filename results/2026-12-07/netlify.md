# Netlify mainland China probe — 2026-12-07

- Generated: 2026-12-07T03:06:19Z
- Environment: Alibaba Cloud / cn-beijing-h / launchready.cn
- Site: https://steady-marshmallow-cb991f.netlify.app

| Product | Path | Probe | HTTP | Total (s) | Verdict |
|---|---|---|---|---|---|
| Hosting / CDN | frontend | Static hosting (CDN) | 200 | 1.104273 | Degraded |
| Image CDN | frontend | Image CDN transform | 200 | 0.959557 | Reachable |
| Redirects & rewrites | frontend | Redirect rule (301) | 301 | 0.702091 | Reachable |
| Redirects & rewrites | frontend | Rewrite to function (200) | 200 | 1.484992 | Degraded |
| Functions | frontend | Function helloProbe | 200 | 1.579458 | Degraded |
| Blobs | frontend | Function + Blobs stamp | 200 | 1.606287 | Degraded |
| Edge Functions | frontend | Edge Function banner | 200 | 1.673934 | Degraded |
| Background Functions | frontend | Background Function | 202 | 0.875938 | Reachable |
| Scheduled Functions | frontend | Scheduled Function | 403 | 0.885640 | Reachable |
| Forms | frontend | Form submission | 200 | 0.737421 | Reachable |
| Identity | frontend | Identity settings | 200 | 0.446534 | Reachable |
| Netlify API | backend | API current user | 401 | 0.990172 | Reachable |
| Functions | backend | Server -> Function invoke | 200 | 0.891842 | Reachable |
| Dashboard | transport | Dashboard (app) | 200 | 1.383342 | Degraded |
| Netlify API | transport | REST API | 401 | 0.776371 | Reachable |
| Hosting / CDN | transport | Marketing / CDN | 200 | 0.724324 | Reachable |
| Identity | transport | Identity widget CDN | 200 | 0.817984 | Reachable |
| DNS | transport | DNS netlify.app | dns | 0.066639 | Reachable |
| Hosting / CDN | transport | Deployed site edge | 200 | 0.690208 | Reachable |
| DNS | transport | DNS site host | dns | 0.018492 | Reachable |
