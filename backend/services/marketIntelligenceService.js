/**
 * Market Intelligence Service
 * Uses the official Open Government Data Platform India (data.gov.in) AGMARKNET
 * daily mandi price resource (free API key required via DATA_GOV_API_KEY).
 * Never generates synthetic prices or fabricated historical trends.
 */

const AGMARKNET_RESOURCE_ID = '9ef84268-d588-465a-a308-a864a43d0070'
const DATA_GOV_BASE_URL = `https://api.data.gov.in/resource/${AGMARKNET_RESOURCE_ID}`
const REQUEST_TIMEOUT_MS = 6000

export const MARKET_COMMODITIES = [
  { id: 'tomato', apiName: 'Tomato', label: 'Tomato' },
  { id: 'onion', apiName: 'Onion', label: 'Onion' },
  { id: 'potato', apiName: 'Potato', label: 'Potato' },
  { id: 'paddy', apiName: 'Paddy(Dhan)(Common)', label: 'Paddy (Rice)' },
  { id: 'wheat', apiName: 'Wheat', label: 'Wheat' },
  { id: 'maize', apiName: 'Maize', label: 'Maize (Corn)' },
  { id: 'cotton', apiName: 'Cotton', label: 'Cotton' },
  { id: 'soyabean', apiName: 'Soyabean', label: 'Soybean' },
  { id: 'groundnut', apiName: 'Groundnut', label: 'Groundnut (Peanut)' },
  { id: 'bengal-gram', apiName: 'Bengal Gram(Gram)(Whole)', label: 'Chickpea (Bengal Gram)' },
  { id: 'turmeric', apiName: 'Turmeric', label: 'Turmeric' },
  { id: 'chilli', apiName: 'Chilli Red', label: 'Red Chilli' },
]

export const SOURCE_INFO = {
  name: 'AGMARKNET via Open Government Data Platform India (data.gov.in)',
  resourceId: AGMARKNET_RESOURCE_ID,
  officialPortals: [
    { name: 'AGMARKNET Portal', url: 'https://agmarknet.gov.in' },
    { name: 'eNAM National Agriculture Market', url: 'https://enam.gov.in/web/' },
    {
      name: 'OGD data.gov.in AGMARKNET API',
      url: `https://data.gov.in/resource/${AGMARKNET_RESOURCE_ID}`,
    },
  ],
}

function toNumberOrNull(value) {
  if (value === null || value === undefined || value === '') return null
  const num = Number(String(value).replace(/,/g, '').trim())
  return Number.isFinite(num) && num >= 0 ? num : null
}

function parseArrivalDateSortKey(rawDate) {
  if (!rawDate || typeof rawDate !== 'string') return 0
  // Typical AGMARKNET format: DD/MM/YYYY or YYYY-MM-DD
  const slashMatch = rawDate.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/)
  if (slashMatch) {
    const [, dd, mm, yyyy] = slashMatch
    return new Date(`${yyyy}-${mm.padStart(2, '0')}-${dd.padStart(2, '0')}T00:00:00Z`).getTime() || 0
  }
  const parsed = Date.parse(rawDate)
  return Number.isFinite(parsed) ? parsed : 0
}

function resolveCommodityQuery(inputCommodity) {
  const cleaned = inputCommodity.trim()
  const lower = cleaned.toLowerCase()
  const preset = MARKET_COMMODITIES.find(
    (c) =>
      c.id === lower ||
      c.apiName.toLowerCase() === lower ||
      c.label.toLowerCase() === lower
  )
  return preset ? preset.apiName : cleaned
}

export function normalizeAgmarknetRecords(rawRecords) {
  if (!Array.isArray(rawRecords)) return []

  return rawRecords
    .map((rec) => {
      const minPrice = toNumberOrNull(rec.min_price)
      const maxPrice = toNumberOrNull(rec.max_price)
      const modalPrice = toNumberOrNull(rec.modal_price)

      return {
        state: String(rec.state || '').trim() || 'Unavailable',
        district: String(rec.district || '').trim() || 'Unavailable',
        market: String(rec.market || '').trim() || 'Unavailable',
        commodity: String(rec.commodity || '').trim() || 'Unavailable',
        variety: String(rec.variety || '').trim() || 'Standard',
        grade: String(rec.grade || '').trim() || 'FAQ',
        arrivalDate: String(rec.arrival_date || '').trim() || null,
        minPricePerQuintal: minPrice,
        maxPricePerQuintal: maxPrice,
        modalPricePerQuintal: modalPrice,
        unit: 'INR / Quintal',
      }
    })
    .filter(
      (item) =>
        item.market !== 'Unavailable' &&
        (item.modalPricePerQuintal !== null ||
          item.minPricePerQuintal !== null ||
          item.maxPricePerQuintal !== null)
    )
}

export function buildMarketComparisonAndTrend(records) {
  const withModal = records.filter((r) => typeof r.modalPricePerQuintal === 'number')
  const sortedByPrice = [...withModal].sort(
    (a, b) => b.modalPricePerQuintal - a.modalPricePerQuintal
  )

  const summary =
    withModal.length > 0
      ? {
          recordsCount: records.length,
          marketsCount: new Set(records.map((r) => `${r.district}::${r.market}`)).size,
          districtsCount: new Set(records.map((r) => r.district)).size,
          lowestModalPrice: sortedByPrice[sortedByPrice.length - 1].modalPricePerQuintal,
          lowestModalMarket: `${sortedByPrice[sortedByPrice.length - 1].market} (${sortedByPrice[sortedByPrice.length - 1].district})`,
          highestModalPrice: sortedByPrice[0].modalPricePerQuintal,
          highestModalMarket: `${sortedByPrice[0].market} (${sortedByPrice[0].district})`,
          averageModalPrice: Math.round(
            withModal.reduce((sum, r) => sum + r.modalPricePerQuintal, 0) / withModal.length
          ),
          unit: 'INR / Quintal',
        }
      : {
          recordsCount: records.length,
          marketsCount: new Set(records.map((r) => `${r.district}::${r.market}`)).size,
          districtsCount: new Set(records.map((r) => r.district)).size,
          lowestModalPrice: null,
          lowestModalMarket: null,
          highestModalPrice: null,
          highestModalMarket: null,
          averageModalPrice: null,
          unit: 'INR / Quintal',
        }

  // Build historical trend strictly from real distinct arrival_date values returned
  const byDate = new Map()
  for (const r of withModal) {
    if (!r.arrivalDate) continue
    const entry = byDate.get(r.arrivalDate) || {
      date: r.arrivalDate,
      sortKey: parseArrivalDateSortKey(r.arrivalDate),
      modals: [],
      mins: [],
      maxs: [],
    }
    entry.modals.push(r.modalPricePerQuintal)
    if (r.minPricePerQuintal !== null) entry.mins.push(r.minPricePerQuintal)
    if (r.maxPricePerQuintal !== null) entry.maxs.push(r.maxPricePerQuintal)
    byDate.set(r.arrivalDate, entry)
  }

  const datePoints = Array.from(byDate.values())
    .sort((a, b) => a.sortKey - b.sortKey)
    .map((d) => ({
      date: d.date,
      avgModalPrice: Math.round(d.modals.reduce((s, x) => s + x, 0) / d.modals.length),
      minPrice: d.mins.length ? Math.min(...d.mins) : null,
      maxPrice: d.maxs.length ? Math.max(...d.maxs) : null,
      sampleCount: d.modals.length,
    }))

  const trend =
    datePoints.length >= 2
      ? {
          available: true,
          status: 'ok',
          points: datePoints,
          note: `Computed from ${datePoints.length} distinct AGMARKNET arrival dates returned in this query.`,
        }
      : {
          available: false,
          status: 'insufficient_history',
          points: [],
          note:
            datePoints.length === 1
              ? `Only single-date records (${datePoints[0].date}) were returned by the daily AGMARKNET feed; multi-day historical trend is unavailable.`
              : 'Historical multi-day price series is unavailable.',
        }

  return {
    summary,
    markets: sortedByPrice.length > 0 ? sortedByPrice : records,
    trend,
  }
}

export function getMarketIntelligenceOptions() {
  return {
    commodities: MARKET_COMMODITIES,
    source: SOURCE_INFO,
  }
}

export async function fetchMarketIntelligence({
  commodity,
  state = '',
  district = '',
  limit = 50,
  fetchImpl = fetch,
}) {
  const checkedAt = new Date().toISOString()
  const apiKey = (process.env.DATA_GOV_API_KEY || '').trim()
  const apiCommodity = resolveCommodityQuery(commodity)

  const querySummary = {
    commodity: commodity.trim(),
    apiCommodity,
    state: state.trim() || null,
    district: district.trim() || null,
  }

  if (!apiKey) {
    return {
      success: true,
      available: false,
      status: 'api_key_required',
      source: SOURCE_INFO,
      lastUpdated: checkedAt,
      lastUpdatedSource: 'system_check',
      query: querySummary,
      message:
        'Live AGMARKNET mandi prices are currently unavailable because DATA_GOV_API_KEY (free Open Government Data API key from data.gov.in) is not configured in backend/.env.',
      summary: null,
      markets: [],
      trend: {
        available: false,
        status: 'unavailable',
        points: [],
        note: 'Historical price trends are unavailable without a live market data connection.',
      },
    }
  }

  try {
    const params = new URLSearchParams({
      'api-key': apiKey,
      format: 'json',
      limit: String(limit),
    })

    if (apiCommodity) params.append('filters[commodity]', apiCommodity)
    if (querySummary.state) params.append('filters[state]', querySummary.state)
    if (querySummary.district) params.append('filters[district]', querySummary.district)

    const url = `${DATA_GOV_BASE_URL}?${params.toString()}`
    const response = await fetchImpl(url, {
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    })

    if (!response.ok) {
      return {
        success: true,
        available: false,
        status: response.status === 401 || response.status === 403 ? 'invalid_api_key' : 'upstream_error',
        source: SOURCE_INFO,
        lastUpdated: checkedAt,
        lastUpdatedSource: 'system_check',
        query: querySummary,
        message:
          response.status === 401 || response.status === 403
            ? 'The configured DATA_GOV_API_KEY was rejected by data.gov.in. Live mandi prices are unavailable.'
            : `data.gov.in AGMARKNET feed returned HTTP ${response.status}. Live mandi prices are unavailable right now.`,
        summary: null,
        markets: [],
        trend: {
          available: false,
          status: 'unavailable',
          points: [],
          note: 'Historical price trends could not be retrieved.',
        },
      }
    }

    const payload = await response.json()
    const normalized = normalizeAgmarknetRecords(payload?.records)
    const feedUpdated = payload?.updated_date || payload?.updated || checkedAt

    if (normalized.length === 0) {
      return {
        success: true,
        available: false,
        status: 'no_records',
        source: SOURCE_INFO,
        lastUpdated: feedUpdated,
        lastUpdatedSource: payload?.updated_date || payload?.updated ? 'upstream_feed' : 'system_check',
        query: querySummary,
        message:
          'No matching mandi price records were returned by AGMARKNET for this crop/location filter today.',
        summary: null,
        markets: [],
        trend: {
          available: false,
          status: 'no_records',
          points: [],
          note: 'Historical price trends are unavailable because no matching mandi records were returned.',
        },
      }
    }

    const { summary, markets, trend } = buildMarketComparisonAndTrend(normalized)

    return {
      success: true,
      available: true,
      status: 'ok',
      source: SOURCE_INFO,
      lastUpdated: feedUpdated,
      lastUpdatedSource: payload?.updated_date || payload?.updated ? 'upstream_feed' : 'system_check',
      query: querySummary,
      message: `Retrieved ${markets.length} verified AGMARKNET market price record(s).`,
      summary,
      markets,
      trend,
    }
  } catch {
    return {
      success: true,
      available: false,
      status: 'upstream_unreachable',
      source: SOURCE_INFO,
      lastUpdated: checkedAt,
      lastUpdatedSource: 'system_check',
      query: querySummary,
      message:
        'Unable to reach the free data.gov.in AGMARKNET feed right now (offline or timed out). No synthetic prices are shown.',
      summary: null,
      markets: [],
      trend: {
        available: false,
        status: 'unavailable',
        points: [],
        note: 'Historical price trends are unavailable while offline.',
      },
    }
  }
}
