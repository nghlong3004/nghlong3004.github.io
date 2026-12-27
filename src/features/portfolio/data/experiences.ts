import type { Language, PortfolioExperience } from '../types'

export const experiences: Record<Language, PortfolioExperience[]> = {
  "vi": [
    {
      "company": "VinFast",
      "role": "Đang làm việc tại VinFast",
      "period": "Hiện tại",
      "current": true,
      "logo": "/company/VinFast.png",
      "logoDark": "/company/VinFast-dark.png",
      "tech": [],
      "highlights": []
    },
    {
      "company": "Vinsmart Future",
      "role": "Thực tập sinh",
      "period": "04/2026 – 07/2026",
      "current": false,
      "logo": "/company/VSF.png",
      "tech": [
        "Java",
        "Spring Boot",
        "PostgreSQL",
        "Redis",
        "Spring AI",
        "OAuth2/JWT",
        "Docker"
      ],
      "highlights": [
        "Mình cùng đội kiểm thử xác định những bước cần tự động hóa và vẽ lại luồng xử lý bằng sơ đồ C4.",
        "Mình viết API bằng Spring Boot để quản lý bộ câu hỏi, tiêu chí chấm và kết quả từng lượt chạy.",
        "Mình dùng Redis để xếp hàng các lượt kiểm thử, rồi dùng Promptfoo để chạy từng bộ đề.",
        "Mình tích hợp đăng nhập OAuth2, kiểm tra quyền truy cập từng dự án và mã hóa khóa API."
      ]
    }
  ],
  "en": [
    {
      "company": "VinFast",
      "role": "Currently working at VinFast",
      "period": "Present",
      "current": true,
      "logo": "/company/VinFast.png",
      "logoDark": "/company/VinFast-dark.png",
      "tech": [],
      "highlights": []
    },
    {
      "company": "Vinsmart Future",
      "role": "Intern",
      "period": "04/2026 – 07/2026",
      "current": false,
      "logo": "/company/VSF.png",
      "tech": [
        "Java",
        "Spring Boot",
        "PostgreSQL",
        "Redis",
        "Spring AI",
        "OAuth2/JWT",
        "Docker"
      ],
      "highlights": [
        "I mapped the testing team’s workflow in C4 diagrams to identify steps we could automate.",
        "I wrote Spring Boot APIs for question sets, scoring criteria and test results.",
        "I queued test runs in Redis and ran the suites with Promptfoo.",
        "I added OAuth2 sign-in, checked access to each project and encrypted API keys."
      ]
    }
  ]
}
