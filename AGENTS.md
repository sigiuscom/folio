# AGENTS.md

Shared guidance for coding agents; `CLAUDE.md` links to this file.

## Что это

Портфолио-сайт на React + Vite + TypeScript (git remote `sigiuscom/folio`).
Изначально сгенерирован Lovable; стек: Vite, React 18, shadcn-ui (Radix), Tailwind CSS, react-router, react-query, zod.

## Команды

```bash
npm i           # установка зависимостей
npm run dev     # dev сервер с hot-reload
npm run lint    # eslint
npm test        # vitest run
npm run build   # production build -> dist/
npm run preview # локальный preview собранного билда
```

## Деплой

GitHub Actions `.github/workflows/ci-cd-deployment.yml`:
- триггер: push/PR в `master`
- runner: `aks-self-hosted`
- шаги: `npm ci` -> lint -> test -> build
- на push в `master` деплой `dist/` в ветку `deployment` (GitHub Pages), CNAME `sigius.com`

## Файлы для агентов

Контент для машинного чтения лежит в `public/` и должен обновляться вместе с
`src/contexts/LanguageContext.tsx` (навыки, услуги, стек, блок `#agents`):

- `public/llms.txt` -- краткий профиль по стандарту llmstxt.org
- `public/llms-full.txt` -- полный профиль (EN + краткое RU)
- `public/profile.json` -- структурированный профиль, валидный JSON
- `public/robots.txt` -- явный allow для AI-краулеров + Sitemap
- `public/sitemap.xml`
- JSON-LD `ProfilePage` + `Person`, canonical и alternate-ссылки в `index.html`

Проверка консистентности: `src/test/agent-files.test.ts`.

## Связанное

- Operational hub: `../CLAUDE.md`
