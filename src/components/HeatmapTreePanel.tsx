import { useEffect, useMemo, useState } from 'react';
import {
  Droplets,
  Flame,
  Info,
  Leaf,
  MapPin,
  Ruler,
  Satellite,
  ShieldAlert,
  Sparkles,
  Sun,
  Thermometer,
  Trees,
  TrendingDown,
} from 'lucide-react';
import {
  HEAT_LEVEL_META,
  HeatCellMetrics,
  HeatLevel,
  TreeRecommendation,
  TreeSpecies,
  recommendTreesForCell,
} from '../utils/treeRecommender';

export type SelectedHeatCell = HeatCellMetrics & {
  id: string;
  lat: number;
  lon: number;
  row?: number;
  column?: number;
  plantationCandidate?: boolean;
  prioritySignal?: boolean;
};

export type HeatZoneCounts = Record<HeatLevel, number> & {
  prioritySites: number;
};

type PlantationSuggestions = {
  answer: string;
  roadFeatureCount: number;
  roadFeatures: Array<{
    name: string;
    highway?: string;
    areaHighway?: string;
    landuse?: string;
    access?: string;
    lanes?: string;
    center?: { lat: number; lon: number };
  }>;
  roadsNote: string;
  source: string;
};

type Props = {
  hasHeatmap: boolean;
  heatBusy: boolean;
  selectedCell?: SelectedHeatCell;
  zoneCounts: HeatZoneCounts;
  topCells: SelectedHeatCell[];
  onSelectCell: (cell: SelectedHeatCell) => void;
  plantationBusy: boolean;
  plantationError: string;
  plantationSuggestions?: PlantationSuggestions;
  onGenerateAiPlan: () => void;
};

function TreeIllustration({ species }: { species: TreeSpecies }) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [species.id]);

  if (!imgFailed && species.imageUrl) {
    return (
      <img
        src={species.imageUrl}
        alt={species.name}
        className="tree-thumb-img"
        loading="lazy"
        onError={() => setImgFailed(true)}
      />
    );
  }

  // Crisp botanical SVG fallback when offline or image blocked
  return (
    <svg viewBox="0 0 80 80" className="tree-thumb-svg" aria-label={species.name}>
      <rect width="80" height="80" rx="10" fill="#eef6f0" />
      <rect x="36" y="48" width="8" height="22" rx="2" fill="#7c5838" />
      {species.canopyShape === 'tall' ? (
        <>
          <ellipse cx="40" cy="34" rx="14" ry="24" fill={species.canopyTone} />
          <ellipse cx="36" cy="28" rx="8" ry="16" fill="#4aa065" opacity="0.45" />
        </>
      ) : species.canopyShape === 'umbrella' ? (
        <>
          <ellipse cx="40" cy="32" rx="28" ry="14" fill={species.canopyTone} />
          <ellipse cx="34" cy="28" rx="18" ry="9" fill="#52ad6d" opacity="0.45" />
        </>
      ) : (
        <>
          <circle cx="40" cy="32" r="20" fill={species.canopyTone} />
          <circle cx="31" cy="35" r="13" fill={species.canopyTone} />
          <circle cx="49" cy="35" r="13" fill={species.canopyTone} />
          <circle cx="35" cy="26" r="10" fill="#54b06f" opacity="0.4" />
        </>
      )}
    </svg>
  );
}

export function HeatmapTreePanel({
  hasHeatmap,
  heatBusy,
  selectedCell,
  zoneCounts,
  topCells,
  onSelectCell,
  plantationBusy,
  plantationError,
  plantationSuggestions,
  onGenerateAiPlan,
}: Props) {
  const recommendations = useMemo<TreeRecommendation[]>(() => {
    if (!selectedCell) return [];
    return recommendTreesForCell(selectedCell, 5);
  }, [selectedCell]);

  const [activeTreeId, setActiveTreeId] = useState<string>('');
  const [treeCount, setTreeCount] = useState<number>(10);

  useEffect(() => {
    if (recommendations.length > 0) {
      setActiveTreeId(recommendations[0].species.id);
    } else {
      setActiveTreeId('');
    }
  }, [selectedCell?.id, recommendations]);

  const activeRec = useMemo(
    () => recommendations.find((r) => r.species.id === activeTreeId) || recommendations[0],
    [recommendations, activeTreeId]
  );

  // Scale cooling slightly with tree cluster count (diminishing returns beyond ~25 trees per cell micro-site)
  const clusterMultiplier = useMemo(() => {
    const clamped = Math.max(1, Math.min(50, treeCount));
    return Number((0.45 + 0.55 * Math.min(1, Math.log10(clamped + 1) / Math.log10(26))).toFixed(2));
  }, [treeCount]);

  if (!hasHeatmap) {
    return (
      <>
        <div className="insights-header">
          <div>
            <div className="eyebrow">TREE RECOMMENDATION ENGINE</div>
            <h2>Heat + Canopy Planner</h2>
          </div>
          <span className="live-tag">
            <Trees size={13} /> SMART RANKING
          </span>
        </div>
        <div className="snapshot-note">
          <Satellite size={16} />
          <span>
            Select a country, state, and city on the left, then click <strong>Analyse city</strong>. Click any heatmap cell to get ranked tree recommendations and cooling projections.
          </span>
        </div>
        <div className="heatmap-empty-guide">
          <strong>What this system analyses</strong>
          <ul>
            <li>4-tier heat intensity (Blue → Yellow → Orange → Red)</li>
            <li>Priority planting zones with high heat &amp; open ground</li>
            <li>Ranked tree species matched to local temperature &amp; soil</li>
            <li>1-to-10 year temperature reduction estimates</li>
          </ul>
        </div>
        <div className="integrity-footer">
          <span className="live-dot" /> Data-driven tree suitability model
        </div>
      </>
    );
  }

  const heatMeta = selectedCell ? HEAT_LEVEL_META[selectedCell.heatLevel] : undefined;

  return (
    <>
      <div className="insights-header">
        <div>
          <div className="eyebrow">TREE RECOMMENDATION ENGINE</div>
          <h2>Smart Plantation Plan</h2>
        </div>
        <span className="live-tag">
          <Trees size={13} /> {recommendations.length} SPECIES
        </span>
      </div>

      {/* Heat-level & Priority Counters */}
      <div className="heat-zone-counters" aria-label="Heat zone counters">
        <div className="zone-counter cool">
          <i />
          <span>Cool</span>
          <strong>{zoneCounts.cool}</strong>
        </div>
        <div className="zone-counter moderate">
          <i />
          <span>Moderate</span>
          <strong>{zoneCounts.moderate}</strong>
        </div>
        <div className="zone-counter hot">
          <i />
          <span>Hot</span>
          <strong>{zoneCounts.hot}</strong>
        </div>
        <div className="zone-counter extreme">
          <i />
          <span>Extreme</span>
          <strong>{zoneCounts.extreme}</strong>
        </div>
      </div>

      {/* Priority Planting Locations Quick-Selector */}
      {topCells.length > 0 && (
        <div className="priority-strip">
          <div className="priority-strip-head">
            <span>
              <MapPin size={12} /> Priority planting sites ({zoneCounts.prioritySites})
            </span>
            <small>Click map or pick site</small>
          </div>
          <div className="priority-pills">
            {topCells.slice(0, 4).map((cell, idx) => {
              const isSelected = selectedCell?.id === cell.id;
              const meta = HEAT_LEVEL_META[cell.heatLevel];
              return (
                <button
                  key={cell.id}
                  type="button"
                  className={`priority-pill ${isSelected ? 'active' : ''}`}
                  onClick={() => onSelectCell(cell)}
                >
                  <span className="pill-dot" style={{ background: meta.color }} />
                  <span>
                    Site #{idx + 1} · {cell.lstCelsius.toFixed(1)}°C
                  </span>
                  <strong>{cell.plantingScore ?? 0}</strong>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Selected Cell Summary */}
      {selectedCell && heatMeta && (
        <div
          className="selected-cell-card"
          style={{ borderColor: `${heatMeta.color}55`, background: heatMeta.bgTint }}
        >
          <div className="selected-cell-head">
            <span className="heat-badge" style={{ background: heatMeta.color }}>
              <Flame size={11} /> {heatMeta.label}
            </span>
            <span className="priority-score-tag">
              Priority {selectedCell.plantingScore ?? '—'}/100
            </span>
          </div>
          <div className="selected-cell-metrics">
            <div>
              <span>Surface Temp</span>
              <strong>{selectedCell.lstCelsius.toFixed(1)} °C</strong>
            </div>
            <div>
              <span>NDVI (Green)</span>
              <strong>{selectedCell.ndvi.toFixed(2)}</strong>
            </div>
            <div>
              <span>Open Land</span>
              <strong>
                {selectedCell.openLandPct !== undefined ? `${selectedCell.openLandPct}%` : '—'}
              </strong>
            </div>
          </div>
          <p className="selected-cell-desc">{heatMeta.description}</p>
        </div>
      )}

      {/* Ranked Tree Recommendations */}
      {recommendations.length > 0 && (
        <div className="tree-rec-section">
          <div className="section-subhead">
            <span>RANKED SUITABLE TREES</span>
            <small>Click a tree for details</small>
          </div>

          <div className="tree-list">
            {recommendations.map((rec) => {
              const isSelected = activeRec?.species.id === rec.species.id;
              return (
                <button
                  key={rec.species.id}
                  type="button"
                  className={`tree-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => setActiveTreeId(rec.species.id)}
                >
                  <div className="tree-card-thumb">
                    <TreeIllustration species={rec.species} />
                    <span className="tree-rank-badge">#{rec.rank}</span>
                  </div>
                  <div className="tree-card-body">
                    <div className="tree-card-top">
                      <div>
                        <strong>{rec.species.name}</strong>
                        <small className="sci-name">{rec.species.scientificName}</small>
                      </div>
                      <span className="suitability-pill">
                        {rec.suitabilityScore}%
                      </span>
                    </div>
                    <div className="tree-quick-tags">
                      <span>
                        <Thermometer size={11} /> {rec.species.idealTempLabel}
                      </span>
                      <span>
                        <Droplets size={11} /> {rec.species.waterRequirement}
                      </span>
                      <span>
                        <TrendingDown size={11} /> -{rec.heatReduction.year5C}°C (5yr)
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Detailed Inspector for Selected Tree */}
      {activeRec && selectedCell && (
        <div className="tree-detail-panel">
          <div className="tree-detail-header">
            <div className="tree-detail-thumb">
              <TreeIllustration species={activeRec.species} />
            </div>
            <div>
              <span className="match-badge">{activeRec.matchBadge} · {activeRec.suitabilityScore}% Fit</span>
              <h3>{activeRec.species.name}</h3>
              <small>{activeRec.species.scientificName}</small>
            </div>
          </div>

          {/* 4. Tree Selection Specs */}
          <div className="tree-specs-grid">
            <div>
              <span><Thermometer size={12} /> Ideal Temp</span>
              <strong>{activeRec.species.idealTempLabel}</strong>
            </div>
            <div>
              <span><Droplets size={12} /> Water Needs</span>
              <strong>{activeRec.species.waterRequirement}</strong>
              <small>{activeRec.species.waterDetail}</small>
            </div>
            <div>
              <span><Sun size={12} /> Sunlight</span>
              <strong>{activeRec.species.sunlightRequirement}</strong>
              <small>{activeRec.species.sunlightDetail}</small>
            </div>
            <div>
              <span><Ruler size={12} /> Growth &amp; Height</span>
              <strong>{activeRec.species.expectedHeight}</strong>
              <small>{activeRec.species.growthDetail}</small>
            </div>
          </div>

          <div className="climate-soil-box">
            <strong>Local Climate &amp; Soil Suitability</strong>
            <p>{activeRec.species.climateAndSoil}</p>
          </div>

          {/* 5. Why This Tree? */}
          <div className="why-tree-box">
            <div className="why-tree-title">
              <Sparkles size={13} /> Why This Tree?
            </div>
            <p className="why-summary">{activeRec.whyThisTree.summary}</p>
            <ul className="why-list">
              <li>
                <strong>Heat Tolerance:</strong> {activeRec.whyThisTree.heatTolerance}
              </li>
              <li>
                <strong>Shade Coverage:</strong> {activeRec.whyThisTree.shadeCoverage}
              </li>
              <li>
                <strong>Water Needs:</strong> {activeRec.whyThisTree.waterNeeds}
              </li>
              <li>
                <strong>Environmental Benefits:</strong> {activeRec.whyThisTree.environmentalBenefits}
              </li>
            </ul>
          </div>

          {/* 6. Heat Reduction Prediction */}
          <div className="cooling-prediction-box">
            <div className="cooling-head">
              <span>
                <TrendingDown size={13} /> Heat Reduction Prediction
              </span>
              <span className="cooling-count-badge">{treeCount} trees</span>
            </div>
            <label className="tree-count-slider">
              <span>Planting cluster size: <strong>{treeCount} trees</strong></span>
              <input
                type="range"
                min={1}
                max={50}
                value={treeCount}
                onChange={(e) => setTreeCount(Number(e.target.value))}
              />
            </label>
            <div className="cooling-timeline">
              {[
                { label: 'Year 1', drop: activeRec.heatReduction.year1C },
                { label: 'Year 3', drop: activeRec.heatReduction.year3C },
                { label: 'Year 5', drop: activeRec.heatReduction.year5C },
                { label: 'Year 10', drop: activeRec.heatReduction.year10C },
              ].map((step) => {
                const scaledDrop = Number((step.drop * clusterMultiplier).toFixed(1));
                const projectedTemp = Number((selectedCell.lstCelsius - scaledDrop).toFixed(1));
                return (
                  <div key={step.label} className="cooling-step">
                    <span>{step.label}</span>
                    <strong>-{scaledDrop}°C</strong>
                    <small>{projectedTemp}°C</small>
                  </div>
                );
              })}
            </div>
            <p className="cooling-note">
              <Info size={11} /> {activeRec.heatReduction.note}
            </p>
          </div>
        </div>
      )}

      {/* Optional AI + OSM Roadway Site Plan */}
      <details className="ai-site-plan-details">
        <summary>
          <Leaf size={13} /> AI + OpenStreetMap Roadway Check
        </summary>
        <div className="planting-suggestions-card">
          <button
            className="primary-action suggestion-action"
            disabled={!hasHeatmap || heatBusy || plantationBusy}
            onClick={onGenerateAiPlan}
          >
            {plantationBusy
              ? 'Reviewing map and road data…'
              : plantationSuggestions
                ? 'Refresh AI road & site plan'
                : 'Generate AI road & site plan'}
          </button>
          {plantationError && <p className="inline-error">{plantationError}</p>}
          {plantationSuggestions && (
            <div className="planting-suggestion-result">
              <div className="suggestion-source">
                <strong>
                  {plantationSuggestions.roadFeatureCount} nearby mapped road or green-strip features
                </strong>
                <small>{plantationSuggestions.roadsNote}</small>
              </div>
              <p>{plantationSuggestions.answer}</p>
            </div>
          )}
          <div className="suggestion-road-guidance">
            <strong>
              <ShieldAlert size={11} /> Roadside &amp; utility check
            </strong>
            <p>
              Verify municipal right-of-way, buried utilities, sightlines, and root space before planting along medians or verges.
            </p>
          </div>
        </div>
      </details>

      <div className="integrity-footer">
        <span className="live-dot" /> Satellite LST + NDVI + ESA WorldCover
      </div>
    </>
  );
}
