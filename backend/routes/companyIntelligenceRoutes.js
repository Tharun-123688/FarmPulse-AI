import { Router } from 'express'
import { protect } from '../middleware/authMiddleware.js'
import { authorizeRoles } from '../middleware/roleMiddleware.js'
import {
  createOpportunity,
  deleteOpportunity,
  listCompanies,
  listOpportunities,
} from '../controllers/companyIntelligenceController.js'

const router = Router()

router.get('/companies', listCompanies)
router.get('/opportunities', listOpportunities)

router.post('/opportunities', protect, authorizeRoles('company'), createOpportunity)
router.delete('/opportunities/:id', protect, authorizeRoles('company'), deleteOpportunity)

export default router
