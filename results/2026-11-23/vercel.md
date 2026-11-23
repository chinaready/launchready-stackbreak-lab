# Vercel mainland China probe — 2026-11-23

- Generated: 2026-11-23T02:24:58Z
- Environment: Alibaba Cloud / cn-beijing-h / launchready.cn
- Site: https://project-silk-eta-17.vercel.app
- Blob region: unknown
- Redis region: unknown

| Product | Path | Probe | HTTP | Total (s) | Verdict |
|---|---|---|---|---|---|
| Hosting / CDN | frontend | Static hosting (CDN) | 000 | 0.851475 | Blocked |
| Redirects & rewrites | frontend | Redirect rule (301) | 000 | 0.037123 | Blocked |
| Redirects & rewrites | frontend | Rewrite to function (200) | 000 | 0.046041 | Blocked |
| Functions | frontend | Function helloProbe | 000 | 0.008300 | Blocked |
| Blob | frontend | Function + Blob stamp | 000 | 0.012141 | Blocked |
| KV | frontend | Function + KV ping | 000 | 0.014818 | Blocked |
| Edge Middleware | frontend | Edge Middleware banner | 000 | 0.027847 | Blocked |
| Cron Jobs | frontend | Cron endpoint | 000 | 0.026999 | Blocked |
| Headers | frontend | Custom response header | 000 | 0 | Blocked |
| Vercel API | backend | API current user | neterr | 10.53836 | Blocked |
| KV | backend | KV REST get | neterr | 0.288063 | Blocked |
| Blob | backend | Blob REST list | 200 | 1.491909 | Degraded |
| Functions | backend | Server -> Function invoke | neterr | 0.280457 | Blocked |
| Dashboard | transport | Marketing site | 200 | 0.741767 | Reachable |
| Vercel API | transport | REST API | 000 | 10.002696 | Blocked |
| Analytics | transport | Analytics infra | 302 | 1.024590 | Degraded |
| DNS | transport | DNS vercel.app | dns | 0.036043 | Reachable |
| Hosting / CDN | transport | Deployed site edge | 000 | 10.001754 | Blocked |
| DNS | transport | DNS site host | dns | 0.018522 | Reachable |
