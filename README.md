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

## Component docs

Each component's docs are written in that component's own repo and copied here on release. Please
send fixes to the source repo:

- [ardent-data/weevr](https://github.com/ardent-data/weevr) for the engine
- [ardent-data/weevr-cli](https://github.com/ardent-data/weevr-cli) for the CLI

## License

[Apache License 2.0](LICENSE)
