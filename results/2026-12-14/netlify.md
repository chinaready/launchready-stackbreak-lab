# Netlify mainland China probe — 2026-12-14

- Generated: 2026-12-14T09:54:45Z
- Environment: Alibaba Cloud / cn-beijing-h / launchready.cn
- Site: https://steady-marshmallow-cb991f.netlify.app

| Product | Path | Probe | HTTP | Total (s) | Verdict |
|---|---|---|---|---|---|
| Hosting / CDN | frontend | Static hosting (CDN) | 200 | 0.933049 | Reachable |
| Image CDN | frontend | Image CDN transform | 200 | 1.059001 | Degraded |
| Redirects & rewrites | frontend | Redirect rule (301) | 301 | 0.619814 | Reachable |
| Redirects & rewrites | frontend | Rewrite to function (200) | 200 | 1.572184 | Degraded |
| Functions | frontend | Function helloProbe | 200 | 0.872293 | Reachable |
| Blobs | frontend | Function + Blobs stamp | 200 | 1.614210 | Degraded |
| Edge Functions | frontend | Edge Function banner | 200 | 1.620133 | Degraded |
| Background Functions | frontend | Background Function | 202 | 0.848973 | Reachable |
| Scheduled Functions | frontend | Scheduled Function | 403 | 0.846823 | Reachable |
| Forms | frontend | Form submission | 200 | 0.774757 | Reachable |
| Identity | frontend | Identity settings | 200 | 0.801235 | Reachable |
| Netlify API | backend | API current user | 401 | 1.352739 | Degraded |
| Functions | backend | Server -> Function invoke | 200 | 0.851509 | Reachable |
| Dashboard | transport | Dashboard (app) | 200 | 0.364976 | Reachable |
| Netlify API | transport | REST API | 401 | 0.815246 | Reachable |
| Hosting / CDN | transport | Marketing / CDN | 200 | 0.808430 | Reachable |
| Identity | transport | Identity widget CDN | 200 | 0.828565 | Reachable |
| DNS | transport | DNS netlify.app | dns | 0.062879 | Reachable |
| Hosting / CDN | transport | Deployed site edge | 200 | 0.674618 | Reachable |
| DNS | transport | DNS site host | dns | 0.018332 | Reachable |
