import { Router } from 'express'
import {
  createCropPlan,
  getPlannerOptions,
} from '../controllers/cropPlannerController.js'

const router = Router()

router.get('/options', getPlannerOptions)
router.post('/generate', createCropPlan)

export default router

