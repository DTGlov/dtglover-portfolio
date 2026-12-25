# Faya Side: redo the 12 new sceneries (only `src/lib/faya-side-scenery.ts`)

Branch feat/faya-side-catalogue, uncommitted work from brief 30 is in the tree; keep it. Change only the 12 new scenes (and helpers they use). The five original scenes (japan, fen, ireland, moat, island) must render byte-identically.

Attached screenshots, 1440x900: the first is an ORIGINAL (Hoichi), the quality bar. The others are new scenes that fail it: Deacon (blocky horse and rider cut off by the thumbnail), Ghostly Wife, Talking Skull (a cartoon skull and row of stars), Flying Canoe (triangle trees, canoe cut off at the top), Sultan's Cat (stick-figure water carrier), La Planchada (stick-figure nurse).

## Why they fail
- Crude icon-like people, animals and props. Remove all figures, faces, skulls, stars and floating objects. The originals are landscape, architecture and vegetation only.
- No framing. The originals have a dense near layer at both sides (hundreds of reed blades, leafy branches in the top corners). The new ones are sparse flat shapes.
- Landmarks sit behind the text card and thumbnail.

## Visibility map (viewBox 1600x600, desktop)
x below 135 and above 1465 is cropped. The text card covers x 245-660, y 95-470. The thumbnail covers x 725-1350, y 95-455. So what can be seen: y 470-575 across the width, the side margins x 135-245 and 1355-1465, the top y 35-95, and the gap x 660-725. At 375px wide only the lower part and central x (about 600-1000) show.

## What to do, per scene
Rich near-layer framing on BOTH sides, reaching y about 250 in the margins, using native vegetation (bare birch/fir with layered ragged boughs, banana leaves, bamboo, thorn bushes, mango canopy, grasses, palms), plus canopy or eaves in the top corners where fitting. Landmarks (church, houses, spire, arches, dhow) stand in mid at places where enough of their silhouette clears y 470 or sits in a margin, and at least one lands in x 600-1000 low enough to read on mobile. Build organic shapes procedurally with the existing `rnd`, `tree`, `reeds`, `leaf`, `branch` helpers; firs need many irregular tiers, not three triangles. Restraint over literal props: atmosphere first. Keep each scene distinct, and keep dist/faya-side/index.html under 750 KB.

Run `npm run test:faya`, `npm run check`, `npm run build`, `npm run format:astro:check`. No commit.
