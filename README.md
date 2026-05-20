# FlashArray True Installation Environment

This is a workflow-driven FlashArray installation simulator for GitHub + Vercel.

It is intentionally designed to feel more like a real implementation environment than a simple fake CLI.

## What changed

This version is built around an installation cockpit:

- End-to-end workflow rail
- Pre-install checklist
- Rack and cabling view
- Power-on and controller bring-up
- PuTTY/Purity-inspired terminal
- Senior engineer install coach
- Validation gates
- Dynamic health dashboard
- Live topology map
- Event feed
- Fusion walkthrough
- FlashArray File walkthrough
- Replication walkthrough
- ActiveCluster, ActiveDR, Async, CBS AWS, CBS Azure
- localStorage progress persistence

## Deploy to Vercel

Framework preset: Next.js

Build command:

```bash
npm run build
```

Install command:

```bash
npm install
```

Output directory: leave blank/default.

## Local run

```bash
npm install
npm run dev
```

Open:

```bash
http://localhost:3000
```

## How the lab works

The workflow drives the installation.

Some steps are field actions, like reviewing the install packet or cabling the array. Use the `Complete Field Action` button.

Some steps require terminal commands. The Install Coach shows the correct guided command. Run it in the terminal.

## How to add more detail

Edit:

```bash
data/workflow.ts
```

Add or expand steps with:

- outcome
- fieldAction
- command
- why
- validate
- commonFailure
- successEvent
- healthEffects

## Important

This is an inspired educational simulator. It is not official Pure Storage software and does not replace official Pure documentation, procedures, or training.
