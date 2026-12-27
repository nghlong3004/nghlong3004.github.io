import type { Language, PortfolioPortrait } from '../types'

const src = '/portrait/night-portrait.jpg'

export const portraits: Record<Language, PortfolioPortrait> = {
  vi: { src, alt: 'Bóng người trước tòa nhà sáng đèn về đêm' },
  en: { src, alt: 'A person silhouetted against a brightly lit building at night' },
}
