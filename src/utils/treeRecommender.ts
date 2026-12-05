export type HeatLevel = 'cool' | 'moderate' | 'hot' | 'extreme';

export type TreeSpecies = {
  id: string;
  name: string;
  scientificName: string;
  imageUrl: string;
  canopyTone: string;
  canopyShape: 'wide' | 'tall' | 'umbrella' | 'oval';
  idealTempMinC: number;
  idealTempMaxC: number;
  idealTempLabel: string;
  waterRequirement: 'Low' | 'Moderate' | 'High';
  waterDetail: string;
  sunlightRequirement: 'Full Sun' | 'Full to Partial Sun';
  sunlightDetail: string;
  growthRate: 'Fast' | 'Moderate' | 'Slow';
  growthDetail: string;
  expectedHeight: string;
  canopySpreadM: number;
  climateAndSoil: string;
  heatToleranceScore: number; // 1-10
  shadeCoverageScore: number; // 1-10
  shadeLabel: string;
  coolingPotentialMaxC: number; // Max microclimate LST reduction at maturity
  urbanHardiness: number; // 1-10 tolerance for compacted/built-up soils
  environmentalBenefits: string[];
};

export type HeatCellMetrics = {
  lstCelsius: number;
  ndvi: number;
  ndbi?: number;
  openLandPct?: number;
  builtPixels?: number;
  waterPixels?: number;
  treePixels?: number;
  heatLevel: HeatLevel;
  plantingScore?: number;
  lat?: number;
  lon?: number;
};

export type HeatReductionTimeline = {
  year1C: number;
  year3C: number;
  year5C: number;
  year10C: number;
  projectedLstYear5C: number;
  projectedLstYear10C: number;
  canopyRadiusM: number;
  note: string;
};

export type TreeRecommendation = {
  rank: number;
  species: TreeSpecies;
  suitabilityScore: number;
  matchBadge: 'Top Match' | 'Strong Fit' | 'Suitable';
  whyThisTree: {
    summary: string;
    heatTolerance: string;
    shadeCoverage: string;
    waterNeeds: string;
    environmentalBenefits: string;
  };
  heatReduction: HeatReductionTimeline;
};

export const TREE_SPECIES_DB: TreeSpecies[] = [
  {
    id: 'neem',
    name: 'Neem Tree',
    scientificName: 'Azadirachta indica',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Neem_tree_in_India.jpg/640px-Neem_tree_in_India.jpg',
    canopyTone: '#2d7a47',
    canopyShape: 'wide',
    idealTempMinC: 24,
    idealTempMaxC: 47,
    idealTempLabel: '24°C – 47°C',
    waterRequirement: 'Low',
    waterDetail: 'Low · Highly drought-resistant once established (400–800 mm/yr)',
    sunlightRequirement: 'Full Sun',
    sunlightDetail: 'Full Sun (7+ hrs/day)',
    growthRate: 'Fast',
    growthDetail: 'Fast (1.0–1.5 m/yr)',
    expectedHeight: '15 – 20 m',
    canopySpreadM: 12,
    climateAndSoil: 'Thrives in hot, semi-arid to tropical cities; tolerates rocky, alkaline, and compacted urban soils.',
    heatToleranceScore: 10,
    shadeCoverageScore: 9,
    shadeLabel: 'Dense, evergreen rounded crown (10–12 m spread)',
    coolingPotentialMaxC: 3.6,
    urbanHardiness: 10,
    environmentalBenefits: [
      'High daytime evapotranspiration cooling in extreme heat',
      'Captures airborne PM2.5/PM10 dust on compound leaves',
      'Natural pest-repellent compounds and urban bird habitat',
    ],
  },
  {
    id: 'pongamia',
    name: 'Karanj (Indian Beech)',
    scientificName: 'Millettia pinnata',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Pongamia_pinnata_-_Karanj_tree.jpg/640px-Pongamia_pinnata_-_Karanj_tree.jpg',
    canopyTone: '#25804b',
    canopyShape: 'umbrella',
    idealTempMinC: 22,
    idealTempMaxC: 45,
    idealTempLabel: '22°C – 45°C',
    waterRequirement: 'Low',
    waterDetail: 'Low to Moderate · Tolerates drought and periodic waterlogging',
    sunlightRequirement: 'Full Sun',
    sunlightDetail: 'Full Sun to light partial shade (6+ hrs/day)',
    growthRate: 'Fast',
    growthDetail: 'Fast (1.1–1.4 m/yr)',
    expectedHeight: '12 – 18 m',
    canopySpreadM: 11,
    climateAndSoil: 'Ideal for urban heat islands, roadside medians, and degraded or saline-alkaline soils.',
    heatToleranceScore: 9,
    shadeCoverageScore: 9,
    shadeLabel: 'Broad, dense drooping canopy with high leaf-area index',
    coolingPotentialMaxC: 3.4,
    urbanHardiness: 10,
    environmentalBenefits: [
      'Fixes atmospheric nitrogen, enriching poor urban soils',
      'Strong air-pollution tolerance along busy corridors',
      'Supports urban pollinators with seasonal blossoms',
    ],
  },
  {
    id: 'rain-tree',
    name: 'Rain Tree',
    scientificName: 'Samanea saman',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Samanea_saman_tree.jpg/640px-Samanea_saman_tree.jpg',
    canopyTone: '#1f7343',
    canopyShape: 'umbrella',
    idealTempMinC: 22,
    idealTempMaxC: 40,
    idealTempLabel: '22°C – 40°C',
    waterRequirement: 'Moderate',
    waterDetail: 'Moderate · Prefers seasonal rainfall or supplemental watering in dry spells',
    sunlightRequirement: 'Full Sun',
    sunlightDetail: 'Full Sun (6–8 hrs/day)',
    growthRate: 'Fast',
    growthDetail: 'Fast (1.2–1.8 m/yr)',
    expectedHeight: '18 – 25 m',
    canopySpreadM: 20,
    climateAndSoil: 'Best in warm tropical/subtropical parks and wide open parcels with deep loamy or clay-loam soil.',
    heatToleranceScore: 8,
    shadeCoverageScore: 10,
    shadeLabel: 'Massive umbrella canopy (up to 20 m wide) for maximum shade',
    coolingPotentialMaxC: 4.2,
    urbanHardiness: 8,
    environmentalBenefits: [
      'Exceptional surface-temperature reduction over asphalt & bare ground',
      'High carbon sequestration biomass',
      'Leaves fold at dusk, letting trapped night heat escape',
    ],
  },
  {
    id: 'gulmohar',
    name: 'Gulmohar (Flame Tree)',
    scientificName: 'Delonix regia',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Delonix_regia_in_full_bloom.jpg/640px-Delonix_regia_in_full_bloom.jpg',
    canopyTone: '#3c8d40',
    canopyShape: 'umbrella',
    idealTempMinC: 23,
    idealTempMaxC: 43,
    idealTempLabel: '23°C – 43°C',
    waterRequirement: 'Low',
    waterDetail: 'Low to Moderate · Drought-hardy once roots establish',
    sunlightRequirement: 'Full Sun',
    sunlightDetail: 'Full Sun (7+ hrs/day)',
    growthRate: 'Fast',
    growthDetail: 'Fast (1.2–1.6 m/yr)',
    expectedHeight: '10 – 15 m',
    canopySpreadM: 14,
    climateAndSoil: 'Performs well in hot, dry-to-subhumid cities with well-drained sandy or loamy soils.',
    heatToleranceScore: 9,
    shadeCoverageScore: 9,
    shadeLabel: 'Wide, flat spreading crown creating filtered cooling shade',
    coolingPotentialMaxC: 3.1,
    urbanHardiness: 8,
    environmentalBenefits: [
      'Rapidly shades wide open-land heat pockets',
      'Attracts birds and pollinators during summer bloom',
      'Nitrogen-fixing legume family improves soil fertility',
    ],
  },
  {
    id: 'peepal',
    name: 'Peepal (Sacred Fig)',
    scientificName: 'Ficus religiosa',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Ficus_religiosa_tree.jpg/640px-Ficus_religiosa_tree.jpg',
    canopyTone: '#276e3e',
    canopyShape: 'wide',
    idealTempMinC: 20,
    idealTempMaxC: 44,
    idealTempLabel: '20°C – 44°C',
    waterRequirement: 'Moderate',
    waterDetail: 'Moderate · Deep roots tap subsoil moisture after establishment',
    sunlightRequirement: 'Full Sun',
    sunlightDetail: 'Full Sun (6+ hrs/day)',
    growthRate: 'Moderate',
    growthDetail: 'Moderate to Fast (0.8–1.2 m/yr)',
    expectedHeight: '18 – 26 m',
    canopySpreadM: 16,
    climateAndSoil: 'Adapts to a wide range of urban soils; best in larger open parks away from narrow foundations.',
    heatToleranceScore: 9,
    shadeCoverageScore: 10,
    shadeLabel: 'Expansive multi-tier canopy with high transpiration cooling',
    coolingPotentialMaxC: 3.9,
    urbanHardiness: 9,
    environmentalBenefits: [
      '24-hour stomatal gas exchange supports high O₂ & cooling',
      'Keystone urban biodiversity tree supporting birds and bats',
      'Long-lived carbon sink (100+ years)',
    ],
  },
  {
    id: 'amaltas',
    name: 'Amaltas (Golden Shower)',
    scientificName: 'Cassia fistula',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Cassia_fistula_tree.jpg/640px-Cassia_fistula_tree.jpg',
    canopyTone: '#418b45',
    canopyShape: 'oval',
    idealTempMinC: 20,
    idealTempMaxC: 42,
    idealTempLabel: '20°C – 42°C',
    waterRequirement: 'Low',
    waterDetail: 'Low · Very drought-tolerant in dry summers',
    sunlightRequirement: 'Full Sun',
    sunlightDetail: 'Full Sun (6+ hrs/day)',
    growthRate: 'Moderate',
    growthDetail: 'Moderate (0.8–1.1 m/yr)',
    expectedHeight: '10 – 14 m',
    canopySpreadM: 8,
    climateAndSoil: 'Excellent for urban avenues and compact open plots; tolerates poor, dry, and alkaline soils.',
    heatToleranceScore: 9,
    shadeCoverageScore: 7,
    shadeLabel: 'Medium open-to-dense crown suited for narrow urban strips',
    coolingPotentialMaxC: 2.5,
    urbanHardiness: 9,
    environmentalBenefits: [
      'Non-invasive root system safe near sidewalks and medians',
      'Supports native bees and butterflies',
      'Low maintenance water footprint',
    ],
  },
  {
    id: 'holm-oak',
    name: 'Holm Oak',
    scientificName: 'Quercus ilex',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Quercus_ilex_in_Sicily.jpg/640px-Quercus_ilex_in_Sicily.jpg',
    canopyTone: '#2c5e3b',
    canopyShape: 'wide',
    idealTempMinC: 10,
    idealTempMaxC: 36,
    idealTempLabel: '10°C – 36°C',
    waterRequirement: 'Low',
    waterDetail: 'Low · Deep-rooted Mediterranean evergreen with strong drought resilience',
    sunlightRequirement: 'Full to Partial Sun',
    sunlightDetail: 'Full Sun to partial shade (5–7 hrs/day)',
    growthRate: 'Slow',
    growthDetail: 'Slow to Moderate (0.4–0.7 m/yr)',
    expectedHeight: '14 – 20 m',
    canopySpreadM: 12,
    climateAndSoil: 'Ideal for temperate, Mediterranean, and moderate-heat cities; tolerates calcareous and urban soils.',
    heatToleranceScore: 7,
    shadeCoverageScore: 9,
    shadeLabel: 'Dense evergreen canopy providing year-round shade',
    coolingPotentialMaxC: 2.9,
    urbanHardiness: 9,
    environmentalBenefits: [
      'High particulate matter capture on waxy evergreen leaves',
      'Year-round urban windbreak and noise buffer',
      'Supports rich urban bird and insect biodiversity',
    ],
  },
  {
    id: 'london-plane',
    name: 'London Plane',
    scientificName: 'Platanus × acerifolia',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Platanus_x_hispanica_001.jpg/640px-Platanus_x_hispanica_001.jpg',
    canopyTone: '#3c7c47',
    canopyShape: 'wide',
    idealTempMinC: 8,
    idealTempMaxC: 34,
    idealTempLabel: '8°C – 34°C',
    waterRequirement: 'Moderate',
    waterDetail: 'Moderate · Tolerates dry spells once established in deep soil',
    sunlightRequirement: 'Full to Partial Sun',
    sunlightDetail: 'Full Sun to light shade (5+ hrs/day)',
    growthRate: 'Fast',
    growthDetail: 'Fast (0.9–1.3 m/yr)',
    expectedHeight: '20 – 28 m',
    canopySpreadM: 15,
    climateAndSoil: 'Classic temperate urban street & park tree; handles compacted soil and heavy city air pollution.',
    heatToleranceScore: 7,
    shadeCoverageScore: 9,
    shadeLabel: 'Broad, high-arching canopy ideal for streets and plazas',
    coolingPotentialMaxC: 3.0,
    urbanHardiness: 10,
    environmentalBenefits: [
      'Sheds bark to expel accumulated urban soot and pollutants',
      'Significant pedestrian-level summer shade',
      'High stormwater interception capacity',
    ],
  },
  {
    id: 'red-maple',
    name: 'Red Maple',
    scientificName: 'Acer rubrum',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Acer_rubrum_001.jpg/640px-Acer_rubrum_001.jpg',
    canopyTone: '#337a52',
    canopyShape: 'oval',
    idealTempMinC: 4,
    idealTempMaxC: 29,
    idealTempLabel: '4°C – 29°C',
    waterRequirement: 'Moderate',
    waterDetail: 'Moderate to High · Prefers moist, well-drained to slightly wet soils',
    sunlightRequirement: 'Full to Partial Sun',
    sunlightDetail: 'Full Sun to partial shade (4–6 hrs/day)',
    growthRate: 'Moderate',
    growthDetail: 'Moderate to Fast (0.6–1.0 m/yr)',
    expectedHeight: '15 – 22 m',
    canopySpreadM: 11,
    climateAndSoil: 'Suited for cool to moderate temperate zones; adapts to slightly acidic urban park soils.',
    heatToleranceScore: 5,
    shadeCoverageScore: 8,
    shadeLabel: 'Balanced oval crown with dense summer foliage',
    coolingPotentialMaxC: 2.3,
    urbanHardiness: 7,
    environmentalBenefits: [
      'Maintains cool microclimates in moderate residential zones',
      'High stormwater runoff absorption',
      'Early-season nectar source for urban bees',
    ],
  },
  {
    id: 'khejri',
    name: 'Khejri (Desert Prosopis)',
    scientificName: 'Prosopis cineraria',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Prosopis_cineraria_tree.jpg/640px-Prosopis_cineraria_tree.jpg',
    canopyTone: '#4b7e43',
    canopyShape: 'oval',
    idealTempMinC: 26,
    idealTempMaxC: 49,
    idealTempLabel: '26°C – 49°C',
    waterRequirement: 'Low',
    waterDetail: 'Low · Extreme drought survivor (<300 mm/yr rainfall)',
    sunlightRequirement: 'Full Sun',
    sunlightDetail: 'Full intense Sun (8+ hrs/day)',
    growthRate: 'Moderate',
    growthDetail: 'Slow to Moderate (0.5–0.8 m/yr)',
    expectedHeight: '8 – 13 m',
    canopySpreadM: 8,
    climateAndSoil: 'Built for extreme-heat arid zones; deep taproot thrives in sandy, nutrient-poor, alkaline soils.',
    heatToleranceScore: 10,
    shadeCoverageScore: 7,
    shadeLabel: 'Resilient feathery crown that survives extreme heatwaves',
    coolingPotentialMaxC: 2.4,
    urbanHardiness: 10,
    environmentalBenefits: [
      'Fixes nitrogen and stabilizes dry topsoil against dust storms',
      'Survives extreme heat where other urban trees fail',
      'Minimal irrigation demand after year one',
    ],
  },
  {
    id: 'jacaranda',
    name: 'Jacaranda',
    scientificName: 'Jacaranda mimosifolia',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Jacaranda_mimosifolia_tree.jpg/640px-Jacaranda_mimosifolia_tree.jpg',
    canopyTone: '#3c8559',
    canopyShape: 'wide',
    idealTempMinC: 16,
    idealTempMaxC: 36,
    idealTempLabel: '16°C – 36°C',
    waterRequirement: 'Moderate',
    waterDetail: 'Moderate · Drought-tolerant once established; avoid waterlogging',
    sunlightRequirement: 'Full Sun',
    sunlightDetail: 'Full Sun (6+ hrs/day)',
    growthRate: 'Fast',
    growthDetail: 'Fast (0.9–1.3 m/yr)',
    expectedHeight: '12 – 16 m',
    canopySpreadM: 12,
    climateAndSoil: 'Ideal for moderate-to-warm subtropical cities with well-drained sandy loam.',
    heatToleranceScore: 8,
    shadeCoverageScore: 8,
    shadeLabel: 'Spreading fern-like canopy offering dappled cooling shade',
    coolingPotentialMaxC: 2.7,
    urbanHardiness: 8,
    environmentalBenefits: [
      'Fast canopy establishment for moderate-heat neighborhoods',
      'High aesthetic & community stewardship value',
      'Supports urban pollinators during spring/summer bloom',
    ],
  },
  {
    id: 'ashok',
    name: 'False Ashoka (Mast Tree)',
    scientificName: 'Monoon longifolium',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Polyalthia_longifolia_trees.jpg/640px-Polyalthia_longifolia_trees.jpg',
    canopyTone: '#1f6d43',
    canopyShape: 'tall',
    idealTempMinC: 20,
    idealTempMaxC: 42,
    idealTempLabel: '20°C – 42°C',
    waterRequirement: 'Moderate',
    waterDetail: 'Moderate · Regular watering in first 2 years, then hardy',
    sunlightRequirement: 'Full to Partial Sun',
    sunlightDetail: 'Full Sun to partial shade (5+ hrs/day)',
    growthRate: 'Moderate',
    growthDetail: 'Moderate (0.7–1.0 m/yr)',
    expectedHeight: '12 – 18 m',
    canopySpreadM: 5,
    climateAndSoil: 'Suited for tight urban corridors, medians, and perimeter buffers in warm-to-hot cities.',
    heatToleranceScore: 8,
    shadeCoverageScore: 7,
    shadeLabel: 'Dense columnar evergreen foliage for tight urban spaces',
    coolingPotentialMaxC: 2.2,
    urbanHardiness: 9,
    environmentalBenefits: [
      'Excellent acoustic (noise) and dust barrier along roads',
      'Compact root & crown footprint fits narrow spaces',
      'Year-round evergreen visual & thermal buffering',
    ],
  },
];

export const HEAT_LEVEL_META: Record<
  HeatLevel,
  { label: string; color: string; border: string; bgTint: string; description: string }
> = {
  cool: {
    label: 'Cool Zone',
    color: '#2563eb',
    border: '#1d4ed8',
    bgTint: '#eff6ff',
    description: 'Lower surface temperature relative to the city; focus on maintaining canopy & biodiversity.',
  },
  moderate: {
    label: 'Moderate Heat',
    color: '#eab308',
    border: '#ca8a04',
    bgTint: '#fefce8',
    description: 'Warming urban zone; proactive shade planting prevents future heat-island escalation.',
  },
  hot: {
    label: 'Hot Zone',
    color: '#f97316',
    border: '#ea580c',
    bgTint: '#fff7ed',
    description: 'Elevated surface heat; prioritize fast-growing, heat-hardy shade trees.',
  },
  extreme: {
    label: 'Extremely Hot',
    color: '#dc2626',
    border: '#b91c1c',
    bgTint: '#fef2f2',
    description: 'Critical urban heat island; requires extreme heat- & drought-tolerant canopy species.',
  },
};

export function recommendTreesForCell(cell: HeatCellMetrics, limit = 5): TreeRecommendation[] {
  const lst = cell.lstCelsius;
  const ndvi = cell.ndvi;
  const openPct = cell.openLandPct ?? 25;
  const isDenseBuilt = (cell.ndbi ?? 0) > 0.05 || openPct < 20;
  const isHotOrExtreme = cell.heatLevel === 'hot' || cell.heatLevel === 'extreme';

  const scored = TREE_SPECIES_DB.map((species) => {
    // 1. Temperature match (0-45 pts)
    const idealMid = (species.idealTempMinC + species.idealTempMaxC) / 2;
    const halfSpan = Math.max(4, (species.idealTempMaxC - species.idealTempMinC) / 2);
    let tempScore = 45;
    if (lst < species.idealTempMinC) {
      const diff = species.idealTempMinC - lst;
      tempScore = Math.max(4, 45 - diff * 3.8);
    } else if (lst > species.idealTempMaxC) {
      const diff = lst - species.idealTempMaxC;
      tempScore = Math.max(2, 45 - diff * 5.0);
    } else {
      const distFromMid = Math.abs(lst - idealMid) / halfSpan;
      tempScore = 45 - distFromMid * 8;
    }

    // 2. Heat tolerance & cooling need fit (0-25 pts)
    const coolingNeed = isHotOrExtreme ? 1 : cell.heatLevel === 'moderate' ? 0.65 : 0.35;
    const heatFit =
      (species.heatToleranceScore / 10) * (15 * coolingNeed + 5) +
      (species.shadeCoverageScore / 10) * (isHotOrExtreme ? 10 : 6);

    // 3. Site & space / urban hardiness fit (0-20 pts)
    let spaceFit = (species.urbanHardiness / 10) * 12;
    if (isDenseBuilt && species.canopySpreadM > 15) {
      spaceFit -= 5; // Very wide crowns need more open ground
    } else if (!isDenseBuilt && species.canopySpreadM >= 11) {
      spaceFit += 7; // Open land rewards wide-canopy shade trees
    } else if (isDenseBuilt && species.canopySpreadM <= 12) {
      spaceFit += 6; // Compact/medium crowns fit tighter urban cells
    }

    // 4. Water resilience bonus in hot/dry/low-NDVI zones (0-10 pts)
    let waterFit = 6;
    if (ndvi < 0.2 || isHotOrExtreme) {
      waterFit = species.waterRequirement === 'Low' ? 10 : species.waterRequirement === 'Moderate' ? 6 : 2;
    } else {
      waterFit = species.waterRequirement === 'Moderate' ? 9 : species.waterRequirement === 'Low' ? 8 : 7;
    }

    const total = Math.round(Math.max(18, Math.min(99, tempScore + heatFit + spaceFit + waterFit)));

    // Compute dynamic Heat Reduction Prediction over time
    const heatIntensityFactor = Math.max(0.45, Math.min(1.25, (lst - 18) / 22));
    const openLandFactor = openPct >= 30 ? 1.1 : openPct >= 15 ? 0.92 : 0.78;
    const maxDrop = Number((species.coolingPotentialMaxC * heatIntensityFactor * openLandFactor).toFixed(1));
    const year1C = Number((maxDrop * 0.18).toFixed(1));
    const year3C = Number((maxDrop * 0.48).toFixed(1));
    const year5C = Number((maxDrop * 0.76).toFixed(1));
    const year10C = maxDrop;

    const matchBadge: TreeRecommendation['matchBadge'] =
      total >= 84 ? 'Top Match' : total >= 70 ? 'Strong Fit' : 'Suitable';

    const tempInIdealRange = lst >= species.idealTempMinC && lst <= species.idealTempMaxC;

    const whyThisTree = {
      summary: tempInIdealRange
        ? `At ${lst.toFixed(1)}°C surface temperature, ${species.name} operates squarely inside its optimal ${species.idealTempLabel} thermal window.`
        : lst > species.idealTempMaxC
          ? `${species.name} is near the upper limit of its ${species.idealTempLabel} range at ${lst.toFixed(1)}°C and will require initial mulching and watering.`
          : `${species.name} handles ${lst.toFixed(1)}°C well with steady establishment care.`,
      heatTolerance: `Heat tolerance ${species.heatToleranceScore}/10 — ${
        species.heatToleranceScore >= 9
          ? 'built for intense urban heat islands and high solar radiation.'
          : species.heatToleranceScore >= 7
            ? 'reliably handles warm urban summers and reflected pavement heat.'
            : 'suited for milder thermal zones without extreme heat stress.'
      }`,
      shadeCoverage: `${species.shadeLabel}. ${
        ndvi < 0.25
          ? `With low local vegetation (NDVI ${ndvi.toFixed(2)}), its ${species.canopySpreadM} m crown directly shades exposed heat-absorbing surfaces.`
          : `Complements existing greenery (NDVI ${ndvi.toFixed(2)}) by layering overhead canopy cooling.`
      }`,
      waterNeeds: `${species.waterDetail}. ${
        isHotOrExtreme
          ? 'Low-to-moderate irrigation demand lowers maintenance cost in high-heat zones.'
          : 'Matches local moisture availability once roots establish.'
      }`,
      environmentalBenefits: species.environmentalBenefits.join(' · '),
    };

    const heatReduction: HeatReductionTimeline = {
      year1C,
      year3C,
      year5C,
      year10C,
      projectedLstYear5C: Number((lst - year5C).toFixed(1)),
      projectedLstYear10C: Number((lst - year10C).toFixed(1)),
      canopyRadiusM: Number((species.canopySpreadM / 2).toFixed(1)),
      note: `Estimated localized microclimate & surface cooling from a cluster of ${species.name} trees (${species.growthRate.toLowerCase()} growth, ${species.canopySpreadM} m mature spread). Actual cooling depends on planting density and irrigation.`,
    };

    return {
      species,
      suitabilityScore: total,
      matchBadge,
      whyThisTree,
      heatReduction,
    };
  });

  return scored
    .sort((a, b) => b.suitabilityScore - a.suitabilityScore)
    .slice(0, limit)
    .map((item, idx) => ({ ...item, rank: idx + 1 }));
}
