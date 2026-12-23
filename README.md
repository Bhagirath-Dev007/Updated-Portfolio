# Updated Portfolio

Bhagirath Halder’s frontend development portfolio.

Run `.\npm-local.cmd run dev` from PowerShell and open http://127.0.0.1:3000. The ignored .tools directory contains a local Windows Node runtime. On a fresh checkout use Node from .nvmrc, npm ci and npx playwright install chromium --only-shell.

Content lives in src/content/site.ts and src/app/page.tsx. Public assets include the resume, profile photo and original hero artwork. The default canonical origin is https://bhagirathhalder.co.uk. Set SITE_URL before building to override it.

Use npm run lint, npm run typecheck, npm run format:check, npm run build and npm run test:e2e in order. On this Windows workspace use .\npm-local.cmd in place of npm. Tests start a local production server on port 3131 and write screenshots to test-results.
