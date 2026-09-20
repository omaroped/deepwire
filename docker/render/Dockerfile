# docker/render/Dockerfile — the pinned renderer image (S101)
#
# STATUS (honest): AUTHORED, NOT BUILD-VERIFIED — this sandbox has no Docker
# daemon (PROGRESS.md S101 row). The constants it bakes in are the live ones
# from scripts/render-env.mjs, which capture/regress enforce via the
# render-pin.json fingerprint check. First human run on a Docker machine:
#   docker build -t deepwire-render -f docker/render/Dockerfile docker/render
#   docker run --rm -v "$PWD":/work -w /work deepwire-render \
#     node scripts/visual-capture.mjs --module=drones --only=dr-anatomy
# then `node scripts/render-pin.mjs` inside the container and commit the
# fingerprint — after that, every local/container run cross-checks itself.
#
# Why an official Playwright image: pins the OS image + browser build + the
# exact dependency set Playwright needs, in one tag. Upgrading = a new tag +
# a new render-pin.json + a reviewed re-baseline PR — never silent.

FROM mcr.microsoft.com/playwright:v1.56.1-jammy

# App fonts are SELF-HOSTED via next/font (fetched at build time, shipped in
# the bundle) — the renderer never measures system fonts. No font COPY and no
# fc-cache are needed; the glyph-ruler self-test (S102) proves in-image that
# the app's @font-face is what renders. If a system font ever shows up in a
# golden, the glyph-ruler hash changes — that is the tripwire.

# Chromium flags live in scripts/render-env.mjs (single source, imported by
# capture AND regress):
#   --force-color-profile=srgb          identical color interpretation
#   --disable-lcd-text                  no subpixel RGB fringes
#   --disable-font-subpixel-positioning whole-pixel glyph advances
#   --font-render-hinting=none          removes platform hinting variance
#   --use-gl=swiftshader                software raster on any GPU/driver
# DPR 1, viewport 1100×800, deviceScaleFactor 1 — same module.

WORKDIR /work
CMD ["node", "scripts/visual-capture.mjs"]
