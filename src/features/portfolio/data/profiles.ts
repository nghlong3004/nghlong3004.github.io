import type { Language, PortfolioProfile } from '../types'
import { portraits } from './portrait.ts'

export const profiles: Record<Language, PortfolioProfile> = {
  "vi": {
    "name": "Nguyễn Hoàng Long",
    "displayName": "HOANG LONG",
    "role": "Lập trình viên",
    "bio": "Mình là Long. Hồi cấp ba mình mê chơi game. Giờ mình còn tự viết cả bot để chơi cùng.",
    "intro": "Đang làm việc tại VinFast.",
    "location": "Hà Nội, Việt Nam",
    "email": "nghlong3004@gmail.com",
    portrait: portraits.vi
  },
  "en": {
    "name": "Nguyen Hoang Long",
    "displayName": "HOANG LONG",
    "role": "Software Developer",
    "bio": "I got into programming through video games. Somewhere along the way, I started making them too.",
    "intro": "Currently working at VinFast.",
    "location": "Hanoi, Vietnam",
    "email": "nghlong3004@gmail.com",
    portrait: portraits.en
  }
}
