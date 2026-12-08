# Contribute to AgentStack

1. Add or update a tool in [catalog.ts](apps/dashboard/lib/tool-library/catalog.ts). Use a unique lowercase ID and an existing collection ID.
2. Check the canonical repository, its license, and the upstream docs or release instructions. Record supported platforms, what setup takes, any account or API costs, and a small action that someone can try. Link to the official instructions and license.
3. Add search keywords people would use for the task. If a tool is the default or an alternative, update the relevant entry in [guides.ts](apps/dashboard/lib/tool-library/guides.ts). Confirm the guide steps and expected result still match the tool.
4. Add a `tested` note only after running the tool yourself. Include the version if available, environment, exact action, and result. A docs check alone does not earn the Tested label.
5. Run `npm run build --prefix apps/dashboard` after installing dependencies as described in the [README](README.md). Try the task search and the guide link on a narrow screen and include the checks you ran in your pull request.

Contributions are licensed under the [AGPL-3.0](LICENSE).
