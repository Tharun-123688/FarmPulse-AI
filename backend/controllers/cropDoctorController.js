function normalizeServiceUrl(rawUrl) {
  const trimmed = (rawUrl || '').trim().replace(/\/+$/, '')
  if (!trimmed) return 'http://127.0.0.1:8000'
  if (/^https?:\/\//i.test(trimmed)) return trimmed
  if (/^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(trimmed)) {
    return `http://${trimmed}`
  }
  return `https://${trimmed}`
}

const AI_SERVICE_URL = normalizeServiceUrl(process.env.AI_SERVICE_URL)
const AI_HEALTH_TIMEOUT_MS = 15000
const AI_ANALYZE_TIMEOUT_MS = 90000
const RETRYABLE_UPSTREAM_STATUSES = new Set([502, 503, 504])

async function readJsonSafely(response) {
  const text = await response.text()
  if (!text) return null
  try {
    return JSON.parse(text)
  } catch {
    return null
  }
}

function waitMs(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * Checks image file magic bytes so renamed non-image files cannot bypass MIME checks.
 */
function hasValidImageMagicBytes(buffer, mimeType) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 12) return false

  if (mimeType === 'image/jpeg') {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff
  }

  if (mimeType === 'image/png') {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    )
  }

  if (mimeType === 'image/webp') {
    const riff = buffer.subarray(0, 4).toString('ascii')
    const webp = buffer.subarray(8, 12).toString('ascii')
    return riff === 'RIFF' && webp === 'WEBP'
  }

  return false
}

/**
 * GET /api/crop-doctor/status
 * Checks whether the optional Python FastAPI AI service is reachable and configured.
 */
export async function getCropDoctorStatus(req, res) {
  try {
    const aiResponse = await fetch(`${AI_SERVICE_URL}/health`, {
      signal: AbortSignal.timeout(AI_HEALTH_TIMEOUT_MS),
    })

    const aiData = await readJsonSafely(aiResponse)

    if (!aiResponse.ok || !aiData) {
      const isWaking = RETRYABLE_UPSTREAM_STATUSES.has(aiResponse.status)
      return res.status(200).json({
        success: true,
        aiServiceReachable: false,
        modelConfigured: isWaking,
        modelLoaded: false,
        message: isWaking
          ? 'AI service is waking up or restarting. Please wait 30–60 seconds and try again.'
          : 'AI service responded unexpectedly. AI analysis is temporarily unavailable.',
      })
    }

    return res.status(200).json({
      success: true,
      aiServiceReachable: true,
      modelConfigured: Boolean(aiData.model_configured),
      modelLoaded: Boolean(aiData.model_loaded),
      architecture: aiData.architecture || null,
      numClasses: aiData.num_classes || 0,
      message:
        aiData.message ||
        'AI service is running. No trained plant disease model is configured yet.',
    })
  } catch (aiError) {
    const isTimeout = aiError?.name === 'TimeoutError' || aiError?.name === 'AbortError'
    return res.status(200).json({
      success: true,
      aiServiceReachable: false,
      modelConfigured: isTimeout,
      modelLoaded: false,
      message: isTimeout
        ? 'AI service is waking up (free hosting spin-down). Please try again in 30–60 seconds.'
        : 'AI analysis is not configured yet (Python FastAPI service is currently offline).',
    })
  }
}

/**
 * POST /api/crop-doctor/analyze
 * Validates leaf image upload + crop fields and forwards to FastAPI when available.
 * Never generates fake plant disease predictions.
 */
export async function analyzeLeafImage(req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please select a crop leaf image (JPG, PNG, or WebP) to analyze.',
      })
    }

    if (!hasValidImageMagicBytes(req.file.buffer, req.file.mimetype)) {
      return res.status(400).json({
        success: false,
        message: 'Uploaded file content is not a valid JPG, PNG, or WebP image.',
      })
    }

    const rawCropName = req.body?.cropName
    const cropName = typeof rawCropName === 'string' ? rawCropName.trim() : ''
    if (cropName.length < 2 || cropName.length > 80) {
      return res.status(400).json({
        success: false,
        message: 'Crop name is required and must be between 2 and 80 characters.',
      })
    }

    const rawDescription = req.body?.description
    const description = typeof rawDescription === 'string' ? rawDescription.trim() : ''
    if (description.length > 500) {
      return res.status(400).json({
        success: false,
        message: 'Description cannot exceed 500 characters.',
      })
    }

    const imageSummary = {
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
      sizeBytes: req.file.size,
    }

    // Attempt to forward validated image to Python FastAPI AI service (retry once on brief wake-up 502/503/504)
    try {
      const sendAnalyzeRequest = async () => {
        const formData = new FormData()
        const blob = new Blob([req.file.buffer], { type: req.file.mimetype })
        formData.append('file', blob, req.file.originalname || 'leaf.jpg')
        formData.append('crop_name', cropName)
        if (description) {
          formData.append('description', description)
        }
        return fetch(`${AI_SERVICE_URL}/analyze-leaf`, {
          method: 'POST',
          body: formData,
          signal: AbortSignal.timeout(AI_ANALYZE_TIMEOUT_MS),
        })
      }

      let aiResponse = await sendAnalyzeRequest()
      if (RETRYABLE_UPSTREAM_STATUSES.has(aiResponse.status)) {
        await waitMs(4000)
        aiResponse = await sendAnalyzeRequest()
      }

      const aiData = await readJsonSafely(aiResponse)

      if (RETRYABLE_UPSTREAM_STATUSES.has(aiResponse.status) || (aiResponse.ok && !aiData)) {
        return res.status(200).json({
          success: true,
          analysisStatus: 'ai_unavailable',
          modelConfigured: true,
          modelLoaded: false,
          aiServiceReachable: false,
          message:
            'Leaf image received and validated, but the AI service is currently waking up or restarting. Please wait 30–60 seconds and click Analyze Image again.',
          cropName,
          description: description || null,
          image: imageSummary,
        })
      }

      if (!aiResponse.ok) {
        return res.status(aiResponse.status >= 400 && aiResponse.status < 500 ? 400 : 502).json({
          success: false,
          message: aiData?.detail || 'AI service rejected the uploaded image.',
        })
      }

      const modelLoaded = Boolean(aiData.model_loaded)

      const rawCropValidation = aiData.crop_validation
      const cropValidation = rawCropValidation
        ? {
            status: rawCropValidation.status || 'unspecified',
            selectedCrop: rawCropValidation.selected_crop || cropName,
            selectedCropGroup: rawCropValidation.selected_crop_group || null,
            isSupportedCrop:
              typeof rawCropValidation.is_supported_crop === 'boolean'
                ? rawCropValidation.is_supported_crop
                : null,
            isLowConfidence: Boolean(rawCropValidation.is_low_confidence),
            highestOverallMatchesSelectedCrop:
              typeof rawCropValidation.highest_overall_matches_selected_crop === 'boolean'
                ? rawCropValidation.highest_overall_matches_selected_crop
                : null,
            matchingPredictionCount:
              typeof rawCropValidation.matching_prediction_count === 'number'
                ? rawCropValidation.matching_prediction_count
                : 0,
            hasMatchingPrediction: Boolean(rawCropValidation.has_matching_prediction),
            highestOverallPrediction: rawCropValidation.highest_overall_prediction || null,
            highestMatchingPrediction: rawCropValidation.highest_matching_prediction || null,
            matchingPredictions: Array.isArray(rawCropValidation.matching_predictions)
              ? rawCropValidation.matching_predictions
              : [],
            note: rawCropValidation.note || null,
          }
        : null

      return res.status(200).json({
        success: true,
        analysisStatus: aiData.analysis_status || 'not_configured',
        modelConfigured: Boolean(aiData.model_configured),
        modelLoaded,
        aiServiceReachable: true,
        message:
          aiData.message ||
          'AI analysis is not configured yet. No trained plant disease model is loaded.',
        cropName,
        description: description || null,
        predictedClass: aiData.predicted_class || null,
        predictedDisplay: aiData.predicted_display || null,
        predictedCrop: aiData.predicted_crop || null,
        predictedCondition: aiData.predicted_condition || null,
        isHealthy: typeof aiData.is_healthy === 'boolean' ? aiData.is_healthy : null,
        confidence: typeof aiData.confidence === 'number' ? aiData.confidence : null,
        confidencePercent:
          typeof aiData.confidence_percent === 'number' ? aiData.confidence_percent : null,
        confidenceThreshold:
          typeof aiData.confidence_threshold === 'number' ? aiData.confidence_threshold : null,
        diagnosisConfidenceLevel: aiData.diagnosis_confidence_level || null,
        isUncertain: Boolean(aiData.is_uncertain),
        cropScopeWarning: aiData.crop_scope_warning || null,
        cropValidation,
        topPredictions: Array.isArray(aiData.top_predictions) ? aiData.top_predictions : [],
        preventionGuidance: aiData.prevention_guidance || null,
        disclaimer: aiData.disclaimer || null,
        image: {
          ...imageSummary,
          width: aiData.image_metadata?.width || null,
          height: aiData.image_metadata?.height || null,
          format: aiData.image_metadata?.format || null,
        },
      })
    } catch (aiError) {
      const isTimeout =
        aiError?.name === 'TimeoutError' || aiError?.name === 'AbortError'
      // FastAPI service may be waking from sleep/lazy-loading or offline locally; return honest status without crashing
      return res.status(200).json({
        success: true,
        analysisStatus: 'not_configured',
        modelConfigured: isTimeout,
        modelLoaded: false,
        aiServiceReachable: false,
        message: isTimeout
          ? 'Leaf image received and validated, but the AI service is still waking up or loading the model. Please try again in a few seconds.'
          : 'Leaf image received and validated, but AI analysis is not configured yet (no trained disease model loaded, and Python FastAPI AI service is offline).',
        cropName,
        description: description || null,
        image: imageSummary,
      })
    }
  } catch (error) {
    next(error)
  }
}

