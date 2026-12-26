import mongoose from 'mongoose'
import CompanyOpportunity, {
  COMPANY_INDUSTRIES,
  OPPORTUNITY_TYPES,
} from '../models/CompanyOpportunity.js'

const VALID_INDUSTRY_SET = new Set(COMPANY_INDUSTRIES)
const VALID_OPPORTUNITY_TYPES = new Set(OPPORTUNITY_TYPES)

/**
 * Curated directory of real Indian agritech and agricultural enterprises
 * using only verified official websites and careers portals.
 * Never invents salary figures or unverified job openings.
 */
export const VERIFIED_COMPANY_PROFILES = [
  {
    id: 'cropin',
    name: 'Cropin Technology',
    industry: 'agritech-ai',
    location: 'Bengaluru, Karnataka',
    website: 'https://www.cropin.com',
    careersUrl: 'https://www.cropin.com',
    techStack: ['AI / ML', 'Geospatial Analytics', 'Cloud SaaS', 'Climate Data'],
    summary:
      'Enterprise agritech platform building AI, satellite-imagery, and climate intelligence solutions for agribusinesses and farming ecosystems.',
    source: 'Official Website & Careers Portal (cropin.com)',
    lastUpdated: '2026-12-26',
  },
  {
    id: 'dehaat',
    name: 'DeHaat (Green Agrevolution)',
    industry: 'agribusiness',
    location: 'Gurugram, Haryana',
    website: 'https://www.agrevolution.in',
    careersUrl: 'https://agrevolution.in',
    techStack: ['Full-Stack Web', 'Supply Chain Tech', 'Agronomy Advisory', 'Data Analytics'],
    summary:
      'End-to-end agricultural services platform connecting farmers with agri-inputs, crop advisory, and market linkage.',
    source: 'Official Website & Careers Portal (agrevolution.in)',
    lastUpdated: '2026-12-26',
  },
  {
    id: 'ninjacart',
    name: 'Ninjacart',
    industry: 'supply-chain',
    location: 'Bengaluru, Karnataka',
    website: 'https://ninjacart.com',
    careersUrl: 'https://ninjacart.com/',
    techStack: ['Logistics Tech', 'Mobile Apps', 'Data Engineering', 'Backend APIs'],
    summary:
      'B2B fresh-produce supply chain platform linking farmers and retailers through technology-driven procurement and distribution.',
    source: 'Official Website (ninjacart.com)',
    lastUpdated: '2026-12-26',
  },
  {
    id: 'agrostar',
    name: 'AgroStar',
    industry: 'agri-inputs',
    location: 'Pune, Maharashtra',
    website: 'https://www.agrostar.in',
    careersUrl: 'https://www.agrostar.in/',
    techStack: ['E-Commerce', 'Mobile Platforms', 'Agronomy Support', 'Cloud Services'],
    summary:
      'Agri-input and farmer advisory platform providing quality seeds, crop protection, and digital agronomy guidance.',
    source: 'Official Website (agrostar.in)',
    lastUpdated: '2026-12-26',
  },
  {
    id: 'stellapps',
    name: 'Stellapps',
    industry: 'dairy-iot',
    location: 'Bengaluru, Karnataka',
    website: 'https://www.stellapps.com',
    careersUrl: 'https://www.stellapps.com/careers/',
    techStack: ['IoT Sensors', 'Embedded Systems', 'Cloud Analytics', 'Dairy Tech'],
    summary:
      'Dairy-tech company applying IoT, automation, and analytics across milk procurement, cold-chain monitoring, and herd management.',
    source: 'Official Careers Page (stellapps.com/careers/)',
    lastUpdated: '2026-12-26',
  },
  {
    id: 'itc-agri',
    name: 'ITC Limited — Agri Business Division',
    industry: 'agribusiness',
    location: 'Guntur, Andhra Pradesh',
    website: 'https://recruitment.itcportal.com',
    careersUrl: 'https://recruitment.itcportal.com/',
    techStack: ['Digital Agri Platforms', 'Commodity Sourcing', 'Supply Chain', 'Enterprise Systems'],
    summary:
      'Agricultural sourcing, rural digital infrastructure, and commodity value-chain division of ITC Limited.',
    source: 'Official ITC Careers Portal (recruitment.itcportal.com)',
    lastUpdated: '2026-12-26',
  },
  {
    id: 'coromandel',
    name: 'Coromandel International',
    industry: 'agri-inputs',
    location: 'Hyderabad, Telangana',
    website: 'https://www.coromandel.biz',
    careersUrl: 'https://www.coromandel.biz/',
    techStack: ['Crop Nutrition', 'Precision Agri', 'Manufacturing Ops', 'Enterprise IT'],
    summary:
      'Indian agri-solutions provider offering crop nutrients, crop protection, specialty nutrients, and farm advisory.',
    source: 'Official Website (coromandel.biz)',
    lastUpdated: '2026-12-26',
  },
  {
    id: 'jain-irrigation',
    name: 'Jain Irrigation Systems',
    industry: 'irrigation-tech',
    location: 'Jalgaon, Maharashtra',
    website: 'https://www.jains.com',
    careersUrl: 'https://www.jains.com/',
    techStack: ['Micro-Irrigation', 'Precision Water Tech', 'Solar Pumping', 'Engineering'],
    summary:
      'Micro-irrigation, piping, and modern water-management company supporting efficient agricultural water use.',
    source: 'Official Website (jains.com)',
    lastUpdated: '2026-12-26',
  },
]

function parseTechStack(rawStack) {
  let items = []
  if (Array.isArray(rawStack)) {
    items = rawStack.map((s) => String(s || '').trim())
  } else if (typeof rawStack === 'string') {
    items = rawStack.split(',').map((s) => s.trim())
  }
  const unique = []
  const seen = new Set()
  for (const item of items) {
    if (!item) continue
    const key = item.toLowerCase()
    if (!seen.has(key)) {
      seen.add(key)
      unique.push(item)
    }
  }
  return unique
}

function isValidHttpUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return false
  try {
    const parsed = new URL(rawUrl.trim())
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
}

function ensureDbConnected(res) {
  if (mongoose.connection.readyState !== 1) {
    res.status(503).json({
      success: false,
      message: 'Database is currently unavailable. Opportunity storage requires MongoDB.',
    })
    return false
  }
  return true
}

export function listCompanies(req, res) {
  const search = typeof req.query?.search === 'string' ? req.query.search.trim().toLowerCase() : ''
  const industry =
    typeof req.query?.industry === 'string' ? req.query.industry.trim().toLowerCase() : ''
  const location =
    typeof req.query?.location === 'string' ? req.query.location.trim().toLowerCase() : ''

  if (industry && industry !== 'all' && !VALID_INDUSTRY_SET.has(industry)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid industry filter.',
    })
  }

  const filtered = VERIFIED_COMPANY_PROFILES.filter((company) => {
    if (industry && industry !== 'all' && company.industry !== industry) return false
    if (location && !company.location.toLowerCase().includes(location)) return false
    if (search) {
      const hay = `${company.name} ${company.location} ${company.summary} ${company.techStack.join(' ')}`.toLowerCase()
      if (!hay.includes(search)) return false
    }
    return true
  })

  return res.status(200).json({
    success: true,
    source: 'Verified Official Company Websites & Career Portals',
    lastUpdated: '2026-12-26',
    industries: COMPANY_INDUSTRIES,
    opportunityTypes: OPPORTUNITY_TYPES,
    companies: filtered,
  })
}

export async function listOpportunities(req, res, next) {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(200).json({
        success: true,
        databaseAvailable: false,
        message:
          'Database is currently offline, so company-submitted opportunities cannot be loaded right now.',
        opportunities: [],
      })
    }

    const docs = await CompanyOpportunity.find({}).sort({ createdAt: -1 }).limit(50)
    return res.status(200).json({
      success: true,
      databaseAvailable: true,
      opportunities: docs.map((d) => d.toJSON()),
    })
  } catch (error) {
    next(error)
  }
}

export async function createOpportunity(req, res, next) {
  try {
    if (!ensureDbConnected(res)) return

    const body = req.body || {}
    const companyName = typeof body.companyName === 'string' ? body.companyName.trim() : ''
    const title = typeof body.title === 'string' ? body.title.trim() : ''
    const opportunityType =
      typeof body.opportunityType === 'string' ? body.opportunityType.trim().toLowerCase() : ''
    const industry = typeof body.industry === 'string' ? body.industry.trim().toLowerCase() : ''
    const location = typeof body.location === 'string' ? body.location.trim() : ''
    const applyUrl = typeof body.applyUrl === 'string' ? body.applyUrl.trim() : ''
    const techStack = parseTechStack(body.techStack)

    const errors = {}
    if (companyName.length < 2 || companyName.length > 100) {
      errors.companyName = 'Company name must be between 2 and 100 characters.'
    }
    if (title.length < 4 || title.length > 120) {
      errors.title = 'Opportunity title must be between 4 and 120 characters.'
    }
    if (!VALID_OPPORTUNITY_TYPES.has(opportunityType)) {
      errors.opportunityType =
        'Opportunity type must be internship, full_time, or apprenticeship.'
    }
    if (!VALID_INDUSTRY_SET.has(industry)) {
      errors.industry = 'Please select a valid industry.'
    }
    if (location.length < 2 || location.length > 100) {
      errors.location = 'Location must be between 2 and 100 characters.'
    }
    if (techStack.length < 1 || techStack.length > 10) {
      errors.techStack = 'Provide between 1 and 10 skills/technologies.'
    } else if (techStack.some((t) => t.length > 35)) {
      errors.techStack = 'Each skill/technology tag must be 35 characters or fewer.'
    }
    if (!isValidHttpUrl(applyUrl) || applyUrl.length > 300) {
      errors.applyUrl = 'Official application URL must start with http:// or https://.'
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        success: false,
        message: Object.values(errors)[0],
        errors,
      })
    }

    const opportunity = await CompanyOpportunity.create({
      companyName,
      title,
      opportunityType,
      industry,
      location,
      techStack,
      applyUrl,
      postedBy: req.user._id,
      postedByName: req.user.name,
    })

    return res.status(201).json({
      success: true,
      message: 'Opportunity listing published successfully.',
      opportunity: opportunity.toJSON(),
    })
  } catch (error) {
    next(error)
  }
}

export async function deleteOpportunity(req, res, next) {
  try {
    if (!ensureDbConnected(res)) return

    const { id } = req.params
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid opportunity ID.',
      })
    }

    const doc = await CompanyOpportunity.findById(id)
    if (!doc) {
      return res.status(404).json({
        success: false,
        message: 'Opportunity listing not found.',
      })
    }

    if (doc.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'You can only delete opportunities posted by your own account.',
      })
    }

    await doc.deleteOne()

    return res.status(200).json({
      success: true,
      message: 'Opportunity listing deleted successfully.',
    })
  } catch (error) {
    next(error)
  }
}
