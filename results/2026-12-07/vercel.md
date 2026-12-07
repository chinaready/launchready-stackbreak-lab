# Vercel mainland China probe — 2026-12-07

- Generated: 2026-12-07T03:07:01Z
- Environment: Alibaba Cloud / cn-beijing-h / launchready.cn
- Site: https://project-silk-eta-17.vercel.app
- Blob region: unknown
- Redis region: unknown

| Product | Path | Probe | HTTP | Total (s) | Verdict |
|---|---|---|---|---|---|
| Hosting / CDN | frontend | Static hosting (CDN) | 000 | 10.001821 | Blocked |
| Redirects & rewrites | frontend | Redirect rule (301) | 000 | 10.002035 | Blocked |
| Redirects & rewrites | frontend | Rewrite to function (200) | 000 | 10.002395 | Blocked |
| Functions | frontend | Function helloProbe | 000 | 10.002393 | Blocked |
| Blob | frontend | Function + Blob stamp | 000 | 10.002361 | Blocked |
| KV | frontend | Function + KV ping | 000 | 10.002155 | Blocked |
| Edge Middleware | frontend | Edge Middleware banner | 000 | 10.001923 | Blocked |
| Cron Jobs | frontend | Cron endpoint | 000 | 10.001595 | Blocked |
| Headers | frontend | Custom response header | 000 | 0 | Blocked |
| Vercel API | backend | API current user | 200 | 0.603339 | Reachable |
| KV | backend | KV REST get | neterr | 0.136836 | Blocked |
| Blob | backend | Blob REST list | 200 | 1.205612 | Degraded |
| Functions | backend | Server -> Function invoke | neterr | 0.282131 | Blocked |
| Dashboard | transport | Marketing site | 200 | 0.584297 | Reachable |
| Vercel API | transport | REST API | 308 | 0.294645 | Reachable |
| Analytics | transport | Analytics infra | 302 | 0.790362 | Reachable |
| DNS | transport | DNS vercel.app | dns | 0.044404 | Reachable |
| Hosting / CDN | transport | Deployed site edge | 000 | 10.001909 | Blocked |
| DNS | transport | DNS site host | dns | 0.042953 | Reachable |
