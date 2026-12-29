import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { connectDB } from './config/db.js'
import healthRoutes from './routes/healthRoutes.js'
import authRoutes from './routes/authRoutes.js'
import cropDoctorRoutes from './routes/cropDoctorRoutes.js'
import cropPlannerRoutes from './routes/cropPlannerRoutes.js'
import marketIntelligenceRoutes from './routes/marketIntelligenceRoutes.js'
import studentHubRoutes from './routes/studentHubRoutes.js'
import companyIntelligenceRoutes from './routes/companyIntelligenceRoutes.js'
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js'

const app = express()

function normalizeOrigin(rawUrl) {
  const trimmed = (rawUrl || '').trim().replace(/\/+$/, '')
  if (!trimmed) return ''
  if (/^https?:\/\//i.test(trimmed)) return trimmed
  if (/^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(trimmed)) {
    return `http://${trimmed}`
  }
  return `https://${trimmed}`
}

const PORT = Number(process.env.PORT) || 5000
const parsedFrontendUrls = (process.env.FRONTEND_URL || 'http://localhost:5173')
  .split(',')
  .map(normalizeOrigin)
  .filter(Boolean)
const FRONTEND_ORIGINS =
  parsedFrontendUrls.length > 0 ? parsedFrontendUrls : ['http://localhost:5173']
const CORS_ORIGIN = FRONTEND_ORIGINS.length === 1 ? FRONTEND_ORIGINS[0] : FRONTEND_ORIGINS

if (!process.env.JWT_SECRET) {
  console.warn(
    '[Security Warning] JWT_SECRET is not set in environment variables. Auth token signing will fail until JWT_SECRET is configured in backend/.env.'
  )
}

// Security headers
app.use(helmet())

// Allow requests from the React + Vite frontend
app.use(
  cors({
    origin: CORS_ORIGIN,
    credentials: true,
  })
)

// Parse incoming JSON payloads
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Root API status route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'FarmPulse AI API is running',
    health: '/api/health',
  })
})

// API routes
app.use('/api/health', healthRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/crop-doctor', cropDoctorRoutes)
app.use('/api/crop-planner', cropPlannerRoutes)
app.use('/api/market-intelligence', marketIntelligenceRoutes)
app.use('/api/student-hub', studentHubRoutes)
app.use('/api/company-intelligence', companyIntelligenceRoutes)

// Central 404 and error handling
app.use(notFoundHandler)
app.use(errorHandler)

async function startServer() {
  await connectDB()

  app.listen(PORT, () => {
    console.log(
      `[Server] FarmPulse AI backend running on http://localhost:${PORT} (${process.env.NODE_ENV || 'development'})`
    )
    console.log(`[Server] CORS allowed origin(s): ${FRONTEND_ORIGINS.join(', ')}`)
  })
}

startServer()
