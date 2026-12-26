import mongoose from 'mongoose'

let listenersRegistered = false

/**
 * Connects to the farmpulse_ai MongoDB database using MONGODB_URI.
 * Logs a clear error message instead of crashing silently if MongoDB is unreachable.
 */
export async function connectDB() {
  const mongoUri = process.env.MONGODB_URI

  if (!mongoUri) {
    console.error(
      '[Database Error] MONGODB_URI is not defined in environment variables. Check backend/.env.'
    )
    return { connected: false, error: 'MONGODB_URI is missing' }
  }

  if (!listenersRegistered) {
    mongoose.connection.on('error', (err) => {
      console.error(`[Database Error] Runtime MongoDB error: ${err.message}`)
    })
    mongoose.connection.on('disconnected', () => {
      console.warn('[Database Warning] MongoDB disconnected.')
    })
    listenersRegistered = true
  }

  try {
    const conn = await mongoose.connect(mongoUri, {
      dbName: 'farmpulse_ai',
      serverSelectionTimeoutMS: 4000,
    })

    console.log(
      `[Database] MongoDB connected: ${conn.connection.host}/${conn.connection.name}`
    )
    return { connected: true, host: conn.connection.host, name: conn.connection.name }
  } catch (error) {
    console.error(
      `[Database Error] Could not connect to MongoDB at "${mongoUri}".\n` +
        `Reason: ${error.message}\n` +
        'Make sure MongoDB is installed and running locally, or verify MONGODB_URI in backend/.env.'
    )
    return { connected: false, error: error.message }
  }
}

