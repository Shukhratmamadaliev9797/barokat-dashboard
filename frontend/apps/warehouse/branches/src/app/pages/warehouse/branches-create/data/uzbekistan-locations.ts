import type { UzbekistanRegionOption } from './uzbekistan-locations.types';
import { UZBEKISTAN_REGIONS_PART_1 } from './uzbekistan-locations.part-1';
import { UZBEKISTAN_REGIONS_PART_2 } from './uzbekistan-locations.part-2';

export type { UzbekistanRegionOption } from './uzbekistan-locations.types';

export const UZBEKISTAN_REGIONS: UzbekistanRegionOption[] = [
  ...UZBEKISTAN_REGIONS_PART_1,
  ...UZBEKISTAN_REGIONS_PART_2,
];
