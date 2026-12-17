# Contributing

One tool per pull request. Edit `data/tools.json`, then run `npm run render` and `npm test`.

## Evidence required

- Official site or repository URL (the `source` field).
- Pricing model evidence: link or quote where the free tier / license / revenue share is stated. If you cannot verify pricing, use `unknown`.
- One original sentence for `problem` — what workflow pain it removes, not marketing copy.
- `lastVerified` set to the date you actually checked.

## Rejection criteria

Pure ad or landing pages with no usable product; engagement-farming, fake-engagement, policy-evading or abusive-scraping tools; abandoned projects with dead links; duplicates of an existing entry under a different name; self-promotion without disclosure (maintainer projects go in the README "Our projects" section only).

## Data rules

Categories and pricing values are enums enforced by `tools/validate.mjs` and CI. Keep descriptions neutral, no superlatives, no star counts (they rot fast).
