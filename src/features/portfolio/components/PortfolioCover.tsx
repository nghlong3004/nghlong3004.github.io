import { NotebookPen } from 'lucide-react'
import type { CSSProperties } from 'react'
import type { PortfolioData } from '../types'
import { Portrait } from './Portrait'
import { Icon } from './Icon'

export function PortfolioCover({ data, time, date, compact = false, onNavigate, onLanguage, onQuickView, style }: {
  data: PortfolioData
  time: string
  date?: Date
  onLanguage?: () => void
  onQuickView?: () => void
  compact?: boolean
  onNavigate: (section: string) => void
  style?: CSSProperties
}) {
  const current = data.experience.find((job) => job.current)
  const linkedIn = data.links.find((link) => link.icon === 'linkedin')
  const instagram = data.links.find((link) => link.icon === 'instagram')
  return (
    <div data-ui="" aria-label={data.profile.name} className={`portfolio-cover${compact ? ' portfolio-cover--compact' : ''}`} style={style}>
      <Portrait portrait={data.profile.portrait} className="portfolio-cover__portrait" />
      <div className="cover-controls">
        <button type="button" onClick={onQuickView}>{data.ui.language === 'Ngôn ngữ' ? 'Xem nhanh' : 'Quick view'}</button>
        <button type="button" onClick={onLanguage} aria-label={data.ui.language === 'Ngôn ngữ' ? 'English' : 'Tiếng Việt'}>{data.ui.language === 'Ngôn ngữ' ? 'EN' : 'VI'}</button>
      </div>
      <header className="portfolio-cover__identity">
        <p className="portfolio-cover__clock">{time}</p>
        {date && <p className="cover-date">{new Intl.DateTimeFormat(data.ui.language === 'Ngôn ngữ' ? 'vi-VN' : 'en-US', {
          timeZone: 'Asia/Ho_Chi_Minh', weekday: 'short', day: 'numeric', month: 'short'
        }).format(date)}</p>}
        <p className="cover-name">{data.profile.displayName}</p>
        <p className="portfolio-cover__role">{data.profile.role}</p>
      </header>
      <div className="portfolio-notifications">
        {current && <button type="button" className="portfolio-notification" aria-label={`${data.ui.employmentNotificationTitle}. ${current.role}. ${data.ui.employmentNotificationSubtitle}`} onClick={() => onNavigate('job-current')}>
          <span className="portfolio-notification__app"><img src={current.logoDark || current.logo || `${import.meta.env.BASE_URL}LONG_Precision_L/favicon.svg`} alt="" width="28" height="28" /></span>
          <span><strong>{data.ui.employmentNotificationTitle}</strong><span>{data.ui.employmentNotificationSubtitle}</span></span>
        </button>}
        <button type="button" className="portfolio-notification portfolio-note" onClick={() => onNavigate('about')}>
          <span className="portfolio-notification__app"><NotebookPen size={22} /></span>
          <span><strong>{data.ui.language === 'Ngôn ngữ' ? 'Ghi chú' : 'Notes'}</strong><span>{data.ui.language === 'Ngôn ngữ' ? 'Mình là Long' : 'Hi, I’m Long'}</span></span>
        </button>
      </div>
      <div className="portfolio-cover__bottom">
        {instagram && <a className="portfolio-cover__shortcut" href={instagram.url} aria-label={instagram.label} target="_blank" rel="noreferrer"><Icon name={instagram.icon} size={24} /></a>}
        <button type="button" onClick={() => onNavigate('intro')}>{data.ui.open}</button>
        {linkedIn && <a className="portfolio-cover__shortcut" href={linkedIn.url} aria-label={linkedIn.label} target="_blank" rel="noreferrer"><Icon name={linkedIn.icon} size={24} /></a>}
      </div>
    </div>
  )
}
