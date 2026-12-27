import type { Language, PortfolioStory } from '../types'

export const stories: Record<Language, PortfolioStory> = {
  "vi": {
    "intro": "Mình là Long (Long cong đuôi, mình có hẳn 1 bài về tên là Long cong đuôi con ruồi đút đít, thằng Long thụt thịt con ruồi đút thêm). Mình thích kết bạn, nói chuyện ngoài những giờ làm việc, là 1 người nhiệt huyết, nếu bạn nhờ mình chắc chắn sẽ sắn tay áo lên làm dù nó khó tới đâu.",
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
    "intro": "I’m Long. There’s a whole silly Vietnamese rhyme about my name, starting with “Long cong đuôi”. Outside work, I love meeting people and chatting. I get excited about taking things on, so if you ask me for help, I’ll roll up my sleeves, however hard it looks.",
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
