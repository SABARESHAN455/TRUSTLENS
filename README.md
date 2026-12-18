# TrustLens

**Pause. Check. Protect.**

TrustLens is an AI-assisted digital safety application that helps people examine suspicious messages, links, and screenshots for common scam and social-engineering warning signs.

> **Important:** TrustLens provides an indicative assessment, not proof that a message, sender, website, or offer is safe or fraudulent. Always verify important requests independently.

## What it does

- **Message analysis** — review pasted SMS, email, chat messages, job offers, and other text for common warning signs.
- **Screenshot analysis** — extract readable text from an uploaded image and assess the extracted message.
- **Link inspection** — examine the URL text for basic structural warning signs. TrustLens does not automatically open or fetch the destination.
- **Risk assessment** — organize results into Low, Medium, or High risk levels, with a category, plain-language explanation, observed warning signs, and practical next steps.
- **Safety learning centre** — explore guidance for recognizing common scams and protecting personal information.
- **Saved checks and insights** — optionally keep analysis history, review patterns, and manage saved records.
- **Privacy controls** — choose whether to save checks, export saved history, and delete stored records.
- **Account support** — register, sign in, and manage account-based saved checks.
- **Multiple languages** — interface and analysis support for English, Tamil, and Hindi.

## How to use it

1. Open TrustLens.
2. Paste a suspicious message, or choose a supported screenshot.
3. Review the consent notice before submitting content for AI analysis.
4. Read the risk level, explanation, warning signs, and recommended next steps.
5. Verify important requests through an official channel you find independently. Do not rely on a message's own links or contact details.

## Technology

The project is built with:

- React and TypeScript
- Server-side API endpoints
- Gemini API for AI-assisted message assessment
- PostgreSQL-backed data access
- Zod for request validation
- SuperJSON for data serialization
- CSS Modules for component styling

## Privacy and security

- AI credentials are read on the server and must never be placed in browser code or committed to Git.
- Analysis content is not saved to history unless the user opts in.
- Suspicious URLs are not automatically opened, fetched, or validated.
- Saved records can be reviewed, exported, and deleted using the app's privacy controls.
- Do not submit passwords, one-time passcodes, payment details, or other highly sensitive information.

## Configuration

The server-side analysis endpoint expects a Gemini API key in the environment variable:

`GEMINI_API_KEY`

Configure this value through the hosting platform's server-side secrets or environment-variable settings. **Never add the actual key to this repository, source files, screenshots, or README.**

## Project status

TrustLens is an actively developed project. The GitHub repository is being prepared as a source-code and project-documentation home. The hosted application and its deployment configuration are managed separately.

## Disclaimer

TrustLens is an awareness and decision-support tool. Automated analysis can be incomplete or incorrect, and a Low-risk result does not guarantee safety. Do not click suspicious links, transfer money, install unexpected files, or share sensitive information based only on an app result. Confirm requests directly with the organization or person using a trusted, independently obtained contact method.

## Author

**SABARESHAN M**

---

*TrustLens — Pause. Check. Protect.*
