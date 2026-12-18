# Contributing

Thanks for taking a look. This is Allison's personal site, so most useful contributions are bug reports: a broken link, a page that renders wrong, an accessibility problem, or a fact on a project page that's out of date.

- **Open an issue first** for anything bigger than a typo, so we can agree on the change before you write it.
- **Keep pull requests small** and focused on one thing.
- **Use [Conventional Commits](https://www.conventionalcommits.org/)** for commit messages and PR titles (`fix: …`, `feat: …`, `chore: …`). Commitlint and the semantic PR check enforce this.
- **Be kind.** This project follows the [Code of Conduct](CODE_OF_CONDUCT.md).
- **Security problems** go through private vulnerability reporting, not a public issue. See [SECURITY.md](SECURITY.md).

## Development

You need Node.js 22 or later and pnpm (the version is pinned in `package.json`). [mise](https://mise.jdx.dev/) installs both from `mise.toml` if you use it.

```bash
pnpm install       # also runs `nuxt prepare` and installs the lefthook git hooks
pnpm dev           # local dev server
```

Before opening a PR, run what CI runs:

```bash
pnpm lint
pnpm typecheck
pnpm validate:content        # front matter and description rules for content/
pnpm content:format:check    # content must round-trip through Nuxt Studio's formatter
pnpm generate                # full static build
```

After `pnpm generate`, `pnpm check:images` and `pnpm check:seo` check the built site. If you change a project page's images or alt text, also run `node scripts/check-project-screenshots.mjs`.

Every PR gets a Firebase preview deployment, linked in a comment on the PR.

## Licensing of contributions

Code you contribute is licensed under the [MIT License](LICENSE). The writing and personal media in `content/` and `public/` are under [CC BY-NC-ND 4.0](LICENSE-CONTENT). Corrections to them are welcome, but please don't submit rewritten or new prose for the site.
