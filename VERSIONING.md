# Versioning

Format: `v<release>.<feature>.<build>-<stage>`, for example `v0.0.21-ap`.

| Part | Meaning | Rule |
|---|---|---|
| release | A major release | Going up by 1 resets feature and build to 0. |
| feature | A major patch, a feature strongly relevant to the release, or a breaking change to the data format (`data.js` or post files) | Going up by 1 resets build to 0. Can pass 9. |
| build | Every other shipped change visitors can notice | Plain counter. Same meaning at every stage. |
| stage | `ap` (alpha), `bt` (beta), `rl` (release) | The only thing that says what stage the build is in. |

## Rules
- The stage comes from the suffix, never from the numbers. A two-digit feature number means nothing special.
- A beta becomes a release by changing only the suffix: `v1.2.3-bt` becomes `v1.2.3-rl`.
- Bump the build for any deploy that changes what visitors see or do: a new page or feature, a design change, a fix. Do not bump it for new posts, game list or progress edits, typo fixes, or README changes.
- When unsure between feature and build, choose build.
- Change the version in one place only: `version` in `public/js/data.js`. Every footer updates from it.
- Tag the commit with the same version in git, so each version points to one exact state of the site.
- Always use the two-letter suffix: `ap`, `bt` or `rl`. Do not spell it out.

Example run: `v0.0.40-ap`, `v1.0.0-bt`, `v1.0.0-rl`, `v1.0.1-rl`, `v1.1.0-rl`.
