# Netlify mainland China probe — 2026-11-30

- Generated: 2026-11-30T03:13:52Z
- Environment: Alibaba Cloud / cn-beijing-h / launchready.cn
- Site: https://steady-marshmallow-cb991f.netlify.app

| Product | Path | Probe | HTTP | Total (s) | Verdict |
|---|---|---|---|---|---|
| Hosting / CDN | frontend | Static hosting (CDN) | 200 | 0.917071 | Reachable |
| Image CDN | frontend | Image CDN transform | 200 | 1.109615 | Degraded |
| Redirects & rewrites | frontend | Redirect rule (301) | 301 | 0.575272 | Reachable |
| Redirects & rewrites | frontend | Rewrite to function (200) | 200 | 1.544570 | Degraded |
| Functions | frontend | Function helloProbe | 200 | 0.506513 | Reachable |
| Blobs | frontend | Function + Blobs stamp | 200 | 1.558491 | Degraded |
| Edge Functions | frontend | Edge Function banner | 200 | 1.541359 | Degraded |
| Background Functions | frontend | Background Function | 202 | 0.491917 | Reachable |
| Scheduled Functions | frontend | Scheduled Function | 403 | 0.464865 | Reachable |
| Forms | frontend | Form submission | 200 | 0.606612 | Reachable |
| Identity | frontend | Identity settings | 200 | 0.807111 | Reachable |
| Netlify API | backend | API current user | 401 | 1.269193 | Degraded |
| Functions | backend | Server -> Function invoke | 200 | 1.056393 | Degraded |
| Dashboard | transport | Dashboard (app) | 200 | 0.358589 | Reachable |
| Netlify API | transport | REST API | 401 | 1.080181 | Degraded |
| Hosting / CDN | transport | Marketing / CDN | 200 | 0.701505 | Reachable |
| Identity | transport | Identity widget CDN | 200 | 0.779818 | Reachable |
| DNS | transport | DNS netlify.app | dns | 0.061230 | Reachable |
| Hosting / CDN | transport | Deployed site edge | 200 | 0.306317 | Reachable |
| DNS | transport | DNS site host | dns | 0.018308 | Reachable |
