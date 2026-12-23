# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Keep `startos/main.ts` in step with upstream's `frappe_docker`.** Its commands, env vars
  and startup ordering come from `compose.yaml` and `overrides/` in
  <https://github.com/frappe/frappe_docker>; read those before changing any of them.
- **Every daemon chain starts with the `seed-sites` oneshot** — `main.ts` and both init chains
  in `init/bootstrapErpnext.ts`. A chain without it runs frappe against a root-owned, empty
  `sites` volume.
- **Keep backups as a copy of the `db`, `sites` and `main` volumes; don't move them to
  `withMariadbDump`.** StartOS stops the service for a backup, so the data-directory copy is
  consistent, and a dump adds a MariaDB process and SQL to run at both ends. Slow restores
  were a StartOS bug fixed in 0.4.0.2 (start-technologies#3779), not a reason to dump.
- **Re-check `bench`'s stdout markers when bumping the image** (`Installing frappe...`,
  `Installing erpnext...`, `Updating DocTypes … NN%` in `init/bootstrapErpnext.ts`). A reworded
  marker leaves an install phase indeterminate without failing anything.
