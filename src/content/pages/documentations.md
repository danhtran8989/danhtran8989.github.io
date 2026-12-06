---
title: Documentations
lede: A small, honest set of notes and resources for the projects and writing on this site. Styled after the NVIDIA NemoClaw documentations.
eyebrow: DOCS / DOCUMENTS

overview: "This page is a placeholder documentations index. It mirrors the structure of the NVIDIA NemoClaw resources page: a short overview, a quick-specs grid, a resources table, user-guide variant cards, and a disclaimer. Replace the dummy content with real documentations as it is written."
documentsIntro: "A list of the available documents, each with a short summary and last update."
resourcesIntro: "Use the following resources to explore examples, showcases, and integrations."
variantsIntro: "Select the user guide variant for your preferred agent."
disclaimer: "This documentations is provided as-is. Content is a placeholder and will be replaced with verified materials. Verify any external references before use."

headings:
  overview: Overview
  documents: Documents
  quickSpecs: Quick specs
  resources: Resources
  variants: Select user guide variant
  disclaimer: Disclaimer

labels:
  documentsRail: Documents
  onThisPage: On this page
  open: Open →
  openShort: Open

table:
  agent: Agent
  resource: Resource
  link: Link

sections:
  - id: overview
    label: Overview
  - id: documents
    label: Documents
  - id: quick-specs
    label: Quick specs
  - id: resources
    label: Resources
  - id: variants
    label: User guide variants
  - id: disclaimer
    label: Disclaimer

documents:
  - title: Getting started
    slug: getting-started
    date: Dec 2026
    tag: Guide
    body: Install, configure, and run your first project in under ten minutes.
  - title: Configuration reference
    slug: configuration
    date: Dec 2026
    tag: Reference
    body: Every option, default value, and validation rule for the config files.
  - title: Deployment checklist
    slug: deployment
    date: Nov 2026
    tag: Ops
    body: Step-by-step checks before shipping to production.
  - title: Authentication & secrets
    slug: auth-secrets
    date: Nov 2026
    tag: Security
    body: Managing keys, tokens, and credential rotation safely.
  - title: Observability
    slug: observability
    date: Nov 2026
    tag: Ops
    body: Logs, metrics, and traces for the running system.
  - title: Troubleshooting
    slug: troubleshooting
    date: Oct 2026
    tag: Guide
    body: Common failures and how to recover from them.
  - title: API overview
    slug: api-overview
    date: Oct 2026
    tag: Reference
    body: Endpoints, request shapes, and response formats.
  - title: Changelog
    slug: changelog
    date: Dec 2026
    tag: Meta
    body: What changed in each release.

quickSpecs:
  - label: STATUS
    value: Draft
  - label: VERSION
    value: 0.1.0
  - label: LICENSE
    value: MIT
  - label: UPDATED
    value: Dec 2026

resources:
  - agent: OpenClaw
    resource: Community solutions
    href: /blog
  - agent: Hermes
    resource: Community solutions
    href: /blog
  - agent: LangChain Deep Agents
    resource: Community solutions
    href: /blog

variants:
  - title: OpenClaw
    body: Default agent. Guided onboarding, managed inference, and sandboxed execution.
    href: /blog
    linkLabel: Read guide →
  - title: Hermes
    body: Hermes-focused sandbox. Alternate runtime and provider selection.
    href: /blog
    linkLabel: Read guide →
  - title: Deep Agents
    body: Terminal agent (dcode) with Deep Agents workflows.
    href: /blog
    linkLabel: Read guide →
---
