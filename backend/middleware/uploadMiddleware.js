import path from 'node:path'
import multer from 'multer'

export const MAX_LEAF_IMAGE_BYTES = 5 * 1024 * 1024 // 5 MB
export const ALLOWED_IMAGE_MIMES = new Set(['image/jpeg', 'image/png', 'image/webp'])
const ALLOWED_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp'])

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_LEAF_IMAGE_BYTES,
    files: 1,
  },
  fileFilter(_req, file, cb) {
    const ext = path.extname(file.originalname || '').toLowerCase()
    if (!ALLOWED_IMAGE_MIMES.has(file.mimetype) || !ALLOWED_EXTENSIONS.has(ext)) {
      const error = new Error(
        'Invalid image format. Only JPG, JPEG, PNG, and WebP images are allowed.'
      )
      error.statusCode = 400
      return cb(error)
    }
    cb(null, true)
  },
})

/**
 * Handles single leaf image upload ("image" field) and converts Multer errors
 * into clean 400 JSON errors.
 */
export function uploadLeafImage(req, res, next) {
  upload.single('image')(req, res, (err) => {
    if (!err) return next()

    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        err.statusCode = 400
        err.message = 'Image file size must not exceed 5 MB.'
      } else {
        err.statusCode = 400
        err.message = `Invalid file upload: ${err.message}`
      }
    } else if (!err.statusCode) {
      err.statusCode = 400
    }

    next(err)
  })
}

