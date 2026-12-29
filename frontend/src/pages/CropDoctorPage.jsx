import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  FileImage,
  Info,
  Loader2,
  Microscope,
  ShieldCheck,
  Sprout,
  Trash2,
  UploadCloud,
} from 'lucide-react'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { analyzeCropLeaf } from '../lib/api'
import { useLanguage } from '../context/LanguageContext'

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp']
const MAX_SIZE_BYTES = 5 * 1024 * 1024 // 5 MB

function formatBytes(bytes) {
  if (!bytes && bytes !== 0) return '—'
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

export function CropDoctorPage() {
  const fileInputRef = useRef(null)
  const { copy, translateApiMessage } = useLanguage()

  const [selectedFile, setSelectedFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const [cropName, setCropName] = useState('')
  const [description, setDescription] = useState('')
  const [isDragging, setIsDragging] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [errorState, setErrorState] = useState(null)
  const [analysisResult, setAnalysisResult] = useState(null)

  useEffect(() => {
    if (!selectedFile) {
      setPreviewUrl('')
      return undefined
    }
    const objectUrl = URL.createObjectURL(selectedFile)
    setPreviewUrl(objectUrl)
    return () => {
      URL.revokeObjectURL(objectUrl)
    }
  }, [selectedFile])

  const resolvedError = errorState
    ? errorState.kind === 'local'
      ? copy.cropDoctor.validation[errorState.key]
      : translateApiMessage(errorState.message)
    : ''

  const handleFileSelection = (file) => {
    setErrorState(null)
    setAnalysisResult(null)

    if (!file) return

    if (!ALLOWED_TYPES.includes(file.type)) {
      setSelectedFile(null)
      setErrorState({ kind: 'local', key: 'invalidType' })
      return
    }

    if (file.size > MAX_SIZE_BYTES) {
      setSelectedFile(null)
      setErrorState({ kind: 'local', key: 'tooLarge' })
      return
    }

    setSelectedFile(file)
  }

  const handleClearFile = () => {
    setSelectedFile(null)
    setAnalysisResult(null)
    setErrorState(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setErrorState(null)
    setAnalysisResult(null)

    if (!selectedFile) {
      setErrorState({ kind: 'local', key: 'imageRequired' })
      return
    }

    const trimmedCrop = cropName.trim()
    if (trimmedCrop.length < 2) {
      setErrorState({ kind: 'local', key: 'cropRequired' })
      return
    }

    setIsAnalyzing(true)
    try {
      const result = await analyzeCropLeaf({
        imageFile: selectedFile,
        cropName: trimmedCrop,
        description: description.trim(),
      })
      setAnalysisResult(result)
    } catch (error) {
      if (error?.message) {
        setErrorState({ kind: 'api', message: error.message })
      } else {
        setErrorState({ kind: 'local', key: 'genericError' })
      }
    } finally {
      setIsAnalyzing(false)
    }
  }

  return (
    <main className="bg-mint-50/50 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="mint">
                <Microscope className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                <span>{copy.cropDoctor.badge}</span>
              </Badge>
            </div>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-forest-900 sm:text-4xl">
              {copy.cropDoctor.title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {copy.cropDoctor.subtitle}
            </p>
          </div>

          <Button to="/" variant="secondary" size="sm">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{copy.common.backToHome}</span>
          </Button>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <section
            aria-label={copy.cropDoctor.title}
            className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div>
                <label className="block text-sm font-semibold text-slate-800">
                  {copy.cropDoctor.uploadLabel} <span className="text-red-600">*</span>
                </label>
                <p className="mt-1 text-xs text-slate-500">
                  {copy.cropDoctor.uploadHint}
                </p>

                <div
                  onDragOver={(e) => {
                    e.preventDefault()
                    setIsDragging(true)
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault()
                    setIsDragging(false)
                    const dropped = e.dataTransfer.files?.[0]
                    handleFileSelection(dropped)
                  }}
                  className={`mt-2.5 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-8 text-center transition-colors ${
                    isDragging
                      ? 'border-emerald-600 bg-mint-100/70'
                      : 'border-emerald-200 bg-mint-50/50 hover:border-emerald-400'
                  }`}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-emerald-600 shadow-xs ring-1 ring-emerald-200">
                    <UploadCloud className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-slate-800">
                    {copy.cropDoctor.dropzoneTitle}
                  </p>
                  <input
                    ref={fileInputRef}
                    id="leaf-image-input"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) => handleFileSelection(e.target.files?.[0])}
                    className="sr-only"
                  />
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                    <label
                      htmlFor="leaf-image-input"
                      className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-forest-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-950"
                    >
                      <FileImage className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {selectedFile
                          ? copy.cropDoctor.changeImage
                          : copy.cropDoctor.chooseImage}
                      </span>
                    </label>
                    {selectedFile && (
                      <button
                        type="button"
                        onClick={handleClearFile}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        <Trash2 className="h-4 w-4 text-slate-500" aria-hidden="true" />
                        <span>{copy.cropDoctor.removeImage}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="crop-name-input"
                  className="block text-sm font-semibold text-slate-800"
                >
                  {copy.cropDoctor.cropNameLabel} <span className="text-red-600">*</span>
                </label>
                <input
                  id="crop-name-input"
                  type="text"
                  required
                  value={cropName}
                  onChange={(e) => setCropName(e.target.value)}
                  placeholder={copy.cropDoctor.cropNamePlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600/20"
                />
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <span className="text-xs text-slate-500">
                    {copy.cropDoctor.quickSelectLabel}
                  </span>
                  {copy.cropDoctor.quickCrops.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setCropName(item)}
                      className="cursor-pointer rounded-full border border-emerald-200 bg-mint-50 px-2.5 py-0.5 text-xs font-medium text-forest-900 hover:bg-mint-100"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="leaf-description-input"
                  className="block text-sm font-semibold text-slate-800"
                >
                  {copy.cropDoctor.notesLabel}{' '}
                  <span className="font-normal text-slate-500">
                    {copy.cropDoctor.optionalTag}
                  </span>
                </label>
                <textarea
                  id="leaf-description-input"
                  rows={3}
                  maxLength={500}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={copy.cropDoctor.notesPlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600/20"
                />
                <p className="mt-1 text-right text-xs text-slate-400">
                  {description.length}/500
                </p>
              </div>

              {resolvedError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                  <span>{resolvedError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isAnalyzing}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-65 sm:text-base"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>{copy.cropDoctor.analyzingBtn}</span>
                  </>
                ) : (
                  <>
                    <Microscope className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.cropDoctor.analyzeBtn}</span>
                  </>
                )}
              </button>
            </form>
          </section>

          <section
            aria-label={copy.cropDoctor.previewTitle}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            <div className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm">
              <h2 className="text-base font-bold text-forest-900">
                {copy.cropDoctor.previewTitle}
              </h2>
              {previewUrl && selectedFile ? (
                <div className="mt-4 space-y-3">
                  <div className="overflow-hidden rounded-2xl border border-emerald-100 bg-slate-50">
                    <img
                      src={previewUrl}
                      alt={`${cropName.trim() || copy.cropDoctor.fieldCrop} — ${copy.cropDoctor.previewTitle}`}
                      className="max-h-64 w-full object-contain"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-mint-50 px-3.5 py-2.5 text-xs text-slate-700">
                    <span className="truncate font-semibold text-forest-900">
                      {selectedFile.name}
                    </span>
                    <span>
                      {selectedFile.type.replace('image/', '').toUpperCase()} ·{' '}
                      {formatBytes(selectedFile.size)}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="mt-4 flex h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-4 text-center">
                  <Sprout className="h-8 w-8 text-emerald-500/70" aria-hidden="true" />
                  <p className="mt-2.5 text-sm font-medium text-slate-600">
                    {copy.cropDoctor.emptyPreviewTitle}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {copy.cropDoctor.emptyPreviewSubtitle}
                  </p>
                </div>
              )}
            </div>

            <div className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm">
              <h2 className="text-base font-bold text-forest-900">
                {copy.cropDoctor.resultTitle}
              </h2>

              {!analysisResult ? (
                <div className="mt-4 flex items-start gap-3 rounded-2xl border border-emerald-100 bg-mint-50/70 p-4 text-sm text-slate-700">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <p>{copy.cropDoctor.emptyResultText}</p>
                </div>
              ) : (
                <div className="mt-4 space-y-4">
                  {analysisResult.modelLoaded && analysisResult.predictedDisplay ? (
                    (() => {
                      const validation = analysisResult.cropValidation || null
                      const validationStatus =
                        validation?.status ||
                        (analysisResult.cropScopeWarning ? 'unsupported_crop' : 'unspecified')
                      const isCropMismatch = validationStatus === 'crop_mismatch'
                      const isUnsupportedCrop = validationStatus === 'unsupported_crop'
                      const isCropMatch = validationStatus === 'crop_match'
                      const selectedCropLabel = validation?.selectedCrop || analysisResult.cropName
                      const matchingPredictions = Array.isArray(validation?.matchingPredictions)
                        ? validation.matchingPredictions
                        : []
                      const highestOverall = validation?.highestOverallPrediction || {
                        rank: 1,
                        display_name: analysisResult.predictedDisplay,
                        crop_label: analysisResult.predictedCrop,
                        confidence_percent: analysisResult.confidencePercent,
                      }
                      const highestMatching =
                        validation?.highestMatchingPrediction || matchingPredictions[0] || null
                      const overallPct = Math.min(
                        100,
                        Math.max(0, Number(highestOverall?.confidence_percent ?? analysisResult.confidencePercent ?? 0))
                      )
                      const verdictTitle = isCropMismatch
                        ? 'Crop Mismatch — Please Verify Uploaded Image'
                        : isUnsupportedCrop
                          ? 'Outside Supported Crop Scope — Unconfirmed Reference'
                          : analysisResult.isUncertain
                            ? 'Low Confidence / Uncertain Screening — Not a Confirmed Diagnosis'
                            : analysisResult.predictedDisplay

                      return (
                        <>
                          <div
                            className={`rounded-2xl border p-4 text-sm ${
                              analysisResult.isUncertain
                                ? 'border-amber-300 bg-amber-50 text-amber-950'
                                : analysisResult.isHealthy
                                  ? 'border-emerald-300 bg-emerald-50/80 text-forest-900'
                                  : 'border-emerald-200 bg-mint-50 text-forest-900'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              {analysisResult.isUncertain ? (
                                <AlertTriangle
                                  className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
                                  aria-hidden="true"
                                />
                              ) : (
                                <CheckCircle2
                                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                                  aria-hidden="true"
                                />
                              )}
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <p className="font-bold">{verdictTitle}</p>
                                  <div className="flex flex-wrap items-center gap-1.5">
                                    {isCropMatch && !analysisResult.isUncertain && (
                                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-forest-900">
                                        Matches selected crop
                                      </span>
                                    )}
                                    {isCropMismatch && validation?.isLowConfidence && (
                                      <span className="rounded-full bg-amber-200/70 px-2 py-0.5 text-[11px] font-semibold text-amber-950">
                                        Low confidence
                                      </span>
                                    )}
                                    {typeof analysisResult.confidencePercent === 'number' && (
                                      <span
                                        className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                                          analysisResult.isUncertain
                                            ? 'bg-amber-200/80 text-amber-950'
                                            : 'bg-emerald-600 text-white'
                                        }`}
                                      >
                                        {analysisResult.confidencePercent.toFixed(1)}%
                                      </span>
                                    )}
                                  </div>
                                </div>

                                <p
                                  className={`mt-1.5 text-xs leading-relaxed sm:text-sm ${
                                    analysisResult.isUncertain ? 'text-amber-900' : 'text-slate-700'
                                  }`}
                                >
                                  {isCropMismatch
                                    ? "The AI's strongest visual match belongs to a different crop. Please verify the uploaded image."
                                    : analysisResult.message}
                                </p>

                                {isCropMismatch && (
                                  <p className="mt-1.5 text-xs text-amber-900/90">
                                    Selected crop: <span className="font-semibold">{selectedCropLabel}</span>
                                    {' · '}
                                    Strongest visual crop:{' '}
                                    <span className="font-semibold">{analysisResult.predictedCrop}</span>
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>

                          {(isCropMismatch || isUnsupportedCrop) && (
                            <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-4">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                                  Highest Overall Visual Match
                                </h3>
                                <span className="rounded-full bg-amber-200/80 px-2 py-0.5 text-[11px] font-semibold text-amber-950">
                                  {isCropMismatch ? 'Different crop' : 'Reference only'}
                                </span>
                              </div>
                              <div className="mt-2.5 flex items-center justify-between gap-2 text-sm font-semibold text-slate-900">
                                <span className="truncate">
                                  #{highestOverall?.rank || 1} {highestOverall?.display_name}
                                </span>
                                <span className="shrink-0">{overallPct.toFixed(1)}%</span>
                              </div>
                              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                                <div
                                  className="h-full rounded-full bg-amber-500"
                                  style={{ width: `${overallPct}%` }}
                                />
                              </div>
                            </div>
                          )}

                          {(isCropMismatch || isUnsupportedCrop) && validation && (
                            <div className="rounded-2xl border border-slate-200 bg-slate-50/90 p-4">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                                  {isCropMismatch
                                    ? `Matches for Selected Crop: ${selectedCropLabel}`
                                    : `Selected Crop Check: ${selectedCropLabel}`}
                                </h3>
                                {isCropMismatch && highestMatching && (
                                  <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                                    Unconfirmed reference only
                                  </span>
                                )}
                              </div>

                              {isUnsupportedCrop ? (
                                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                                  {validation.note ||
                                    `"${selectedCropLabel}" is outside the 14 supported PlantVillage crops, so no matching-crop result is available.`}
                                </p>
                              ) : highestMatching ? (
                                <div className="mt-2.5 space-y-2.5">
                                  <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800">
                                    <p className="font-semibold text-slate-900">
                                      Highest matching-crop prediction: #{highestMatching.rank}{' '}
                                      {highestMatching.display_name} (
                                      {Number(highestMatching.confidence_percent || 0).toFixed(1)}%)
                                    </p>
                                    <p className="mt-0.5 text-slate-600">
                                      Shown separately from the highest overall prediction and NOT a confirmed diagnosis.
                                    </p>
                                  </div>

                                  <ul className="space-y-2">
                                    {matchingPredictions.map((item) => {
                                      const pct = Math.min(
                                        100,
                                        Math.max(0, Number(item.confidence_percent || 0))
                                      )
                                      return (
                                        <li
                                          key={`match-${item.rank}-${item.raw_class}`}
                                          className="text-xs"
                                        >
                                          <div className="flex items-center justify-between gap-2 font-medium text-slate-800">
                                            <span className="truncate">
                                              #{item.rank} {item.display_name}
                                            </span>
                                            <span className="shrink-0 font-semibold text-slate-900">
                                              {pct.toFixed(1)}%
                                            </span>
                                          </div>
                                          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                                            <div
                                              className="h-full rounded-full bg-sky-600"
                                              style={{ width: `${pct}%` }}
                                            />
                                          </div>
                                        </li>
                                      )
                                    })}
                                  </ul>

                                  {validation.note && (
                                    <p className="text-[11px] leading-relaxed text-slate-600">
                                      {validation.note}
                                    </p>
                                  )}
                                </div>
                              ) : (
                                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                                  {validation.note ||
                                    `No reliable matching-crop result was found for "${selectedCropLabel}" in the top 3 visual matches.`}
                                </p>
                              )}
                            </div>
                          )}

                          {analysisResult.topPredictions?.length > 0 && (
                            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                                Top 3 Visual Matches (Unchanged Model Output)
                              </h3>
                              <ul className="mt-3 space-y-2.5">
                                {analysisResult.topPredictions.map((item) => {
                                  const pct = Math.min(
                                    100,
                                    Math.max(0, Number(item.confidence_percent || 0))
                                  )
                                  const matchFlag = item.matches_selected_crop
                                  return (
                                    <li key={`${item.rank}-${item.raw_class}`} className="text-xs">
                                      <div className="flex items-center justify-between gap-2 font-medium text-slate-800">
                                        <span className="flex min-w-0 items-center gap-1.5">
                                          <span className="truncate">
                                            #{item.rank} {item.display_name}
                                          </span>
                                          {matchFlag === true && (
                                            <span className="shrink-0 rounded-full bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-forest-900">
                                              Selected crop
                                            </span>
                                          )}
                                          {matchFlag === false && (
                                            <span className="shrink-0 rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-900">
                                              Other crop
                                            </span>
                                          )}
                                        </span>
                                        <span className="shrink-0 font-semibold text-slate-900">
                                          {pct.toFixed(1)}%
                                        </span>
                                      </div>
                                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                                        <div
                                          className={`h-full rounded-full ${
                                            item.rank === 1
                                              ? analysisResult.isUncertain
                                                ? 'bg-amber-500'
                                                : 'bg-emerald-600'
                                              : matchFlag === true
                                                ? 'bg-sky-600'
                                                : 'bg-slate-400'
                                          }`}
                                          style={{ width: `${pct}%` }}
                                        />
                                      </div>
                                    </li>
                                  )
                                })}
                              </ul>
                            </div>
                          )}

                          {analysisResult.preventionGuidance && (
                            <div className="rounded-2xl border border-emerald-200 bg-white p-4 text-xs sm:text-sm">
                              <div className="flex items-center gap-2 font-bold text-forest-900">
                                <ShieldCheck
                                  className="h-4 w-4 shrink-0 text-emerald-600"
                                  aria-hidden="true"
                                />
                                <span>{analysisResult.preventionGuidance.title}</span>
                              </div>
                              <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-slate-700">
                                {analysisResult.preventionGuidance.steps?.map((step, idx) => (
                                  <li key={idx} className="leading-relaxed">
                                    {step}
                                  </li>
                                ))}
                              </ul>
                              <p className="mt-3 rounded-xl bg-slate-50 p-2.5 text-xs leading-relaxed text-slate-600">
                                {analysisResult.preventionGuidance.safety_note}
                              </p>
                            </div>
                          )}
                        </>
                      )
                    })()
                  ) : (
                    <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
                      <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
                      <div>
                        <p className="font-bold">
                          {analysisResult.modelConfigured
                            ? copy.cropDoctor.statusModelReady
                            : copy.cropDoctor.statusNotConfigured}
                        </p>
                        <p className="mt-1 leading-relaxed text-amber-900">
                          {translateApiMessage(analysisResult.message)}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="space-y-2 rounded-2xl border border-emerald-100 bg-mint-50/60 p-4 text-sm">
                    <div className="flex items-center gap-2 font-semibold text-forest-900">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                      <span>{copy.cropDoctor.uploadValidatedTitle}</span>
                    </div>
                    <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm">
                      <dt className="text-slate-500">{copy.cropDoctor.fieldCrop}</dt>
                      <dd className="font-semibold text-slate-900">{analysisResult.cropName}</dd>

                      <dt className="text-slate-500">{copy.cropDoctor.fieldFile}</dt>
                      <dd className="truncate font-medium text-slate-800">
                        {analysisResult.image?.originalName}
                      </dd>

                      <dt className="text-slate-500">{copy.cropDoctor.fieldSize}</dt>
                      <dd className="font-medium text-slate-800">
                        {formatBytes(analysisResult.image?.sizeBytes)}
                      </dd>

                      {analysisResult.image?.width && analysisResult.image?.height && (
                        <>
                          <dt className="text-slate-500">{copy.cropDoctor.fieldDimensions}</dt>
                          <dd className="font-medium text-slate-800">
                            {analysisResult.image.width} × {analysisResult.image.height} px
                          </dd>
                        </>
                      )}

                      <dt className="text-slate-500">{copy.cropDoctor.fieldFastApi}</dt>
                      <dd className="font-medium text-slate-800">
                        {analysisResult.aiServiceReachable
                          ? analysisResult.modelLoaded
                            ? 'Connected (MobileNetV2 loaded)'
                            : copy.cropDoctor.fastApiOnlineNoModel
                          : copy.cropDoctor.fastApiOffline}
                      </dd>
                    </dl>
                    {analysisResult.description && (
                      <div className="border-t border-emerald-100 pt-2 text-xs text-slate-700">
                        <span className="font-semibold text-slate-900">
                          {copy.cropDoctor.notesPrefix}{' '}
                        </span>
                        {analysisResult.description}
                      </div>
                    )}
                    {analysisResult.disclaimer && (
                      <p className="border-t border-emerald-100 pt-2 text-xs leading-relaxed text-slate-500">
                        {analysisResult.disclaimer}
                      </p>
                    )}
                  </div>
                </div>
              )}

              <div className="mt-4 border-t border-slate-100 pt-4 text-xs text-slate-500">
                {copy.cropDoctor.dashboardPrompt}{' '}
                <Link to="/dashboard" className="font-semibold text-emerald-700 hover:underline">
                  {copy.cropDoctor.openDashboard}
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
