# CapCapacity — site público

Site institucional da CapCapacity. Só contém a landing page, a Ajuda e as
páginas legais. A aplicação autenticada vive num projeto separado, em
`app.capcapacity.com`.

## Desenvolvimento

O site público corre na porta `3001` por omissão; a app corre na `3000`.

```bash
cp .env.example .env.local
pnpm install
pnpm dev
```

Abrir <http://localhost:3001/pt>.

## Variáveis

| Variável | Uso |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL canónico do site público |
| `NEXT_PUBLIC_APP_URL` | URL da app autenticada; usado nos CTAs |

Em produção, `NEXT_PUBLIC_SITE_URL` deve ser `https://capcapacity.com` e
`NEXT_PUBLIC_APP_URL` deve ser `https://app.capcapacity.com`.

## Rotas

| Rota | Conteúdo |
|---|---|
| `/pt` / `/en` | Landing page |
| `/pt/help` / `/en/help` | Ajuda |
| `/pt/legal/privacidade` | Privacidade |
| `/pt/legal/termos` | Termos |
| `/en/legal/privacy` | Privacy |
| `/en/legal/terms` | Terms |

Qualquer rota da app (`/market`, `/offers`, `/company`, `/sign-in`, etc.) é
redirecionada para `NEXT_PUBLIC_APP_URL` com `308`, mantendo o locale e a query.

## Vercel

- Projeto: `capcapacity-site`
- Domínio: `capcapacity.com` (e `www` → apex)
- Sem base de dados, auth ou segredos de servidor.
- Root directory: a raiz deste repositório.

## Design

Os tokens de cor e tipografia estão em `src/app/globals.css`. A app é a fonte
de verdade da marca; quando os tokens mudarem, sincronizar este ficheiro.
