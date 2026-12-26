import { Router } from 'express'
import {
  analyzeLeafImage,
  getCropDoctorStatus,
} from '../controllers/cropDoctorController.js'
import { uploadLeafImage } from '../middleware/uploadMiddleware.js'

const router = Router()

router.get('/status', getCropDoctorStatus)
router.post('/analyze', uploadLeafImage, analyzeLeafImage)

export default router

