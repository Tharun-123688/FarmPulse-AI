import jwt from 'jsonwebtoken'
import mongoose from 'mongoose'
import User, { ALLOWED_ROLES } from '../models/User.js'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function formatUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  }
}

function signToken(user) {
  const jwtSecret = process.env.JWT_SECRET
  if (!jwtSecret) {
    const err = new Error('Server authentication is not configured (JWT_SECRET missing).')
    err.statusCode = 500
    throw err
  }

  return jwt.sign(
    { id: user._id.toString(), role: user.role },
    jwtSecret,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  )
}

function ensureDatabaseConnected(res) {
  if (mongoose.connection.readyState !== 1) {
    res.status(503).json({
      success: false,
      message: 'Database is currently unavailable. Please try again later.',
    })
    return false
  }
  return true
}

/**
 * POST /api/auth/register
 */
export async function register(req, res, next) {
  try {
    if (!ensureDatabaseConnected(res)) return

    const { name, email, password, role } = req.body || {}

    const trimmedName = typeof name === 'string' ? name.trim() : ''
    const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : ''

    if (trimmedName.length < 2 || trimmedName.length > 80) {
      return res.status(400).json({
        success: false,
        message: 'Full name must be between 2 and 80 characters.',
      })
    }

    if (!EMAIL_REGEX.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.',
      })
    }

    if (typeof password !== 'string' || password.length < 8) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 8 characters long.',
      })
    }

    const requestedRole =
      role === undefined || role === '' ? 'farmer' : String(role).trim().toLowerCase()

    if (!ALLOWED_ROLES.includes(requestedRole)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid role. Allowed roles are farmer, student, or company.',
      })
    }

    const existingUser = await User.findOne({ email: normalizedEmail })
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email address already exists.',
      })
    }

    const user = await User.create({
      name: trimmedName,
      email: normalizedEmail,
      password,
      role: requestedRole,
    })

    const token = signToken(user)

    return res.status(201).json({
      success: true,
      message: 'Account registered successfully.',
      token,
      user: formatUser(user),
    })
  } catch (error) {
    next(error)
  }
}

/**
 * POST /api/auth/login
 */
export async function login(req, res, next) {
  try {
    if (!ensureDatabaseConnected(res)) return

    const { email, password } = req.body || {}

    const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : ''
    if (!EMAIL_REGEX.test(normalizedEmail) || typeof password !== 'string' || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both a valid email address and password.',
      })
    }

    const user = await User.findOne({ email: normalizedEmail }).select('+password')
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      })
    }

    const passwordMatches = await user.comparePassword(password)
    if (!passwordMatches) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      })
    }

    const token = signToken(user)

    return res.status(200).json({
      success: true,
      message: 'Login successful.',
      token,
      user: formatUser(user),
    })
  } catch (error) {
    next(error)
  }
}

/**
 * GET /api/auth/me
 */
export function getMe(req, res) {
  return res.status(200).json({
    success: true,
    user: formatUser(req.user),
  })
}

