# Netlify mainland China probe — 2026-11-23

- Generated: 2026-11-23T02:24:20Z
- Environment: Alibaba Cloud / cn-beijing-h / launchready.cn
- Site: https://steady-marshmallow-cb991f.netlify.app

| Product | Path | Probe | HTTP | Total (s) | Verdict |
|---|---|---|---|---|---|
| Hosting / CDN | frontend | Static hosting (CDN) | 200 | 0.982404 | Reachable |
| Image CDN | frontend | Image CDN transform | 200 | 1.100228 | Degraded |
| Redirects & rewrites | frontend | Redirect rule (301) | 301 | 0.503551 | Reachable |
| Redirects & rewrites | frontend | Rewrite to function (200) | 200 | 1.460177 | Degraded |
| Functions | frontend | Function helloProbe | 200 | 1.020997 | Degraded |
| Blobs | frontend | Function + Blobs stamp | 200 | 1.690328 | Degraded |
| Edge Functions | frontend | Edge Function banner | 200 | 1.721804 | Degraded |
| Background Functions | frontend | Background Function | 202 | 0.880324 | Reachable |
| Scheduled Functions | frontend | Scheduled Function | 403 | 0.854260 | Reachable |
| Forms | frontend | Form submission | 200 | 0.711462 | Reachable |
| Identity | frontend | Identity settings | 200 | 0.835881 | Reachable |
| Netlify API | backend | API current user | 401 | 2.839627 | Degraded |
| Functions | backend | Server -> Function invoke | 200 | 0.529016 | Reachable |
| Dashboard | transport | Dashboard (app) | 200 | 0.375809 | Reachable |
| Netlify API | transport | REST API | 401 | 0.935036 | Reachable |
| Hosting / CDN | transport | Marketing / CDN | 200 | 0.749480 | Reachable |
| Identity | transport | Identity widget CDN | 200 | 1.212589 | Degraded |
| DNS | transport | DNS netlify.app | dns | 0.868743 | Reachable |
| Hosting / CDN | transport | Deployed site edge | 200 | 0.574202 | Reachable |
| DNS | transport | DNS site host | dns | 0.020514 | Reachable |
