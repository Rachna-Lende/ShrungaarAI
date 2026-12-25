# Shrungaar AI

Clean-slate rebuild. The previous application is archived on the `archive/*-pre-rebuild-20261218` branches.

## Adding looks

After adding photographs: `node scripts/build-manifest.mjs`, `npm run thumbs`, `npm run validate`, `npm test`. If an outfit comes in a different colour on a model, record it in `src/data/garments.ts`.

## Jewellery layering and AI generation

- Customers can wear many pieces at once. Only the chosen pieces are shown: an approved AI image of that exact set if one exists, and otherwise transparent artwork (`public/assets/layers/`) is layered on the photo and labelled as a preview.
- `/admin` generates missing combinations with the OpenAI image API, for review before use. It is off until you set both values in `.env.local` (never commit them):

  ```
  ADMIN_TOKEN=a long password you choose
  OPENAI_API_KEY=your key (images are billed to your OpenAI account)
  ```

- Run it on your own computer. After approving, run `node scripts/build-manifest.mjs` and commit `public/assets/generated/`.
- New layer art: put items on a 3x2 magenta sheet and run `node scripts/cut-sprites.mjs <sheet.png> id1,...,id6`, then `node scripts/shape-layers.mjs` once if you recut bangles, bracelet or gajra.
