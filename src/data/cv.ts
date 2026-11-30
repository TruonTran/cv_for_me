export type L = { vi: string; en: string };

export const cv = {
  name: "Trương Ngọc Trân",
  title: {
    vi: "Sinh viên Kỹ thuật phần mềm · Frontend Developer",
    en: "Software Engineering Student · Frontend Developer",
  } as L,
  intro: {
    vi: "Sinh viên Kỹ thuật phần mềm tại Đại học FPT Cần Thơ, yêu thích xây dựng các sản phẩm web với React, TypeScript và Supabase.",
    en: "Software Engineering student at FPT University Can Tho, passionate about building web products with React, TypeScript and Supabase.",
  } as L,
  location: { vi: "Cần Thơ, Việt Nam", en: "Can Tho, Vietnam" } as L,
  email: "truongngoctran2209@gmail.com",
  phone: "0944784157",
  avatar: "/avatar.jpg",
  cvFile: "/cv.pdf",
  socials: [
    { label: "GitHub", url: "https://github.com/TruonTran" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/truongngoctran" },
  ],

  about: {
    text: {
      vi: "Em là sinh viên ngành Kỹ thuật phần mềm tại Đại học FPT Cần Thơ. Em học hỏi và tìm tòi để biến ý tưởng thành những sản phẩm web chạy thực tế, với sự hỗ trợ của AI trong quá trình làm việc: từ giao diện, hiệu ứng đến lưu trữ dữ liệu và triển khai trên Vercel. Bên cạnh các dự án cá nhân, mình còn tham gia đồ án F-Mentoring tại trường và không ngừng trau dồi thêm những công nghệ mới.",
      en: "I am a Software Engineering student at FPT University Can Tho. I enjoy turning ideas into real, working web products, with AI assisting me along the way: from the interface and animations to data storage and deployment on Vercel. Besides personal projects, I took part in the F-Mentoring project at university and keep building my skills with new technologies.",
    } as L,
    objectives: {
      vi: "Trở thành Frontend / Full-stack Developer, làm việc trong môi trường sản phẩm thực tế để nâng cao kỹ năng và tạo ra những sản phẩm hữu ích cho người dùng.",
      en: "To become a Frontend / Full-stack Developer, working on real products to grow my skills and build things that are useful to users.",
    } as L,
    strengths: [
      {
        vi: "Chủ động tự học, sẵn sàng thử công nghệ mới qua dự án thực tế",
        en: "Proactive self-learner, ready to try new technologies through real projects",
      },
      {
        vi: "Có thể xây dựng sản phẩm từ giao diện đến cơ sở dữ liệu và triển khai",
        en: "Able to build a product from UI to database and deployment",
      },
      {
        vi: "Chú ý đến chi tiết giao diện và trải nghiệm người dùng",
        en: "Attentive to UI details and user experience",
      },
      {
        vi: "Làm việc nhóm tốt và có kỹ năng thuyết trình sản phẩm",
        en: "Collaborative team player with product presentation skills",
      },
    ] as L[],
  },

  education: [
    {
      school: {
        vi: "Đại học FPT Cần Thơ",
        en: "FPT University Can Tho",
      } as L,
      major: { vi: "Kỹ thuật phần mềm", en: "Software Engineering" } as L,
      degree: { vi: "Cử nhân", en: "Bachelor" } as L,
      period: "2022 - 2026", // TODO: sửa đúng năm nhập học - tốt nghiệp của bạn
      gpa: "",
      note: {
        vi: "Các môn đã và đang học gồm Lập trình di động (PRM393), Kinh tế chính trị Mác – Lênin, Chủ nghĩa xã hội khoa học, Lịch sử Đảng và đồ án EXE.",
        en: "Coursework includes Mobile Programming (PRM393), Marxist-Leninist Political Economy, Scientific Socialism, History of the Communist Party of Vietnam, and the EXE project.",
      } as L,
    },
  ],

  experience: [
    {
      company: "Công ty Cổ phần Công nghệ TekNix - CN Cần Thơ",
      position: {
        vi: "Thực tập sinh (OJT) · Phát triển web",
        en: "On-the-Job Training Intern · Web Development",
      } as L,
      period: "09/2025 - 01/2026",
      description: {
        vi: "Hoàn thành chương trình thực tập On the job training của Đại học FPT tại TekNix, tham gia xây dựng một ứng dụng web trong môi trường làm việc thực tế.", // TODO: thêm tên sản phẩm, vai trò, đầu việc cụ thể
        en: "Completed FPT University's On-the-Job Training program at TekNix, contributing to the development of a web application in a real working environment.",
      } as L,
      tech: ["Web development"], // TODO: thay bằng công nghệ bạn thực sự dùng khi thực tập
    },
    {
      company: "FPT University · EXE Project",
      position: {
        vi: "Thành viên nhóm đồ án F-Mentoring",
        en: "Team member, F-Mentoring project",
      } as L,
      period: "2026",
      description: {
        vi: "Tham gia đồ án F-Mentoring, nền tảng kết nối sinh viên FPT với mentor. Phụ trách phần thuyết trình về traction, demo ba luồng người dùng (sinh viên, mentor, giảng viên), phân tích khoảng cách giữa lời nói và hành động của người dùng (Say-Do Gap) và định hướng chuyển đổi từ B2C sang B2B.",
        en: "Took part in F-Mentoring, a platform connecting FPT students with mentors. Presented traction, demoed three user flows (student, mentor, lecturer), analyzed the gap between what users say and do (Say-Do Gap), and outlined the shift from B2C to B2B.",
      } as L,
      tech: ["React", "Canva", "Product analysis"],
    },
  ],

  skills: [
    {
      category: { vi: "Frontend", en: "Frontend" } as L,
      items: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vite"],
    },
    {
      category: {
        vi: "Backend & Cơ sở dữ liệu",
        en: "Backend & Database",
      } as L,
      items: ["Supabase", "PostgreSQL", "Row Level Security"],
    },
    {
      category: { vi: "Đang học", en: "Currently learning" } as L,
      items: ["Next.js", "NestJS", "Prisma", "Redis", "Flutter"],
    },
    {
      category: { vi: "Công cụ", en: "Tools" } as L,
      items: ["Git", "GitHub", "VS Code", "Vercel", "Canva"],
    },
    {
      category: { vi: "Kỹ năng mềm", en: "Soft skills" } as L,
      items: ["Teamwork", "Presentation", "Self-learning"],
    },
    {
      category: { vi: "Ngôn ngữ", en: "Languages" } as L,
      items: ["Tiếng Việt", "English"],
    },
  ],

  projects: [
    {
      name: "Quiz Cùng T",
      description: {
        vi: "Web ôn thi trắc nghiệm và thi viết dành cho sinh viên, với môn học chia theo học kì, tóm tắt kiến thức, theo dõi thành tích và khu vực quản trị nội dung ngay trên web.",
        en: "A study web app for multiple-choice and written exams, with subjects grouped by semester, knowledge summaries, achievement tracking and an in-app content admin area.",
      } as L,
      role: {
        vi: "Thiết kế và phát triển toàn bộ (giao diện, cơ sở dữ liệu, triển khai)",
        en: "Sole developer (frontend, database, deployment)",
      } as L,
      features: [
        {
          vi: "Ôn trắc nghiệm kèm khung kiến thức tóm tắt bên cạnh",
          en: "Multiple-choice practice with a side knowledge summary panel",
        },
        {
          vi: "Thi viết, lưu bài lên Supabase và tính vào thành tích",
          en: "Written exams saved to Supabase and counted toward achievements",
        },
        {
          vi: "Đăng ký, đăng nhập bằng email hoặc Google, phân quyền admin",
          en: "Sign-up and login via email or Google, with an admin role",
        },
        {
          vi: "Admin thêm môn học, câu hỏi, ghi chú và dán ảnh vào đề",
          en: "Admin can add subjects, questions and notes, and paste images into questions",
        },
        {
          vi: "Câu hỏi bất ngờ có thưởng điểm và huy hiệu",
          en: "Surprise questions with bonus points and badges",
        },
      ] as L[],
      tech: ["React", "TypeScript", "Tailwind CSS", "Supabase"],
      github: "https://github.com/TruonTran/lean_quiz",
      demo: "",
      thumbnail: "/projects/quiz_web.png",
      status: { vi: "Đang phát triển", en: "In progress" } as L,
    },
    {
      name: "F-Mentoring",
      description: {
        vi: "Nền tảng kết nối sinh viên FPT với mentor, được thực hiện theo nhóm trong khuôn khổ đồ án EXE, gồm ba luồng riêng cho sinh viên, mentor và giảng viên.",
        en: "A platform connecting FPT students with mentors, built by a team as part of the EXE project, with three separate flows for students, mentors and lecturers.",
      } as L,
      role: {
        vi: "Thành viên nhóm, phụ trách thuyết trình phần traction, demo và định hướng B2B",
        en: "Team member, responsible for presenting traction, the demo and the B2B direction",
      } as L,
      features: [
        {
          vi: "Luồng riêng cho sinh viên, mentor và giảng viên",
          en: "Separate flows for students, mentors and lecturers",
        },
        {
          vi: "Phân tích số liệu sử dụng thực tế",
          en: "Analysis of real usage data",
        },
      ] as L[],
      tech: ["React", "Team project"],
      github: "",
      demo: "https://fptmentor.site",
      thumbnail: "/projects/f-mentoring.png",
      status: { vi: "Hoàn thành", en: "Completed" } as L,
    },
  ],

  certificates: [
    {
      name: {
        vi: "On the Job Training (OJT)",
        en: "On the Job Training (OJT)",
      } as L,
      issuer: "Trường Đại học FPT · TekNix Cần Thơ",
      date: "03/2026",
      image: "/certs/ojt-teknix.png",
      file: "/certs/ojt-teknix.pdf",
    },
    {
      name: {
        vi: "Academic Preparatory English · Level 6 (Summit 2)",
        en: "Academic Preparatory English · Level 6 (Summit 2)",
      } as L,
      issuer: "Trường Đại học FPT · Cơ sở Cần Thơ",
      date: "11/2023",
      image: "/certs/english-level6.png",
      file: "/certs/english-level6.pdf",
    },
  ],
};
