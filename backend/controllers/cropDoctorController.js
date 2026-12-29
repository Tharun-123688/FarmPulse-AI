const AI_SERVICE_URL = (process.env.AI_SERVICE_URL || 'http://127.0.0.1:8000')
  .trim()
  .replace(/\/+$/, '')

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
      signal: AbortSignal.timeout(10000),
    })

    if (!aiResponse.ok) {
      return res.status(200).json({
        success: true,
        aiServiceReachable: false,
        modelConfigured: false,
        modelLoaded: false,
        message: 'AI service responded unexpectedly. AI analysis is not configured yet.',
      })
    }

    const aiData = await aiResponse.json()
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
  } catch {
    return res.status(200).json({
      success: true,
      aiServiceReachable: false,
      modelConfigured: false,
      modelLoaded: false,
      message:
        'AI analysis is not configured yet (Python FastAPI service is currently offline).',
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

    // Attempt to forward validated image to Python FastAPI AI service
    try {
      const formData = new FormData()
      const blob = new Blob([req.file.buffer], { type: req.file.mimetype })
      formData.append('file', blob, req.file.originalname || 'leaf.jpg')
      formData.append('crop_name', cropName)
      if (description) {
        formData.append('description', description)
      }

      const aiResponse = await fetch(`${AI_SERVICE_URL}/analyze-leaf`, {
        method: 'POST',
        body: formData,
        signal: AbortSignal.timeout(60000),
      })

      const aiData = await aiResponse.json()

      if (!aiResponse.ok) {
        return res.status(aiResponse.status >= 400 && aiResponse.status < 500 ? 400 : 502).json({
          success: false,
          message: aiData?.detail || 'AI service rejected the uploaded image.',
        })
      }

      const modelLoaded = Boolean(aiData.model_loaded)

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

