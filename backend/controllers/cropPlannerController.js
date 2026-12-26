import {
  AREA_UNITS,
  SEASONS,
  SOIL_TYPES,
  WATER_LEVELS,
  generateCropPlan,
  getCropPlannerOptions,
} from '../services/cropPlannerService.js'

const VALID_SOILS = new Set(SOIL_TYPES.map((item) => item.value))
const VALID_SEASONS = new Set(SEASONS.map((item) => item.value))
const VALID_WATER = new Set(WATER_LEVELS.map((item) => item.value))
const VALID_UNITS = new Set(AREA_UNITS.map((item) => item.value))

/**
 * GET /api/crop-planner/options
 * Returns valid dropdown options for the Smart Crop Planner UI.
 */
export function getPlannerOptions(req, res) {
  return res.status(200).json({
    success: true,
    ...getCropPlannerOptions(),
  })
}

/**
 * POST /api/crop-planner/generate
 * Validates planning inputs and returns weather-aware rule-based crop recommendations.
 */
export async function createCropPlan(req, res, next) {
  try {
    const body = req.body || {}
    const errors = {}

    const state = typeof body.state === 'string' ? body.state.trim() : ''
    const district = typeof body.district === 'string' ? body.district.trim() : ''
    const soilType = typeof body.soilType === 'string' ? body.soilType.trim().toLowerCase() : ''
    const season = typeof body.season === 'string' ? body.season.trim().toLowerCase() : ''
    const waterAvailability =
      typeof body.waterAvailability === 'string'
        ? body.waterAvailability.trim().toLowerCase()
        : ''
    const landUnit = typeof body.landUnit === 'string' ? body.landUnit.trim().toLowerCase() : ''
    const parsedArea = Number(body.landArea)

    if (state.length < 2 || state.length > 60) {
      errors.state = 'State name must be between 2 and 60 characters.'
    }

    if (district.length < 2 || district.length > 60) {
      errors.district = 'District name must be between 2 and 60 characters.'
    }

    if (!VALID_SOILS.has(soilType)) {
      errors.soilType = 'Please select a valid soil type.'
    }

    if (!VALID_SEASONS.has(season)) {
      errors.season = 'Please select a valid cropping season (Kharif, Rabi, or Zaid).'
    }

    if (!VALID_WATER.has(waterAvailability)) {
      errors.waterAvailability = 'Please select a valid water availability level.'
    }

    if (!Number.isFinite(parsedArea) || parsedArea <= 0 || parsedArea > 100000) {
      errors.landArea = 'Land area must be a positive number up to 100,000.'
    }

    if (!VALID_UNITS.has(landUnit)) {
      errors.landUnit = 'Land unit must be acres or hectares.'
    }

    if (Object.keys(errors).length > 0) {
      const firstError = Object.values(errors)[0]
      return res.status(400).json({
        success: false,
        message: firstError,
        errors,
      })
    }

    const plan = await generateCropPlan({
      state,
      district,
      soilType,
      season,
      waterAvailability,
      landArea: parsedArea,
      landUnit,
    })

    return res.status(200).json(plan)
  } catch (error) {
    next(error)
  }
}

