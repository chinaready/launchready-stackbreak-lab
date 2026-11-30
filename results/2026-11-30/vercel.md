# Vercel mainland China probe — 2026-11-30

- Generated: 2026-11-30T03:14:25Z
- Environment: Alibaba Cloud / cn-beijing-h / launchready.cn
- Site: https://project-silk-eta-17.vercel.app
- Blob region: unknown
- Redis region: unknown

| Product | Path | Probe | HTTP | Total (s) | Verdict |
|---|---|---|---|---|---|
| Hosting / CDN | frontend | Static hosting (CDN) | 000 | 10.002288 | Blocked |
| Redirects & rewrites | frontend | Redirect rule (301) | 000 | 10.002101 | Blocked |
| Redirects & rewrites | frontend | Rewrite to function (200) | 000 | 10.001836 | Blocked |
| Functions | frontend | Function helloProbe | 000 | 10.002230 | Blocked |
| Blob | frontend | Function + Blob stamp | 000 | 10.002471 | Blocked |
| KV | frontend | Function + KV ping | 000 | 10.002062 | Blocked |
| Edge Middleware | frontend | Edge Middleware banner | 000 | 10.001561 | Blocked |
| Cron Jobs | frontend | Cron endpoint | 000 | 10.002176 | Blocked |
| Headers | frontend | Custom response header | 000 | 0 | Blocked |
| Vercel API | backend | API current user | neterr | 10.53918 | Blocked |
| KV | backend | KV REST get | neterr | 0.120986 | Blocked |
| Blob | backend | Blob REST list | 200 | 1.612409 | Degraded |
| Functions | backend | Server -> Function invoke | neterr | 0.291457 | Blocked |
| Dashboard | transport | Marketing site | 200 | 0.634935 | Reachable |
| Vercel API | transport | REST API | 000 | 10.002290 | Blocked |
| Analytics | transport | Analytics infra | 302 | 0.898199 | Reachable |
| DNS | transport | DNS vercel.app | dns | 0.041426 | Reachable |
| Hosting / CDN | transport | Deployed site edge | 000 | 10.001491 | Blocked |
| DNS | transport | DNS site host | dns | 0.020032 | Reachable |
