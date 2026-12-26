import {
  BookOpenCheck,
  Building2,
  CalendarRange,
  CloudSun,
  Compass,
  Cpu,
  Factory,
  Globe,
  GraduationCap,
  Languages,
  Layers,
  Lock,
  MessageSquareText,
  Microscope,
  Repeat,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sprout,
  Tractor,
  TrendingUp,
} from 'lucide-react'

const ICON_MAP = {
  BookOpenCheck,
  Building2,
  CalendarRange,
  CloudSun,
  Compass,
  Cpu,
  Factory,
  Globe,
  GraduationCap,
  Languages,
  Layers,
  Lock,
  MessageSquareText,
  Microscope,
  Repeat,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sprout,
  Tractor,
  TrendingUp,
}

export function FeatureIcon({ name, className = 'h-5 w-5' }) {
  const IconComponent = ICON_MAP[name] || Sprout
  return <IconComponent className={className} aria-hidden="true" />
}

