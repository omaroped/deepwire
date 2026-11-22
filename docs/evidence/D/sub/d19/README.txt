D19 real-ms measurement, sub/d19 (agy/fix2 + agy/fix 5604be34 + 7cb07064, NOT 5382caf7)
Profile: 390x844 DPR2, 4x CPU, slow 4G (cwv). Production build (next build --webpack, standalone; Turbopack build panics
on the node_modules symlink; ignoreBuildErrors toggled only for the build and reverted), served on :3117.
/ar/networking/dhcp step change max long task: 129 / 130 / 132 ms (budget 200)  -- baseline 390, regressed 533
/ar/networking/dhcp LCP 1672 ms, CLS 0.0000 (budget 2500 / 0.05)
Other routes: see cwv-all.json, longtasks-all.json
Dev-mode (unminified) same code: step change 444-589 ms; not representative.
