# Netlify page-resource latency — 2026-11-30

- Generated: 2026-11-30T03:14:08Z
- Environment: Alibaba Cloud / cn-beijing-h / launchready.cn
- Site: https://steady-marshmallow-cb991f.netlify.app
- Edge serverRegion: aws-ap-southeast-1

| Resource | Type | HTTP | Bytes | TTFB (s) | Total (s) | Mbps | Verdict |
|---|---|---|---|---|---|---|---|
| HTML document | endpoint | 200 | 16091 | 0.448262 | 0.520823 | 0.247 | Reachable |
| Edge region (/__where) | endpoint | 200 | 384 | 0.408193 | 0.408286 | 0.008 | Reachable |
| Function (hello) | endpoint | 200 | 97 | 0.734781 | 0.738202 | 0.001 | Reachable |
| Edge Function (banner) | endpoint | 200 | 129 | 0.243591 | 0.243749 | 0.004 | Reachable |
| Identity widget JS | endpoint | 200 | 240416 | 0.240871 | 0.670729 | 2.868 | Reachable |
| Image CDN w=400 | image-cdn | 200 | 274021 | 0.704251 | 1.227351 | 1.786 | Degraded |
| Image CDN w=800 | image-cdn | 200 | 749717 | 0.918315 | 1.786646 | 3.357 | Degraded |
| Image CDN w=1600 webp | image-cdn | 200 | 48636 | 1.054846 | 1.203174 | 0.323 | Degraded |
| Image CDN w=2400 avif | image-cdn | 200 | 77225 | 1.374873 | 1.593580 | 0.388 | Degraded |
| Raw asset ~1 MB | raw | 200 | 999063 | 0.738763 | 1.294975 | 6.172 | Degraded |
| Raw asset ~3 MB | raw | 200 | 3073303 | 0.548336 | 1.272512 | 19.321 | Degraded |
| Raw asset ~6 MB | raw | 200 | 6000130 | 0.556629 | 1.254723 | 38.256 | Degraded |
| Raw source 2400 | raw | 200 | 2663877 | 0.643943 | 1.235031 | 17.255 | Degraded |
