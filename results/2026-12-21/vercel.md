# Vercel mainland China probe — 2026-12-21

- Generated: 2026-12-21T00:59:55Z
- Environment: Alibaba Cloud / cn-beijing-h / launchready.cn
- Site: https://project-silk-eta-17.vercel.app
- Blob region: unknown
- Redis region: unknown

| Product | Path | Probe | HTTP | Total (s) | Verdict |
|---|---|---|---|---|---|
| Hosting / CDN | frontend | Static hosting (CDN) | 000 | 10.002778 | Blocked |
| Redirects & rewrites | frontend | Redirect rule (301) | 000 | 10.002535 | Blocked |
| Redirects & rewrites | frontend | Rewrite to function (200) | 000 | 10.002207 | Blocked |
| Functions | frontend | Function helloProbe | 000 | 10.002337 | Blocked |
| Blob | frontend | Function + Blob stamp | 000 | 10.002498 | Blocked |
| KV | frontend | Function + KV ping | 000 | 10.002403 | Blocked |
| Edge Middleware | frontend | Edge Middleware banner | 000 | 10.002418 | Blocked |
| Cron Jobs | frontend | Cron endpoint | 000 | 10.001866 | Blocked |
| Headers | frontend | Custom response header | 000 | 0 | Blocked |
| Vercel API | backend | API current user | neterr | 10.55014 | Blocked |
| KV | backend | KV REST get | neterr | 0.137189 | Blocked |
| Blob | backend | Blob REST list | 200 | 1.519731 | Degraded |
| Functions | backend | Server -> Function invoke | neterr | 0.282691 | Blocked |
| Dashboard | transport | Marketing site | 200 | 0.701288 | Reachable |
| Vercel API | transport | REST API | 000 | 10.002329 | Blocked |
| Analytics | transport | Analytics infra | 302 | 0.882967 | Reachable |
| DNS | transport | DNS vercel.app | dns | 0.033159 | Reachable |
| Hosting / CDN | transport | Deployed site edge | 000 | 10.002215 | Blocked |
| DNS | transport | DNS site host | dns | 0.018443 | Reachable |
