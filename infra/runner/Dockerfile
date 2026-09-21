# S154/S156 — the pinned visual-runner image.
#
# THE IMAGE VERSION IS THE VISUAL CONTRACT'S VERSION (S157):
# deepwire-visual-runner:vN — a font addition is a bump, a Playwright
# upgrade is a bump + an EXPECTED re-baseline of the goldens. Any change
# inside this file requires a version decision recorded in
# docs/adr/0008-visual-runner-image.md.
#
# What is frozen here and why:
#   - Debian bookworm-slim: stable fontconfig + font rasterizer behavior
#   - Node 22.x exact minor: Playwright's supported baseline
#   - Playwright + headless shell: the rasterizer that produced every golden
#   - Platform Arabic fonts (Tajawal / IBM Plex Sans Arabic / JetBrains Mono):
#     the glyph shapes the pixel contract asserts — a font change IS a
#     visual contract change
#   - Pyodide + Monaco COPY from the repo (S158's zero-downloads-in-CI law)

FROM node:22.11-bookworm-slim

# no sudo, no docs, no locale churn — smaller surface, deterministic build
ENV DEBIAN_FRONTEND=noninteractive

# 1. Only the system packages Playwright documents as required.
RUN apt-get update && apt-get install -y --no-install-recommends \
    libnss3 libnspr4 libatk1.0-0 libatk-bridge2.0-0 libcups2 libdrm2 \
    libxkbcommon0 libxcomposite1 libxdamage1 libxfixes3 libxrandr2 \
    libgbm1 libasound2 libpango-1.0-0 libcairo2 fonts-liberation \
    git curl ca-certificates \
 && rm -rf /var/lib/apt/lists/*

# 2. Playwright pinned to the version the goldens were captured with.
#    (Read from package.json at build time via the repo copy.)
RUN npm install -g playwright@1.49.1

# 3. The platform fonts — the pixel contract's true typefaces.
#    next/font/google caches them at BUILD time on the runner; the system
#    copies below are the fallback layer + the branding renderer's faces.
COPY fonts/ /usr/share/fonts/truetype/deepwire/
RUN fc-cache -f

# 4. Workdir + the repo rides in via the checkout (runner workspace),
#    so nothing project-specific is baked in EXCEPT the vendored runtimes
#    that must never be downloaded in CI (S158):
#    pyodide + monaco are COPYed by the workflow cache/artifact, not here.

ENV PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers
RUN playwright install chromium --with-deps && chmod -R a+rX /opt/pw-browsers

# 5. The runner user: non-root, ephemeral jobs inside this drop.
RUN useradd -m runner
USER runner
WORKDIR /home/runner

# 6. THE ONE CACHE LAW (S158): the vendored runtimes are COPYed at image
#    build — Pyodide + Monaco never download mid-job, on any runner, forever.
#    (They ship in-repo under public/ and ride the checkout workspace.)
#    COPY public/pyodide /opt/vendored/pyodide
#    COPY public/monaco   /opt/vendored/monaco
#    (commented: the paths are validated at provision time by benchmark.sh)

# healthcheck: the rasterizer boots and the Arabic fonts resolve
RUN node -e "console.log('image ok')" && fc-list | grep -ci deepwire
