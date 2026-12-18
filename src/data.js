export const languages = [
  { code: "en", label: "EN", name: "English", nativeName: "English" },
  { code: "km", label: "ខ្មែរ", name: "Khmer", nativeName: "ភាសាខ្មែរ" },
  { code: "zh", label: "中文", name: "Chinese", nativeName: "中文" }
];

export const contact = {
  email: "sokklang999@gmail.com",
  github: "https://github.com/sokklang",
  githubLabel: "github.com/sokklang",
  telegram: "https://t.me/J3adl30y",
  telegramLabel: "t.me/J3adl30y",
  site: "sokklang.github.io"
};

// Technology names stay in English in every language, as they are on job posts.
const skillGroups = {
  ai: ["Machine Learning", "AI OCR", "Document Processing", "Data Extraction", "Workflow Automation"],
  software: ["JavaScript", "React", "HTML & CSS", "Vite", "Three.js", "Git & GitHub"],
  infra: ["Networking", "Active Directory", "Incident Troubleshooting", "Virtualization", "Self-Hosted Services", "Access Control Systems"]
};

const projectStacks = {
  ocr: ["AI OCR", "Machine Learning", "Document Processing", "Automation"],
  homelab: ["Networking", "Virtualization", "Storage", "Self-Hosted"],
  site: ["React", "Vite", "Three.js", "i18n", "Accessibility"]
};

export const translations = {
  en: {
    navItems: [
      { href: "#experience", label: "Experience" },
      { href: "#skills", label: "Skills" },
      { href: "#projects", label: "Projects" },
      { href: "#education", label: "Education" },
      { href: "#contact", label: "Contact" }
    ],
    hero: {
      status: "Open to full-time roles",
      name: "SOK Klang",
      role: "Software & Infrastructure Engineer",
      summary:
        "I build AI OCR software that turns documents into structured data, with a foundation in supporting production networks. Computer Science graduate of Tianjin University, specialising in machine learning.",
      primaryAction: "Email Me",
      facts: [
        { label: "Location", value: "Cambodia" },
        { label: "Experience", value: "3 years" },
        { label: "Focus", value: "AI OCR · Infrastructure" },
        { label: "Languages", value: "Khmer, English, Chinese" }
      ]
    },
    experience: {
      title: "Experience",
      items: [
        {
          period: "2023 - 2025",
          role: "Freelance Software Developer, AI OCR",
          company: "Independent",
          highlights: [
            "Built and improved AI OCR pipelines for client projects, from document capture to text recognition.",
            "Extracted fields from scanned and photographed documents into structured data for downstream systems.",
            "Tested OCR output against real-world documents and iterated to improve reliability.",
            "Automated the surrounding workflows to reduce manual document handling."
          ]
        },
        {
          period: "Jun 2022 - May 2023",
          role: "Network Engineer",
          company: "Won Majestic · Sihanoukville",
          highlights: [
            "Diagnosed and resolved network incidents in day-to-day operations.",
            "Supported Active Directory administration for user accounts and access.",
            "Provided hands-on support for end-user computers and devices.",
            "Maintained the access control system and kept it running reliably."
          ]
        }
      ]
    },
    skills: {
      title: "Skills",
      groups: [
        { name: "AI & Data", items: skillGroups.ai },
        { name: "Software", items: skillGroups.software },
        { name: "Infrastructure", items: skillGroups.infra }
      ]
    },
    projects: {
      title: "Selected Projects",
      items: [
        {
          title: "AI OCR Document Processing",
          meta: "Freelance · 2023 - 2025",
          details:
            "Delivered OCR software for client projects that converts scanned and photographed documents into clean text and structured fields, tested against real-world documents and connected to automated workflows.",
          stack: projectStacks.ocr
        },
        {
          title: "Homelab Infrastructure",
          meta: "Personal",
          details:
            "A personal lab of servers, networking, virtualization, and storage, used to build and operate self-hosted services hands-on.",
          stack: projectStacks.homelab
        },
        {
          title: "Portfolio Website",
          meta: "Personal · This site",
          details:
            "Trilingual React site with a Three.js hero. Code-split the 3D scene to cut initial JavaScript by 63%, paused off-screen animation, and added accessibility, SEO, and a one-page PDF resume.",
          stack: projectStacks.site
        }
      ]
    },
    education: {
      title: "Education",
      items: [
        {
          period: "2018 - 2022",
          title: "Bachelor's Degree in Computer Science",
          school: "Tianjin University, China",
          details: "Machine Learning track · Chinese Government Scholarship"
        },
        {
          period: "2017 - 2018",
          title: "Chinese Language Preparatory Program",
          school: "Tianjin University, China",
          details: "Best Student Award"
        }
      ]
    },
    contact: {
      title: "Let's work together.",
      copy: "I'm open to full-time roles in software, AI, and infrastructure engineering. Email is the fastest way to reach me."
    },
    ui: {
      skipToContent: "Skip to content",
      openMenu: "Open navigation",
      closeMenu: "Close navigation",
      primaryNav: "Primary navigation",
      languageSelector: "Language",
      primaryActions: "Primary actions",
      quickFacts: "Quick facts",
      technologies: "technologies",
      contactLinks: "Contact links",
      email: "Email",
      downloadResume: "Download Resume (PDF)",
      resume: "Resume"
    }
  },
  km: {
    navItems: [
      { href: "#experience", label: "បទពិសោធន៍" },
      { href: "#skills", label: "ជំនាញ" },
      { href: "#projects", label: "គម្រោង" },
      { href: "#education", label: "ការសិក្សា" },
      { href: "#contact", label: "ទំនាក់ទំនង" }
    ],
    hero: {
      status: "កំពុងស្វែងរកការងារពេញម៉ោង",
      name: "SOK Klang",
      role: "វិស្វករ Software និង Infrastructure",
      summary:
        "ខ្ញុំអភិវឌ្ឍ AI OCR software ដែលបំប្លែងឯកសារទៅជាទិន្នន័យមានរចនាសម្ព័ន្ធ ដោយមានមូលដ្ឋានពីការគាំទ្រ network ក្នុង production។ បញ្ចប់ការសិក្សា Computer Science ពី Tianjin University ដោយឯកទេសលើ machine learning។",
      primaryAction: "ទាក់ទងតាមអ៊ីមែល",
      facts: [
        { label: "ទីតាំង", value: "កម្ពុជា" },
        { label: "បទពិសោធន៍", value: "3 ឆ្នាំ" },
        { label: "ផ្នែកផ្តោត", value: "AI OCR · Infrastructure" },
        { label: "ភាសា", value: "ខ្មែរ អង់គ្លេស ចិន" }
      ]
    },
    experience: {
      title: "បទពិសោធន៍ការងារ",
      items: [
        {
          period: "2023 - 2025",
          role: "Freelance Software Developer, AI OCR",
          company: "Freelance",
          highlights: [
            "បង្កើត និងកែលម្អ AI OCR pipeline សម្រាប់គម្រោងអតិថិជន ចាប់ពី document capture រហូតដល់ text recognition។",
            "ទាញយក field ពីឯកសារ scan និងរូបថត ទៅជា structured data សម្រាប់ប្រព័ន្ធបន្ទាប់។",
            "តេស្តលទ្ធផល OCR លើឯកសារពិត ហើយកែលម្អជាបន្តបន្ទាប់ដើម្បីបង្កើនភាពទុកចិត្តបាន។",
            "ធ្វើ automation លើ workflow ពាក់ព័ន្ធ ដើម្បីកាត់បន្ថយការដោះស្រាយឯកសារដោយដៃ។"
          ]
        },
        {
          period: "មិថុនា 2022 - ឧសភា 2023",
          role: "Network Engineer",
          company: "Won Majestic · ក្រុងព្រះសីហនុ",
          highlights: [
            "វិភាគ និងដោះស្រាយបញ្ហា network ក្នុងប្រតិបត្តិការប្រចាំថ្ងៃ។",
            "គាំទ្រការគ្រប់គ្រង Active Directory សម្រាប់គណនីអ្នកប្រើប្រាស់ និងសិទ្ធិចូលប្រើ។",
            "ផ្តល់ការគាំទ្រផ្ទាល់លើកុំព្យូទ័រ និងឧបករណ៍របស់អ្នកប្រើប្រាស់។",
            "ថែទាំប្រព័ន្ធ access control និងធានាឱ្យវាដំណើរការបានល្អជាប្រចាំ។"
          ]
        }
      ]
    },
    skills: {
      title: "ជំនាញ",
      groups: [
        { name: "AI និង Data", items: skillGroups.ai },
        { name: "Software", items: skillGroups.software },
        { name: "Infrastructure", items: skillGroups.infra }
      ]
    },
    projects: {
      title: "គម្រោងជ្រើសរើស",
      items: [
        {
          title: "AI OCR Document Processing",
          meta: "Freelance · 2023 - 2025",
          details:
            "បានប្រគល់ OCR software សម្រាប់គម្រោងអតិថិជន ដែលបំប្លែងឯកសារ scan និងរូបថត ទៅជាអត្ថបទស្អាត និង field មានរចនាសម្ព័ន្ធ ដោយតេស្តលើឯកសារពិត និងភ្ជាប់ជាមួយ workflow ស្វ័យប្រវត្តិ។",
          stack: projectStacks.ocr
        },
        {
          title: "Homelab Infrastructure",
          meta: "គម្រោងផ្ទាល់ខ្លួន",
          details:
            "lab ផ្ទាល់ខ្លួនដែលមាន server, networking, virtualization និង storage សម្រាប់បង្កើត និងដំណើរការ self-hosted services ដោយផ្ទាល់។",
          stack: projectStacks.homelab
        },
        {
          title: "គេហទំព័រ Portfolio",
          meta: "គម្រោងផ្ទាល់ខ្លួន · គេហទំព័រនេះ",
          details:
            "គេហទំព័រ React បីភាសា ជាមួយ hero ប្រើ Three.js។ បានធ្វើ code-splitting លើ 3D scene ដែលកាត់បន្ថយ JavaScript ពេលផ្ទុកដំបូងបាន 63% ផ្អាក animation ពេលមិនឃើញលើអេក្រង់ ហើយបន្ថែម accessibility, SEO និង resume PDF មួយទំព័រ។",
          stack: projectStacks.site
        }
      ]
    },
    education: {
      title: "ការសិក្សា",
      items: [
        {
          period: "2018 - 2022",
          title: "បរិញ្ញាបត្រ Computer Science",
          school: "Tianjin University ប្រទេសចិន",
          details: "ឯកទេស Machine Learning · អាហារូបករណ៍រដ្ឋាភិបាលចិន"
        },
        {
          period: "2017 - 2018",
          title: "វគ្គត្រៀមភាសាចិន",
          school: "Tianjin University ប្រទេសចិន",
          details: "ពានរង្វាន់សិស្សឆ្នើម"
        }
      ]
    },
    contact: {
      title: "តោះធ្វើការជាមួយគ្នា។",
      copy: "ខ្ញុំកំពុងស្វែងរកការងារពេញម៉ោងផ្នែក software, AI និង infrastructure engineering។ អ៊ីមែលជាវិធីលឿនបំផុតដើម្បីទាក់ទងខ្ញុំ។"
    },
    ui: {
      skipToContent: "រំលងទៅមាតិកា",
      openMenu: "បើកម៉ឺនុយ",
      closeMenu: "បិទម៉ឺនុយ",
      primaryNav: "ម៉ឺនុយចម្បង",
      languageSelector: "ភាសា",
      primaryActions: "សកម្មភាពចម្បង",
      quickFacts: "ព័ត៌មានសង្ខេប",
      technologies: "បច្ចេកវិទ្យា",
      contactLinks: "តំណទំនាក់ទំនង",
      email: "អ៊ីមែល",
      downloadResume: "ទាញយកប្រវត្តិរូប (PDF)",
      resume: "ប្រវត្តិរូប"
    }
  },
  zh: {
    navItems: [
      { href: "#experience", label: "经历" },
      { href: "#skills", label: "技能" },
      { href: "#projects", label: "项目" },
      { href: "#education", label: "教育" },
      { href: "#contact", label: "联系" }
    ],
    hero: {
      status: "正在寻找全职机会",
      name: "SOK Klang",
      role: "软件与基础设施工程师",
      summary:
        "我开发将文档转化为结构化数据的 AI OCR 软件，并具备生产网络运维的实践基础。毕业于天津大学计算机科学专业，研究方向为机器学习。",
      primaryAction: "发送邮件",
      facts: [
        { label: "所在地", value: "柬埔寨" },
        { label: "工作经验", value: "3 年" },
        { label: "方向", value: "AI OCR · 基础设施" },
        { label: "语言", value: "高棉语、英语、中文" }
      ]
    },
    experience: {
      title: "工作经历",
      items: [
        {
          period: "2023 - 2025",
          role: "自由职业软件开发者（AI OCR）",
          company: "自由职业",
          highlights: [
            "为客户项目构建并优化 AI OCR 流程，覆盖从文档采集到文字识别的全过程。",
            "从扫描件和拍摄的文档中提取字段，输出结构化数据供下游系统使用。",
            "基于真实文档测试 OCR 结果，持续迭代以提升可靠性。",
            "自动化周边流程，减少人工处理文档的工作量。"
          ]
        },
        {
          period: "2022 年 6 月 - 2023 年 5 月",
          role: "网络工程师",
          company: "Won Majestic · 西哈努克港",
          highlights: [
            "在日常运维中诊断并解决网络故障。",
            "协助 Active Directory 管理，负责用户账户与访问权限。",
            "为终端用户的电脑和设备提供现场支持。",
            "维护门禁系统，保障其稳定运行。"
          ]
        }
      ]
    },
    skills: {
      title: "技能",
      groups: [
        { name: "AI 与数据", items: skillGroups.ai },
        { name: "软件开发", items: skillGroups.software },
        { name: "基础设施", items: skillGroups.infra }
      ]
    },
    projects: {
      title: "精选项目",
      items: [
        {
          title: "AI OCR 文档处理",
          meta: "自由职业 · 2023 - 2025",
          details:
            "为客户项目交付 OCR 软件，将扫描件和拍摄的文档转换为干净的文本和结构化字段，基于真实文档测试，并接入自动化流程。",
          stack: projectStacks.ocr
        },
        {
          title: "Homelab 基础设施",
          meta: "个人项目",
          details: "搭建个人实验环境，包含服务器、网络、虚拟化与存储，用于亲手构建和运维自托管服务。",
          stack: projectStacks.homelab
        },
        {
          title: "个人作品集网站",
          meta: "个人项目 · 本网站",
          details:
            "支持三种语言的 React 网站，首页采用 Three.js 动画。通过代码分割将首屏 JavaScript 体积减少 63%，暂停不可见区域的动画，并完善了无障碍、SEO 与一页 PDF 简历。",
          stack: projectStacks.site
        }
      ]
    },
    education: {
      title: "教育背景",
      items: [
        {
          period: "2018 - 2022",
          title: "计算机科学学士",
          school: "天津大学",
          details: "机器学习方向 · 中国政府奖学金"
        },
        {
          period: "2017 - 2018",
          title: "汉语预科",
          school: "天津大学",
          details: "优秀学生奖"
        }
      ]
    },
    contact: {
      title: "期待与您合作。",
      copy: "我正在寻找软件、AI 与基础设施工程方向的全职机会。邮件是联系我最快的方式。"
    },
    ui: {
      skipToContent: "跳到主要内容",
      openMenu: "打开导航",
      closeMenu: "关闭导航",
      primaryNav: "主导航",
      languageSelector: "语言",
      primaryActions: "主要操作",
      quickFacts: "基本信息",
      technologies: "技术",
      contactLinks: "联系方式",
      email: "邮箱",
      downloadResume: "下载简历（PDF）",
      resume: "简历"
    }
  }
};
