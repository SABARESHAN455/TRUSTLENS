# Floot source export

This repository contains text-based source exported from the TrustLens Floot project. The original app uses Floot's hosted runtime, routing, server environment, and managed resources; those settings and secrets are intentionally excluded.

Use the original TrustLens project in Floot to run the deployed app. A standalone local build requires recreating platform-specific configuration and connecting required server-side resources. Set `GEMINI_API_KEY` only in server-side environment settings.

Floot internal `static/__dev/` workspace notes and the hosted CDN image binaries are excluded. Source references to those images still point to their original Floot-hosted paths.
