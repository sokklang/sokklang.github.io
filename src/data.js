export const languages = [
  { code: "en", label: "EN", name: "English", nativeName: "English" },
  { code: "km", label: "ខ្មែរ", name: "Khmer", nativeName: "ភាសាខ្មែរ" },
  { code: "zh", label: "中文", name: "Chinese", nativeName: "中文" }
];

const baseSkills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React",
  "Machine Learning",
  "AI OCR",
  "Document Processing",
  "Data Extraction",
  "Automation",
  "Networking",
  "Homelab",
  "Self-Hosted Tools",
  "Git & GitHub",
  "Troubleshooting",
  "Active Directory"
];

export const translations = {
  en: {
    navItems: [
      { href: "#about", label: "About" },
      { href: "#experience", label: "Experience" },
      { href: "#skills", label: "Skills" },
      { href: "#interests", label: "Hobbies" },
      { href: "#projects", label: "Work" },
      { href: "#education", label: "Education" },
      { href: "#contact", label: "Contact" }
    ],
    hero: {
      eyebrow: "Technology Generalist - Computer Science Graduate",
      title: "SOK Klang",
      copy:
        "I am a Cambodian technologist with a broad hands-on background across software, networks, AI OCR, machine learning, and homelab systems. I studied abroad in China on a Chinese Government Scholarship at Tianjin University, then kept building through real infrastructure work and freelance AI projects.",
      signalsLabel: "Technical focus",
      signals: ["Systems", "AI OCR", "Networks", "Homelab"],
      summary: [],
      primaryAction: "Email Me",
      secondaryAction: "Explore Background"
    },
    about: {
      kicker: "About",
      title: "I am the kind of person who likes understanding the whole technology stack.",
      paragraphs: [
        "I studied Computer Science abroad in China at Tianjin University with support from the Chinese Government Scholarship. My academic direction focused on machine learning, giving me a strong foundation in data, model thinking, and software problem solving.",
        "After graduating, I started my first job as a Network Engineer, learning how real systems behave when reliability, troubleshooting, and users matter. From 2023 to 2025, I worked on freelance AI OCR software projects, combining software, document processing, automation, and practical AI.",
        "This site is not only about one job title. It is a snapshot of my technical background: the kind of person who can move between systems, software, AI tools, networks, and experiments until the problem makes sense."
      ],
      statsLabel: "Background highlights",
      stats: [
        { value: "Cambodia", label: "Home country" },
        { value: "TJU", label: "Studied abroad in China" },
        { value: "2023-25", label: "Freelance AI OCR projects" }
      ]
    },
    experience: {
      kicker: "Experience",
      title: "A practical path through networks, software, AI, and real problem solving.",
      items: [
        {
          period: "June 2022 - May 2023",
          role: "Network Engineer",
          company: "Won Majestic - SihanoukVille",
          details:
            "Started my first professional role after graduation as a Network Engineer, supporting daily operations through network troubleshooting, computer support, Active Directory assistance, and access control system maintenance."
        },
        {
          period: "2023 - 2025",
          role: "Freelance AI OCR Software Developer",
          company: "Freelance Projects",
          details:
            "Worked on AI OCR software projects involving document capture, text recognition workflows, data extraction, testing, automation, and practical improvements for real-world use cases."
        }
      ]
    },
    skills: {
      kicker: "Skills",
      title: "A wide technology toolkit across systems, software, AI, and infrastructure.",
      skillsLabel: "Technical skills",
      items: baseSkills,
      workflow: [
        "Understand the problem from the system level first, then choose the tools that actually fit.",
        "Build and refine AI OCR processes for recognizing text, extracting useful information, and improving reliability.",
        "Move comfortably between networks, code, servers, automation, and user needs until the result works in practice."
      ]
    },
    interests: {
      kicker: "Hobbies",
      title: "My curiosity continues through homelab projects and technical experiments.",
      items: [
        {
          title: "Homelab Projects",
          details: "I enjoy experimenting with home servers, networking, virtualization, storage, self-hosted tools, and small infrastructure projects."
        },
        {
          title: "AI Experiments",
          details: "I like exploring machine learning ideas, OCR workflows, and practical automation projects."
        },
        {
          title: "Technology Learning",
          details: "I keep learning about systems, software, and emerging tools that can make projects more useful."
        }
      ]
    },
    projects: {
      kicker: "Technical Work",
      title: "Selected work and experiments from my technology background.",
      items: [
        {
          title: "Personal Background Website",
          details:
            "Built this multilingual React site to present my background, interests, education, technical path, and experiments in one place.",
          stack: ["React", "Vite", "Three.js", "Responsive CSS"]
        },
        {
          title: "AI OCR Freelance Projects",
          details:
            "Worked on OCR-focused software projects from 2023 to 2025, helping convert scanned or captured documents into usable text and structured data workflows.",
          stack: ["AI OCR", "Machine Learning", "Document Processing"]
        },
        {
          title: "Network Engineering Foundation",
          details:
            "Applied real-world troubleshooting experience from networks, Active Directory, user devices, and access control systems to build practical technical judgment.",
          stack: ["Networking", "Active Directory", "Reliability"]
        }
      ]
    },
    education: {
      kicker: "Education",
      title: "Computer science foundation with international study experience.",
      items: [
        {
          period: "2018 - 2022",
          title: "Bachelor's Degree of Computer Science",
          details: "Tianjin University - Machine learning direction - GPA 3.01"
        },
        {
          period: "2017 - 2018",
          title: "Chinese Language Preparing Course",
          details: "Tianjin University"
        },
        {
          period: "2016 - 2017",
          title: "Foundation Year",
          details: "Institute of Technology of Cambodia"
        }
      ]
    },
    awards: {
      kicker: "Awards & Certifications",
      title: "Recognized for academic performance and international study.",
      items: [
        "Diploma Exam - Grade A Award by Prime Minister Hun Sen of Cambodia, 2016",
        "Chinese Government Scholarship - Tianjin University, China, 2017",
        "Best Student Award - Chinese Language Preparing Course, Tianjin University, 2018"
      ]
    },
    footer: {
      kicker: "Contact",
      title: "Always open to talking about technology, systems, AI, and useful projects."
    },
    ui: {
      skipToContent: "Skip to content",
      openMenu: "Open navigation",
      closeMenu: "Close navigation",
      primaryNav: "Primary navigation",
      languageSelector: "Language",
      primaryActions: "Primary actions",
      technologies: "technologies",
      contactLinks: "Contact links",
      email: "Email",
      printResume: "Print / Save PDF"
    }
  },
  km: {
    navItems: [
      { href: "#about", label: "អំពីខ្ញុំ" },
      { href: "#experience", label: "បទពិសោធន៍" },
      { href: "#skills", label: "ជំនាញ" },
      { href: "#interests", label: "ចំណូលចិត្ត" },
      { href: "#projects", label: "ការងារ" },
      { href: "#education", label: "ការសិក្សា" },
      { href: "#contact", label: "ទំនាក់ទំនង" }
    ],
    hero: {
      eyebrow: "អ្នកបច្ចេកវិទ្យា - បញ្ចប់ជំនាញ Computer Science",
      title: "SOK Klang",
      copy:
        "ខ្ញុំជាកូនខ្មែរ ដែលធ្លាប់ធ្វើការជាក់ស្តែងជាមួយ software, network, AI OCR, machine learning និង homelab។ ខ្ញុំបានទៅរៀននៅ Tianjin University ប្រទេសចិន តាមអាហារូបករណ៍រដ្ឋាភិបាលចិន ហើយបន្ទាប់មកបន្តសន្សំបទពិសោធន៍តាមការងារ infrastructure និងគម្រោង AI freelance។",
      signalsLabel: "ផ្នែកដែលខ្ញុំផ្តោត",
      signals: ["Systems", "AI OCR", "Networks", "Homelab"],
      summary: [],
      primaryAction: "ទាក់ទងតាមអ៊ីមែល",
      secondaryAction: "មើលប្រវត្តិខ្ញុំ"
    },
    about: {
      kicker: "អំពីខ្ញុំ",
      title: "ខ្ញុំចូលចិត្តមើលបច្ចេកវិទ្យាជារូបភាពធំ មិនមែនមើលតែមួយផ្នែកតូចៗទេ។",
      paragraphs: [
        "ខ្ញុំបានរៀន Computer Science នៅ Tianjin University ប្រទេសចិន តាមអាហារូបករណ៍រដ្ឋាភិបាលចិន។ ផ្នែកដែលខ្ញុំផ្តោតគឺ machine learning ដែលជួយឱ្យខ្ញុំមានមូលដ្ឋានល្អលើ data, model thinking និងការដោះស្រាយបញ្ហាតាម software។",
        "ក្រោយបញ្ចប់ការសិក្សា ខ្ញុំចាប់ផ្តើមការងារដំបូងជា Network Engineer។ ចាប់ពីឆ្នាំ 2023 ដល់ 2025 ខ្ញុំក៏បានធ្វើគម្រោង freelance ផ្នែក AI OCR software ដែលពាក់ព័ន្ធនឹង document processing, automation និង AI ដែលប្រើបានជាក់ស្តែង។",
        "គេហទំព័រនេះមិនមែនបង្ហាញតែតួនាទីការងារមួយទេ។ វាជារូបភាពសង្ខេបពីផ្លូវបច្ចេកទេសរបស់ខ្ញុំ៖ ខ្ញុំអាចបត់បែនរវាង systems, software, AI tools, networks និងការសាកល្បងផ្សេងៗ រហូតដល់យល់បញ្ហា និងរកវិធីធ្វើឱ្យវាដំណើរការ។"
      ],
      statsLabel: "ចំណុចសំខាន់ៗពីប្រវត្តិ",
      stats: [
        { value: "Cambodia", label: "កូនខ្មែរ" },
        { value: "TJU", label: "ធ្លាប់សិក្សានៅចិន" },
        { value: "2023-25", label: "គម្រោង freelance AI OCR" }
      ]
    },
    experience: {
      kicker: "បទពិសោធន៍",
      title: "ផ្លូវការងាររបស់ខ្ញុំចាប់ពី network ទៅ software, AI និងការដោះស្រាយបញ្ហាជាក់ស្តែង។",
      items: [
        {
          period: "មិថុនា 2022 - ឧសភា 2023",
          role: "Network Engineer",
          company: "Won Majestic - SihanoukVille",
          details:
            "នេះជាការងារដំបូងរបស់ខ្ញុំក្រោយបញ្ចប់ការសិក្សា។ ខ្ញុំបានជួយ support ការងារប្រចាំថ្ងៃ ដូចជា network troubleshooting, computer support, Active Directory និងការថែទាំ access control system។"
        },
        {
          period: "2023 - 2025",
          role: "Freelance AI OCR Software Developer",
          company: "Freelance Projects",
          details:
            "ខ្ញុំបានធ្វើគម្រោង AI OCR software ដែលមានការចាប់យកឯកសារ, text recognition, data extraction, testing, automation និងការកែលម្អ workflow ឱ្យសមនឹងការប្រើប្រាស់ពិត។"
        }
      ]
    },
    skills: {
      kicker: "ជំនាញ",
      title: "ជំនាញបច្ចេកទេសដែលគ្របដណ្តប់លើ systems, software, AI និង infrastructure។",
      skillsLabel: "ជំនាញបច្ចេកទេស",
      items: baseSkills,
      workflow: [
        "ចាប់ផ្តើមពីការយល់បញ្ហាជាមុនសិន ទើបជ្រើសរើស tool ដែលសមនឹងការងារ។",
        "បង្កើត និងកែលម្អ AI OCR process សម្រាប់ស្គាល់អក្សរ ទាញយកព័ត៌មាន និងធ្វើឱ្យលទ្ធផលមានភាពទុកចិត្តបានជាងមុន។",
        "អាចបត់បែនរវាង network, code, server, automation និងតម្រូវការអ្នកប្រើប្រាស់ ដើម្បីធ្វើឱ្យលទ្ធផលប្រើបានពិតប្រាកដ។"
      ]
    },
    interests: {
      kicker: "ចំណូលចិត្ត",
      title: "ក្រៅពីការងារ ខ្ញុំនៅតែចូលចិត្តរៀន និងសាកល្បងតាម homelab និងគម្រោងផ្ទាល់ខ្លួន។",
      items: [
        {
          title: "Homelab Projects",
          details: "ខ្ញុំចូលចិត្តលេងជាមួយ home server, networking, virtualization, storage, self-hosted tools និងគម្រោង infrastructure តូចៗ។"
        },
        {
          title: "AI Experiments",
          details: "ខ្ញុំចូលចិត្តសាកល្បងគំនិត machine learning, OCR workflow និង automation project ដែលអាចយកទៅប្រើបានពិត។"
        },
        {
          title: "Technology Learning",
          details: "ខ្ញុំបន្តរៀនពី systems, software និង tools ថ្មីៗ ដើម្បីធ្វើឱ្យគម្រោងមានប្រយោជន៍ និងប្រើបានកាន់តែល្អ។"
        }
      ]
    },
    projects: {
      kicker: "ការងារបច្ចេកទេស",
      title: "ការងារ និងការសាកល្បងខ្លះៗពីផ្លូវបច្ចេកទេសរបស់ខ្ញុំ។",
      items: [
        {
          title: "Personal Background Website",
          details:
            "ខ្ញុំបានបង្កើតគេហទំព័រ React ច្រើនភាសានេះ ដើម្បីបង្ហាញប្រវត្តិ ចំណូលចិត្ត ការសិក្សា ផ្លូវបច្ចេកទេស និងការសាកល្បងរបស់ខ្ញុំក្នុងកន្លែងតែមួយ។",
          stack: ["React", "Vite", "Three.js", "Responsive CSS"]
        },
        {
          title: "AI OCR Freelance Projects",
          details:
            "ពីឆ្នាំ 2023 ដល់ 2025 ខ្ញុំបានធ្វើគម្រោង OCR ដើម្បីបម្លែងឯកសារ scan ឬ capture ទៅជាអត្ថបទ និង structured data workflow ដែលអាចប្រើបាន។",
          stack: ["AI OCR", "Machine Learning", "Document Processing"]
        },
        {
          title: "Network Engineering Foundation",
          details:
            "បទពិសោធន៍ troubleshooting ពី network, Active Directory, user devices និង access control systems បានជួយឱ្យខ្ញុំមានការវិនិច្ឆ័យបច្ចេកទេសកាន់តែជាក់ស្តែង។",
          stack: ["Networking", "Active Directory", "Reliability"]
        }
      ]
    },
    education: {
      kicker: "ការសិក្សា",
      title: "មូលដ្ឋាន Computer Science ជាមួយបទពិសោធន៍សិក្សានៅក្រៅប្រទេស។",
      items: [
        {
          period: "2018 - 2022",
          title: "បរិញ្ញាបត្រ Computer Science",
          details: "Tianjin University - ផ្តោតលើ Machine Learning - GPA 3.01"
        },
        {
          period: "2017 - 2018",
          title: "វគ្គត្រៀមភាសាចិន",
          details: "Tianjin University"
        },
        {
          period: "2016 - 2017",
          title: "Foundation Year",
          details: "វិទ្យាស្ថានបច្ចេកវិទ្យាកម្ពុជា"
        }
      ]
    },
    awards: {
      kicker: "ពានរង្វាន់ និងវិញ្ញាបនបត្រ",
      title: "ការទទួលស្គាល់ពីការសិក្សា និងបទពិសោធន៍អន្តរជាតិ។",
      items: [
        "ប្រឡងបាក់ឌុបបាននិទ្ទេស A និងទទួលបានរង្វាន់ពីសម្តេច ហ៊ុន សែន ឆ្នាំ 2016",
        "អាហារូបករណ៍រដ្ឋាភិបាលចិន - Tianjin University, China ឆ្នាំ 2017",
        "ពានរង្វាន់ Best Student - វគ្គត្រៀមភាសាចិន Tianjin University ឆ្នាំ 2018"
      ]
    },
    footer: {
      kicker: "ទំនាក់ទំនង",
      title: "ខ្ញុំតែងតែរីករាយក្នុងការនិយាយអំពី technology, systems, AI និងគម្រោងដែលមានប្រយោជន៍។"
    },
    ui: {
      skipToContent: "រំលងទៅមាតិកា",
      openMenu: "បើកម៉ឺនុយ",
      closeMenu: "បិទម៉ឺនុយ",
      primaryNav: "ម៉ឺនុយចម្បង",
      languageSelector: "ភាសា",
      primaryActions: "សកម្មភាពចម្បង",
      technologies: "បច្ចេកវិទ្យា",
      contactLinks: "តំណទំនាក់ទំនង",
      email: "អ៊ីមែល",
      printResume: "បោះពុម្ព / រក្សាទុក PDF"
    }
  },
  zh: {
    navItems: [
      { href: "#about", label: "关于" },
      { href: "#experience", label: "经历" },
      { href: "#skills", label: "技能" },
      { href: "#interests", label: "爱好" },
      { href: "#projects", label: "技术经历" },
      { href: "#education", label: "教育" },
      { href: "#contact", label: "联系" }
    ],
    hero: {
      eyebrow: "技术通才 - 计算机科学毕业生",
      title: "SOK Klang",
      copy:
        "我是一名来自柬埔寨的技术爱好者，拥有软件、网络、AI OCR、机器学习和 homelab 系统方面的实践背景。我曾通过中国政府奖学金在天津大学留学，之后继续在真实基础设施工作和 AI 自由职业项目中积累经验。",
      signalsLabel: "技术方向",
      signals: ["Systems", "AI OCR", "Networks", "Homelab"],
      summary: [],
      primaryAction: "给我发邮件",
      secondaryAction: "查看背景"
    },
    about: {
      kicker: "关于",
      title: "我是那种喜欢理解完整技术栈的人，而不只是一个单一职位标签。",
      paragraphs: [
        "我在中国天津大学学习计算机科学，并获得中国政府奖学金支持。我的学习方向偏向机器学习，这让我在数据、模型思维和软件问题解决方面打下了基础。",
        "毕业后，我的第一份工作是 Network Engineer，在真实系统环境中学习网络排障、基础设施可靠性和用户支持。从 2023 到 2025 年，我参与了自由职业 AI OCR 软件项目，结合软件、文档处理、自动化和实用 AI。",
        "这个网站不是为了展示某一个职位名称，而是为了展示我的技术背景：我可以在系统、软件、AI 工具、网络和实验项目之间切换，直到把问题理解清楚并做出可用的结果。"
      ],
      statsLabel: "背景亮点",
      stats: [
        { value: "Cambodia", label: "来自柬埔寨" },
        { value: "TJU", label: "在中国留学" },
        { value: "2023-25", label: "AI OCR 自由职业项目" }
      ]
    },
    experience: {
      kicker: "经历",
      title: "从网络工程到软件、AI 和真实问题解决的实践路径。",
      items: [
        {
          period: "2022 年 6 月 - 2023 年 5 月",
          role: "Network Engineer",
          company: "Won Majestic - SihanoukVille",
          details:
            "毕业后的第一份正式工作是 Network Engineer，负责网络排障、电脑支持、Active Directory 协助以及门禁控制系统维护，支持日常业务运行。"
        },
        {
          period: "2023 - 2025",
          role: "Freelance AI OCR Software Developer",
          company: "Freelance Projects",
          details:
            "参与 AI OCR 软件项目，包括文档采集、文字识别流程、数据提取、测试、自动化，以及针对真实使用场景的改进。"
        }
      ]
    },
    skills: {
      kicker: "技能",
      title: "覆盖系统、软件、AI 和基础设施的广泛技术工具箱。",
      skillsLabel: "技术技能",
      items: baseSkills,
      workflow: [
        "先从系统层面理解问题，再选择真正适合的工具。",
        "构建并改进 AI OCR 流程，用于文字识别、信息提取和可靠性提升。",
        "能够在网络、代码、服务器、自动化和用户需求之间切换，直到结果真正可用。"
      ]
    },
    interests: {
      kicker: "爱好",
      title: "我的好奇心也延伸到 homelab 和个人技术实验。",
      items: [
        {
          title: "Homelab Projects",
          details: "我喜欢折腾 home server、网络、虚拟化、存储、自托管工具和小型基础设施项目。"
        },
        {
          title: "AI Experiments",
          details: "我喜欢探索机器学习想法、OCR 工作流和实用自动化项目。"
        },
        {
          title: "Technology Learning",
          details: "我持续学习系统、软件和新工具，让项目变得更有用。"
        }
      ]
    },
    projects: {
      kicker: "技术经历",
      title: "一些来自我技术背景的工作和实验。",
      items: [
        {
          title: "Personal Background Website",
          details:
            "构建这个多语言 React 网站，用来展示我的背景、爱好、教育经历、技术路径和实验项目。",
          stack: ["React", "Vite", "Three.js", "Responsive CSS"]
        },
        {
          title: "AI OCR Freelance Projects",
          details:
            "从 2023 到 2025 年参与 OCR 相关软件项目，把扫描或拍摄的文档转换成可用文本和结构化数据流程。",
          stack: ["AI OCR", "Machine Learning", "Document Processing"]
        },
        {
          title: "Network Engineering Foundation",
          details:
            "把网络、Active Directory、用户设备和门禁系统的真实排障经验，转化为实用的技术判断力。",
          stack: ["Networking", "Active Directory", "Reliability"]
        }
      ]
    },
    education: {
      kicker: "教育",
      title: "计算机科学基础，以及国际留学经历。",
      items: [
        {
          period: "2018 - 2022",
          title: "计算机科学学士学位",
          details: "天津大学 - 机器学习方向 - GPA 3.01"
        },
        {
          period: "2017 - 2018",
          title: "汉语预科课程",
          details: "天津大学"
        },
        {
          period: "2016 - 2017",
          title: "Foundation Year",
          details: "柬埔寨理工学院"
        }
      ]
    },
    awards: {
      kicker: "奖项与证书",
      title: "因学业表现和国际学习经历获得认可。",
      items: [
        "Diploma Exam - Grade A Award by Prime Minister Hun Sen of Cambodia, 2016",
        "Chinese Government Scholarship - Tianjin University, China, 2017",
        "Best Student Award - Chinese Language Preparing Course, Tianjin University, 2018"
      ]
    },
    footer: {
      kicker: "联系",
      title: "我一直乐于交流 technology、systems、AI 和有用的项目。"
    },
    ui: {
      skipToContent: "跳到主要内容",
      openMenu: "打开导航",
      closeMenu: "关闭导航",
      primaryNav: "主导航",
      languageSelector: "语言",
      primaryActions: "主要操作",
      technologies: "技术",
      contactLinks: "联系方式",
      email: "邮箱",
      printResume: "打印 / 保存 PDF"
    }
  }
};
