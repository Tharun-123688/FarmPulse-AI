import {
  fetchMarketIntelligence,
  getMarketIntelligenceOptions,
} from '../services/marketIntelligenceService.js'

function validateLookupParams({ commodity, state, district, limit }) {
  const errors = {}

  const cleanCommodity = typeof commodity === 'string' ? commodity.trim() : ''
  const cleanState = typeof state === 'string' ? state.trim() : ''
  const cleanDistrict = typeof district === 'string' ? district.trim() : ''
  const parsedLimit = limit === undefined || limit === '' ? 50 : Number(limit)

  if (cleanCommodity.length < 2 || cleanCommodity.length > 60) {
    errors.commodity = 'Crop or commodity name must be between 2 and 60 characters.'
  }

  if (cleanState.length > 60) {
    errors.state = 'State name must not exceed 60 characters.'
  }

  if (cleanDistrict.length > 60) {
    errors.district = 'District name must not exceed 60 characters.'
  }

  if (!Number.isInteger(parsedLimit) || parsedLimit < 1 || parsedLimit > 100) {
    errors.limit = 'Record limit must be a whole number between 1 and 100.'
  }

  return {
    errors,
    cleaned: {
      commodity: cleanCommodity,
      state: cleanState,
      district: cleanDistrict,
      limit: parsedLimit,
    },
  }
}

/**
 * GET /api/market-intelligence/options
 * Returns common crops and official open data source metadata.
 */
export function getMarketOptions(req, res) {
  return res.status(200).json({
    success: true,
    ...getMarketIntelligenceOptions(),
  })
}

/**
 * GET /api/market-intelligence/prices
 * Query params: commodity, state (optional), district (optional), limit (optional)
 */
export async function getMarketPrices(req, res, next) {
  try {
    const { errors, cleaned } = validateLookupParams({
      commodity: req.query?.commodity,
      state: req.query?.state,
      district: req.query?.district,
      limit: req.query?.limit,
    })

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        success: false,
        message: Object.values(errors)[0],
        errors,
      })
    }

    const result = await fetchMarketIntelligence(cleaned)
    return res.status(200).json(result)
  } catch (error) {
    next(error)
  }
}

/**
 * POST /api/market-intelligence/lookup
 * Body: { commodity, state?, district?, limit? }
 */
export async function lookupMarketPrices(req, res, next) {
  try {
    const body = req.body || {}
    const { errors, cleaned } = validateLookupParams({
      commodity: body.commodity,
      state: body.state,
      district: body.district,
      limit: body.limit,
    })

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        success: false,
        message: Object.values(errors)[0],
        errors,
      })
    }

    const result = await fetchMarketIntelligence(cleaned)
    return res.status(200).json(result)
  } catch (error) {
    next(error)
  }
}
