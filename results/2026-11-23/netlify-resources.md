# Netlify page-resource latency — 2026-11-23

- Generated: 2026-11-23T02:24:40Z
- Environment: Alibaba Cloud / cn-beijing-h / launchready.cn
- Site: https://steady-marshmallow-cb991f.netlify.app
- Edge serverRegion: aws-ap-southeast-1

| Resource | Type | HTTP | Bytes | TTFB (s) | Total (s) | Mbps | Verdict |
|---|---|---|---|---|---|---|---|
| HTML document | endpoint | 200 | 16091 | 0.540547 | 0.629040 | 0.205 | Reachable |
| Edge region (/__where) | endpoint | 200 | 384 | 0.431403 | 0.431471 | 0.007 | Reachable |
| Function (hello) | endpoint | 200 | 97 | 0.878450 | 0.883889 | 0.001 | Reachable |
| Edge Function (banner) | endpoint | 200 | 129 | 0.411968 | 0.412058 | 0.003 | Reachable |
| Identity widget JS | endpoint | 200 | 240416 | 0.287327 | 0.655921 | 2.932 | Reachable |
| Image CDN w=400 | image-cdn | 200 | 273829 | 0.713083 | 1.235806 | 1.773 | Degraded |
| Image CDN w=800 | image-cdn | 200 | 749717 | 0.860917 | 1.384236 | 4.333 | Degraded |
| Image CDN w=1600 webp | image-cdn | 200 | 48636 | 0.726104 | 0.895983 | 0.434 | Reachable |
| Image CDN w=2400 avif | image-cdn | 200 | 77225 | 1.103386 | 1.361320 | 0.454 | Degraded |
| Raw asset ~1 MB | raw | 200 | 999063 | 0.656754 | 1.229426 | 6.501 | Degraded |
| Raw asset ~3 MB | raw | 200 | 3073303 | 0.713646 | 1.422297 | 17.286 | Degraded |
| Raw asset ~6 MB | raw | 200 | 6000130 | 0.840885 | 2.487431 | 19.297 | Degraded |
| Raw source 2400 | raw | 200 | 2663877 | 0.506002 | 1.198058 | 17.788 | Degraded |
