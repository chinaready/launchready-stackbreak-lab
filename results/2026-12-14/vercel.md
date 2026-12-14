# Vercel mainland China probe — 2026-12-14

- Generated: 2026-12-14T09:55:19Z
- Environment: Alibaba Cloud / cn-beijing-h / launchready.cn
- Site: https://project-silk-eta-17.vercel.app
- Blob region: unknown
- Redis region: unknown

| Product | Path | Probe | HTTP | Total (s) | Verdict |
|---|---|---|---|---|---|
| Hosting / CDN | frontend | Static hosting (CDN) | 000 | 10.002354 | Blocked |
| Redirects & rewrites | frontend | Redirect rule (301) | 000 | 10.001859 | Blocked |
| Redirects & rewrites | frontend | Rewrite to function (200) | 000 | 10.002483 | Blocked |
| Functions | frontend | Function helloProbe | 000 | 10.002190 | Blocked |
| Blob | frontend | Function + Blob stamp | 000 | 10.002809 | Blocked |
| KV | frontend | Function + KV ping | 000 | 10.002593 | Blocked |
| Edge Middleware | frontend | Edge Middleware banner | 000 | 10.002303 | Blocked |
| Cron Jobs | frontend | Cron endpoint | 000 | 0.044640 | Blocked |
| Headers | frontend | Custom response header | 000 | 0 | Blocked |
| Vercel API | backend | API current user | neterr | 10.53746 | Blocked |
| KV | backend | KV REST get | neterr | 0.284572 | Blocked |
| Blob | backend | Blob REST list | 200 | 1.369912 | Degraded |
| Functions | backend | Server -> Function invoke | neterr | 1.087863 | Blocked |
| Dashboard | transport | Marketing site | 200 | 0.754595 | Reachable |
| Vercel API | transport | REST API | 000 | 10.001433 | Blocked |
| Analytics | transport | Analytics infra | 302 | 0.877625 | Reachable |
| DNS | transport | DNS vercel.app | dns | 0.036535 | Reachable |
| Hosting / CDN | transport | Deployed site edge | 000 | 0.008521 | Blocked |
| DNS | transport | DNS site host | dns | 0.017691 | Reachable |
