import mongoose from 'mongoose'
import StudentProject, {
  PROJECT_CATEGORIES,
  PROJECT_STATUSES,
} from '../models/StudentProject.js'

const VALID_CATEGORY_SET = new Set(PROJECT_CATEGORIES)
const VALID_STATUS_SET = new Set(PROJECT_STATUSES)

/**
 * Curated sample project ideas (explicitly labeled as sample templates, never
 * presented as live user-submitted records).
 */
export const SAMPLE_PROJECT_IDEAS = [
  {
    id: 'idea-leaf-edge-offline',
    isSampleIdea: true,
    title: 'Sample Idea: Offline Mobile Leaf Triage Helper',
    category: 'crop-disease-ai',
    difficulty: 'Intermediate',
    suggestedTechStack: ['PyTorch Mobile', 'MobileNetV2', 'React PWA', 'FastAPI'],
    summary:
      'Adapt a quantized MobileNetV2 classifier to screen single-crop leaf photos locally when rural cellular connectivity drops, clearly surfacing uncertainty alerts on blurry images.',
  },
  {
    id: 'idea-soil-moisture-scheduler',
    isSampleIdea: true,
    title: 'Sample Idea: Drip Irrigation Moisture Alert Prototype',
    category: 'smart-irrigation',
    difficulty: 'Beginner',
    suggestedTechStack: ['ESP32', 'Soil Capacitive Sensor', 'Node.js', 'Open-Meteo API'],
    summary:
      'Combine root-zone soil moisture readings with 7-day Open-Meteo rainfall forecasts so farmers can delay unnecessary pump runs ahead of expected rain.',
  },
  {
    id: 'idea-soil-npk-logbook',
    isSampleIdea: true,
    title: 'Sample Idea: Soil Health Card Logbook & Crop Rotation Tracker',
    category: 'soil-analytics',
    difficulty: 'Beginner',
    suggestedTechStack: ['React', 'Express.js', 'MongoDB', 'Charting'],
    summary:
      'Help smallholders track seasonal NPK test values from Soil Health Cards across plots and highlight legume rotation opportunities after heavy cereal crops.',
  },
  {
    id: 'idea-mandi-price-spread',
    isSampleIdea: true,
    title: 'Sample Idea: District Mandi Price Spread Comparator',
    category: 'market-supply-chain',
    difficulty: 'Intermediate',
    suggestedTechStack: ['Node.js', 'data.gov.in AGMARKNET API', 'React', 'Tailwind CSS'],
    summary:
      'Compare daily official AGMARKNET modal prices across neighboring districts alongside transport distance notes before farmers dispatch perishables.',
  },
  {
    id: 'idea-heatwave-sowing-alert',
    isSampleIdea: true,
    title: 'Sample Idea: Sowing Window Thermal Risk Checker',
    category: 'climate-resilience',
    difficulty: 'Intermediate',
    suggestedTechStack: ['Open-Meteo API', 'Python', 'FastAPI', 'React'],
    summary:
      'Flag 7-day heatwave or heavy-rainfall spells ahead of planting dates for heat-sensitive winter and summer crops using open meteorological forecasts.',
  },
  {
    id: 'idea-bio-compost-guide',
    isSampleIdea: true,
    title: 'Sample Idea: Farm Residue Composting Readiness Assistant',
    category: 'sustainable-farming',
    difficulty: 'Beginner',
    suggestedTechStack: ['JavaScript', 'React', 'Multilingual JSON', 'Node.js'],
    summary:
      'Multilingual checklist helping student extension clubs document crop-residue composting timelines, C:N ratios, and moisture checks as an alternative to stubble burning.',
  },
]

/**
 * Verified open-access research papers, official datasets, and agricultural portals.
 */
export const VERIFIED_RESEARCH_RESOURCES = [
  {
    id: 'res-mohanty-2016',
    type: 'Research Paper (Open Access)',
    title: 'Using Deep Learning for Image-Based Plant Disease Detection',
    authorsOrOrg: 'Mohanty, S. P., Hughes, D. P., & Salathé, M. (Frontiers in Plant Science, 2016)',
    identifier: 'DOI: 10.3389/fpls.2016.01419',
    url: 'https://www.frontiersin.org/articles/10.3389/fpls.2016.01419/full',
    summary:
      'Landmark open-access study evaluating deep CNN architectures on the 38-class PlantVillage leaf image dataset.',
  },
  {
    id: 'res-plantvillage-repo',
    type: 'Open Dataset (CC BY-SA 3.0)',
    title: 'PlantVillage Dataset Repository (raw/color & leaf_grouping)',
    authorsOrOrg: 'spMohanty / PlantVillage',
    identifier: 'GitHub Open Repository',
    url: 'https://github.com/spMohanty/PlantVillage-Dataset',
    summary:
      'Open dataset containing 54,000+ color, grayscale, and segmented plant leaf images across 14 crop species and 38 classes.',
  },
  {
    id: 'res-fao-ai-roadmap',
    type: 'Policy & Research Report',
    title: 'FAO Digital Agriculture & AI Innovation Roadmap',
    authorsOrOrg: 'Food and Agriculture Organization of the United Nations (FAO)',
    identifier: 'DOI: 10.4060/cd5956en',
    url: 'https://doi.org/10.4060/cd5956en',
    summary:
      'FAO open knowledge publication covering responsible AI adoption, data governance, and digital extension in agriculture.',
  },
  {
    id: 'res-icar-krishikosh',
    type: 'National Agricultural Repository',
    title: 'KrishiKosh — ICAR Digital Repository for Indian Agricultural Sciences',
    authorsOrOrg: 'Indian Council of Agricultural Research (ICAR)',
    identifier: 'Official Indian Agri Repository',
    url: 'https://krishikosh.egranth.ac.in/',
    summary:
      'Open repository of theses, research articles, bulletins, and regional agronomy publications from Indian agricultural universities.',
  },
  {
    id: 'res-usda-ag-data',
    type: 'Open Research Data',
    title: 'USDA ARS Ag Data Commons',
    authorsOrOrg: 'USDA National Agricultural Library',
    identifier: 'Public Open Catalog',
    url: 'https://data.nal.usda.gov/',
    summary:
      'Open-access agricultural research datasets spanning soils, crop management, remote sensing, and entomology.',
  },
  {
    id: 'res-data-gov-in',
    type: 'Open Government API',
    title: 'OGD India (data.gov.in) — AGMARKNET Daily Mandi Prices',
    authorsOrOrg: 'Government of India / AGMARKNET',
    identifier: 'Resource: 9ef84268-d588-465a-a308-a864a43d0070',
    url: 'https://data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070',
    summary:
      'Official daily wholesale commodity arrivals and min/modal/max prices across Indian agricultural markets.',
  },
  {
    id: 'res-open-meteo',
    type: 'Free Weather API',
    title: 'Open-Meteo Open-Source Weather Forecast & Geocoding API',
    authorsOrOrg: 'Open-Meteo',
    identifier: 'No API Key Required (Non-Commercial Open Access)',
    url: 'https://open-meteo.com/en/docs',
    summary:
      'Free open-access 7-day weather forecasts and geocoding used for weather-aware agricultural planning prototypes.',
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

function isValidOptionalHttpUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return true
  const trimmed = rawUrl.trim()
  if (!trimmed) return true
  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function ensureDbConnected(res) {
  if (mongoose.connection.readyState !== 1) {
    res.status(503).json({
      success: false,
      message: 'Database is currently unavailable. Student project storage requires MongoDB.',
    })
    return false
  }
  return true
}

export function getStudentHubCatalog(req, res) {
  return res.status(200).json({
    success: true,
    categories: PROJECT_CATEGORIES,
    statuses: PROJECT_STATUSES,
    sampleIdeas: SAMPLE_PROJECT_IDEAS,
    resources: VERIFIED_RESEARCH_RESOURCES,
  })
}

export async function listStudentProjects(req, res, next) {
  try {
    const search = typeof req.query?.search === 'string' ? req.query.search.trim() : ''
    const category =
      typeof req.query?.category === 'string' ? req.query.category.trim().toLowerCase() : ''
    const status =
      typeof req.query?.status === 'string' ? req.query.status.trim().toLowerCase() : ''

    if (category && category !== 'all' && !VALID_CATEGORY_SET.has(category)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid category filter.',
      })
    }

    if (status && status !== 'all' && !VALID_STATUS_SET.has(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status filter.',
      })
    }

    if (mongoose.connection.readyState !== 1) {
      return res.status(200).json({
        success: true,
        databaseAvailable: false,
        message:
          'Database is currently offline, so submitted student projects cannot be loaded right now.',
        projects: [],
      })
    }

    const filter = {}
    if (category && category !== 'all') {
      filter.category = category
    }
    if (status && status !== 'all') {
      filter.status = status
    }
    if (search) {
      const regex = new RegExp(escapeRegex(search.slice(0, 80)), 'i')
      filter.$or = [{ title: regex }, { description: regex }, { techStack: regex }]
    }

    const docs = await StudentProject.find(filter).sort({ createdAt: -1 }).limit(50)
    return res.status(200).json({
      success: true,
      databaseAvailable: true,
      projects: docs.map((d) => d.toJSON()),
    })
  } catch (error) {
    next(error)
  }
}

export async function listMyStudentProjects(req, res, next) {
  try {
    if (!ensureDbConnected(res)) return

    const docs = await StudentProject.find({ author: req.user._id }).sort({ createdAt: -1 })
    return res.status(200).json({
      success: true,
      projects: docs.map((d) => d.toJSON()),
    })
  } catch (error) {
    next(error)
  }
}

export async function createStudentProject(req, res, next) {
  try {
    if (!ensureDbConnected(res)) return

    const body = req.body || {}
    const title = typeof body.title === 'string' ? body.title.trim() : ''
    const description = typeof body.description === 'string' ? body.description.trim() : ''
    const category = typeof body.category === 'string' ? body.category.trim().toLowerCase() : ''
    const status =
      body.status === undefined || body.status === ''
        ? 'idea'
        : String(body.status).trim().toLowerCase()
    const repoUrl = typeof body.repoUrl === 'string' ? body.repoUrl.trim() : ''
    const techStack = parseTechStack(body.techStack)

    const errors = {}
    if (title.length < 4 || title.length > 120) {
      errors.title = 'Project title must be between 4 and 120 characters.'
    }
    if (description.length < 20 || description.length > 2000) {
      errors.description = 'Project description must be between 20 and 2000 characters.'
    }
    if (!VALID_CATEGORY_SET.has(category)) {
      errors.category = 'Please select a valid project category.'
    }
    if (techStack.length < 1 || techStack.length > 10) {
      errors.techStack = 'Provide between 1 and 10 technologies separated by commas.'
    } else if (techStack.some((t) => t.length > 30)) {
      errors.techStack = 'Each technology tag must be 30 characters or fewer.'
    }
    if (!VALID_STATUS_SET.has(status)) {
      errors.status = 'Invalid project status.'
    }
    if (repoUrl && (repoUrl.length > 300 || !isValidOptionalHttpUrl(repoUrl))) {
      errors.repoUrl = 'Repository URL must start with http:// or https:// (max 300 characters).'
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        success: false,
        message: Object.values(errors)[0],
        errors,
      })
    }

    const project = await StudentProject.create({
      title,
      description,
      category,
      techStack,
      status,
      repoUrl,
      author: req.user._id,
      authorName: req.user.name,
      authorRole: 'student',
    })

    return res.status(201).json({
      success: true,
      message: 'Student project submitted successfully.',
      project: project.toJSON(),
    })
  } catch (error) {
    next(error)
  }
}

export async function updateStudentProjectStatus(req, res, next) {
  try {
    if (!ensureDbConnected(res)) return

    const { id } = req.params
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid project ID.',
      })
    }

    const nextStatus =
      typeof req.body?.status === 'string' ? req.body.status.trim().toLowerCase() : ''

    if (!VALID_STATUS_SET.has(nextStatus)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be one of: idea, in_progress, prototype, completed.',
      })
    }

    const project = await StudentProject.findById(id)
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Student project not found.',
      })
    }

    if (project.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'You can only update the status of your own submitted projects.',
      })
    }

    project.status = nextStatus
    await project.save()

    return res.status(200).json({
      success: true,
      message: 'Project status updated successfully.',
      project: project.toJSON(),
    })
  } catch (error) {
    next(error)
  }
}

export async function deleteStudentProject(req, res, next) {
  try {
    if (!ensureDbConnected(res)) return

    const { id } = req.params
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid project ID.',
      })
    }

    const project = await StudentProject.findById(id)
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Student project not found.',
      })
    }

    if (project.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'You can only delete your own submitted projects.',
      })
    }

    await project.deleteOne()

    return res.status(200).json({
      success: true,
      message: 'Project deleted successfully.',
    })
  } catch (error) {
    next(error)
  }
}
