# DeepWire — AI Agent Guidelines & Auto-Deploy Rules

## 1. Git Author Configuration (MANDATORY FOR VERCEL CI/CD)
Before making ANY commits in this repository, run:
```bash
git config user.name "Omar"
git config user.email "omaroped1@gmail.com"
```
**Reason:** The automated Vercel production deployment is linked to the repository owner's GitHub account on a Vercel Hobby plan. Vercel Hobby strictly blocks deployments from external/unverified emails like `z@container` under its *"Hobby teams do not support collaboration"* policy. Commits must be authored by `omaroped1@gmail.com` for automated deployments to succeed without manual intervention.

## 2. Agent Handbook & Laws
- Read and adhere to [AGENTS.md](AGENTS.md) and [LAWS.md](LAWS.md).
- Read [docs/director/AGENT-LESSONS.md](docs/director/AGENT-LESSONS.md) (mistakes and the rule that now prevents each); add a row when a mistake costs a rerun.
- Follow the Three Laws of Precision (No False Geometry, No Unreadable Labels, No Meaningless Motion).
- Run `npm run gates:fast` or relevant gate checks before pushing.
