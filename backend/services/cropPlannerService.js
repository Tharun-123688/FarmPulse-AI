import { getLocationWeather } from './weatherService.js'

export const SOIL_TYPES = [
  { value: 'alluvial', label: 'Alluvial Soil' },
  { value: 'black', label: 'Black Cotton Soil (Vertisol)' },
  { value: 'red', label: 'Red & Yellow Soil' },
  { value: 'laterite', label: 'Laterite Soil' },
  { value: 'loamy', label: 'Loamy Soil' },
  { value: 'sandy', label: 'Sandy / Arid Soil' },
  { value: 'clayey', label: 'Clayey Soil' },
]

export const SEASONS = [
  { value: 'kharif', label: 'Kharif (Monsoon: Jun – Oct)' },
  { value: 'rabi', label: 'Rabi (Winter: Oct – Mar)' },
  { value: 'zaid', label: 'Zaid (Summer: Mar – Jun)' },
]

export const WATER_LEVELS = [
  { value: 'low', label: 'Low (Rainfed / Limited Moisture)' },
  { value: 'moderate', label: 'Moderate (Supplemental Irrigation)' },
  { value: 'high', label: 'High (Assured / Regular Irrigation)' },
]

export const AREA_UNITS = [
  { value: 'acres', label: 'Acres' },
  { value: 'hectares', label: 'Hectares' },
]

const SOIL_LABEL_MAP = Object.fromEntries(SOIL_TYPES.map((s) => [s.value, s.label]))
const SEASON_LABEL_MAP = Object.fromEntries(SEASONS.map((s) => [s.value, s.label]))
const WATER_LABEL_MAP = Object.fromEntries(WATER_LEVELS.map((w) => [w.value, w.label]))

/**
 * Verified general agronomic crop reference profiles.
 * Note: Yield, cultivation cost, market price, and profit are intentionally NOT
 * fabricated here because they depend on local seed variety, soil testing, and
 * regional market rates.
 */
const CROP_REFERENCE_PROFILES = [
  {
    id: 'rice-paddy',
    name: 'Paddy (Rice)',
    category: 'Cereal',
    seasons: ['kharif'],
    preferredSoils: ['alluvial', 'clayey', 'loamy'],
    adaptableSoils: ['red', 'laterite'],
    waterNeed: 'high',
    idealTempC: [22, 35],
    heatTolerance: 'moderate',
    waterloggingSensitive: false,
    sowingWindow: 'June – July (with monsoon onset or assured nursery irrigation)',
    soilNote: 'Retains standing moisture well in alluvial, clayey, and fertile loamy soils.',
    waterNote: 'Requires high, consistent moisture throughout vegetative and grain-filling stages.',
    rotationTip: 'Follow with a winter pulse (such as Chickpea or Lentil) to restore soil nitrogen.',
  },
  {
    id: 'maize',
    name: 'Maize (Corn)',
    category: 'Cereal',
    seasons: ['kharif', 'rabi', 'zaid'],
    preferredSoils: ['loamy', 'alluvial', 'red'],
    adaptableSoils: ['black', 'sandy'],
    waterNeed: 'moderate',
    idealTempC: [18, 34],
    heatTolerance: 'moderate',
    waterloggingSensitive: true,
    sowingWindow: 'Kharif: Jun – Jul | Rabi: Oct – Nov | Zaid: Feb – Mar',
    soilNote: 'Thrives in well-drained, fertile loamy and alluvial soils without waterlogging.',
    waterNote: 'Performs reliably with moderate moisture and critical-stage irrigation at tasseling.',
    rotationTip: 'Intercropping or rotating with legumes helps balance nutrient uptake.',
  },
  {
    id: 'pearl-millet',
    name: 'Pearl Millet (Bajra)',
    category: 'Cereal',
    seasons: ['kharif', 'zaid'],
    preferredSoils: ['sandy', 'red', 'loamy'],
    adaptableSoils: ['black', 'alluvial'],
    waterNeed: 'low',
    idealTempC: [24, 40],
    heatTolerance: 'high',
    waterloggingSensitive: true,
    sowingWindow: 'Kharif: Jun – Jul | Summer/Zaid: Mar – Apr',
    soilNote: 'Well suited to light-textured sandy, red, and well-drained loamy soils.',
    waterNote: 'Drought-resilient crop suited to low-rainfall or limited-irrigation conditions.',
    rotationTip: 'Pair or rotate with drought-tolerant pulses such as Green Gram (Moong).',
  },
  {
    id: 'sorghum',
    name: 'Sorghum (Jowar)',
    category: 'Cereal',
    seasons: ['kharif', 'rabi'],
    preferredSoils: ['black', 'red', 'loamy'],
    adaptableSoils: ['alluvial', 'sandy'],
    waterNeed: 'low',
    idealTempC: [20, 38],
    heatTolerance: 'high',
    waterloggingSensitive: true,
    sowingWindow: 'Kharif: Jun – Jul | Rabi: Sep – Oct',
    soilNote: 'Adapts especially well to deep black cotton soils and medium red/loamy soils.',
    waterNote: 'Tolerates dry spells and establishes well under low-to-moderate moisture.',
    rotationTip: 'Works well in rotation with Pigeon Pea, Soybean, or Chickpea.',
  },
  {
    id: 'soybean',
    name: 'Soybean',
    category: 'Oilseed / Legume',
    seasons: ['kharif'],
    preferredSoils: ['black', 'loamy', 'alluvial'],
    adaptableSoils: ['red'],
    waterNeed: 'moderate',
    idealTempC: [20, 33],
    heatTolerance: 'moderate',
    waterloggingSensitive: true,
    sowingWindow: 'Late June – July (after sufficient monsoon moisture)',
    soilNote: 'Performs best in well-drained black and fertile loamy soils with neutral pH.',
    waterNote: 'Needs moderate moisture during germination and pod filling, avoiding waterlogging.',
    rotationTip: 'Fixes atmospheric nitrogen, benefiting subsequent Rabi Wheat or Chickpea.',
  },
  {
    id: 'cotton',
    name: 'Cotton',
    category: 'Fiber Crop',
    seasons: ['kharif'],
    preferredSoils: ['black', 'alluvial'],
    adaptableSoils: ['red', 'loamy'],
    waterNeed: 'moderate',
    idealTempC: [22, 37],
    heatTolerance: 'high',
    waterloggingSensitive: true,
    sowingWindow: 'May – July (depending on irrigation and regional monsoon timing)',
    soilNote: 'Deep moisture-retentive black cotton soils and deep alluvial soils support root growth.',
    waterNote: 'Needs moderate moisture and good drainage; boll development suffers in waterlogged fields.',
    rotationTip: 'Rotate with cereals or pulses to reduce soil-borne pest pressure.',
  },
  {
    id: 'groundnut',
    name: 'Groundnut (Peanut)',
    category: 'Oilseed / Legume',
    seasons: ['kharif', 'zaid'],
    preferredSoils: ['sandy', 'red', 'loamy'],
    adaptableSoils: ['alluvial', 'laterite'],
    waterNeed: 'moderate',
    idealTempC: [22, 35],
    heatTolerance: 'moderate',
    waterloggingSensitive: true,
    sowingWindow: 'Kharif: Jun – Jul | Summer/Zaid: Jan – Mar',
    soilNote: 'Friable sandy-loam and red soils allow easy peg penetration and clean pod development.',
    waterNote: 'Requires moderate moisture, especially during flowering and pegging.',
    rotationTip: 'Legume roots contribute nitrogen to the soil for the next cereal crop.',
  },
  {
    id: 'pigeon-pea',
    name: 'Pigeon Pea (Tur / Arhar)',
    category: 'Pulse',
    seasons: ['kharif'],
    preferredSoils: ['black', 'red', 'loamy'],
    adaptableSoils: ['alluvial', 'laterite'],
    waterNeed: 'low',
    idealTempC: [22, 38],
    heatTolerance: 'high',
    waterloggingSensitive: true,
    sowingWindow: 'June – July',
    soilNote: 'Deep taproot thrives in well-drained black, red, and loamy soils.',
    waterNote: 'Low water requirement once established; sensitive to prolonged standing water.',
    rotationTip: 'Improves soil structure and nitrogen availability for following seasons.',
  },
  {
    id: 'finger-millet',
    name: 'Finger Millet (Ragi)',
    category: 'Millet',
    seasons: ['kharif', 'rabi'],
    preferredSoils: ['red', 'laterite', 'loamy'],
    adaptableSoils: ['sandy', 'alluvial'],
    waterNeed: 'low',
    idealTempC: [20, 35],
    heatTolerance: 'high',
    waterloggingSensitive: true,
    sowingWindow: 'Kharif: Jun – Jul | Rabi (Southern regions): Sep – Nov',
    soilNote: 'Well adapted to red, lateritic, and light loamy soils.',
    waterNote: 'Resilient under low-to-moderate moisture regimes.',
    rotationTip: 'Frequently rotated or intercropped with pulses or oilseeds.',
  },
  {
    id: 'wheat',
    name: 'Wheat',
    category: 'Cereal',
    seasons: ['rabi'],
    preferredSoils: ['alluvial', 'loamy', 'clayey'],
    adaptableSoils: ['black'],
    waterNeed: 'high',
    idealTempC: [12, 26],
    heatTolerance: 'low',
    waterloggingSensitive: true,
    sowingWindow: 'November – early December',
    soilNote: 'Performs best in fertile, well-structured alluvial and clay-loam soils.',
    waterNote: 'Needs assured irrigation at critical stages (especially crown root initiation and grain filling).',
    rotationTip: 'Commonly follows Kharif Paddy, Maize, or Soybean in annual rotation.',
  },
  {
    id: 'chickpea',
    name: 'Chickpea (Chana)',
    category: 'Pulse',
    seasons: ['rabi'],
    preferredSoils: ['black', 'loamy', 'alluvial'],
    adaptableSoils: ['red', 'sandy'],
    waterNeed: 'low',
    idealTempC: [15, 29],
    heatTolerance: 'moderate',
    waterloggingSensitive: true,
    sowingWindow: 'October – November',
    soilNote: 'Retained residual moisture in black and medium loamy soils supports deep rooting.',
    waterNote: 'Low water demand; excessive irrigation can encourage vegetative overgrowth over pods.',
    rotationTip: 'Fixes nitrogen naturally, enriching soil fertility after Kharif cereals.',
  },
  {
    id: 'mustard',
    name: 'Mustard (Rapeseed-Mustard)',
    category: 'Oilseed',
    seasons: ['rabi'],
    preferredSoils: ['alluvial', 'loamy', 'sandy'],
    adaptableSoils: ['black', 'red'],
    waterNeed: 'low',
    idealTempC: [12, 27],
    heatTolerance: 'low',
    waterloggingSensitive: true,
    sowingWindow: 'October – early November',
    soilNote: 'Well suited to light-to-medium alluvial, loamy, and sandy-loam soils.',
    waterNote: 'Needs low-to-moderate moisture (often 1–2 supplemental irrigations at flowering/pod fill).',
    rotationTip: 'Fits smoothly after Kharif Maize, Pearl Millet, or short-duration Paddy.',
  },
  {
    id: 'lentil',
    name: 'Lentil (Masoor)',
    category: 'Pulse',
    seasons: ['rabi'],
    preferredSoils: ['alluvial', 'loamy', 'clayey'],
    adaptableSoils: ['black'],
    waterNeed: 'low',
    idealTempC: [12, 27],
    heatTolerance: 'low',
    waterloggingSensitive: true,
    sowingWindow: 'October – November',
    soilNote: 'Thrives in alluvial and medium-heavy loamy soils with residual Kharif moisture.',
    waterNote: 'Low water demand; avoids waterlogging.',
    rotationTip: 'Valuable winter pulse following rice or maize to restore soil nitrogen.',
  },
  {
    id: 'potato',
    name: 'Potato',
    category: 'Tuber / Vegetable',
    seasons: ['rabi'],
    preferredSoils: ['loamy', 'alluvial', 'sandy'],
    adaptableSoils: ['red'],
    waterNeed: 'high',
    idealTempC: [14, 26],
    heatTolerance: 'low',
    waterloggingSensitive: true,
    sowingWindow: 'October – November',
    soilNote: 'Loose, well-aerated sandy-loam and alluvial soils support uniform tuber formation.',
    waterNote: 'Requires regular, light irrigation without waterlogging during tuber bulking.',
    rotationTip: 'Avoid planting consecutive solanaceous crops to limit soil-borne disease buildup.',
  },
  {
    id: 'green-gram',
    name: 'Green Gram (Moong)',
    category: 'Pulse',
    seasons: ['kharif', 'zaid'],
    preferredSoils: ['loamy', 'alluvial', 'sandy'],
    adaptableSoils: ['black', 'red'],
    waterNeed: 'low',
    idealTempC: [24, 38],
    heatTolerance: 'high',
    waterloggingSensitive: true,
    sowingWindow: 'Kharif: Jun – Jul | Zaid: March – April',
    soilNote: 'Short-duration pulse suited to well-drained loamy, alluvial, and sandy soils.',
    waterNote: 'Requires low-to-moderate moisture and matures in ~60–70 days during summer.',
    rotationTip: 'Ideal Zaid catch crop between Rabi harvest and Kharif sowing to add nitrogen.',
  },
  {
    id: 'watermelon-cucurbits',
    name: 'Watermelon & Summer Cucurbits',
    category: 'Horticulture',
    seasons: ['zaid'],
    preferredSoils: ['sandy', 'loamy', 'alluvial'],
    adaptableSoils: ['red'],
    waterNeed: 'moderate',
    idealTempC: [24, 39],
    heatTolerance: 'high',
    waterloggingSensitive: true,
    sowingWindow: 'February – March',
    soilNote: 'Warm, well-drained sandy-loam and river-bed alluvial soils favor root development.',
    waterNote: 'Needs moderate, steady irrigation during flowering and fruit set.',
    rotationTip: 'Rotate away from cucurbits in following seasons to reduce soil pests.',
  },
  {
    id: 'sesame',
    name: 'Sesame (Til)',
    category: 'Oilseed',
    seasons: ['kharif', 'zaid'],
    preferredSoils: ['sandy', 'loamy', 'red'],
    adaptableSoils: ['alluvial', 'black'],
    waterNeed: 'low',
    idealTempC: [24, 39],
    heatTolerance: 'high',
    waterloggingSensitive: true,
    sowingWindow: 'Kharif: Jun – Jul | Zaid: Feb – Mar',
    soilNote: 'Grows well in light, well-drained sandy and red-loam soils.',
    waterNote: 'Heat-tolerant and low-water crop; highly sensitive to standing water.',
    rotationTip: 'Useful low-input oilseed option in light soils with limited irrigation.',
  },
]

function evaluateWaterFit(cropWaterNeed, availableWater) {
  if (cropWaterNeed === availableWater) {
    return {
      score: 40,
      eligible: true,
      reason: `Water requirement (${cropWaterNeed}) aligns directly with your ${WATER_LABEL_MAP[availableWater]}.`,
      caution: null,
    }
  }

  if (availableWater === 'high') {
    return {
      score: cropWaterNeed === 'moderate' ? 30 : 20,
      eligible: true,
      reason: `Crop requires ${cropWaterNeed} moisture, which can be supported cleanly with your assured irrigation (avoid over-watering).`,
      caution:
        cropWaterNeed === 'low'
          ? 'Ensure good field drainage so excess irrigation does not stress a low-water crop.'
          : null,
    }
  }

  if (availableWater === 'moderate') {
    if (cropWaterNeed === 'low') {
      return {
        score: 28,
        eligible: true,
        reason: 'Low water demand fits comfortably within moderate supplemental irrigation.',
        caution: null,
      }
    }
    return {
      score: 12,
      eligible: true,
      reason: 'Crop prefers higher moisture, so supplemental irrigation must be timed at critical stages.',
      caution: 'Higher water demand: only suitable if supplemental irrigation is reliable during dry spells.',
    }
  }

  // availableWater === 'low'
  if (cropWaterNeed === 'moderate') {
    return {
      score: 10,
      eligible: true,
      reason: 'Moderate water need can be managed only with moisture conservation or light supplemental watering.',
      caution: 'Limited water warning: monitor soil moisture closely or prioritize low-water crops listed above.',
    }
  }

  // cropWaterNeed === 'high' while availableWater === 'low' -> exclude
  return {
    score: 0,
    eligible: false,
    reason: null,
    caution: null,
  }
}

function evaluateWeatherFit(crop, weather, waterAvailability) {
  if (!weather || !weather.available) {
    return { scoreDelta: 0, weatherReason: null, weatherReasonKey: null, weatherCaution: null, weatherCautionKey: null }
  }

  const { forecast7d, flags } = weather
  const [minIdeal, maxIdeal] = crop.idealTempC
  const avgMax = forecast7d?.avgMaxTempC
  const avgMin = forecast7d?.avgMinTempC

  let scoreDelta = 0
  let weatherReason = null
  let weatherReasonKey = null
  let weatherCaution = null
  let weatherCautionKey = null

  if (flags?.heatStressRisk && crop.heatTolerance === 'low') {
    scoreDelta -= 12
    weatherCautionKey = 'heatStress'
    weatherCaution = `Weather caution: 7-day forecast highs (~${avgMax}°C) exceed this crop's comfort range (${minIdeal}–${maxIdeal}°C), raising heat-stress risk.`
  } else if (flags?.coldStressRisk && minIdeal >= 20) {
    scoreDelta -= 10
    weatherCautionKey = 'coldStress'
    weatherCaution = `Weather caution: forecast night lows (~${avgMin}°C) are cool for germination; wait for warmer soil conditions.`
  } else if (flags?.heavyRainRisk && crop.waterloggingSensitive) {
    scoreDelta -= 10
    weatherCautionKey = 'heavyRainWaterlogging'
    weatherCaution = `Weather caution: heavy 7-day rain forecast (${forecast7d.totalRainMm} mm) increases waterlogging risk; prepare drainage channels.`
  } else if (flags?.dryOutlook && waterAvailability === 'low' && crop.waterNeed === 'moderate') {
    scoreDelta -= 8
    weatherCautionKey = 'drySpellIrrigation'
    weatherCaution = `Weather caution: minimal 7-day rain (${forecast7d.totalRainMm} mm) with limited water requires mulching or delayed sowing until soil moisture improves.`
  } else if (
    avgMax !== null &&
    avgMin !== null &&
    avgMax <= maxIdeal + 2 &&
    avgMin >= minIdeal - 3
  ) {
    scoreDelta += 8
    weatherReasonKey = 'favorableTemp'
    weatherReason = `Weather alignment: forecast temperatures (${avgMin}–${avgMax}°C) sit well within this crop's suitable range.`
  } else if (flags?.wetOutlook && crop.waterNeed !== 'low') {
    scoreDelta += 5
    weatherReasonKey = 'helpfulRain'
    weatherReason = `Weather alignment: forecast rainfall (${forecast7d.totalRainMm} mm over 7 days) supports early establishment.`
  }

  return { scoreDelta, weatherReason, weatherReasonKey, weatherCaution, weatherCautionKey }
}

function buildLandAreaSummary(areaInAcres, waterAvailability) {
  if (areaInAcres <= 2) {
    return {
      scale: 'smallholder',
      tipKey: 'smallholder',
      note: 'Small plot (<= 2 acres): Ideal for focused single-crop or intercrop management with close moisture monitoring and organic mulching.',
    }
  }
  if (areaInAcres <= 10) {
    return {
      scale: 'medium',
      tipKey: waterAvailability === 'low' ? 'mediumLowWater' : 'medium',
      note:
        waterAvailability === 'low'
          ? 'Medium holding (2–10 acres) with limited water: Split fields into moisture-conserving strips and dedicate dry sections to millets or pulses.'
          : 'Medium holding (2–10 acres): Suitable for dividing land into a primary crop block plus a nitrogen-fixing pulse strip.',
    }
  }
  return {
    scale: 'large',
    tipKey: waterAvailability === 'high' ? 'largeHighWater' : 'largeLimitedWater',
    note:
      waterAvailability === 'high'
        ? 'Larger acreage (> 10 acres): Stagger sowing dates across blocks to spread irrigation load and harvest labor evenly.'
        : 'Larger acreage (> 10 acres) with limited/moderate water: Avoid planting water-intensive crops across the full area; divide blocks and prioritize low-water crops.',
  }
}

function buildPlanWarnings({
  soilType,
  waterAvailability,
  areaInAcres,
  weather,
  unsuitableCrops,
}) {
  const warnings = []

  const waterExcluded = unsuitableCrops.filter(
    (c) => c.reasonCode === 'insufficientWater' || c.reasonCode === 'bothMismatch'
  )
  if (waterAvailability === 'low' && waterExcluded.length > 0) {
    warnings.push({
      id: 'low-water-excluded',
      code: 'lowWaterExcluded',
      severity: 'high',
      cropsList: waterExcluded.map((c) => c.id),
      message: `Low water warning: High-water crops (${waterExcluded
        .map((c) => c.name)
        .join(', ')}) were excluded for this season because limited moisture risks severe crop failure.`,
    })
  }

  if (areaInAcres >= 5 && waterAvailability === 'low') {
    warnings.push({
      id: 'large-area-low-water',
      code: 'largePlotWaterLimit',
      severity: 'moderate',
      message: `Land & water balance: On ${areaInAcres} acres with limited water, prioritize drought-resilient millets or pulses and avoid full-acreage sowing without assured moisture.`,
    })
  }

  if (soilType === 'sandy' && waterAvailability === 'high') {
    warnings.push({
      id: 'sandy-high-water',
      code: 'sandyWaterLoss',
      severity: 'moderate',
      message:
        'Soil drainage advisory: Sandy soil drains rapidly and can leach nutrients under heavy irrigation; use shorter, lighter irrigation intervals and organic matter.',
    })
  }

  if (soilType === 'clayey' && (waterAvailability === 'high' || weather?.flags?.heavyRainRisk)) {
    warnings.push({
      id: 'clayey-waterlogging',
      code: 'clayeyWaterlogging',
      severity: 'moderate',
      message:
        'Waterlogging advisory: Clayey soil retains excess water slowly; maintain perimeter drainage furrows so roots stay aerated.',
    })
  }

  if (weather?.available) {
    if (weather.flags?.heatStressRisk) {
      warnings.push({
        id: 'weather-heat-stress',
        code: 'weatherHeatAlert',
        severity: 'high',
        value: weather.forecast7d?.avgMaxTempC,
        message: `Heat alert (${weather.forecast7d.avgMaxTempC}°C avg 7-day high): High temperatures can stress cool-season or flowering crops; prefer heat-tolerant options or irrigate during cooler hours.`,
      })
    }
    if (weather.flags?.heavyRainRisk) {
      warnings.push({
        id: 'weather-heavy-rain',
        code: 'weatherHeavyRainAlert',
        severity: 'high',
        value: weather.forecast7d?.totalRainMm,
        message: `Heavy rainfall outlook (${weather.forecast7d.totalRainMm} mm in next 7 days): Delay sowing until excess water drains and clear field channels before planting.`,
      })
    }
    if (weather.flags?.dryOutlook && waterAvailability === 'low') {
      warnings.push({
        id: 'weather-dry-spell',
        code: 'weatherDryAlert',
        severity: 'moderate',
        value: weather.forecast7d?.totalRainMm,
        message: `Dry 7-day outlook (${weather.forecast7d.totalRainMm} mm rain forecast): Wait for adequate topsoil moisture before rainfed sowing.`,
      })
    }
    if (weather.flags?.coldStressRisk) {
      warnings.push({
        id: 'weather-cold-risk',
        code: 'weatherColdAlert',
        severity: 'moderate',
        value: weather.forecast7d?.avgMinTempC,
        message: `Cool temperature alert (${weather.forecast7d.avgMinTempC}°C avg 7-day low): Cold nights may slow germination in warm-season crops.`,
      })
    }
  }

  return warnings
}

export function getCropPlannerOptions() {
  return {
    soilTypes: SOIL_TYPES,
    seasons: SEASONS,
    waterLevels: WATER_LEVELS,
    areaUnits: AREA_UNITS,
  }
}

export async function generateCropPlan({
  state,
  district,
  soilType,
  season,
  waterAvailability,
  landArea,
  landUnit,
  weatherData,
}) {
  const weather =
    weatherData !== undefined ? weatherData : await getLocationWeather({ state, district })

  const areaInAcres =
    landUnit === 'hectares'
      ? Number((landArea * 2.47105).toFixed(2))
      : Number(landArea.toFixed(2))
  const areaInHectares =
    landUnit === 'acres'
      ? Number((landArea / 2.47105).toFixed(2))
      : Number(landArea.toFixed(2))

  const landAreaGuidance = buildLandAreaSummary(areaInAcres, waterAvailability)
  const scored = []
  const unsuitableCrops = []

  for (const crop of CROP_REFERENCE_PROFILES) {
    if (!crop.seasons.includes(season)) continue

    let soilScore = 0
    let soilReason = null
    let soilCaution = null

    if (crop.preferredSoils.includes(soilType)) {
      soilScore = 45
      soilReason = `Strong match for ${SOIL_LABEL_MAP[soilType]}: ${crop.soilNote}`
    } else if (crop.adaptableSoils.includes(soilType)) {
      soilScore = 25
      soilReason = `Adaptable to ${SOIL_LABEL_MAP[soilType]}: ${crop.soilNote}`
      if (soilType === 'sandy') {
        soilCaution = 'Sandy soil drains fast; adding organic compost helps retain moisture and nutrients.'
      } else if (soilType === 'clayey') {
        soilCaution = 'Clayey soil drains slowly; avoid standing water by maintaining field drainage.'
      }
    }

    const waterEval = evaluateWaterFit(crop.waterNeed, waterAvailability)
    const soilMatched = soilScore > 0

    if (!soilMatched || !waterEval.eligible) {
      let reasonCode = 'soilMismatch'
      let reasonText = `Not recommended for ${SOIL_LABEL_MAP[soilType]} under standard field conditions.`
      if (!soilMatched && !waterEval.eligible) {
        reasonCode = 'bothMismatch'
        reasonText = `Unsuitable for both ${SOIL_LABEL_MAP[soilType]} and ${WATER_LABEL_MAP[waterAvailability]} (requires ${crop.waterNeed} water).`
      } else if (!waterEval.eligible) {
        reasonCode = 'insufficientWater'
        reasonText = `Requires ${crop.waterNeed} water, which exceeds your ${WATER_LABEL_MAP[waterAvailability]}.`
      }
      unsuitableCrops.push({
        id: crop.id,
        name: crop.name,
        category: crop.category,
        waterNeed: crop.waterNeed,
        reasonCode,
        reason: reasonText,
      })
      continue
    }

    const weatherEval = evaluateWeatherFit(crop, weather, waterAvailability)
    let landBonus = 0
    if (areaInAcres >= 5 && crop.waterNeed === 'low' && waterAvailability !== 'high') {
      landBonus = 4
    }

    const totalScore = soilScore + waterEval.score + 15 + weatherEval.scoreDelta + landBonus
    const fitLabel =
      totalScore >= 90 ? 'Strong Fit' : totalScore >= 70 ? 'Good Fit' : 'Conditional Fit'

    const reasons = [
      `Season alignment: Suited for ${SEASON_LABEL_MAP[season]}.`,
      soilReason,
      waterEval.reason,
      weatherEval.weatherReason,
      `Rotation & soil health: ${crop.rotationTip}`,
    ].filter(Boolean)

    const cautions = [waterEval.caution, soilCaution, weatherEval.weatherCaution].filter(Boolean)

    scored.push({
      id: crop.id,
      name: crop.name,
      category: crop.category,
      fitLabel,
      score: totalScore,
      waterNeed: crop.waterNeed,
      sowingWindow: crop.sowingWindow,
      weatherTag: weatherEval.weatherReasonKey || weatherEval.weatherCautionKey || null,
      reasons,
      cautions,
      estimates: {
        expectedYield: 'Unavailable',
        cultivationCost: 'Unavailable',
        marketPrice: 'Unavailable',
        estimatedProfit: 'Unavailable',
      },
    })
  }

  scored.sort((a, b) => b.score - a.score)
  const recommendations = scored.slice(0, 4).map(({ score: _score, ...rest }) => rest)

  const warnings = buildPlanWarnings({
    soilType,
    waterAvailability,
    areaInAcres,
    weather,
    unsuitableCrops,
  })

  return {
    success: true,
    engine: {
      mode: 'rule-based-weather-aware',
      name: 'FarmPulse Agronomic Reference Engine v2.0',
      aiModelConfigured: false,
      futureAiReady: true,
      note: 'Recommendations combine verified soil, season, water-need, land-scale rules with free Open-Meteo 7-day weather forecasts (when reachable). Financial and yield figures remain Unavailable until localized soil tests and verified market datasets are connected.',
    },
    weather,
    warnings,
    landAreaGuidance,
    unsuitableCrops,
    inputSummary: {
      location: {
        state,
        district,
      },
      soilType,
      soilLabel: SOIL_LABEL_MAP[soilType],
      season,
      seasonLabel: SEASON_LABEL_MAP[season],
      waterAvailability,
      waterLabel: WATER_LABEL_MAP[waterAvailability],
      landArea: {
        value: landArea,
        unit: landUnit,
        acres: areaInAcres,
        hectares: areaInHectares,
      },
    },
    recommendations,
    unavailableEstimatesNotice:
      'Expected yield, cultivation cost, market prices, and net profit are not estimated here because no verified regional cost/price dataset or soil nutrient test is connected.',
  }
}
