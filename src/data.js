export const languages = [
  { code: "en", label: "EN", name: "English", nativeName: "English" },
  { code: "km", label: "ខ្មែរ", name: "Khmer", nativeName: "ភាសាខ្មែរ" },
  { code: "zh", label: "中文", name: "Chinese", nativeName: "中文" }
];

// Ordered by relevance: applied AI first, then software, then infrastructure.
const baseSkills = [
  "Machine Learning",
  "AI OCR",
  "Document Processing",
  "Data Extraction",
  "Automation",
  "JavaScript",
  "React",
  "HTML & CSS",
  "Git & GitHub",
  "Networking",
  "Active Directory",
  "Incident Troubleshooting",
  "Homelab",
  "Self-Hosted Services"
];

export const translations = {
  en: {
    navItems: [
      { href: "#about", label: "About" },
      { href: "#experience", label: "Experience" },
      { href: "#skills", label: "Skills" },
      { href: "#interests", label: "Beyond Work" },
      { href: "#projects", label: "Projects" },
      { href: "#education", label: "Education" },
      { href: "#contact", label: "Contact" }
    ],
    hero: {
      eyebrow: "Software & Infrastructure Engineer · AI OCR · Networks",
      title: "SOK Klang",
      copy:
        "Cambodian engineer working across software, networks, and applied machine learning. I build AI OCR systems that turn documents into structured data, and I bring an infrastructure mindset from supporting production networks. Computer Science, Tianjin University, on a Chinese Government Scholarship.",
      signalsLabel: "Technical focus",
      signals: ["Applied AI", "AI OCR", "Networks", "Infrastructure"],
      summary: [],
      primaryAction: "Get in Touch",
      secondaryAction: "View Projects"
    },
    about: {
      kicker: "About",
      title: "I work across the whole stack, from the network to the model.",
      paragraphs: [
        "I studied Computer Science at Tianjin University on a Chinese Government Scholarship, specialising in machine learning. That gave me a solid grounding in data, modelling, and algorithmic problem solving.",
        "I started my career as a Network Engineer, supporting production infrastructure where uptime and fast troubleshooting directly affected users. From 2023 to 2025 I worked as a freelance developer on AI OCR software: document capture, text recognition, data extraction, and the automation around them.",
        "I am most effective on problems that cross boundaries. When an issue sits somewhere between the network, the server, the code, and the model, I can trace it end to end and ship a fix that holds up in production."
      ],
      statsLabel: "Background highlights",
      stats: [
        { value: "Cambodia", label: "Based in" },
        { value: "TJU", label: "Computer Science, Tianjin University" },
        { value: "2023-25", label: "Freelance AI OCR development" }
      ]
    },
    experience: {
      kicker: "Experience",
      title: "Production networks first, then applied AI software.",
      items: [
        {
          period: "June 2022 - May 2023",
          role: "Network Engineer",
          company: "Won Majestic · Sihanoukville",
          highlights: [
            "Diagnosed and resolved network incidents in day-to-day operations.",
            "Supported Active Directory administration for user accounts and access.",
            "Provided hands-on support for end-user computers and devices.",
            "Maintained the access control system and kept it running reliably."
          ]
        },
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
        }
      ]
    },
    skills: {
      kicker: "Skills",
      title: "The toolkit I use across software, AI, and infrastructure.",
      skillsLabel: "Technical skills",
      items: baseSkills,
      workflow: [
        "Start from the system. Understand the constraints and failure modes before choosing tools.",
        "Measure OCR quality on real documents, then iterate on preprocessing, models, and extraction rules until the results are reliable.",
        "Own the outcome end to end, across network, server, code, and users, until it works in production and not just in a demo."
      ]
    },
    interests: {
      kicker: "Beyond Work",
      title: "Where I keep learning: my homelab and side experiments.",
      items: [
        {
          title: "Homelab",
          details: "I run a homelab for hands-on practice with servers, networking, virtualization, storage, and self-hosted services."
        },
        {
          title: "AI Experiments",
          details: "I prototype machine learning and OCR ideas quickly and turn the useful ones into small automation tools."
        },
        {
          title: "Continuous Learning",
          details: "I keep up with systems, software, and new tooling, and adopt only what genuinely improves the work."
        }
      ]
    },
    projects: {
      kicker: "Projects",
      title: "Selected projects and what they taught me.",
      items: [
        {
          title: "Portfolio Website",
          details:
            "Trilingual (EN/KM/ZH) React site with a Three.js hero. Code-split the 3D scene to cut initial JavaScript by 63%, paused off-screen animations, and added accessibility, SEO, and a print-ready resume.",
          stack: ["React", "Vite", "Three.js", "Responsive CSS"]
        },
        {
          title: "AI OCR Projects (Freelance)",
          details:
            "Delivered OCR-based software for clients from 2023 to 2025, converting scanned and photographed documents into clean text and structured data for downstream workflows.",
          stack: ["AI OCR", "Machine Learning", "Document Processing"]
        },
        {
          title: "Network Operations",
          details:
            "Hands-on incident troubleshooting across networks, Active Directory, end-user devices, and access control. It is the foundation for how I debug systems today.",
          stack: ["Networking", "Active Directory", "Reliability"]
        }
      ]
    },
    education: {
      kicker: "Education",
      title: "A computer science foundation, earned abroad.",
      items: [
        {
          period: "2018 - 2022",
          title: "Bachelor's Degree in Computer Science",
          details: "Tianjin University · Machine Learning track"
        },
        {
          period: "2017 - 2018",
          title: "Chinese Language Preparatory Program",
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
      kicker: "Awards",
      title: "Academic recognition.",
      items: [
        "Grade A, National High School Diploma Exam · Award from Prime Minister Hun Sen, 2016",
        "Chinese Government Scholarship · Tianjin University, 2017",
        "Best Student Award · Chinese Language Preparatory Program, Tianjin University, 2018"
      ]
    },
    footer: {
      kicker: "Contact",
      title: "Have a systems, AI, or infrastructure problem worth solving? Let's talk."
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
      printResume: "Print / Save PDF",
      downloadResume: "Download Resume (PDF)"
    }
  },
  km: {
    navItems: [
      { href: "#about", label: "អំពីខ្ញុំ" },
      { href: "#experience", label: "បទពិសោធន៍" },
      { href: "#skills", label: "ជំនាញ" },
      { href: "#interests", label: "ចំណាប់អារម្មណ៍" },
      { href: "#projects", label: "គម្រោង" },
      { href: "#education", label: "ការសិក្សា" },
      { href: "#contact", label: "ទំនាក់ទំនង" }
    ],
    hero: {
      eyebrow: "វិស្វករ Software និង Infrastructure · AI OCR · Networks",
      title: "SOK Klang",
      copy:
        "ខ្ញុំជាវិស្វករកម្ពុជា ដែលធ្វើការលើ software, network និង applied machine learning។ ខ្ញុំអភិវឌ្ឍប្រព័ន្ធ AI OCR ដែលបំប្លែងឯកសារទៅជាទិន្នន័យមានរចនាសម្ព័ន្ធ ហើយមានផ្នត់គំនិតបែប infrastructure ពីបទពិសោធន៍គាំទ្រ network ក្នុង production។ បញ្ចប់ការសិក្សា Computer Science នៅ Tianjin University ក្រោមអាហារូបករណ៍រដ្ឋាភិបាលចិន។",
      signalsLabel: "ផ្នែកដែលខ្ញុំផ្តោត",
      signals: ["Applied AI", "AI OCR", "Networks", "Infrastructure"],
      summary: [],
      primaryAction: "ទាក់ទងខ្ញុំ",
      secondaryAction: "មើលគម្រោង"
    },
    about: {
      kicker: "អំពីខ្ញុំ",
      title: "ខ្ញុំធ្វើការគ្រប់ស្រទាប់នៃបច្ចេកវិទ្យា ចាប់ពី network រហូតដល់ model។",
      paragraphs: [
        "ខ្ញុំបានសិក្សា Computer Science នៅ Tianjin University ក្រោមអាហារូបករណ៍រដ្ឋាភិបាលចិន ដោយឯកទេសលើ machine learning។ វាបានផ្តល់ឱ្យខ្ញុំនូវមូលដ្ឋានរឹងមាំលើ data, modelling និងការដោះស្រាយបញ្ហាតាមបែប algorithm។",
        "ខ្ញុំចាប់ផ្តើមអាជីពជា Network Engineer ដោយគាំទ្រ infrastructure ក្នុង production ដែល uptime និងការ troubleshoot បានលឿន មានឥទ្ធិពលផ្ទាល់ដល់អ្នកប្រើប្រាស់។ ពីឆ្នាំ 2023 ដល់ 2025 ខ្ញុំធ្វើការជា freelance developer លើ AI OCR software ដែលរួមមាន document capture, text recognition, data extraction និង automation ពាក់ព័ន្ធ។",
        "ខ្ញុំធ្វើការបានល្អបំផុតលើបញ្ហាដែលឆ្លងកាត់ច្រើនផ្នែក។ នៅពេលបញ្ហាស្ថិតនៅចន្លោះ network, server, code និង model ខ្ញុំអាចតាមដានរកឫសគល់ពីដើមដល់ចប់ ហើយដាក់ដំណោះស្រាយដែលដំណើរការបានរឹងមាំក្នុង production។"
      ],
      statsLabel: "ចំណុចសំខាន់ៗពីប្រវត្តិ",
      stats: [
        { value: "Cambodia", label: "ទីតាំង" },
        { value: "TJU", label: "បរិញ្ញាបត្រ Computer Science, Tianjin University" },
        { value: "2023-25", label: "ការអភិវឌ្ឍ AI OCR ជា freelance" }
      ]
    },
    experience: {
      kicker: "បទពិសោធន៍",
      title: "ចាប់ផ្តើមពី production network បន្ទាប់មក applied AI software។",
      items: [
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
        },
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
        }
      ]
    },
    skills: {
      kicker: "ជំនាញ",
      title: "ឧបករណ៍ដែលខ្ញុំប្រើលើ software, AI និង infrastructure។",
      skillsLabel: "ជំនាញបច្ចេកទេស",
      items: baseSkills,
      workflow: [
        "ចាប់ផ្តើមពីប្រព័ន្ធទាំងមូល។ យល់ពីលក្ខខណ្ឌកំណត់ និងចំណុចដែលអាចបរាជ័យ មុននឹងជ្រើសរើស tool។",
        "វាស់គុណភាព OCR លើឯកសារពិត រួចកែលម្អ preprocessing, model និង extraction rule ជាបន្តបន្ទាប់ រហូតដល់លទ្ធផលអាចទុកចិត្តបាន។",
        "ទទួលខុសត្រូវលើលទ្ធផលពីដើមដល់ចប់ គ្រប់ផ្នែក network, server, code និងអ្នកប្រើប្រាស់ រហូតវាដំណើរការក្នុង production មិនមែនត្រឹមតែ demo។"
      ]
    },
    interests: {
      kicker: "ចំណាប់អារម្មណ៍",
      title: "កន្លែងដែលខ្ញុំបន្តរៀន៖ homelab និងការសាកល្បងផ្ទាល់ខ្លួន។",
      items: [
        {
          title: "Homelab",
          details: "ខ្ញុំដំណើរការ homelab ផ្ទាល់ខ្លួន ដើម្បីអនុវត្តជាក់ស្តែងលើ server, networking, virtualization, storage និង self-hosted services។"
        },
        {
          title: "AI Experiments",
          details: "ខ្ញុំសាកល្បងគំនិត machine learning និង OCR យ៉ាងរហ័ស ហើយបំប្លែងគំនិតដែលមានប្រយោជន៍ទៅជា automation tool តូចៗ។"
        },
        {
          title: "ការរៀនសូត្រជាប្រចាំ",
          details: "ខ្ញុំតាមដាន systems, software និង tooling ថ្មីៗជានិច្ច ហើយយកមកប្រើតែអ្វីដែលពិតជាធ្វើឱ្យការងារប្រសើរឡើង។"
        }
      ]
    },
    projects: {
      kicker: "គម្រោង",
      title: "គម្រោងជ្រើសរើស និងមេរៀនដែលខ្ញុំទទួលបាន។",
      items: [
        {
          title: "គេហទំព័រ Portfolio",
          details:
            "គេហទំព័រ React បីភាសា (EN/KM/ZH) ជាមួយ hero ប្រើ Three.js។ បានធ្វើ code-splitting លើ 3D scene ដែលកាត់បន្ថយ JavaScript ពេលផ្ទុកដំបូងបាន 63% ផ្អាក animation ពេលមិនឃើញលើអេក្រង់ ហើយបន្ថែម accessibility, SEO និង resume សម្រាប់បោះពុម្ព។",
          stack: ["React", "Vite", "Three.js", "Responsive CSS"]
        },
        {
          title: "គម្រោង AI OCR (Freelance)",
          details:
            "ពីឆ្នាំ 2023 ដល់ 2025 បានប្រគល់ software ផ្អែកលើ OCR ជូនអតិថិជន ដើម្បីបំប្លែងឯកសារ scan និងរូបថត ទៅជាអត្ថបទស្អាត និង structured data សម្រាប់ workflow បន្ទាប់។",
          stack: ["AI OCR", "Machine Learning", "Document Processing"]
        },
        {
          title: "Network Operations",
          details:
            "បទពិសោធន៍ troubleshoot ផ្ទាល់លើ network, Active Directory, ឧបករណ៍អ្នកប្រើប្រាស់ និង access control។ នេះជាមូលដ្ឋាននៃរបៀបដែលខ្ញុំ debug ប្រព័ន្ធសព្វថ្ងៃ។",
          stack: ["Networking", "Active Directory", "Reliability"]
        }
      ]
    },
    education: {
      kicker: "ការសិក្សា",
      title: "មូលដ្ឋាន Computer Science ដែលទទួលបានពីការសិក្សានៅបរទេស។",
      items: [
        {
          period: "2018 - 2022",
          title: "បរិញ្ញាបត្រ Computer Science",
          details: "Tianjin University · ឯកទេស Machine Learning"
        },
        {
          period: "2017 - 2018",
          title: "វគ្គត្រៀមភាសាចិន",
          details: "Tianjin University"
        },
        {
          period: "2016 - 2017",
          title: "ឆ្នាំសិក្សាមូលដ្ឋាន (Foundation Year)",
          details: "វិទ្យាស្ថានបច្ចេកវិទ្យាកម្ពុជា"
        }
      ]
    },
    awards: {
      kicker: "ពានរង្វាន់",
      title: "ការទទួលស្គាល់ផ្នែកសិក្សា។",
      items: [
        "និទ្ទេស A ប្រឡងសញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ · ទទួលរង្វាន់ពីសម្តេច ហ៊ុន សែន ឆ្នាំ 2016",
        "អាហារូបករណ៍រដ្ឋាភិបាលចិន · Tianjin University ឆ្នាំ 2017",
        "ពានរង្វាន់សិស្សឆ្នើម · វគ្គត្រៀមភាសាចិន Tianjin University ឆ្នាំ 2018"
      ]
    },
    footer: {
      kicker: "ទំនាក់ទំនង",
      title: "មានបញ្ហា systems, AI ឬ infrastructure ដែលចង់ដោះស្រាយមែនទេ? សូមទាក់ទងមកខ្ញុំ។"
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
      printResume: "បោះពុម្ព / រក្សាទុក PDF",
      downloadResume: "ទាញយកប្រវត្តិរូប (PDF)"
    }
  },
  zh: {
    navItems: [
      { href: "#about", label: "关于" },
      { href: "#experience", label: "经历" },
      { href: "#skills", label: "技能" },
      { href: "#interests", label: "工作之外" },
      { href: "#projects", label: "项目" },
      { href: "#education", label: "教育" },
      { href: "#contact", label: "联系" }
    ],
    hero: {
      eyebrow: "软件与基础设施工程师 · AI OCR · 网络",
      title: "SOK Klang",
      copy:
        "来自柬埔寨的工程师，工作横跨软件开发、网络与应用机器学习。我开发将文档转化为结构化数据的 AI OCR 系统，并具备在生产网络运维中养成的基础设施思维。天津大学计算机科学专业，中国政府奖学金获得者。",
      signalsLabel: "技术方向",
      signals: ["应用 AI", "AI OCR", "网络", "基础设施"],
      summary: [],
      primaryAction: "联系我",
      secondaryAction: "查看项目"
    },
    about: {
      kicker: "关于",
      title: "从网络到模型，我关注完整的技术链路。",
      paragraphs: [
        "我在天津大学攻读计算机科学，获中国政府奖学金资助，专业方向为机器学习，在数据、建模与算法问题求解方面打下了扎实基础。",
        "我的职业生涯始于网络工程师，负责支撑生产环境的基础设施，系统可用性与排障效率直接影响用户。2023 至 2025 年，我以自由职业开发者身份参与 AI OCR 软件项目，涵盖文档采集、文字识别、数据提取及相关流程自动化。",
        "我最擅长处理跨领域的问题：当问题横跨网络、服务器、代码与模型时，我能端到端定位根因，并交付在生产环境中稳定可靠的方案。"
      ],
      statsLabel: "背景亮点",
      stats: [
        { value: "Cambodia", label: "所在地" },
        { value: "TJU", label: "天津大学 计算机科学学士" },
        { value: "2023-25", label: "AI OCR 自由职业开发" }
      ]
    },
    experience: {
      kicker: "经历",
      title: "先夯实生产网络，再深耕应用 AI 软件。",
      items: [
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
        },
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
        }
      ]
    },
    skills: {
      kicker: "技能",
      title: "横跨软件、AI 与基础设施的技术栈。",
      skillsLabel: "技术技能",
      items: baseSkills,
      workflow: [
        "从系统出发：先理清约束条件与故障模式，再选择合适的工具。",
        "在真实文档上评估 OCR 效果，持续迭代预处理、模型与提取规则，直到结果稳定可靠。",
        "对结果端到端负责，覆盖网络、服务器、代码与用户，确保在生产环境中可用，而不只是演示可用。"
      ]
    },
    interests: {
      kicker: "工作之外",
      title: "我的持续学习阵地：homelab 与技术实验。",
      items: [
        {
          title: "Homelab",
          details: "我搭建并维护个人 homelab，用于服务器、网络、虚拟化、存储和自托管服务的实践。"
        },
        {
          title: "AI 实验",
          details: "我会快速验证机器学习与 OCR 想法，并把有价值的部分做成小型自动化工具。"
        },
        {
          title: "持续学习",
          details: "我持续关注系统、软件与新工具，只采用真正能提升工作质量的技术。"
        }
      ]
    },
    projects: {
      kicker: "项目",
      title: "精选项目及收获。",
      items: [
        {
          title: "个人作品集网站",
          details:
            "支持中、英、柬三语的 React 网站，首页采用 Three.js 动画。通过代码分割将首屏 JavaScript 体积减少 63%，暂停不可见区域的动画，并完善了无障碍、SEO 与可打印简历。",
          stack: ["React", "Vite", "Three.js", "Responsive CSS"]
        },
        {
          title: "AI OCR 项目（自由职业）",
          details:
            "2023 至 2025 年为客户交付基于 OCR 的软件，将扫描件和拍摄的文档转换为干净的文本与结构化数据，供下游流程使用。",
          stack: ["AI OCR", "Machine Learning", "Document Processing"]
        },
        {
          title: "网络运维",
          details:
            "在网络、Active Directory、终端设备和门禁系统方面积累的一线排障经验，奠定了我如今排查系统问题的方法。",
          stack: ["Networking", "Active Directory", "Reliability"]
        }
      ]
    },
    education: {
      kicker: "教育",
      title: "在海外打下的计算机科学基础。",
      items: [
        {
          period: "2018 - 2022",
          title: "计算机科学学士",
          details: "天津大学 · 机器学习方向"
        },
        {
          period: "2017 - 2018",
          title: "汉语预科",
          details: "天津大学"
        },
        {
          period: "2016 - 2017",
          title: "基础年课程",
          details: "柬埔寨理工学院"
        }
      ]
    },
    awards: {
      kicker: "荣誉",
      title: "学业荣誉。",
      items: [
        "柬埔寨全国高中毕业考试 A 等 · 获洪森首相颁奖，2016",
        "中国政府奖学金 · 天津大学，2017",
        "优秀学生奖 · 天津大学汉语预科，2018"
      ]
    },
    footer: {
      kicker: "联系",
      title: "有值得解决的系统、AI 或基础设施问题？欢迎联系我。"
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
      printResume: "打印 / 保存 PDF",
      downloadResume: "下载简历（PDF）"
    }
  }
};
