/**
 * The CUSTOM block names, kept free of Angular imports so the content checks can read them.
 * The generator finds a block's component by its selector, the name in kebab case, and
 * `npm run check:content` fails when a name here has no component or more than one.
 */
export const CUSTOM_BLOCKS = [
  'ExBento',
  'ExCallout',
  'ExCapMatrix',
  'ExCardGrid',
  'ExCodeExample',
  'ExCodePane',
  'ExCodeSteps',
  'ExConsumerTable',
  'ExCoordinates',
  'ExContact',
  'ExEvidenceStrip',
  'ExFinalCta',
  'ExHomeHero',
  'ExLab',
  'ExLayerBreakdown',
  'ExPageHeader',
  'ExPlatformMap',
  'ExPricingTiers',
  'ExRepoGrid',
  'ExSectionHead',
  'ExSkuCards',
  'ExStepGrid',
  'ExTierDeep',
  'ExTwoLevels',
  'ExWallDiagram',
] as const;

export type CustomBlockName = (typeof CUSTOM_BLOCKS)[number];

/** Blocks that lay out the node's children; no other CUSTOM block may have children. */
export const BLOCKS_WITH_CHILDREN: readonly CustomBlockName[] = ['ExTierDeep'];
