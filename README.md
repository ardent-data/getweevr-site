# getweevr-site

Source for the [weevr](https://github.com/ardent-data/weevr) documentation site: docs for each
weevr component, plus the project blog.

The site is being set up and isn't live yet. Until it is, use the current
[weevr](https://ardent-data.github.io/weevr/) and
[weevr-cli](https://ardent-data.github.io/weevr-cli/) docs.

## Development

Open the repo in its [dev container](https://containers.dev/). It has the right Node version and
the tools the project uses, and installs the npm dependencies when it's created.

To work without the container, use the Node version in `.nvmrc` and run `npm ci`.

Run these from the repo root:

| Command | What it does |
|---|---|
| `npm start` | Serve the docs site on <http://localhost:3000> and reload on changes |
| `npm run build` | Build the docs site; broken links, anchors and images fail the build |
| `npm run serve` | Serve the last build |
| `npm run typecheck` | Type-check every package |

If `npm start` doesn't notice your edits, which happens when the repo is on a Windows drive, use
`npm start -- --poll 1000`.

## Layout

| Path | Contents |
|---|---|
| `sites/docs` | The docs site and blog, built with [Docusaurus](https://docusaurus.io/) |
| `sites/www` | Reserved for a future site |
| `packages/theme` | Colors and components shared by the sites |
| `content/<component>` | Each component's docs |

## Component docs

Each component's docs are written in that component's own repo. A release replaces everything in
`content/<component>/` here, so please send fixes to the source repo:

- [ardent-data/weevr](https://github.com/ardent-data/weevr) for the engine
- [ardent-data/weevr-cli](https://github.com/ardent-data/weevr-cli) for the CLI

### Marking Workload-only content

Unmarked docs apply to the open source version. To show a "Workload only" badge:

- **On a whole docs page:** add `availability: workload` to its frontmatter. Blog posts and other
  pages ignore this key without an error.
- **On part of a page, or in a blog post:** use `<Availability level="workload" />`. No import is
  needed.

`workload` is the only level. Any other level in the component or in a docs page's frontmatter fails
the build.

## Drafts

To merge an unfinished page or blog post to `main` without publishing it, set `draft: true` in its
frontmatter. `unlisted: true` does publish the page, but doesn't list it anywhere:

| Frontmatter | Effect |
|---|---|
| `draft: true` | Left out of the build. `npm start` still shows it. |
| `unlisted: true` | Published for anyone with the link, but kept out of the sidebar, blog list and sitemap, and search engines are told not to index it. |

- A Markdown link from a published page to a draft fails the build, so add the link when you remove
  `draft`.
- A future `date` doesn't hide a blog post.
- This repo is public, so anyone can read a draft's source here. Keep anything confidential out of it.

## License

[Apache License 2.0](LICENSE)
