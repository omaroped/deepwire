# Runbook — labs

Pyodide failures: check whether the 12MB in-repo runtime (public/pyodide) survived the build artifact.

Reproduce: `bun run audit:labs --labs=python` boots ONE lab against :3100 in minutes.

A state that fails only offline smells like a service-worker cache gap — run `bun run test:pyodide-offline`.


Owner: platform owner · Expected duration: ≈ 6 min (184 states, real Pyodide) · Escalation: pyodide boot failures that survive a browser reinstall = runtime integrity incident.
