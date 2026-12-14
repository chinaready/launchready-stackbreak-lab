# Netlify page-resource latency — 2026-12-14

- Generated: 2026-12-14T09:55:02Z
- Environment: Alibaba Cloud / cn-beijing-h / launchready.cn
- Site: https://steady-marshmallow-cb991f.netlify.app
- Edge serverRegion: aws-ap-southeast-1

| Resource | Type | HTTP | Bytes | TTFB (s) | Total (s) | Mbps | Verdict |
|---|---|---|---|---|---|---|---|
| HTML document | endpoint | 200 | 16091 | 0.622713 | 0.697754 | 0.184 | Reachable |
| Edge region (/__where) | endpoint | 200 | 384 | 0.236751 | 0.236844 | 0.013 | Reachable |
| Function (hello) | endpoint | 200 | 97 | 0.497395 | 0.502697 | 0.002 | Reachable |
| Edge Function (banner) | endpoint | 200 | 129 | 0.250336 | 0.250508 | 0.004 | Reachable |
| Identity widget JS | endpoint | 200 | 240416 | 0.224389 | 0.578369 | 3.325 | Reachable |
| Image CDN w=400 | image-cdn | 200 | 274021 | 1.104947 | 1.494141 | 1.467 | Degraded |
| Image CDN w=800 | image-cdn | 200 | 749717 | 0.964914 | 1.636960 | 3.664 | Degraded |
| Image CDN w=1600 webp | image-cdn | 200 | 48636 | 0.716644 | 0.869141 | 0.448 | Reachable |
| Image CDN w=2400 avif | image-cdn | 200 | 77225 | 1.170546 | 1.420158 | 0.435 | Degraded |
| Raw asset ~1 MB | raw | 200 | 999063 | 0.599514 | 1.363455 | 5.862 | Degraded |
| Raw asset ~3 MB | raw | 200 | 3073303 | 0.579334 | 1.314209 | 18.708 | Degraded |
| Raw asset ~6 MB | raw | 200 | 6000130 | 0.721143 | 1.666823 | 28.798 | Degraded |
| Raw source 2400 | raw | 200 | 2663877 | 0.498326 | 1.185939 | 17.970 | Degraded |
