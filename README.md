# Vineet Punyamoorty — Personal Website (`vineetp.com`)

Built with [Astro](https://astro.build/) and deployed automatically via GitHub Actions to GitHub Pages on `vineetp.com`.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Updating Content

- **Bio, links & profile info**: edit `src/data/site.ts` and `src/pages/index.astro`
- **Publications**: edit `src/data/publications.ts` and place figures in `public/images/`
- **News / Updates**: add a Markdown file in `src/content/news/` (e.g. `2026-12-01-my-update.md`)
- **Blog / Writing posts**: add a Markdown file in `src/content/writing/` with `draft: false` — the **Writing** nav item appears automatically once at least one post is published
- **Resume / CV**: replace `public/pdf/Resume_Vineet_Punyamoorty.pdf`

## Custom Domain (`vineetp.com`) on GitHub Pages

1. In your GitHub repo: **Settings → Pages → Build and deployment → Source**: select **GitHub Actions**.
2. Under **Custom domain**, enter `vineetp.com` (the repo already ships `public/CNAME`) and enable **Enforce HTTPS** once DNS verifies.
3. At your domain registrar, configure DNS records:
   - **4 `A` records** for apex (`@`):
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - **1 `CNAME` record** for `www` pointing to `vineetpmoorty.github.io`
