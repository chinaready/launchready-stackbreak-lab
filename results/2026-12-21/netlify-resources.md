# Netlify page-resource latency — 2026-12-21

- Generated: 2026-12-21T00:59:38Z
- Environment: Alibaba Cloud / cn-beijing-h / launchready.cn
- Site: https://steady-marshmallow-cb991f.netlify.app
- Edge serverRegion: aws-ap-southeast-1

| Resource | Type | HTTP | Bytes | TTFB (s) | Total (s) | Mbps | Verdict |
|---|---|---|---|---|---|---|---|
| HTML document | endpoint | 200 | 16091 | 0.447653 | 0.521981 | 0.247 | Reachable |
| Edge region (/__where) | endpoint | 200 | 384 | 0.243249 | 0.243336 | 0.013 | Reachable |
| Function (hello) | endpoint | 200 | 97 | 0.489198 | 0.500791 | 0.002 | Reachable |
| Edge Function (banner) | endpoint | 200 | 129 | 0.411266 | 0.411340 | 0.003 | Reachable |
| Identity widget JS | endpoint | 200 | 240416 | 0.457623 | 0.918954 | 2.093 | Reachable |
| Image CDN w=400 | image-cdn | 200 | 273829 | 0.759630 | 1.151044 | 1.903 | Degraded |
| Image CDN w=800 | image-cdn | 200 | 749717 | 0.733776 | 1.994100 | 3.008 | Degraded |
| Image CDN w=1600 webp | image-cdn | 200 | 48636 | 0.992512 | 1.154250 | 0.337 | Degraded |
| Image CDN w=2400 avif | image-cdn | 200 | 77225 | 1.041498 | 1.264276 | 0.489 | Degraded |
| Raw asset ~1 MB | raw | 200 | 999063 | 0.618698 | 1.146017 | 6.974 | Degraded |
| Raw asset ~3 MB | raw | 200 | 3073303 | 0.544120 | 1.199572 | 20.496 | Degraded |
| Raw asset ~6 MB | raw | 200 | 6000130 | 0.690426 | 1.745296 | 27.503 | Degraded |
| Raw source 2400 | raw | 200 | 2663877 | 0.483146 | 1.237883 | 17.216 | Degraded |
