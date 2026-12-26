import { Router } from 'express'
import { protect } from '../middleware/authMiddleware.js'
import { authorizeRoles } from '../middleware/roleMiddleware.js'
import {
  createStudentProject,
  deleteStudentProject,
  getStudentHubCatalog,
  listMyStudentProjects,
  listStudentProjects,
  updateStudentProjectStatus,
} from '../controllers/studentHubController.js'

const router = Router()

// Public catalog & showcase endpoints
router.get('/catalog', getStudentHubCatalog)
router.get('/projects', listStudentProjects)

// Protected student-only submission & status tracking endpoints
router.get('/my-projects', protect, authorizeRoles('student'), listMyStudentProjects)
router.post('/projects', protect, authorizeRoles('student'), createStudentProject)
router.patch(
  '/projects/:id/status',
  protect,
  authorizeRoles('student'),
  updateStudentProjectStatus
)
router.delete('/projects/:id', protect, authorizeRoles('student'), deleteStudentProject)

export default router
