import type { Language, PortfolioStory } from '../types'

export const stories: Record<Language, PortfolioStory> = {
  "vi": {
    "intro": "Mình là Long. Tên mình có hẳn một bài vè cơ đấy. “Long cong đuôi con ruồi đút đít, thằng Long thụt thịt con ruồi đút thêm.” Ngoài giờ làm, mình thích làm quen với bạn mới và ngồi tám chuyện. Ai nhờ gì, mình cũng sẵn lòng xắn tay áo vào làm. Gặp việc khó thì mình càng muốn thử.",
    "notes": [
      {
        "title": "Hôm ấy định ngủ sớm",
        "body": "Hôm ấy mình định ngủ sớm thật. Rồi mình ngồi xuống viết code lúc 3 giờ chiều, một mạch đến 6 giờ sáng hôm sau."
      },
      {
        "title": "Một chi tiết nhỏ",
        "body": "Nếu đang dùng máy tính, bạn thử thu hẹp cửa sổ xem. Bản lề chiếc điện thoại này sẽ đổi hướng."
      }
    ]
  },
  "en": {
    "intro": "I’m Long. There’s a whole silly Vietnamese rhyme about my name, starting with “Long cong đuôi”. After work, I like meeting new people and chatting. If you need a hand, I’m happy to roll up my sleeves. The trickier it is, the more I want to give it a go.",
    "notes": [
      {
        "title": "So much for an early night",
        "body": "I sat down to code at 3 in the afternoon. By the time I looked up it was 6 the next morning. That was the night I’d planned to go to bed early."
      },
      {
        "title": "A small detail",
        "body": "Reading on a computer? Narrow the window and watch the hinge on this phone change direction."
      }
    ]
  }
}
