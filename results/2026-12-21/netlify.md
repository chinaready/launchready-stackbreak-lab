# Netlify mainland China probe — 2026-12-21

- Generated: 2026-12-21T00:59:20Z
- Environment: Alibaba Cloud / cn-beijing-h / launchready.cn
- Site: https://steady-marshmallow-cb991f.netlify.app

| Product | Path | Probe | HTTP | Total (s) | Verdict |
|---|---|---|---|---|---|
| Hosting / CDN | frontend | Static hosting (CDN) | 200 | 1.016348 | Degraded |
| Image CDN | frontend | Image CDN transform | 200 | 1.138413 | Degraded |
| Redirects & rewrites | frontend | Redirect rule (301) | 301 | 0.613601 | Reachable |
| Redirects & rewrites | frontend | Rewrite to function (200) | 200 | 1.459748 | Degraded |
| Functions | frontend | Function helloProbe | 200 | 0.951336 | Reachable |
| Blobs | frontend | Function + Blobs stamp | 200 | 1.716971 | Degraded |
| Edge Functions | frontend | Edge Function banner | 200 | 1.750464 | Degraded |
| Background Functions | frontend | Background Function | 202 | 0.877152 | Reachable |
| Scheduled Functions | frontend | Scheduled Function | 403 | 0.848219 | Reachable |
| Forms | frontend | Form submission | 200 | 0.737035 | Reachable |
| Identity | frontend | Identity settings | 200 | 0.683189 | Reachable |
| Netlify API | backend | API current user | 401 | 0.989656 | Reachable |
| Functions | backend | Server -> Function invoke | 200 | 0.905356 | Reachable |
| Dashboard | transport | Dashboard (app) | 200 | 0.399171 | Reachable |
| Netlify API | transport | REST API | 401 | 0.805989 | Reachable |
| Hosting / CDN | transport | Marketing / CDN | 200 | 0.677894 | Reachable |
| Identity | transport | Identity widget CDN | 200 | 1.037764 | Degraded |
| DNS | transport | DNS netlify.app | dns | 0.061353 | Reachable |
| Hosting / CDN | transport | Deployed site edge | 200 | 0.537153 | Reachable |
| DNS | transport | DNS site host | dns | 0.018398 | Reachable |
