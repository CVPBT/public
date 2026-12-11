# Contributing

Thanks for your interest in the CapCapacity public site. This repository is a proprietary company website; external contributions are welcome at CapCapacity's discretion. For anything beyond a small fix, open an issue first so we can agree on the approach.

> Reporting a security issue? Follow [SECURITY.md](SECURITY.md) instead of opening an issue.

## Development setup

Requirements: Node.js 22 (`.nvmrc`) and pnpm 12 (`packageManager` in `package.json`).

```bash
git clone git@github.com:CVPBT/public.git
cd public
cp .env.example .env.local
pnpm install
pnpm dev
```

The site is served at <http://localhost:3001/pt>.

## Before opening a pull request

Run the same gates as CI:

```bash
pnpm verify
```

This runs Biome, TypeScript and a production build. If formatting fails, `pnpm check` applies safe fixes.

## Guidelines

- **Branches:** use a short, descriptive name, e.g. `fix/legal-link`, `feat/faq-item` or `chore/deps`.
- **Commits:** follow [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`, `build:`, `ci:`.
- **Language:** user-facing copy lives in `messages/pt.json` and `messages/en.json`. Update both locales, with natural pt-PT and en-GB wording.
- **Design:** use the existing tokens in `src/app/globals.css`; do not hard-code colours or type scales.
- **Components:** prefer React Server Components. Add `"use client"` only when browser APIs, state or motion require it.
- **Accessibility:** keep keyboard navigation, focus states and reduced-motion behaviour intact.
- **Scope:** keep PRs focused. Avoid unrelated refactors and dependency bumps in the same change.
- **Screenshots:** include before/after images for visual changes.

## Pull request process

1. Open a PR against `main` and fill in the template.
2. Make sure `Verify` (CI) is green.
3. A maintainer reviews and merges. Branches are deleted after merge.
4. The public site is deployed automatically by Vercel after merge.

## License

This is a proprietary codebase. Unless agreed otherwise in writing, contributions become part of the repository under the terms of [LICENSE](LICENSE), and you confirm you have the right to submit them.
