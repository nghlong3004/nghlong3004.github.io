import type { Language, PortfolioProject } from '../types'

export const projects: Record<Language, PortfolioProject[]> = {
  "vi": [
    {
      "id": "vinqa",
      "slug": "vinqa",
      "title": "VinQA",
      "category": "Kiểm thử web",
      "year": "2026",
      "outcome": "Team Lead — Backend",
      "summary": "Nhập một đường dẫn để kiểm tra website và xem những lỗi cần sửa.",
      "image": {
        "src": "/project/vinqa/header.webp",
        "alt": "Logo VinQA — nền tảng kiểm thử giao diện và chất lượng phần mềm tự động"
      },
      "images": [
        "/project/vinqa/vinqa_1.webp",
        "/project/vinqa/vinqa_2.webp"
      ],
      "techStack": [
        "Spring Boot",
        "React",
        "PostgreSQL",
        "Redis",
        "Docker",
        "Python",
        "Playwright",
        "Lighthouse"
      ],
      "liveUrl": "https://a20-app-054.nghlong3004.me/",
      "sourceCode": "https://github.com/nghlong3004/vinqa",
      "details": [
        {
          "type": "paragraph",
          "text": "Một trang có thể tải nhanh nhưng vẫn khó dùng với trình đọc màn hình. VinQA gom kết quả từ chín công cụ vào một báo cáo, kèm gợi ý sửa lỗi."
        }
      ],
      "role": [
        {
          "type": "paragraph",
          "text": "Mình viết API nhận yêu cầu quét, nối hàng đợi Redis với tiến trình Python và làm màn hình theo dõi kết quả bằng React."
        }
      ],
      "challenge": "Trước đây người dùng phải chờ khoảng 30 giây để gửi yêu cầu. Sau khi tách việc quét sang hàng đợi, bước gửi chỉ mất khoảng 200 ms. Kết quả được cập nhật dần khi từng công cụ chạy xong.",
      "nextStep": "Cho phép so sánh hai lần quét để biết lỗi nào vừa xuất hiện."
    },
    {
      "id": "vsf-qc-copilot",
      "slug": "vsf-qc-copilot",
      "title": "VSF QC Copilot",
      "category": "Kiểm thử chatbot",
      "year": "2026",
      "outcome": "Phát triển tại Vinsmart Future",
      "summary": "Đội kiểm thử có thể chạy cùng một bộ câu hỏi trên nhiều API và so sánh câu trả lời.",
      "image": {
        "src": "/project/VSF.webp",
        "alt": "VSF QC Copilot — Nền Tảng Đánh Giá AI"
      },
      "images": [
        "/project/VSF.webp"
      ],
      "techStack": [
        "Spring Boot",
        "Node.js",
        "Promptfoo",
        "React",
        "Vite",
        "TypeScript",
        "Redis Streams",
        "PostgreSQL",
        "Docker Compose"
      ],
      "sourceCode": "https://github.com/VSF-QC-TTS/vf-qc-copilot",
      "details": [
        {
          "type": "paragraph",
          "text": "Một câu trả lời đúng ý vẫn có thể sai định dạng. Thay vì chấm một điểm chung, nhóm kiểm thử có thể đặt tiêu chí riêng cho từng phần của câu trả lời."
        }
      ],
      "role": [
        {
          "type": "paragraph",
          "text": "Trong kỳ thực tập tại Vinsmart Future, mình viết API quản lý bộ đề, tiêu chí chấm và các lần chạy. Mình cũng thiết kế cơ sở dữ liệu và viết tài liệu bàn giao."
        }
      ],
      "challenge": "Một lượt chấm có thể kéo dài. Mình dùng Redis Streams để chuyển việc chạy bài sang tiến trình Node.js, trong khi API tiếp tục nhận yêu cầu.",
      "nextStep": "Thêm cách xem hai câu trả lời cạnh nhau và đánh dấu đúng phần làm thay đổi điểm."
    },
    {
      "id": "olympic-humg",
      "slug": "olympic-humg",
      "title": "Olympic HUMG",
      "category": "Giáo dục",
      "year": "2025",
      "outcome": "Full-stack Developer",
      "summary": "Sinh viên có thể luyện đề Olympic, theo dõi lộ trình học và tham gia đội tuyển.",
      "image": {
        "src": "/project/olympic-humg.webp",
        "alt": "Olympic HUMG — Nền Tảng Giáo Dục"
      },
      "images": [
        "/project/olympic-humg/olympic-humg_1.webp",
        "/project/olympic-humg/olympic-humg_2.webp"
      ],
      "techStack": [
        "Spring Boot",
        "React",
        "PostgreSQL",
        "Redis",
        "Flyway",
        "Docker",
        "Nginx"
      ],
      "liveUrl": "https://olympic.humg.edu.vn",
      "sourceCode": "https://github.com/nghlong3004/humg-olympic-documentation",
      "details": [
        {
          "type": "paragraph",
          "text": "Khi ôn thi, làm đề chỉ là một phần. Olympic HUMG đặt đề luyện tập, lộ trình học và danh sách đội tuyển ở cùng một chỗ."
        }
      ],
      "role": [
        {
          "type": "paragraph",
          "text": "Mình thiết kế cơ sở dữ liệu, viết API, tích hợp đăng nhập Google và làm chatbot tra cứu tài liệu."
        },
        {
          "type": "list",
          "items": [
            "Đăng nhập bằng Google OAuth2, quản lý phiên bằng JWT.",
            "Cập nhật cấu trúc PostgreSQL bằng Flyway."
          ]
        }
      ],
      "challenge": "Người luyện đề và người quản lý đội tuyển dùng chung hệ thống nhưng cần quyền khác nhau. Mình kiểm tra quyền theo vai trò ở phía máy chủ.",
      "nextStep": "Gợi ý bài luyện tiếp theo dựa trên những dạng bài người học hay làm sai."
    },
    {
      "id": "boom-online",
      "slug": "boom-online",
      "title": "Boom Online",
      "category": "Trò chơi",
      "year": "2025",
      "outcome": "Java Developer",
      "summary": "Chơi đặt bom cùng bạn bè qua mạng hoặc thử sức với bot.",
      "image": {
        "src": "/project/boom-online.webp",
        "alt": "Boom Online — Game Multiplayer Real-time"
      },
      "images": [
        "/project/boom-online/boom-1.webp",
        "/project/boom-online/boom-2.webp"
      ],
      "techStack": [
        "Spring Boot",
        "Java Swing",
        "PostgreSQL",
        "Flyway"
      ],
      "sourceCode": "https://github.com/nghlong3004/boom-online",
      "details": [
        {
          "type": "paragraph",
          "text": "Điều gì xảy ra khi người chơi ở hai máy cùng chạy vào một ô? Đó là một trong những bài toán của trò chơi nhiều người theo thời gian thực."
        }
      ],
      "role": [
        {
          "type": "paragraph",
          "text": "Mình viết máy chủ đồng bộ các lượt di chuyển qua WebSocket, xử lý va chạm và lập trình bot."
        }
      ],
      "challenge": "Bot cần tìm đường quanh chướng ngại vật. Mình dùng thuật toán A* để tìm đường đi trên lưới và kiểm tra va chạm khi di chuyển.",
      "nextStep": "Thêm chế độ xem lại ván đấu để tìm những lúc bot chọn đường chưa hợp lý."
    }
  ],
  "en": [
    {
      "id": "vinqa",
      "slug": "vinqa",
      "title": "VinQA",
      "category": "Web testing",
      "year": "2026",
      "outcome": "Team Lead — Backend",
      "summary": "Enter a URL to check a website and see what needs fixing.",
      "image": {
        "src": "/project/vinqa/header.webp",
        "alt": "VinQA logo — automated UI testing and software quality assurance platform"
      },
      "images": [
        "/project/vinqa/vinqa_1.webp",
        "/project/vinqa/vinqa_2.webp"
      ],
      "techStack": [
        "Spring Boot",
        "React",
        "PostgreSQL",
        "Redis",
        "Docker",
        "Python",
        "Playwright",
        "Lighthouse"
      ],
      "liveUrl": "https://a20-app-054.nghlong3004.me/",
      "sourceCode": "https://github.com/nghlong3004/vinqa",
      "details": [
        {
          "type": "paragraph",
          "text": "A fast website can still be difficult to use with a screen reader. VinQA brings nine checks into one report and suggests fixes."
        }
      ],
      "role": [
        {
          "type": "paragraph",
          "text": "I built the submission API, connected a Redis queue to Python workers and made the React dashboard that shows progress."
        }
      ],
      "challenge": "Sending a scan request used to take about 30 seconds. Moving the scan to a queue cut submission time to about 200 ms. Results arrive as each check finishes.",
      "nextStep": "Compare consecutive scans so new issues stand out."
    },
    {
      "id": "vsf-qc-copilot",
      "slug": "vsf-qc-copilot",
      "title": "VSF QC Copilot",
      "category": "Chatbot testing",
      "year": "2026",
      "outcome": "Built at Vinsmart Future",
      "summary": "Run the same questions against several chatbot APIs and compare their answers.",
      "image": {
        "src": "/project/VSF.webp",
        "alt": "VSF QC Copilot — AI Evaluation Platform"
      },
      "images": [
        "/project/VSF.webp"
      ],
      "techStack": [
        "Spring Boot",
        "Node.js",
        "Promptfoo",
        "React",
        "Vite",
        "TypeScript",
        "Redis Streams",
        "PostgreSQL",
        "Docker Compose"
      ],
      "sourceCode": "https://github.com/VSF-QC-TTS/vf-qc-copilot",
      "details": [
        {
          "type": "paragraph",
          "text": "An answer can be accurate and still come back in the wrong format. Testers can score individual fields against separate criteria."
        }
      ],
      "role": [
        {
          "type": "paragraph",
          "text": "During my internship at Vinsmart Future, I built APIs for test suites, scoring rules and runs. I also designed the database and wrote the handover docs."
        }
      ],
      "challenge": "Grading can take a while. I used Redis Streams to pass jobs to a Node.js runner so the API could keep accepting requests.",
      "nextStep": "Show two answers side by side and highlight exactly what changed the score."
    },
    {
      "id": "olympic-humg",
      "slug": "olympic-humg",
      "title": "Olympic HUMG",
      "category": "Education",
      "year": "2025",
      "outcome": "Full-stack Developer",
      "summary": "Practice Olympiad problems, plan study sessions and join a team.",
      "image": {
        "src": "/project/olympic-humg.webp",
        "alt": "Olympic HUMG — Education Platform"
      },
      "images": [
        "/project/olympic-humg/olympic-humg_1.webp",
        "/project/olympic-humg/olympic-humg_2.webp"
      ],
      "techStack": [
        "Spring Boot",
        "React",
        "PostgreSQL",
        "Redis",
        "Flyway",
        "Docker",
        "Nginx"
      ],
      "liveUrl": "https://olympic.humg.edu.vn",
      "sourceCode": "https://github.com/nghlong3004/humg-olympic-documentation",
      "details": [
        {
          "type": "paragraph",
          "text": "Preparing for an Olympiad involves more than solving problems. Olympic HUMG brings practice exams, study plans and team rosters together."
        }
      ],
      "role": [
        {
          "type": "paragraph",
          "text": "I designed the database, wrote the API, added Google sign-in and built a chatbot that looks up study materials."
        },
        {
          "type": "list",
          "items": [
            "Google OAuth2 sign-in and JWT sessions.",
            "PostgreSQL schema changes with Flyway."
          ]
        }
      ],
      "challenge": "Students and team managers use the same system but need different permissions. I enforced those roles on the server.",
      "nextStep": "Suggest a practice problem based on the topics a student keeps missing."
    },
    {
      "id": "boom-online",
      "slug": "boom-online",
      "title": "Boom Online",
      "category": "Game",
      "year": "2025",
      "outcome": "Java Developer",
      "summary": "Play a real-time bomb game with friends or take on a bot.",
      "image": {
        "src": "/project/boom-online.webp",
        "alt": "Boom Online — Real-time Multiplayer Game"
      },
      "images": [
        "/project/boom-online/boom-1.webp",
        "/project/boom-online/boom-2.webp"
      ],
      "techStack": [
        "Spring Boot",
        "Java Swing",
        "PostgreSQL",
        "Flyway"
      ],
      "sourceCode": "https://github.com/nghlong3004/boom-online",
      "details": [
        {
          "type": "paragraph",
          "text": "What happens when two players on different computers run into the same square? A multiplayer game has to keep both screens in sync."
        }
      ],
      "role": [
        {
          "type": "paragraph",
          "text": "I built the WebSocket server, handled collisions and programmed the bots."
        }
      ],
      "challenge": "The bots need a route around obstacles. I used A* to find paths across the grid and checked for collisions as they moved.",
      "nextStep": "Add match replays so I can spot the moments a bot takes a bad turn."
    }
  ]
}
