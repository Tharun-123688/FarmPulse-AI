import { Router } from 'express'
import mongoose from 'mongoose'

const router = Router()

const READY_STATE_LABELS = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
}

/**
 * GET /api/health
 * Confirms the Express backend is running and reports live MongoDB connection state.
 */
router.get('/', (req, res) => {
  const readyState = mongoose.connection.readyState
  const dbStatus = READY_STATE_LABELS[readyState] || 'unknown'

  res.status(200).json({
    status: 'ok',
    message: 'FarmPulse AI backend is running',
    service: 'farmpulse-ai-backend',
    environment: process.env.NODE_ENV || 'development',
    database: {
      name: mongoose.connection.name || 'farmpulse_ai',
      status: dbStatus,
    },
    timestamp: new Date().toISOString(),
  })
})

export default router

