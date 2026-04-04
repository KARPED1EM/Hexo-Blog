# Hexo-Blog (leever.cn)

## About this Repository

This repository contains **only the generated static files** of my Hexo blog.

The actual Hexo source code is maintained in a **separate private repository**.
All CI and build processes are handled there via GitHub Actions, which generate the site and push the resulting static files to this repository.

This repository does **not** contain the Hexo source code.
It exists purely as a **CI output repository and deployment source**.

## Deployment

This repository is deployed using **two edge-based static hosting platforms**:

* **Tencent EdgeOne Pages**
  [https://edgeone.cloud.tencent.com/](https://edgeone.cloud.tencent.com/)
* **Cloudflare Pages**
  [https://pages.cloudflare.com/](https://pages.cloudflare.com/)

Both platforms **pull and deploy directly from this repository**.

### Traffic Routing

DNS routing is configured based on the visitor’s geographic location:

* **Mainland China** → Tencent EdgeOne Pages
* **Outside Mainland China** → Cloudflare Pages

This setup is intended to optimize **access latency and availability** for different regions.

## About Open Source

Only the **built static pages and assets** are public.

The Hexo source repository is **not open-sourced**, as it contains:

* Pre-encrypted article content
* Unpublished drafts
* Personal configurations and scripts

This repository should be treated as a **deployment artifact repository**, not a complete Hexo project.

If you want to build a similar Hexo-based blog, the following resources may be helpful:

* The [Butterfly theme](https://butterfly.js.org/) (recommended to use the latest version)
* [Akilarの糖果屋](https://akilar.top/) for detailed Butterfly customization tutorials

If you have any questions, feel free to open an Issue.
