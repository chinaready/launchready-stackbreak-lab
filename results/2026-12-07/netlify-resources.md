# Netlify page-resource latency — 2026-12-07

- Generated: 2026-12-07T03:06:38Z
- Environment: Alibaba Cloud / cn-beijing-h / launchready.cn
- Site: https://steady-marshmallow-cb991f.netlify.app
- Edge serverRegion: aws-ap-southeast-1

| Resource | Type | HTTP | Bytes | TTFB (s) | Total (s) | Mbps | Verdict |
|---|---|---|---|---|---|---|---|
| HTML document | endpoint | 200 | 16091 | 0.579622 | 0.652338 | 0.197 | Reachable |
| Edge region (/__where) | endpoint | 200 | 384 | 0.275517 | 0.275552 | 0.011 | Reachable |
| Function (hello) | endpoint | 200 | 97 | 0.863407 | 0.865669 | 0.001 | Reachable |
| Edge Function (banner) | endpoint | 200 | 129 | 0.437316 | 0.437399 | 0.002 | Reachable |
| Identity widget JS | endpoint | 200 | 240416 | 0.456241 | 0.893539 | 2.152 | Reachable |
| Image CDN w=400 | image-cdn | 200 | 274021 | 0.730402 | 1.244436 | 1.762 | Degraded |
| Image CDN w=800 | image-cdn | 200 | 749717 | 1.035108 | 5.126832 | 1.170 | Blocked |
| Image CDN w=1600 webp | image-cdn | 200 | 48636 | 1.119582 | 1.281205 | 0.304 | Degraded |
| Image CDN w=2400 avif | image-cdn | 200 | 77225 | 1.436021 | 1.664468 | 0.371 | Degraded |
| Raw asset ~1 MB | raw | 200 | 999063 | 0.686599 | 1.657340 | 4.822 | Degraded |
| Raw asset ~3 MB | raw | 200 | 3073303 | 0.740655 | 1.658002 | 14.829 | Degraded |
| Raw asset ~6 MB | raw | 200 | 6000130 | 0.563502 | 1.541108 | 31.147 | Degraded |
| Raw source 2400 | raw | 200 | 2663877 | 0.646432 | 1.592523 | 13.382 | Degraded |
