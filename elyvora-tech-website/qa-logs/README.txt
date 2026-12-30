Logs from the backend and production verification pass (see QA_REPORT.md).

final-functional.log        scripts/qa-functional.mjs against the production build (26/26)
routes-final.log            scripts/qa-routes.mjs, 162 page loads, API not running
final-axe.log               axe-core on 15 routes at 1440 and 390 px (30/30 OK)
final-lh-mobile.txt         Lighthouse, homepage, mobile preset
final-api-node20.log        scripts/qa-api.mjs Part 1 on Node 20.20.2 (23 pass, 11 skipped)
final-api-node22.log        scripts/qa-api.mjs Part 1 on Node 22.22.3 (23 pass, 11 skipped)
zip2-api-run.log            scripts/qa-api.mjs Part 1 against the server from the extracted ZIP
final-audit-all.json        npm audit, all dependencies (0)
final-audit-prod.json       npm audit --omit=dev (0)
esbuild-override-build.log  build output with the esbuild override (scratch copy, identical hashes)

Not in these logs: no database tests were run (qa-api.mjs Part 2 was skipped).
