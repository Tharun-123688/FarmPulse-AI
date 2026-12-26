import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertCircle,
  ArrowLeft,
  Bot,
  Info,
  Languages,
  Send,
  Trash2,
  User,
} from 'lucide-react'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { useLanguage } from '../context/LanguageContext'

function matchTopicId(text) {
  const q = text.toLowerCase()
  if (
    q.includes('doctor') ||
    q.includes('leaf') ||
    q.includes('disease') ||
    q.includes('పంట డాక్టర్') ||
    q.includes('ఆకు') ||
    q.includes('डॉक्टर') ||
    q.includes('पत्ती')
  ) {
    return 'crop-doctor'
  }
  if (
    q.includes('plan') ||
    q.includes('crop') ||
    q.includes('soil') ||
    q.includes('season') ||
    q.includes('ప్లానర్') ||
    q.includes('నేల') ||
    q.includes('प्लानर') ||
    q.includes('मिट्टी')
  ) {
    return 'crop-planner'
  }
  if (
    q.includes('lang') ||
    q.includes('telugu') ||
    q.includes('hindi') ||
    q.includes('భాష') ||
    q.includes('भाषा')
  ) {
    return 'languages'
  }
  if (
    q.includes('account') ||
    q.includes('login') ||
    q.includes('register') ||
    q.includes('ఖాతా') ||
    q.includes('खाता')
  ) {
    return 'account'
  }
  return null
}

export function FarmerAssistantPage() {
  const { copy } = useLanguage()
  const assistantCopy = copy.farmerAssistant

  const [inputText, setInputText] = useState('')
  const [validationError, setValidationError] = useState(false)
  const [messages, setMessages] = useState([])

  const appendTopicExchange = (topic) => {
    setValidationError(false)
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', topicId: topic.id },
      { id: `a-${Date.now() + 1}`, sender: 'assistant', topicId: topic.id },
    ])
  }

  const handleSend = (event) => {
    event.preventDefault()
    const trimmed = inputText.trim()
    if (!trimmed) {
      setValidationError(true)
      return
    }
    setValidationError(false)
    const matchedTopicId = matchTopicId(trimmed)

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', customText: trimmed },
      {
        id: `a-${Date.now() + 1}`,
        sender: 'assistant',
        topicId: matchedTopicId || null,
        isFallback: !matchedTopicId,
      },
    ])
    setInputText('')
  }

  const renderMessageText = (msg) => {
    if (msg.customText) return msg.customText
    if (msg.topicId) {
      const topic = assistantCopy.topics.find((item) => item.id === msg.topicId)
      if (topic) {
        return msg.sender === 'user' ? topic.label : topic.reply
      }
    }
    return assistantCopy.fallbackReply
  }

  return (
    <main className="bg-mint-50/50 py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Badge variant="mint">
              <Languages className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
              <span>{assistantCopy.badge}</span>
            </Badge>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-forest-900 sm:text-4xl">
              {assistantCopy.title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {assistantCopy.subtitle}
            </p>
          </div>

          <Button to="/" variant="secondary" size="sm">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{copy.common.backToHome}</span>
          </Button>
        </div>

        {/* Honest notice: no live LLM pretending */}
        <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
          <div>
            <p className="font-bold">{assistantCopy.honestNoticeTitle}</p>
            <p className="mt-1 text-amber-900">{assistantCopy.honestNoticeBody}</p>
          </div>
        </div>

        <div className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm sm:p-8">
          {/* Quick topics */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {assistantCopy.quickTopicsLabel}
              </p>
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => setMessages([])}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{assistantCopy.clearBtn}</span>
                </button>
              )}
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {assistantCopy.topics.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => appendTopicExchange(topic)}
                  className="cursor-pointer rounded-full border border-emerald-200 bg-mint-50 px-3.5 py-1.5 text-xs font-semibold text-forest-900 transition-colors hover:bg-mint-100 sm:text-sm"
                >
                  {topic.label}
                </button>
              ))}
            </div>
          </div>

          {/* Chat messages window */}
          <div className="mt-6 min-h-64 space-y-4 rounded-2xl border border-emerald-100 bg-mint-50/40 p-4 sm:p-5">
            {messages.length === 0 ? (
              <div className="flex h-52 flex-col items-center justify-center text-center">
                <Bot className="h-9 w-9 text-emerald-600/80" aria-hidden="true" />
                <p className="mt-3 max-w-md text-sm text-slate-600">
                  {assistantCopy.emptyStateHint}
                </p>
              </div>
            ) : (
              messages.map((msg) => {
                const isUser = msg.sender === 'user'
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <span className="mb-1 inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                      {isUser ? (
                        <User className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Bot className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      )}
                      {isUser ? assistantCopy.userLabel : assistantCopy.assistantLabel}
                    </span>
                    <div
                      className={`max-w-xl rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        isUser
                          ? 'bg-forest-900 text-white'
                          : 'border border-emerald-200 bg-white text-slate-800 shadow-xs'
                      }`}
                    >
                      {renderMessageText(msg)}
                    </div>
                  </div>
                )
              })
            )}
          </div>

          {validationError && (
            <div
              role="alert"
              className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800 sm:text-sm"
            >
              <AlertCircle className="h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
              <span>{assistantCopy.validationEmpty}</span>
            </div>
          )}

          {/* Input bar */}
          <form onSubmit={handleSend} className="mt-4 flex flex-col gap-2.5 sm:flex-row">
            <input
              type="text"
              value={inputText}
              onChange={(e) => {
                setInputText(e.target.value)
                if (validationError) setValidationError(false)
              }}
              placeholder={assistantCopy.inputPlaceholder}
              aria-label={assistantCopy.inputPlaceholder}
              className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600/20"
            />
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{assistantCopy.sendBtn}</span>
            </button>
          </form>

          {/* Direct module links */}
          <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
            <Link
              to="/crop-doctor"
              className="inline-flex items-center rounded-xl border border-emerald-200 bg-mint-50 px-4 py-2 text-xs font-semibold text-forest-900 hover:bg-mint-100 sm:text-sm"
            >
              {assistantCopy.openCropDoctorCta}
            </Link>
            <Link
              to="/crop-planner"
              className="inline-flex items-center rounded-xl border border-emerald-200 bg-mint-50 px-4 py-2 text-xs font-semibold text-forest-900 hover:bg-mint-100 sm:text-sm"
            >
              {assistantCopy.openCropPlannerCta}
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
