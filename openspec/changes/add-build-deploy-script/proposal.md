## Why

One source tree builds two sites, chosen by `REACT_APP_SITE` at build time:
the library (`azlibrary`) and mining (`ADMM`). Each deploy is done by hand on
the host: edit `.env` to one value, `npm run build`, rsync `build/` into that
site's web root, edit `.env` to the other value, build and rsync again, then
put `.env` back as it was. `.env` also holds the API URL and the GA4
measurement id and is not in git, so a wrong edit is not recoverable from the
repository. Every step is easy to get half-right, and getting it half-right
means one site silently serves the other's bundle. Nothing errors.

Recorded as follow-up 4.3 of `deep-search-toggle` and parked here when that
change was archived on 2026-12-03, after the colleague's PRs (#54–56) and
`c8fbb9f` were deployed this way to dev and prod. This is a parked record.
Work on it has not started.

## What Changes

A script (e.g. `deploy.sh` at the repository root, or an npm script) that
builds and deploys both variants in one run, without touching `.env`:

- **Set the variant in the environment, not in `.env`.** Create React App
  gives variables already set in the shell precedence over `.env`, so
  `REACT_APP_SITE=ADMM npm run build` builds the mining site while `.env`
  keeps supplying the API URL and GA4 id. This removes the edit-and-restore
  step entirely.
- **Build each variant to its own directory** (`BUILD_PATH=build-azlibrary`,
  `build-ADMM`; supported by `react-scripts` 5), so one build can never be
  copied into the other site's root.
- **Check before copying.** Grep each built bundle for something only its
  variant contains (for example the About page's `h1`, "About AZGS Mining
  Info" vs the library's) and refuse to deploy on a mismatch.
- **Back up, then sync.** Copy the current web root to `html.bak-<date>`, as
  the manual deploys did, then `rsync --delete` the new build into place.
- **Report** the old and new `main.*.js` names per site. That is how each
  manual deploy has been verified.

Web roots known from the dev host: `/var/www/azlibrary_react/html` (library,
`dev.library`) and `/var/www/mines_react/html` (mining, `dev.minedata` and
`dev.mininginfo`). Confirm the prod paths before hard-coding anything; take
them as arguments or from a non-secret config if they differ.

## Capabilities

### New Capabilities
<!-- None; deployment tooling, not site behaviour. -->

### Modified Capabilities
<!-- None. -->

## Impact

- **Code:** one new script, plus a README section on how to deploy. No
  application code changes.
- **Hosts:** run as the user that owns the web roots now. The script must
  not need `.env` changes, and must not commit or print `.env` values.
- **Rollout:** use it for the next dev deploy alongside the manual steps and
  compare bundle names, then on prod.
