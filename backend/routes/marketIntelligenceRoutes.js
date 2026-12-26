import { Router } from 'express'
import {
  getMarketOptions,
  getMarketPrices,
  lookupMarketPrices,
} from '../controllers/marketIntelligenceController.js'

const router = Router()

router.get('/options', getMarketOptions)
router.get('/prices', getMarketPrices)
router.post('/lookup', lookupMarketPrices)

export default router
