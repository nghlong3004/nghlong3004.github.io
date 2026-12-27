import type { FoldfolioProps } from '../../features/foldfolio/types'
import { formatVietnamTime } from '../../features/portfolio/lib/vietnamTime'

export const deviceConfig = {
  mode: 'fold',
  scene: 'none',
  finish: 'titanium',
  customFinish: '#C9D3E0',
  screenColor: '#f5f6f4',
  switcher: { show: false, bottom: 18 },
  status: { show: true, time: formatVietnamTime(), live: false, tone: 'auto' },
  layout: { orientation: 'auto', portraitBelow: 700, top: 10, bottom: 10, maxScale: 1.3, portraitWidth: 1 },
  motion: { openLength: 1.15, closeLength: 0, holdLength: 0, smoothing: 0.22, float: false, glass: false },
  screenMotion: { on: true, headlines: true, images: true, counters: true, hover: true, duration: 0.5, distance: 26, stagger: 0.06 },
  preview: 30,
} satisfies FoldfolioProps
