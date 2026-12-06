# Prabhas Naidu Mahanti — Portfolio

Next.js portfolio with the supplied resume, current experience and skills, and three featured projects.

```sh
npm ci
npm run dev
npm run build
```

## Project source branches

- [Multi-agent orchestration](https://github.com/PrabhasMahanti123/portfolio_setup/tree/codex/multi-agent-orchestration): standalone Node.js project based on the supplied browser-and-code MVP, extended with dependency-aware orchestration.
- [MediRAG](https://github.com/PrabhasMahanti123/portfolio_setup/tree/codex/medirag): standalone Python reference implementation; see that branch for installation, tests, and limits.
- [Formulary automation](https://github.com/PrabhasMahanti123/formulary_automation_1): healthcare automation project for collecting Medicare plan details.

Project descriptions reflect the shipped source. Resume benchmark claims have not been independently reproduced. The supplied PDF is available at `/Prabhas_Naidu_GenAI_Resume.pdf`.

The contact API requires the mail configuration used in `app/api/contact/route.ts`. Optional chat requires `GEMINI_API_KEY` and a supported model configured in its route. Never commit credentials.
