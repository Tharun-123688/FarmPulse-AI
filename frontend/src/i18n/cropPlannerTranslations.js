import en from './plannerLocales/en.js'
import te from './plannerLocales/te.js'
import hi from './plannerLocales/hi.js'
import ta from './plannerLocales/ta.js'
import kn from './plannerLocales/kn.js'
import ml from './plannerLocales/ml.js'
import mr from './plannerLocales/mr.js'
import gu from './plannerLocales/gu.js'
import pa from './plannerLocales/pa.js'
import bn from './plannerLocales/bn.js'
import { PLANNER_V2_LOCALES, getPlannerV2Copy } from './plannerV2Locales.js'

const PLANNER_LOCALES = {
  te,
  hi,
  en,
  ta,
  kn,
  ml,
  mr,
  gu,
  pa,
  bn,
}

export const PLANNER_OPTIONS_I18N = Object.fromEntries(
  Object.entries(PLANNER_LOCALES).map(([code, locale]) => [code, locale.options])
)

function fillTemplate(template, vars) {
  return Object.entries(vars).reduce(
    (str, [key, value]) => str.replaceAll(`{${key}}`, value),
    template
  )
}

function translateReason(reason, locale, v2Locale, cropId, inputSummary) {
  const cropMeta = locale.crops?.[cropId]
  const optionsDict = locale.options
  const templates = locale.templates
  const waterWord = locale.waterNeeds

  if (reason.startsWith('Weather alignment: forecast temperatures ') && v2Locale?.weatherCropReasons?.favorableTemp) {
    return v2Locale.weatherCropReasons.favorableTemp
  }

  if (reason.startsWith('Weather alignment: forecast rainfall ') && v2Locale?.weatherCropReasons?.helpfulRain) {
    return v2Locale.weatherCropReasons.helpfulRain
  }

  if (!templates || !optionsDict) return reason

  if (reason.startsWith('Season alignment: Suited for ')) {
    const seasonLabel = optionsDict.seasons[inputSummary.season] || inputSummary.seasonLabel
    return fillTemplate(templates.season, { season: seasonLabel })
  }

  if (reason.startsWith('Strong match for ') && cropMeta?.soilNote) {
    const soilLabel = optionsDict.soils[inputSummary.soilType] || inputSummary.soilLabel
    return fillTemplate(templates.strongSoil, { soil: soilLabel, soilNote: cropMeta.soilNote })
  }

  if (reason.startsWith('Adaptable to ') && cropMeta?.soilNote) {
    const soilLabel = optionsDict.soils[inputSummary.soilType] || inputSummary.soilLabel
    return fillTemplate(templates.adaptableSoil, { soil: soilLabel, soilNote: cropMeta.soilNote })
  }

  if (reason.startsWith('Rotation & soil health: ') && cropMeta?.rotationTip) {
    return fillTemplate(templates.rotation, { rotationTip: cropMeta.rotationTip })
  }

  if (reason.startsWith('Water requirement (')) {
    const waterLabel = optionsDict.water[inputSummary.waterAvailability] || inputSummary.waterLabel
    const needKey = reason.includes('(low)') ? 'low' : reason.includes('(high)') ? 'high' : 'moderate'
    return fillTemplate(templates.waterDirect, {
      need: waterWord[needKey] || needKey,
      water: waterLabel,
    })
  }

  if (reason.startsWith('Crop requires ')) {
    const needKey = reason.includes('low moisture')
      ? 'low'
      : reason.includes('high moisture')
      ? 'high'
      : 'moderate'
    return fillTemplate(templates.waterHighAvail, { need: waterWord[needKey] || needKey })
  }

  if (reason === 'Low water demand fits comfortably within moderate supplemental irrigation.') {
    return templates.waterModLow
  }

  if (
    reason ===
    'Crop prefers higher moisture, so supplemental irrigation must be timed at critical stages.'
  ) {
    return templates.waterModHigh
  }

  if (
    reason ===
    'Moderate water need can be managed only with moisture conservation or light supplemental watering.'
  ) {
    return templates.waterLowMod
  }

  return reason
}

function translateCaution(caution, locale, v2Locale) {
  if (caution.startsWith('Weather caution: 7-day forecast highs') && v2Locale?.weatherCropCautions?.heatStress) {
    return v2Locale.weatherCropCautions.heatStress
  }
  if (caution.startsWith('Weather caution: forecast night lows') && v2Locale?.weatherCropCautions?.coldStress) {
    return v2Locale.weatherCropCautions.coldStress
  }
  if (caution.startsWith('Weather caution: heavy 7-day rain forecast') && v2Locale?.weatherCropCautions?.heavyRainWaterlogging) {
    return v2Locale.weatherCropCautions.heavyRainWaterlogging
  }
  if (caution.startsWith('Weather caution: minimal 7-day rain') && v2Locale?.weatherCropCautions?.drySpellIrrigation) {
    return v2Locale.weatherCropCautions.drySpellIrrigation
  }
  return locale.cautions?.[caution] || caution
}

/**
 * Presentation-layer localizer for Smart Crop Planner backend API responses.
 * Preserves all backend recommendations, scores, and rules without modification.
 */
export function translateCropPlanResult(planResult, language) {
  if (!planResult || language === 'en') {
    return planResult
  }

  const locale = PLANNER_LOCALES[language]
  const v2Locale = PLANNER_V2_LOCALES[language] || PLANNER_V2_LOCALES.te
  if (!locale || !locale.crops) {
    return planResult
  }

  const optionsDict = locale.options
  const unavailableText = locale.unavailable || 'Unavailable'
  const input = planResult.inputSummary

  const soilLabel = optionsDict.soils[input.soilType] || input.soilLabel
  const waterLabel = optionsDict.water[input.waterAvailability] || input.waterLabel

  const localizedLandGuidance = planResult.landAreaGuidance
    ? {
        ...planResult.landAreaGuidance,
        note:
          v2Locale?.landTips?.[planResult.landAreaGuidance.tipKey] ||
          planResult.landAreaGuidance.note,
      }
    : null

  const localizedWarnings = (planResult.warnings || []).map((w) => {
    const template = v2Locale?.warnings?.[w.code]
    if (!template) return w
    const localizedCrops = Array.isArray(w.cropsList)
      ? w.cropsList.map((cid) => locale.crops?.[cid]?.name || cid).join(', ')
      : ''
    return {
      ...w,
      message: fillTemplate(template, {
        crops: localizedCrops,
        value: w.value !== undefined ? String(w.value) : '',
      }),
    }
  })

  const localizedUnsuitable = (planResult.unsuitableCrops || []).map((crop) => {
    const cropMeta = locale.crops?.[crop.id]
    const needLabel = locale.waterNeeds?.[crop.waterNeed] || crop.waterNeed
    const template = v2Locale?.unsuitableReasons?.[crop.reasonCode]
    return {
      ...crop,
      name: cropMeta?.name || crop.name,
      category: locale.categories?.[crop.category] || crop.category,
      waterNeedLabel: needLabel,
      reason: template
        ? fillTemplate(template, { soil: soilLabel, water: waterLabel, need: needLabel })
        : crop.reason,
    }
  })

  return {
    ...planResult,
    engine: {
      ...planResult.engine,
      name: v2Locale?.engineName || locale.engine?.name || planResult.engine?.name,
      note: v2Locale?.engineNote || locale.engine?.note || planResult.engine?.note,
    },
    landAreaGuidance: localizedLandGuidance,
    warnings: localizedWarnings,
    unsuitableCrops: localizedUnsuitable,
    unavailableEstimatesNotice:
      locale.engine?.notice || planResult.unavailableEstimatesNotice,
    inputSummary: {
      ...input,
      soilLabel,
      seasonLabel: optionsDict.seasons[input.season] || input.seasonLabel,
      waterLabel,
      landArea: {
        ...input.landArea,
        unitLabel: optionsDict.units[input.landArea.unit] || input.landArea.unit,
      },
    },
    recommendations: (planResult.recommendations || []).map((crop) => {
      const cropMeta = locale.crops[crop.id]
      return {
        ...crop,
        name: cropMeta?.name || crop.name,
        category: locale.categories?.[crop.category] || crop.category,
        fitLabel: locale.fitLabels?.[crop.fitLabel] || crop.fitLabel,
        sowingWindow: cropMeta?.sowingWindow || crop.sowingWindow,
        reasons: (crop.reasons || []).map((reason) =>
          translateReason(reason, locale, v2Locale, crop.id, input)
        ),
        cautions: (crop.cautions || []).map((caution) =>
          translateCaution(caution, locale, v2Locale)
        ),
        estimates: {
          expectedYield: unavailableText,
          cultivationCost: unavailableText,
          marketPrice: unavailableText,
          estimatedProfit: unavailableText,
        },
      }
    }),
  }
}

export { PLANNER_LOCALES, PLANNER_V2_LOCALES, getPlannerV2Copy }
