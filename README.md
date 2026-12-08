# AgentStack

AgentStack is a task-first library for finding and trying open-source developer tools. Start with a task, choose a guide, and get a tool running.

The first three collections cover website launch checks, phone-to-PC file transfer, and Android release preparation. The site also includes a screenshot comparer that processes images locally in your browser.

## Run locally

Use Node.js 22 and npm.

```sh
npm ci --prefix apps/dashboard --workspaces=false --legacy-peer-deps
npm run dev --prefix apps/dashboard
```

Open http://localhost:3000. The tool library needs no credentials or backend services.

Run `npm run build --prefix apps/dashboard` to produce the static site in `apps/dashboard/out`. Serve that folder using a web server when testing the built site.

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md) to add an entry, check upstream details, or record a test.

The original agent platform is available on the [archive branch](https://github.com/meek72911/Agent-Stack/tree/archive/agent-platform). Its API, database, and dashboard source remain in this repository. To work on the original dashboard in this branch, set `AGENTSTACK_LEGACY_PLATFORM=1` with the original platform environment configured.

## License

GNU Affero General Public License v3.0. See [LICENSE](LICENSE). The listed tools use their respective upstream licenses.

Copyright (c) 2026 AgentStack LLC.
