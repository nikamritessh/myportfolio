export const projects = [
    {
        title: 'OutCallerAI',
        subtitle: 'AI Voice Calling Platform',
        category: 'Voice AI',
        year: '2025',
        listed: true,
        tags: ['Python', 'OpenAI', 'Gemini', 'FastAPI', 'TypeScript', 'React', 'Next.js'],
        image: '/projects/outcallerai.png',
        description:
            'Automate inbound and outbound calls with realistic AI voices — from conversation flows to the operator dashboard.',
        highlight:
            'Built call orchestration and LLM conversation flows with FastAPI and Next.js for a production voice AI product.',
        color: '#111111',
        github: 'https://github.com/nikamritessh',
        link: null,
        details: {
            mainDescription:
                'OutCallerAI is a production voice AI platform for inbound and outbound calling, built with FastAPI, Next.js, and LLM-powered conversation flows.',
            extendedDescription:
                'The product handles live call orchestration, voice synthesis, campaign analytics, and human handoff. Work spans API design, model integration, and the operator-facing dashboard.',
            pillars: [
                { label: 'Voice AI' },
                { label: 'Call analytics' },
                { label: 'Campaigns' },
                { label: 'Human handoff' },
            ],
            features: [
                {
                    title: 'Inbound & outbound automation',
                    desc: 'AI-handled calls for outreach and support without scaling headcount linearly.',
                    type: 'zap',
                },
                {
                    title: 'Live call dashboard',
                    desc: 'Operator views for call volume, outcomes, and recent activity.',
                    type: 'activity',
                },
                {
                    title: 'LLM conversation stack',
                    desc: 'Python/FastAPI backends with OpenAI and Gemini for reasoning and voice pipelines.',
                    type: 'brain',
                },
            ],
            techStack: {
                frontend: ['Next.js', 'React', 'TypeScript'],
                backend: ['Python', 'FastAPI', 'REST APIs'],
                ai: ['OpenAI', 'Google Gemini', 'Voice AI'],
            },
        },
    },
    {
        title: 'Omni',
        subtitle: 'AI-Powered Personal Workspace',
        category: 'AI Productivity',
        year: '2026',
        listed: true,
        tags: ['Next.js', 'TypeScript', 'Prisma', 'OpenAI', 'RAG'],
        image: '/projects/omni.png',
        description: 'Full-stack AI workspace for files, tasks, email, and multi-source search with live model streaming.',
        highlight:
            'SSE streaming, tool routing, and RAG over documents with OAuth-backed multi-source search.',
        color: '#111111',
        github: 'https://github.com/nikamritessh',
        link: null,
        details: {
            mainDescription: 'Omni is a full-stack AI personal workspace built with TypeScript, React/Next.js, Prisma, authentication, and API integrations for files, tasks, email, and AI workflows.',
            extendedDescription: 'The platform streams model output in real time, routes LLM tools, and runs RAG over documents. Multi-source search covers Google Drive, Gmail, and a local Library, with OAuth connections to Google, Dropbox, OneDrive, and Notion.',
            pillars: [
                { label: 'RAG pipelines' },
                { label: 'SSE streaming' },
                { label: 'OAuth integrations' },
                { label: 'Tool routing' },
            ],
            features: [
                {
                    title: 'AI workspace',
                    desc: 'Modular UI and backend services for files, tasks, email, and structured AI interactions.',
                    type: 'brain',
                },
                {
                    title: 'Live model streaming',
                    desc: 'SSE streaming, LLM tool routing, embeddings, and document retrieval workflows.',
                    type: 'zap',
                },
                {
                    title: 'Multi-source search',
                    desc: 'Ranked search across Google Drive, Gmail, and a local Library with secure file preview.',
                    type: 'activity',
                },
                {
                    title: 'External integrations',
                    desc: 'OAuth connections for Google, Dropbox, OneDrive, and Notion plus planner and voice tools.',
                    type: 'shield',
                },
            ],
            techStack: {
                frontend: ['Next.js 16', 'React 19', 'TypeScript'],
                backend: ['Prisma', 'Auth.js', 'OAuth'],
                ai: ['OpenAI GPT-4o', 'Google Gemini', 'RAG', 'SSE Streaming'],
            },
        },
    },
    {
        title: 'Widget',
        subtitle: 'AI Marketing & Customer Engagement Assistant',
        category: 'AI Automation',
        year: '2026',
        listed: true,
        tags: ['React', 'Next.js', 'TypeScript', 'OpenAI'],
        image: '/projects/widget.png',
        description: 'AI customer engagement platform that answers queries, runs API actions, and hands off to human agents.',
        highlight:
            'Omnichannel inbox with an Action Engine for CRM, scheduling, and human takeover under RBAC.',
        color: '#111111',
        github: 'https://github.com/nikamritessh',
        link: null,
        details: {
            mainDescription: 'Widget is an AI customer engagement assistant that answers business queries, executes API-driven actions, and escalates conversations to human agents with full history.',
            extendedDescription: 'Six communication channels sit in one interface. An Action Engine handles CRM sync, lead capture, scheduling, payments, and custom REST workflows behind RBAC, audit logs, and identity checks.',
            pillars: [
                { label: 'Omnichannel' },
                { label: 'Action Engine' },
                { label: 'RBAC' },
                { label: 'Human takeover' },
            ],
            features: [
                {
                    title: 'Unified inbox',
                    desc: 'Six communication channels in a single customer engagement interface.',
                    type: 'activity',
                },
                {
                    title: 'LLM actions',
                    desc: 'CRM sync, lead capture, appointments, payment links, order tracking, and custom REST workflows.',
                    type: 'zap',
                },
                {
                    title: 'Secure Action Engine',
                    desc: 'RBAC, audit logging, identity verification, and Human Takeover with complete conversation history.',
                    type: 'shield',
                },
            ],
            techStack: {
                frontend: ['React', 'Next.js'],
                backend: ['REST Integrations', 'RBAC', 'Audit Logging'],
                ai: ['LLM Orchestration', 'Workflow Automation'],
            },
        },
    },
    {
        title: 'Healix',
        subtitle: 'AI Health Companion',
        category: 'AI Healthcare',
        year: '2025',
        listed: false,
        tags: ['Next.js', 'FastAPI', 'OpenAI', 'WebSockets'],
        image: null,
        description: 'AI-powered health companion for anxiety management, symptom checking, and emergency guidance.',
        color: '#3b82f6',
        github: 'https://github.com/nikamritessh',
        link: null,
        details: {
            mainDescription: "Healix is an AI-powered healthcare and mental-health companion designed to assist users during moments of uncertainty, anxiety, and medical concern. The platform combines physical health guidance, mental health support, and emergency assistance into a single, unified system.",
            extendedDescription: "Unlike traditional health apps that focus on only one aspect, Healix provides real-time guidance, voice-based therapy, and emergency navigation, helping users understand what to do next when it matters most. The project focuses on early intervention, emotional support, and decision guidance, making healthcare assistance more accessible and less intimidating.",
            pillars: [
                { label: "Safety" },
                { label: "Privacy" },
                { label: "Clarity" },
                { label: "Emotional awareness" }
            ],
            features: [
                {
                    title: 'AI Therapy & Mental Health',
                    desc: 'Real-time CBT-based AI therapy conversations with crisis detection and escalation logic.',
                    type: 'brain'
                },
                {
                    title: 'Voice-Based Companion',
                    desc: 'Users can speak instead of typing during panic, receiving real-time spoken AI responses.',
                    type: 'activity'
                },
                {
                    title: 'AI Symptom Checker',
                    desc: 'Natural language symptom assessment with severity risk analysis and home-care suggestions.',
                    type: 'shield'
                },
                {
                    title: 'Emergency Navigator',
                    desc: 'Step-by-step guidance for medical emergencies, helping users act calmly during panic.',
                    type: 'clock'
                },
                {
                    title: 'Medication Management',
                    desc: 'Track medications, dosage, and timing with daily adherence monitoring.',
                    type: 'activity'
                },
                {
                    title: 'Mood & Emotional Tracking',
                    desc: 'Daily mood logging and emotional trend analysis to help identify patterns.',
                    type: 'heart'
                }
            ],
            techStack: {
                frontend: ['Next.js 14', 'React', 'Tailwind CSS', 'Framer Motion'],
                backend: ['FastAPI', 'PostgreSQL', 'SQLAlchemy'],
                ai: ['OpenAI GPT-4', 'Real-time WebSockets', 'Text-to-Speech']
            }
        }
    },
    {
        title: 'AUTONIQX',
        subtitle: 'AI-Powered Email Automation',
        category: 'AI & Automation',
        year: '2025',
        listed: false,
        tags: ['Next.js', 'FastAPI', 'PostgreSQL', 'Python'],
        image: null,
        description: 'AI-powered email automation platform that intelligently manages campaigns, personalizes outreach, and optimizes engagement with minimal human effort.',
        color: '#8b5cf6',
        github: 'https://github.com/nikamritessh',
        link: null,
        details: {
            mainDescription: "AUTONIQX is an enterprise-grade AI automation platform designed to simplify and optimize email marketing workflows. The platform uses intelligent automation and AI decision-making to manage campaigns, personalize emails, handle follow-ups, and continuously improve engagement results — all with minimal human intervention.",
            extendedDescription: "AUTONIQX helps businesses automate their entire email marketing lifecycle using AI. Instead of manually managing campaigns, contacts, and follow-ups, users can rely on the platform’s intelligent system to handle everything automatically. It is built for startups, agencies, and businesses that want smarter outreach without increasing operational effort. The platform solves critical problems like inefficient manual campaigns, poorly timed follow-ups, and the difficulty of personalization at scale by using AI logic that adapts and improves over time.",
            pillars: [
                { label: "Enterprise Scalable" },
                { label: "Zero-Touch Automation" },
                { label: "AI Decision Logic" }
            ],
            features: [
                {
                    title: 'AI Campaign Management',
                    desc: 'AI-driven campaign automation that handles segmentation, content, and execution based on adapter logic.',
                    type: 'brain'
                },
                {
                    title: 'Personalized Content Gen',
                    desc: 'Dynamically generates personalized email content at scale for maximum recipient engagement.',
                    type: 'zap'
                },
                {
                    title: 'No-Code Workflow Builder',
                    desc: 'Visual interface to design complex automation flows and AI decision points easily.',
                    type: 'activity'
                },
                {
                    title: 'Engagement Optimization',
                    desc: 'Smart scheduling and timing optimization to ensure follow-ups occur at the perfect moment.',
                    type: 'clock'
                },
                {
                    title: 'RAG Support Chatbot',
                    desc: 'Integrated AI chatbot for product assistance and automated customer inquiry handling.',
                    type: 'shield'
                }
            ],
            techStack: {
                frontend: ['Next.js', 'React', 'Tailwind CSS'],
                backend: ['FastAPI', 'Python', 'PostgreSQL', 'Docker'],
                ai: ['AI Decision Logic', 'RAG Architecture', 'SendGrid API']
            }
        }
    },
    {
        title: 'FORESENSE',
        subtitle: 'AI Resume Intelligence & Career Platform',
        category: 'AI Product / SaaS',
        year: '2025',
        listed: false,
        tags: ['Next.js 16', 'FastAPI', 'PostgreSQL', 'OpenAI'],
        image: null,
        description: 'AI-powered resume and job intelligence platform that analyzes resumes, matches them with real jobs, and tracks applications.',
        color: '#10b981',
        github: 'https://github.com/nikamritessh',
        link: null,
        details: {
            mainDescription: "FORESENSE is a full-stack, enterprise-grade AI Resume Intelligence platform designed to help job seekers improve their resumes, match with real job opportunities, and track their job applications intelligently.",
            extendedDescription: "Unlike basic ATS score checkers, FORESENSE provides a complete end-to-end career workflow — from resume analysis and AI-driven improvements to real job matching, application tracking, and career guidance — all in one platform. The platform integrates modern AI models with real-world hiring workflows to ensure resumes are optimized for Applicant Tracking Systems (ATS) while also aligning with actual job market requirements. It is built with a strong focus on real usability, clean enterprise UI, and scalable architecture, making it suitable for individual job seekers, HR teams, and training academies.",
            pillars: [
                { label: "ATS Optimization" },
                { label: "Real Job Matching" },
                { label: "Explainable AI" },
                { label: "Application Tracking" }
            ],
            features: [
                {
                    title: 'AI Resume ATS Analysis',
                    desc: 'Analyzes resumes against ATS standards, highlights weaknesses, missing keywords, and formatting issues.',
                    type: 'shield'
                },
                {
                    title: 'AI Resume Editor',
                    desc: 'Improves resume content using AI while preserving professional tone and generates clean templates.',
                    type: 'brain'
                },
                {
                    title: 'Real Job Matching Engine',
                    desc: 'Fetches real job postings from external platforms and matches them with the resume using AI fitting.',
                    type: 'zap'
                },
                {
                    title: 'Smart Apply & Tracking',
                    desc: 'Redirects users to real job platforms and tracks application status (Applied, Interviewing, etc.)',
                    type: 'activity'
                },
                {
                    title: 'Career & Interview Intelligence',
                    desc: 'Generates job-ready scores, skill gap analysis, roadmaps, and AI-based interview feedback.',
                    type: 'check-circle'
                },
                {
                    title: 'B2B Dashboards',
                    desc: 'HR and Academy dashboards for bulk resume evaluation, candidate ranking, and student tracking.',
                    type: 'shield'
                }
            ],
            techStack: {
                frontend: ['Next.js 16 (App Router)', 'JavaScript/JSX', 'TailwindCSS', 'Server Components'],
                backend: ['FastAPI (Python)', 'SQLAlchemy', 'Alembic', 'OpenAI APIs'],
                ai: ['PostgreSQL', 'Prisma ORM', 'Shared DB Architecture']
            }
        }
    },
    {
        title: 'IoT-Based Data Logging System Using Cloud',
        subtitle: 'Real-time Data Sync System',
        category: 'IoT & Cloud',
        year: '2025',
        listed: true,
        tags: ['Next.js', 'Tailwind CSS', 'MQTT', 'Supabase', 'IoT Sensors'],
        image: '/projects/iot.png',
        description: 'Real-time IoT data logging that bridges sensors to cloud storage with a live monitoring dashboard.',
        highlight:
            'MQTT ingestion into Supabase with a Next.js dashboard for live sensor monitoring.',
        color: '#38bdf8',
        github: 'https://github.com/nikamritessh',
        link: 'https://www.ijariit.com/manuscript/iot-based-data-logging-system-using-cloud/',
        linkLabel: 'Read research paper',
        details: {
            mainDescription: "Designed a real-time IoT data logging system to collect and store sensor readings on the cloud. The system bridge physical hardware with cloud infrastructure for seamless monitoring.",
            extendedDescription: "Ensured scalability and reliability for continuous sensor data ingestion. The architecture focuses on low-latency data transmission and robust storage for industrial or personal use cases.",
            pillars: [
                { label: "Scalability" },
                { label: "Reliability" },
                { label: "Secure Auth" }
            ],
            features: [
                {
                    title: 'Real-time Data Logging',
                    desc: 'Systematic collection and storage of sensor readings on the cloud for historical and live analysis.',
                    type: 'activity'
                },
                {
                    title: 'Wi-Fi / MQTT Comms',
                    desc: 'Implemented high-speed, low-latency sensor data transmission using MQTT protocol.',
                    type: 'zap'
                },
                {
                    title: 'Next.js Dashboard',
                    desc: 'Built a modern frontend dashboard using Next.js and Tailwind CSS for live monitoring.',
                    type: 'eye'
                },
                {
                    title: 'Supabase Integration',
                    desc: 'Integrated Supabase Cloud for secure data storage, authentication, and real-time updates.',
                    type: 'shield'
                }
            ],
            techStack: {
                frontend: ['Next.js', 'Tailwind CSS', 'Lucide React'],
                backend: ['Supabase', 'MQTT Broker'],
                ai: ['IoT Sensors', 'Wi-Fi Modules', 'Cloud Storage']
            }
        }
    },
    {
        title: 'Autonomous Drone Navigation (DQN)',
        subtitle: 'AI-Based Drone Control',
        category: 'AI & Robotics',
        year: '2025',
        listed: false,
        tags: ['Python', 'TensorFlow', 'DQN', 'FastAPI', 'Flutter', 'Render'],
        image: null,
        description: 'Built an AI-driven autonomous drone navigation system using Deep Q-Learning.',
        color: '#8b5cf6',
        github: 'https://github.com/nikamritessh',
        link: null,
        details: {
            mainDescription: "Built an AI-driven autonomous drone navigation system using Deep Q-Learning (DQN) for real-time decision making.",
            extendedDescription: "Deployed backend services on Render and packaged the system as an Android APK, featuring a Flutter app for real-time control and visualization.",
            pillars: [
                { label: "DQN Training" },
                { label: "Model Inference" },
                { label: "Control System" }
            ],
            features: [
                {
                    title: 'Self-Learning Navigation',
                    desc: 'Trained a DQN model to make real-time navigation decisions based on sensor inputs.',
                    type: 'brain'
                },
                {
                    title: 'FastAPI Backend',
                    desc: 'Developed a FastAPI backend for high-performance model inference and API communication.',
                    type: 'zap'
                },
                {
                    title: 'Flutter Visualizer',
                    desc: 'Integrated a Flutter mobile app for real-time control and visualization of drone state.',
                    type: 'activity'
                }
            ],
            techStack: {
                frontend: ['Flutter (Dart)', 'Mobile App APK'],
                backend: ['FastAPI', 'Python', 'Render Deployment'],
                ai: ['TensorFlow', 'Deep Q-Learning', 'Real-time decision making']
            }
        }
    },
    {
        title: 'Spam Email Detection (NLP + Flutter)',
        subtitle: 'Intelligent Spam Classifier',
        category: 'Machine Learning',
        year: '2025',
        listed: false,
        tags: ['Python', 'NLP', 'Naive Bayes', 'TF-IDF', 'FastAPI', 'Flutter'],
        image: null,
        description: 'Implemented an NLP-based spam email classification system with real-time detection.',
        color: '#ec4899',
        github: 'https://github.com/nikamritessh',
        link: null,
        details: {
            mainDescription: "Implemented an NLP-based spam email classification system using advanced text processing algorithms.",
            extendedDescription: "Achieved accurate and fast classification suitable for real-time usage, integrated into a user-friendly Flutter mobile application.",
            pillars: [
                { label: "TF-IDF Extraction" },
                { label: "Naive Bayes" },
                { label: "Real-time Usage" }
            ],
            features: [
                {
                    title: 'Classification Model',
                    desc: 'Used TF-IDF feature extraction and Naive Bayes for efficient and accurate text classification.',
                    type: 'brain'
                },
                {
                    title: 'Inference Engine',
                    desc: 'Built a FastAPI backend for prediction and served the model for real-time requests.',
                    type: 'zap'
                },
                {
                    title: 'Mobile Interface',
                    desc: 'Developed a Flutter mobile application for user-friendly spam detection interaction.',
                    type: 'activity'
                }
            ],
            techStack: {
                frontend: ['Flutter'],
                backend: ['FastAPI', 'Python'],
                ai: ['NLP', 'Naive Bayes Classifier', 'TF-IDF Vectorizer']
            }
        }
    },
    {
        title: 'Government Website Vulnerability Assessment',
        subtitle: 'Security Audit & Assessment',
        category: 'Cybersecurity',
        year: '2024',
        listed: false,
        tags: ['Web Security', 'Vulnerability Assessment', 'CWE', 'OWASP'],
        image: null,
        description: 'Conducted a security assessment of government websites focusing on authentication mechanisms.',
        color: '#10b981',
        github: 'https://github.com/nikamritessh',
        link: null,
        details: {
            mainDescription: "Conducted a security assessment of government websites focusing on authentication mechanisms and discovering critical flaws.",
            extendedDescription: "Prepared detailed vulnerability reports with clear mitigation strategies and provided actionable recommendations aligned with secure coding standards.",
            pillars: [
                { label: "CWE-287 Focus" },
                { label: "Attack Vector Analysis" },
                { label: "OWASP Alignment" }
            ],
            features: [
                {
                    title: 'CWE-287 Discovery',
                    desc: 'Identified multiple CWE-287: Improper Authentication vulnerabilities across systems.',
                    type: 'shield'
                },
                {
                    title: 'Vulnerability Analysis',
                    desc: 'Analyzed potential attack vectors and real-world exploitation risks for discovered flaws.',
                    type: 'activity'
                },
                {
                    title: 'Mitigation Reports',
                    desc: 'Prepared detailed vulnerability reports with clear mitigation strategies and recommendations.',
                    type: 'zap'
                }
            ],
            techStack: {
                frontend: ['Vulnerability Scanners', 'Manual Pentesting'],
                backend: ['Security Audit Tools'],
                ai: ['Secure Coding Standards', 'CWE Mapping', 'Risk Assessment']
            }
        }
    },
    {
        title: 'Restaurant Website Development',
        subtitle: 'Responsive Restaurant Platform',
        category: 'Web Development',
        year: '2023',
        listed: false,
        tags: ['HTML', 'CSS', 'JavaScript'],
        image: null,
        description: 'Developed a fully responsive restaurant website with a strong focus on UI/UX.',
        color: '#facc15',
        github: 'https://github.com/nikamritessh',
        link: null,
        details: {
            mainDescription: "Developed a fully responsive restaurant website with a strong focus on UI/UX, ensuring a premium digital presence for the brand.",
            extendedDescription: "Optimized layout, typography, and animations for a professional brand presence. The project ensures fast loading performance and cross-browser compatibility.",
            pillars: [
                { label: "Responsive" },
                { label: "UI/UX Focus" },
                { label: "Performance" }
            ],
            features: [
                {
                    title: 'Mobile-First Design',
                    desc: 'Implemented mobile-first design to ensure smooth browsing across all devices.',
                    type: 'zap'
                },
                {
                    title: 'Interactive Sections',
                    desc: 'Created interactive sections for menu browsing, restaurant info, and contact details.',
                    type: 'activity'
                },
                {
                    title: 'Brand Presence',
                    desc: 'Optimized layout, typography, and animations for a professional brand presence.',
                    type: 'heart'
                }
            ],
            techStack: {
                frontend: ['HTML5', 'CSS3', 'JavaScript'],
                backend: ['Static Hosting'],
                ai: ['UI/UX Principles', 'Cross-browser compatibility', 'Fast Loading']
            }
        }
    },
    {
        title: 'Banking System (Java + JavaFX)',
        subtitle: 'Core Banking Application',
        category: 'Desktop Software',
        year: '2023',
        listed: false,
        tags: ['Java', 'JavaFX', 'Swing'],
        image: null,
        description: 'Developed core banking system functionalities such as account creation, transactions, and balance management.',
        color: '#ef4444',
        github: 'https://github.com/nikamritessh',
        link: null,
        details: {
            mainDescription: "Developed core banking system functionalities such as account creation, transactions, and balance management using Java.",
            extendedDescription: "Implemented business logic using object-oriented Java principles. Designed the system to be modular and easily extensible for future financial features.",
            pillars: [
                { label: "Secure Operations" },
                { label: "Modular Design" },
                { label: "JavaFX GUI" }
            ],
            features: [
                {
                    title: 'Core Functionalities',
                    desc: 'Account creation, transactions, and balance management with robust state tracking.',
                    type: 'activity'
                },
                {
                    title: 'Interactive GUI',
                    desc: 'Built an interactive and user-friendly GUI using JavaFX / Swing for better engagement.',
                    type: 'zap'
                },
                {
                    title: 'Input Validation',
                    desc: 'Ensured proper input validation and error handling for secure financial operations.',
                    type: 'shield'
                }
            ],
            techStack: {
                frontend: ['JavaFX', 'Swing', 'Custom Styles'],
                backend: ['Java SE', 'OOP Logic'],
                ai: ['Error Handling', 'Secure Input Validation', 'Modular Architecture']
            }
        }
    },
];

export const experiences = [
    {
        company: 'Elvaro Technologies',
        role: 'Founder',
        period: 'Nov 2026 — Present',
        startDate: '2026-11-01',
        endDate: null,
        location: 'Mumbai, India',
        engagement: 'Founder',
        type: 'sparkles',
        description: 'Building practical software products, AI solutions, automation, and focused client systems for real businesses.',
        details: [
            'Building and shaping Elvaro Technologies products and client partnerships.',
            'Working across software products, web development, AI solutions, automation, and UI/UX.',
        ],
        tags: ['Founder', 'Software Products', 'AI', 'Automation'],
        logo: '/brand/elvaro-logo.avif',
        url: 'https://elvarotechnologies.com',
    },
    {
        company: 'Singularity Technologies',
        role: 'Software Engineer (Full-time)',
        period: 'June 2025 — Present',
        startDate: '2025-06-01',
        endDate: null,
        location: 'Full-stack',
        engagement: 'Full-time',
        type: 'zap',
        description: 'Full-stack engineering on OutCallerAI after transitioning from internship.',
        details: [
            'Shipping full-stack features for OutCallerAI across FastAPI services and the Next.js operator UI.',
            'Integrating LLM and voice pipelines into production call workflows.',
            'Improving API contracts, dashboards, and day-to-day product UX with the team.',
        ],
        tags: ['Full-stack', 'OutCallerAI', 'Voice AI', 'Next.js'],
    },
    {
        company: 'Omiyo (UK)',
        role: 'Software Developer (Contract)',
        period: 'Dec 2025 — Jun 2026',
        startDate: '2025-12-01',
        endDate: '2026-06-25',
        location: 'Remote',
        engagement: 'Contract · concurrent with full-time',
        type: 'globe',
        description: 'Contract development on AsiansVibe, a community platform for Asians abroad and local businesses.',
        details: [
            'Built product features for AsiansVibe, a social community platform for diaspora users and businesses.',
            'Worked remotely with a UK-based team on web product delivery.',
        ],
        tags: ['Next.js', 'Community', 'Contract'],
    },
    {
        company: 'Freelance',
        role: 'Freelance Software Developer',
        period: '2025 — Present',
        startDate: '2025-01-01',
        endDate: null,
        location: 'Remote',
        engagement: 'Independent · concurrent with employment',
        type: 'award',
        description: 'Selected freelance engagements building web and AI-powered products for clients.',
        details: [
            'Delivered full-stack web applications for clients across different industries.',
            'Advised on architecture and shipped projects from concept through deployment.',
        ],
        tags: ['Consulting', 'Full-stack', 'Remote'],
        highlight: true,
    },
    {
        company: 'Singularity Technologies',
        role: 'Software Developer (Intern)',
        period: 'Aug 2024 — Jan 2025',
        startDate: '2024-08-01',
        endDate: '2025-01-31',
        location: 'Frontend',
        engagement: 'Internship',
        type: 'terminal',
        description: 'Frontend and security work across internal products and client projects.',
        details: [
            'Built and improved frontend components for OutRiskAI.',
            'Supported the Hiranandani VAPT project with testing and security reporting.',
            'Led frontend design and implementation for the company website.',
        ],
        tags: ['Frontend', 'VAPT', 'Security'],
    },
];

export const techCategories = [
    {
        id: 'frontend',
        label: 'Frontend',
        items: [
            { name: 'React', icon: 'react', years: '3', level: 'Expert' },
            { name: 'Next.js', icon: 'nextjs', years: '3', level: 'Expert' },
            { name: 'JavaScript', icon: 'javascript', years: '4', level: 'Expert' },
            { name: 'TypeScript', icon: 'typescript', years: '2', level: 'Advanced' },
            { name: 'Tailwind CSS', icon: 'tailwindcss', years: '3', level: 'Expert' },
            { name: 'Framer Motion', icon: 'framermotion', years: '2', level: 'Advanced' },
            { name: 'HTML5', icon: 'html5', years: '4', level: 'Expert' },
            { name: 'CSS3', icon: 'css3', years: '4', level: 'Expert' },
        ],
    },
    {
        id: 'backend',
        label: 'Backend',
        items: [
            { name: 'FastAPI', icon: 'fastapi', years: '3', level: 'Expert' },
            { name: 'Python', icon: 'python', years: '4', level: 'Expert' },
            { name: 'Node.js', icon: 'nodejs', years: '2', level: 'Advanced' },
            { name: 'PHP', icon: 'php', years: '2', level: 'Intermediate' },
            { name: 'Java', icon: 'java', years: '3', level: 'Advanced' },
            { name: 'REST APIs', icon: 'fastapi', years: '3', level: 'Expert' },
        ],
    },
    {
        id: 'ai',
        label: 'AI & LLMs',
        items: [
            { name: 'OpenAI GPT-4', icon: 'openai', years: '2', level: 'Expert' },
            { name: 'LangChain', icon: 'langchain', years: '2', level: 'Advanced' },
            { name: 'RAG Architecture', icon: 'openai', years: '2', level: 'Advanced' },
            { name: 'TensorFlow', icon: 'tensorflow', years: '2', level: 'Advanced' },
            { name: 'NLP', icon: 'python', years: '2', level: 'Advanced' },
            { name: 'Voice AI / TTS', icon: 'openai', years: '1', level: 'Advanced' },
            { name: 'MCP Server', icon: 'mcp', years: '1', level: 'Advanced' },
        ],
    },
    {
        id: 'database',
        label: 'Database',
        items: [
            { name: 'PostgreSQL', icon: 'postgresql', years: '3', level: 'Expert' },
            { name: 'MySQL', icon: 'mysql', years: '3', level: 'Advanced' },
            { name: 'Supabase', icon: 'supabase', years: '2', level: 'Advanced' },
            { name: 'SQLAlchemy', icon: 'sqlalchemy', years: '2', level: 'Advanced' },
            { name: 'Prisma', icon: 'prisma', years: '2', level: 'Advanced' },
        ],
    },
    {
        id: 'cloud',
        label: 'Cloud & DevOps',
        items: [
            { name: 'Docker', icon: 'docker', years: '2', level: 'Advanced' },
            { name: 'Vercel', icon: 'vercel', years: '3', level: 'Expert' },
            { name: 'Render', icon: 'render', years: '2', level: 'Advanced' },
            { name: 'Git', icon: 'git', years: '4', level: 'Expert' },
            { name: 'GitHub', icon: 'github', years: '4', level: 'Expert' },
            { name: 'MQTT', icon: 'mqtt', years: '1', level: 'Intermediate' },
        ],
    },
    {
        id: 'tools',
        label: 'Tools',
        items: [
            { name: 'VS Code', icon: 'vscode', years: '4', level: 'Expert' },
            { name: 'Cursor', icon: 'cursor', years: '1', level: 'Advanced' },
            { name: 'Figma', icon: 'figma', years: '2', level: 'Advanced' },
            { name: 'Flutter', icon: 'flutter', years: '2', level: 'Advanced' },
            { name: 'Postman', icon: 'postman', years: '3', level: 'Advanced' },
        ],
    },
];

export const caseStudies = [
    {
        id: '01',
        year: '2024',
        title: 'IoT-Based Data Logging System Using Cloud',
        category: 'IoT & Cloud Computing',
        problem: 'Industrial sectors lacked a reliable 24/7 real-time monitoring system for operational variables, relying on error-prone manual logging.',
        solution: 'Developed an automated IoT framework with a centralized cloud database, featuring real-time data transmission and a multi-user visual dashboard.',
        metrics: [
            { label: 'Focus', value: 'Real-time' },
            { label: 'Stack', value: 'MQTT + Cloud' },
            { label: 'Output', value: 'Published' },
        ],
        image: '/case-studies/iot-logging.png',
        color: '#171717',
        url: 'https://www.ijariit.com/manuscript/iot-based-data-logging-system-using-cloud/',
    },
    {
        id: '02',
        year: '2024',
        title: 'CWE-287 Vulnerability Disclosure',
        category: 'Cyber Security',
        problem: 'Identified Improper Authentication (CWE-287) issues in government-facing systems that could enable unauthorized access.',
        solution: 'Reported findings through official channels (NCIIPC/CERT-In) with reproduction detail and mitigation guidance.',
        metrics: [
            { label: 'Class', value: 'CWE-287' },
            { label: 'Channel', value: 'Official' },
            { label: 'Status', value: 'Disclosed' },
        ],
        image: '/case-studies/security-ack.png',
        color: '#171717',
    },
];
