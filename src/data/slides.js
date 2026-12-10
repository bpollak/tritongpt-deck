import { gatewayUsageDashboard } from './gatewayUsage.js';
import { harnessReleaseCatalog, harnessReleaseHighlights } from './harnessReleaseCatalog.js';

export const slides = [
  {
    "id": 1049,
    "slug": "cabinet-title",
    "type": "title",
    "content": [],
    "title": "TritonAI Operating Review",
    "subtitle": "How campus AI gets built, proven, and put to work",
    "layout": "title-hero",
    "audiences": [
      "cabinet"
    ],
    "arc": [
      {
        "label": "Skunkworks",
        "note": "Build it, prove it works"
      },
      {
        "label": "Pilots",
        "note": "Real users, measured"
      },
      {
        "label": "Scale",
        "note": "Campus-wide and governed"
      }
    ],
    "durationSeconds": 30,
    "speakerNotes": "Thirty seconds. Welcome the room and name the arc: campus AI gets built in skunkworks, proven in pilots, and then put to work at scale. The deck follows that order."
  },
  {
    "id": 0.5,
    "slug": "ai-operating-review-title",
    "mobileSnapshot": "/media/cabinet/snap/ai-operating-review-title.jpg",
    "mobileSnapshotMedia": "(max-height: 500px)",
    "type": "title",
    "content": [],
    "title": "TritonAI Operating Review",
    "subtitle": "How campus AI gets built, proven, and put to work",
    "layout": "title-hero",
    "audiences": [
      "PK"
    ],
    "arc": [
      {
        "label": "Skunkworks",
        "note": "Build it, prove it works"
      },
      {
        "label": "Pilots",
        "note": "Real users, measured"
      },
      {
        "label": "Scale",
        "note": "Campus-wide and governed"
      }
    ],
    "durationSeconds": 30
  },
  {
    "id": 1,
    "slug": "the-ai-enabled-university",
    "type": "title",
    "content": [],
    "title": "The AI-Enabled University",
    "subtitle": "Operationalizing TritonAI for Service & Support at Scale",
    "presenterName": "Brett Pollak",
    "presenterTitle": "Executive Director, IT Services",
    "layout": "title-hero",
    "audiences": [
      "all",
      "public",
      "internal",
      "technical",
      "executive",
      "cabinet"
    ]
  },
  {
    "id": 1.1,
    "slug": "where-will-ai-place-us-in-2031",
    "type": "content",
    "layout": "feature-grid",
    "title": "2031: Which AI Future Are We In?",
    "subtitle": "Pick the camp closest to your view of where society is heading.",
    "backgroundColor": "#F5F0E6",
    "content": [
      {
        "heading": "Camp 1: Transformational Break",
        "text": "AI massively subsumes white-collar work, accelerates drug discovery, extends healthspan, cures diseases, and forces society to rethink what human contribution means.",
        "icon": "Rocket"
      },
      {
        "heading": "Camp 2: Accelerated Infusion",
        "text": "AI steadily amplifies people and organizations, but adoption follows a recognizable technology curve. The internet and existing computing base make it faster; research labs like OpenAI and Anthropic are still over-promising.",
        "icon": "Zap"
      },
      {
        "heading": "Camp 3: Slow Diffusion",
        "text": "AI joins computers, mobile, and the internet as another important technology, but meaningful societal change takes longer than five years and may arrive unevenly.",
        "icon": "RefreshCw"
      }
    ],
    "audiences": [
      "executive"
    ]
  },
  {
    "id": 1.3,
    "slug": "the-ai-enabled-university-duo",
    "type": "title",
    "content": [],
    "title": "The AI-Enabled University",
    "subtitle": "Operationalizing TritonAI for Service & Support at Scale",
    "presenters": [
      {
        "name": "Courtney Giordano",
        "title": "Associate Chancellor",
        "image": "/media/giordano.jpg"
      },
      {
        "name": "Brett Pollak",
        "title": "Executive Director, IT Services",
        "image": "/media/headshot.jpg",
        "imageScale": 1.6,
        "imagePosition": "center 15%"
      }
    ],
    "layout": "title-hero",
    "hidden": true,
    "audiences": [
      "all",
      "internal",
      "technical",
      "ASU-GSV"
    ]
  },
  {
    "id": 1.4,
    "slug": "the-ai-enabled-university-cabinet",
    "type": "title",
    "content": [],
    "title": "The AI-Enabled University",
    "subtitle": "Operationalizing TritonAI for Service & Support at Scale",
    "presenters": [
      {
        "name": "Brett Pollak",
        "title": "Executive Director, IT Services",
        "image": "/media/headshot.jpg",
        "imageScale": 1.6,
        "imagePosition": "center 15%"
      },
      {
        "name": "Allorah Pradenas",
        "title": "Asst. Vice Chancellor & Chief of Staff",
        "image": "/media/pradenas.jpg"
      }
    ],
    "layout": "title-hero",
    "hidden": true,
    "audiences": [
      "all"
    ]
  },
  {
    "id": 1.5,
    "slug": "the-ai-enabled-university-generic",
    "type": "title",
    "content": [],
    "title": "The AI-Enabled University",
    "subtitle": "Operationalizing TritonAI for Service & Support at Scale",
    "presenterRows": [
      [
        {
          "name": "Allorah Pradenas",
          "titleLines": [
            "AVC &",
            "Chief of Staff to VCFA"
          ]
        },
        {
          "name": "Brett Pollak",
          "titleLines": [
            "Executive Director",
            "IT Services"
          ]
        }
      ],
      [
        {
          "name": "Emily Cowley",
          "titleLines": [
            "Director AI Engagement",
            "Operational Strategic Initiatives"
          ]
        },
        {
          "name": "Zachary Johnson",
          "titleLines": [
            "Director AI Strategy",
            "Operational Strategic Initiatives"
          ]
        }
      ]
    ],
    "layout": "title-hero",
    "hidden": true,
    "audiences": [
      "all",
      "public",
      "internal",
      "technical"
    ]
  },
  {
    "id": 1.6,
    "slug": "ai-strategy-and-engagement",
    "type": "content",
    "layout": "venn-roles",
    "title": "UC San Diego AI Strategy and Engagement",
    "leftLabel": "The Strategy Director",
    "leftName": "Zachary Johnson",
    "leftFocus": "Org Readiness, Strategic Alignment, and Decision Partner",
    "leftItems": [
      "Decision Frameworks for Senior Leaders",
      "Adoption at Scale",
      "Institutional Readiness & Measurement",
      "UC System-wide Policy Alignment"
    ],
    "rightLabel": "The Engagement Director",
    "rightName": "Emily Cowley",
    "rightFocus": "Cultural, Behavioral, and Pedagogical",
    "rightItems": [
      "Faculty Relations & Academic Senate Diplomacy",
      "Behavioral Change & User Resistance Management",
      "Training Strategy & Delivery at Scale",
      "Business Impact & Time-Saved Metrics"
    ],
    "sharedItems": [
      "AI Policy & Governance Alignment",
      "Workflow Integration",
      "Tool Selection & Adoption"
    ],
    "hidden": true,
    "audiences": [
      "all",
      "public",
      "internal",
      "technical"
    ]
  },
  {
    "id": 2,
    "slug": "uc-san-diego",
    "type": "content",
    "layout": "campus-metrics",
    "title": "UC San Diego",
    "dark": true,
    "campusImage": "/media/campus-geisel.jpg",
    "metrics": [
      {
        "value": "$1.7B",
        "label": "Research Funding",
        "icon": "DollarSign",
        "tier": "hero"
      },
      {
        "value": "#1",
        "label": "Public College for Research",
        "icon": "Star",
        "tier": "hero"
      },
      {
        "value": "#6",
        "label": "Public University",
        "icon": "Award",
        "tier": "hero"
      },
      {
        "value": "#5",
        "label": "Scientific Output, U.S. Public (Nature Index)",
        "icon": "FlaskConical",
        "category": "research"
      },
      {
        "value": "16",
        "label": "Nobel Laureate Faculty",
        "icon": "Star",
        "category": "research"
      },
      {
        "value": "#2",
        "label": "Most Applied-To University in U.S.",
        "icon": "TrendingUp",
        "category": "research"
      },
      {
        "value": "100+",
        "label": "Research Centers",
        "icon": "Building2",
        "category": "research"
      },
      {
        "value": "~45,000",
        "label": "Students",
        "icon": "GraduationCap",
        "category": "people"
      },
      {
        "value": "41,700+",
        "label": "Employees",
        "icon": "Users",
        "category": "people"
      },
      {
        "value": "3,685",
        "label": "Faculty",
        "icon": "BookOpen",
        "category": "people"
      },
      {
        "value": "28.4%",
        "label": "Admit Rate (Fall 2025)",
        "icon": "GraduationCap",
        "category": "people"
      }
    ],
    "claimNote": "Source: UC San Diego Campus Profile and institutional rankings; dates vary by metric (FY 2025 / Fall 2024–25) · reviewed Jul 2026",
    "audiences": [
      "all",
      "public",
      "internal",
      "technical",
      "ASU-GSV",
      "executive"
    ]
  },
  {
    "id": 2.05,
    "slug": "triton-ai-website",
    "type": "content",
    "layout": "solution-showcase",
    "title": "TritonAI Website",
    "subtitle": "Centralized training, resources, and access for the campus AI community",
    "backgroundColor": "#F5F0E6",
    "imageSrc": "/media/tritonaiwebsite.png",
    "content": [
      {
        "heading": "Self-Paced Learning",
        "text": "UC Learning courses covering AI Foundations (concepts, UC policies, higher ed applications) and hands-on TritonGPT training for applying AI tools to real workflows."
      },
      {
        "heading": "Guides, Webinars & Developer APIs",
        "text": "Prompt engineering best practices, AI webinars, TritonGPT guides, and developer API documentation — all in one place alongside UC-wide resources."
      },
      {
        "heading": "Everyday AI Video Series",
        "text": "Short videos demonstrating practical applications of generative AI tools using the TritonGPT platform — showing staff how to apply AI to tasks they already do."
      }
    ],
    "audiences": [
      "all",
      "public",
      "internal",
      "executive"
    ]
  },
  {
    "id": 2.1,
    "slug": "the-workforce-our-graduates-enter",
    "type": "content",
    "layout": "impact-stats",
    "title": "The Workforce Our Graduates Enter",
    "subtitle": "The rules have changed — and higher ed must respond",
    "impactStats": [
      {
        "value": "25%",
        "numericValue": 25,
        "label": "US Tasks Automatable",
        "detail": "Goldman Sachs, 2025",
        "color": "#00629B"
      },
      {
        "value": "1,600",
        "numericValue": 65,
        "label": "AI-First Layoffs",
        "detail": "Atlassian — single announcement",
        "color": "#FC8900"
      },
      {
        "value": "54%",
        "numericValue": 54,
        "label": "Preferred AI Writing",
        "detail": "NYT quiz — 86K readers",
        "color": "#00C6D7"
      }
    ],
    "bottomMessage": "This is the world our 45,087 students graduate into.",
    "hidden": true,
    "audiences": [
      "all"
    ]
  },
  {
    "id": 2.2,
    "slug": "the-real-disruption-tasks-not-jobs",
    "type": "content",
    "layout": "bold-manifesto",
    "headline": "AI doesn't replace jobs.\nIt transforms tasks.",
    "headlineAccent": "tasks",
    "evidence": [
      {
        "claim": "Exposure ≠ displacement",
        "detail": "Chicago Booth: 'Exposure can literally mean the opposite — jobs may increase hiring and attract higher wages.'",
        "color": "#00629B",
        "barWidth": 75
      },
      {
        "claim": "Benchmarks ≠ reality",
        "detail": "Carnegie Mellon + Stanford: AI benchmarks are coding-centric. Most jobs aren't coding. The true trajectory is less clear than we think.",
        "color": "#FC8900",
        "barWidth": 60
      },
      {
        "claim": "Wage pressure is the real threat",
        "detail": "Displaced workers flood remaining roles, compressing wages. College graduate underemployment is already rising.",
        "color": "#E85D75",
        "barWidth": 85
      },
      {
        "claim": "60% of 'AI layoffs' are AI-washing",
        "detail": "Hiring managers admit they emphasize AI's role because it's viewed more favorably by stakeholders than financial constraints.",
        "color": "#FFCD00",
        "barWidth": 60
      }
    ],
    "hidden": true,
    "audiences": [
      "all"
    ]
  },
  {
    "id": 2.3,
    "slug": "ai-workforce-landscape",
    "type": "content",
    "layout": "data-dashboard",
    "title": "The AI Workforce Landscape",
    "subtitle": "What the data actually says — separating signal from noise",
    "backgroundColor": "#F5F0E6",
    "dashboardSections": [
      {
        "type": "gauge-row",
        "items": [
          {
            "value": "25%",
            "numericValue": 25,
            "label": "US Tasks Automatable",
            "source": "Goldman Sachs, 2025 · McKinsey: 57%",
            "color": "#00629B"
          },
          {
            "value": "9%",
            "numericValue": 9,
            "label": "Roles Fully Replaced by AI",
            "source": "Resume.org — 1,000 hiring mgrs, 2026",
            "color": "#6E963B"
          },
          {
            "value": "60%",
            "numericValue": 60,
            "label": "AI-Washing Layoffs",
            "source": "Resume.org / Bloomberg, 2026",
            "color": "#E85D75"
          }
        ]
      },
      {
        "type": "horizontal-bars",
        "sectionTitle": "AI Coverage: Benchmarks vs. Reality",
        "items": [
          {
            "label": "Theoretical AI task coverage",
            "value": 78,
            "color": "#00629B",
            "annotation": "Benchmarks predict"
          },
          {
            "label": "Observed real-world usage",
            "value": 32,
            "color": "#FC8900",
            "annotation": "Anthropic · Stanford HAI 2025"
          }
        ],
        "caption": "AI benchmarks cover coding & math — just 7.6% of jobs — Carnegie Mellon + Stanford"
      },
      {
        "type": "stat-callouts",
        "items": [
          {
            "icon": "TrendingDown",
            "stat": "Wage Compression",
            "detail": "College graduate underemployment hit 42.5% in late 2025. Displaced workers flood remaining roles, compressing wages.",
            "color": "#E85D75"
          },
          {
            "icon": "TrendingUp",
            "stat": "AI Firms Create More Jobs",
            "detail": "ECB study of 5,000 eurozone firms: AI-adopting companies 4% more likely to hire. Only 15% cite labor cost reduction as motivation.",
            "source": "European Central Bank, March 2026",
            "color": "#6E963B"
          }
        ]
      }
    ],
    "hidden": true,
    "audiences": [
      "all"
    ]
  },
  {
    "id": 2.4,
    "slug": "higher-ed-reskilling-gap",
    "type": "content",
    "layout": "data-dashboard",
    "title": "The Higher Ed Reskilling Gap",
    "subtitle": "The workforce pipeline was already straining — AI is accelerating the crisis",
    "backgroundColor": "#F5F0E6",
    "dashboardSections": [
      {
        "type": "donut-row",
        "items": [
          {
            "value": 54,
            "label": "Preferred AI Writing",
            "source": "NYT quiz — 86K readers",
            "color": "#00629B",
            "innerLabel": "54%"
          },
          {
            "value": 66,
            "label": "Non-Coders > Engineers",
            "source": "Long-term AI impact survey",
            "color": "#FC8900",
            "innerLabel": "2/3"
          },
          {
            "value": 87,
            "label": "Orgs Have AI Access",
            "source": "Enterprise AI adoption",
            "color": "#00C6D7",
            "innerLabel": "87%"
          }
        ]
      },
      {
        "type": "horizontal-bars",
        "sectionTitle": "The Readiness Gap",
        "items": [
          {
            "label": "Orgs already deploying AI tools",
            "value": 87,
            "color": "#00629B"
          },
          {
            "label": "Graduates estimated AI-workforce ready",
            "value": 15,
            "color": "#E85D75"
          },
          {
            "label": "Federal reskilling framework substance",
            "value": 5,
            "color": "#999999",
            "annotation": "White House framework — 'bereft of ideas'"
          }
        ],
        "caption": "The gap between employer expectations and graduate readiness"
      },
      {
        "type": "stat-callouts",
        "items": [
          {
            "icon": "Rocket",
            "stat": "Entrepreneurship Cost → Zero",
            "detail": "Marginal cost of starting a business has never been lower. Economic benefits skew toward entrepreneurs and side-project workers.",
            "source": "Anthropic Economic Research",
            "color": "#6E963B"
          },
          {
            "icon": "AlertTriangle",
            "stat": "No One Has Answers Yet",
            "detail": "Traditional courses and LinkedIn badges are nowhere close to actual reskilling. The deficit is real and growing.",
            "color": "#FC8900"
          }
        ]
      }
    ],
    "hidden": true,
    "audiences": [
      "all"
    ]
  },
  {
    "id": 2.5,
    "slug": "tritongpt-origin",
    "type": "content",
    "layout": "solution-showcase-video",
    "title": "TritonGPT: The Origin Story",
    "subtitle": "How a chancellor's vision became a campus-wide AI platform",
    "backgroundColor": "#F5F0E6",
    "videoSrc": "/media/mobile/media1.mp4",
    "poster": "/media/posters/tritongpt-origin.jpg",
    "stats": [],
    "content": [
      {
        "heading": "Chancellor's Vision",
        "text": "Chancellor Khosla recognized the Transformer / GPT revolution as an opportunity to realize major administrative efficiencies across campus."
      },
      {
        "heading": "Strategic Investment",
        "text": "Chancellor's Office funding secured, leveraging our partnership with the San Diego Supercomputer Center to invest in open-source, low-cost AI solutions."
      },
      {
        "heading": "Campus Context Integration",
        "text": "Integrated UC San Diego's institutional knowledge — policies, procedures, and data — to deliver relevant, context-aware AI experiences."
      },
      {
        "heading": "Research-First Approach",
        "text": "Built as a research project: get in front of real end users, prototype rapidly, and determine what works and what doesn't."
      },
      {
        "heading": "Scale What Works",
        "text": "Double down on the tools driving impact, retire what isn't working, and continuously expand the platform's reach."
      }
    ],
    "audiences": [
      "all",
      "public",
      "internal",
      "technical",
      "ASU-GSV",
      "executive",
      "regent",
      "citizen"
    ]
  },
  {
    "id": 3,
    "slug": "tritongpt-initiative",
    "type": "content",
    "layout": "timeline-evolution",
    "title": "TritonAI Ecosystem Timeline",
    "subtitle": "From chatbot launch to governed campus AI platform",
    "backgroundColor": "#182B49",
    "dark": true,
    "years": [
      "2023",
      "2024",
      "2025",
      "2026"
    ],
    "milestones": [
      {
        "rowLabel": "2023-2024",
        "rowTitle": "Foundation & Launch",
        "quarters": [
          {
            "quarter": "Q3-Q4 '23",
            "phase": "Alpha",
            "title": "Beta & Training",
            "items": [
              "Chancellor's Office funding secured",
              "400+ staff invited to beta testing",
              "AI Essentials I launched in UC Learning Center"
            ]
          },
          {
            "quarter": "Q1 '24",
            "phase": "Rollout",
            "title": "Early Launch",
            "items": [
              "Phased rollout begins",
              "UC San Diego Assistant and Job Description Helper launch"
            ]
          },
          {
            "quarter": "Q2 '24",
            "phase": "Live",
            "title": "Campus-Wide",
            "items": [
              "Campus-wide availability for ~37K employees",
              "Llama 3 upgrade with campus SSO",
              "Refreshed UI and file upload"
            ]
          },
          {
            "quarter": "Q3-Q4 '24",
            "phase": "Growth",
            "title": "Adoption",
            "items": [
              "Fund Manager Coach adoption grows",
              "Departmental use cases expand; infrastructure planning begins"
            ]
          }
        ]
      },
      {
        "rowLabel": "2025",
        "rowTitle": "Rapid Innovation",
        "quarters": [
          {
            "quarter": "Q1 '25",
            "phase": "Build",
            "title": "Platform Prep",
            "items": [
              "Platform architecture upgraded for scale",
              "Model gateway prepared for commercial and local LLMs"
            ]
          },
          {
            "quarter": "Q2 '25",
            "phase": "Students",
            "title": "Universal Access",
            "items": [
              "45K students onboarded",
              "GPT-4o and Llama 4 Scout become defaults",
              "128K context window and My Documents launch"
            ]
          },
          {
            "quarter": "Q3 '25",
            "phase": "Integrate",
            "title": "Widget & Infra",
            "items": [
              "Blink AI widget deployed without login",
              "LiteLLM integration enables model choice"
            ]
          },
          {
            "quarter": "Q4 '25",
            "phase": "Next-Gen",
            "title": "Advanced Tools",
            "items": [
              "AI-powered search and Blink AI overview launch",
              "Expanded model choice for higher-value use cases",
              "Deep Research and chat UI refresh underway"
            ]
          }
        ]
      },
      {
        "rowLabel": "2026",
        "rowTitle": "Agents & Ecosystem",
        "quarters": [
          {
            "quarter": "Q1 '26",
            "phase": "Agents",
            "title": "Ecosystem Expansion",
            "items": [
              "Transcript OCR and student record matching launch",
              "Instructional AI expands to 8 courses; scheduling assistant pilots begin",
              "TritonAI site opens with API access and early N8N workflows"
            ]
          },
          {
            "quarter": "Q2 '26",
            "phase": "Refine",
            "title": "Process Automation",
            "items": [
              "Contract review refinements with adjustable redlining",
              "Academic Advising Agent proof of concept",
              "AI IT observability pilot"
            ]
          },
          {
            "quarter": "Q3 '26",
            "phase": "Ecosystem",
            "title": "Governed Builder Path",
            "items": [
              "Developer APIs, Agent Builder, and skills library connect teams to reusable capabilities",
              "MCP connectors and observability govern data access, tool calls, and reliability",
              "Campus App Hosting turns successful prototypes into supported campus tools"
            ]
          }
        ]
      }
    ],
    "claimNote": "Source: TritonAI program delivery log · realized milestones through Q2 2026; Q3 items are current delivery status · reviewed Jul 2026",
    "audiences": [
      "all",
      "public",
      "internal",
      "technical",
      "executive",
      "regent"
    ]
  },
  {
    "id": 5,
    "slug": "tritongpt-secure-scalable-ai-platform",
    "backgroundColor": "#F5F0E6",
    "type": "content",
    "title": "TritonGPT Platform Architecture",
    "subtitle": "On-premise infrastructure delivered as software-as-a-service",
    "layout": "infrastructure-stack",
    "architectureLayers": [
      {
        "name": "San Diego Supercomputer Center",
        "description": "On-Premise Infrastructure",
        "details": "UC-owned GPU clusters and compute with enterprise-grade security and P3 data compliance",
        "color": "#182B49",
        "icon": "Server"
      },
      {
        "name": "Per-Institution Kubernetes Clusters",
        "description": "Software-as-a-Service Delivery",
        "details": "Each UC institution receives an isolated Kubernetes cluster on shared SDSC hardware; local inference has no per-token vendor charge, while capacity remains bounded by shared infrastructure",
        "color": "#00629B",
        "icon": "Layers",
        "tools": [
          "TritonGPT (UCSD)",
          "BearGPT (Berkeley)",
          "Scout (Merced)",
          "UC ANR",
          "Fairleigh Dickinson University"
        ]
      },
      {
        "name": "LLM Gateway",
        "description": "Shared Model Inference",
        "details": "Model-agnostic routing across commercial and open-source providers — single API, multiple back-ends",
        "color": "#006A96",
        "icon": "GitBranch",
        "tools": [
          "Gemini",
          "OpenAI",
          "Anthropic",
          "Open Source"
        ]
      },
      {
        "name": "Knowledge Sources",
        "description": "Institutional Data",
        "details": "Campus policies, websites, contracts, procedures, and departmental knowledge bases",
        "color": "#6E963B",
        "icon": "Database",
        "tools": [
          "Policies",
          "Websites",
          "Contracts",
          "Procedures"
        ]
      },
      {
        "name": "Onyx Orchestration",
        "description": "RAG & Prompt Routing Layer",
        "details": "Open-source orchestration connecting inference to institutional knowledge — founded by two UC San Diego alumni",
        "color": "#FC8900",
        "icon": "Cpu",
        "badge": "Founded by UCSD Alumni"
      },
      {
        "name": "AI Assistants",
        "description": "18 Purpose-Built Tools",
        "details": "From contract review to academic tutoring — each assistant combines LLM inference with campus-specific knowledge",
        "color": "#FFCD00",
        "icon": "Blocks",
        "tools": [
          "UC San Diego Assistant",
          "Contract Reviewer",
          "Socratic Tutor",
          "Job Description Helper",
          "+14 more"
        ]
      }
    ],
    "claimNote": "Source: TritonAI platform architecture and service inventory · current-state description reviewed Jul 2026",
    "audiences": [
      "all",
      "public",
      "internal",
      "technical",
      "regent",
      "executive"
    ]
  },
  {
    "id": 6,
    "slug": "tritongpt-platform",
    "type": "content",
    "layout": "platform-simple",
    "title": "TritonGPT Platform",
    "subtitle": "",
    "backgroundColor": "#F5F0E6",
    "assistants": [
      {
        "name": "UC San Diego Assistant",
        "description": "Cross-functional knowledge bridge",
        "icon": "Building2"
      },
      {
        "name": "Job Description Helper",
        "description": "83% faster drafting",
        "icon": "FileText"
      },
      {
        "name": "Contract Reviewer",
        "description": "91% legal time savings",
        "icon": "FileCheck"
      },
      {
        "name": "Fund Manager Coach",
        "description": "Grant compliance expert",
        "icon": "DollarSign"
      },
      {
        "name": "Email Phishing Analyzer",
        "description": "Real-time security analysis",
        "icon": "Shield"
      },
      {
        "name": "Deep Research Assistant",
        "description": "Document synthesis",
        "icon": "BookOpen"
      },
      {
        "name": "Triton Developer Assistant",
        "description": "On-demand coding support",
        "icon": "Code"
      },
      {
        "name": "Socratic Tutor",
        "description": "Guided student learning",
        "icon": "GraduationCap"
      },
      {
        "name": "Instructor AI Assistant",
        "description": "Quiz & study guide generation",
        "icon": "Presentation"
      },
      {
        "name": "Internet Search Assistant",
        "description": "Conversational web access",
        "icon": "Globe"
      },
      {
        "name": "Expert Notetaker",
        "description": "Structured decision capture",
        "icon": "FileEdit"
      },
      {
        "name": "Project Charter Assistant",
        "description": "Professional project starts",
        "icon": "FolderOpen"
      },
      {
        "name": "AI Workplace Opportunity",
        "description": "Task & prompt analysis",
        "icon": "TrendingUp"
      },
      {
        "name": "Performance Review Evaluator",
        "description": "Supervisor alignment",
        "icon": "ClipboardCheck"
      },
      {
        "name": "Data Dictionary Assistant",
        "description": "Blink & Activity Hub source",
        "icon": "Database"
      },
      {
        "name": "Supplier Search Tool",
        "description": "Procurement guidance",
        "icon": "Search"
      },
      {
        "name": "UCSD Benefit Assistant",
        "description": "Employee package support",
        "icon": "Heart"
      },
      {
        "name": "Class Scheduling Assistant",
        "description": "Optimized student paths",
        "icon": "Calendar"
      }
    ],
    "impactSpotlights": [
      {
        "name": "AI Contract Reviewer",
        "metric": "91%",
        "metricLabel": "Time Reduction",
        "detail": "120 → 11 min/contract  ·  50+ risk categories",
        "icon": "FileCheck",
        "color": "#00629B"
      },
      {
        "name": "AI Transcript Matching",
        "metric": "3,700+",
        "metricLabel": "Hours Saved Annually",
        "detail": "60K transcripts  ·  98%+ accuracy  ·  225/hr",
        "icon": "FileText",
        "color": "#00C6D7"
      }
    ],
    "platformSaasFooter": {
      "label": "SDSC-hosted SaaS",
      "context": "UC San Diego + partner institutions",
      "partners": [
        {
          "short": "UCB",
          "name": "UC Berkeley",
          "color": "#003262",
          "accent": "#FDB515"
        },
        {
          "short": "UCM",
          "name": "UC Merced",
          "color": "#002856",
          "accent": "#DAA900"
        },
        {
          "short": "ANR",
          "name": "UC ANR",
          "color": "#4F7F38",
          "accent": "#B3C100"
        },
        {
          "short": "FDU",
          "name": "Fairleigh Dickinson",
          "color": "#7A0019",
          "accent": "#C6A76D"
        }
      ],
      "badges": [
        "Trusted institutional environments",
        "Model agnostic",
        "Dedicated tenancy"
      ]
    },
    "claimNote": "Source: TritonAI service inventory and internal pilot benchmarks · 83%, 91%, and transcript metrics reviewed Jul 2026",
    "audiences": [
      "all",
      "public",
      "internal",
      "technical",
      "ASU-GSV",
      "executive",
      "cabinet",
      "regent"
    ]
  },
  {
    "id": 7,
    "slug": "video-media1",
    "type": "video",
    "content": [],
    "videoSrc": "/media/media1.mov",
    "poster": "/media/image36.png",
    "demoLabel": "UC San Diego Assistant — Campus Knowledge",
    "audiences": [
      "all",
      "public",
      "internal",
      "technical",
      "regent",
      "cabinet",
      "executive"
    ]
  },
  {
    "id": 7.1,
    "slug": "video-screen-recording-2026-05-27",
    "type": "video",
    "content": [],
    "managerLabel": "Video: Screen Recording 2026-05-27 (2.2x)",
    "managerSummary": "New screen capture at 2.2x speed, inserted between the previous order 16 and 17 video slides.",
    "videoSrc": "/media/screen-recording-2026-05-27-2.2x.mov",
    "demoLabel": "UC San Diego Assistant — Grounded Follow-Up",
    "audiences": [
      "all",
      "public",
      "internal",
      "technical",
      "cabinet",
      "executive"
    ]
  },
  {
    "id": 7.2,
    "slug": "video-tritongpt-class-scheduling-agent",
    "type": "video",
    "content": [],
    "managerLabel": "Video: TritonGPT Class Scheduling Agent",
    "managerSummary": "LinkedIn horizontal demo video inserted after the May 27 screen recording.",
    "videoSrc": "/media/TritonGPT Class Scheduling Agent - LinkedIn Horizontal.mp4",
    "demoLabel": "Class Scheduling Agent — Plan a Quarter",
    "stats": [
      {
        "label": "Chat Sessions",
        "value": "20K"
      },
      {
        "label": "Messages",
        "value": "117K"
      }
    ],
    "audiences": [
      "all",
      "public",
      "internal",
      "technical",
      "cabinet",
      "executive",
      "conference"
    ]
  },
  {
    "id": 7.25,
    "slug": "class-planner-student-schedule",
    "type": "content",
    "layout": "solution-showcase-video",
    "title": "Class Planner Turns Preferences into an Actionable Schedule",
    "subtitle": "Students compare alternatives, review tradeoffs, and continue to TSS to complete booking",
    "backgroundColor": "#F5F0E6",
    "videoSrc": "/media/class-planner-tss-handoff.mp4",
    "poster": "/media/class-planner-tss-handoff-poster.jpg",
    "demoLabel": "Class Planner — Continue to TSS",
    "videoLoop": true,
    "stats": [
      {
        "label": "Site Visits",
        "value": "52K"
      },
      {
        "label": "Schedules Planned",
        "value": "~14K"
      }
    ],
    "content": [
      {
        "heading": "Plan Around Real Constraints",
        "text": "Students combine course choices with preferred times, schedule goals, and personal commitments."
      },
      {
        "heading": "Compare Viable Schedules",
        "text": "Auto planning creates compatible options; manual planning supports exact lecture, discussion, and lab choices."
      },
      {
        "heading": "Review Before Committing",
        "text": "Calendar, Details, and Map views expose time conflicts, availability, locations, and walking tradeoffs."
      },
      {
        "heading": "Continue to TSS",
        "text": "A saved plan opens matching course pages in TSS. Students still confirm sections and complete booking there."
      }
    ],
    "claimNote": "Source: UC San Diego Class Planner Student Guide and its current embedded TSS handoff video · reviewed Aug 14, 2026",
    "audiences": [
      "all",
      "conference"
    ]
  },
  {
    "id": 39,
    "slug": "video-screen-recording-1",
    "type": "video",
    "content": [],
    "videoSrc": "/media/screen-recording-1.mov",
    "demoLabel": "UC San Diego Assistant — Policy Q&A",
    "audiences": [
      "all",
      "public",
      "internal",
      "technical"
    ]
  },
  {
    "id": 40,
    "slug": "video-screen-recording-2",
    "type": "video",
    "content": [],
    "videoSrc": "/media/screen-recording-2.mov",
    "demoLabel": "UC San Diego Assistant — Guided Conversation",
    "audiences": [
      "all",
      "public",
      "internal",
      "technical",
      "executive"
    ]
  },
  {
    "id": 8,
    "slug": "video-media2",
    "type": "video",
    "content": [],
    "videoSrc": "/media/media2.mov",
    "poster": "/media/image37.png",
    "demoLabel": "UC San Diego Assistant — Campus Answer",
    "audiences": [
      "all",
      "public",
      "internal"
    ]
  },
  {
    "id": 9,
    "slug": "video-media4",
    "type": "video",
    "content": [],
    "videoSrc": "/media/media4.mov",
    "poster": "/media/image39.png",
    "demoLabel": "UC San Diego Assistant — Detailed Guidance",
    "audiences": [
      "all",
      "internal",
      "public",
      "technical",
      "regent",
      "executive"
    ]
  },
  {
    "id": 10,
    "slug": "video-media3",
    "type": "video",
    "content": [],
    "videoSrc": "/media/media3.mov",
    "poster": "/media/image38.png",
    "demoLabel": "Fund Manager Coach — Grant Guidance",
    "audiences": [
      "all",
      "internal",
      "public",
      "technical",
      "regent",
      "executive"
    ]
  },
  {
    "id": 11,
    "slug": "video-media5",
    "type": "video",
    "content": [],
    "videoSrc": "/media/media5.mov",
    "poster": "/media/image40.png",
    "demoLabel": "Data Dictionary Assistant — Find the Right Data",
    "audiences": [
      "all",
      "internal",
      "public"
    ]
  },
  {
    "id": 12,
    "slug": "video-media6",
    "type": "video",
    "content": [],
    "videoSrc": "/media/media6.mov",
    "poster": "/media/image41.png",
    "demoLabel": "Expert Notetaker — Structure Decisions and Actions",
    "audiences": [
      "all",
      "internal",
      "public"
    ]
  },
  {
    "id": 13,
    "slug": "scaling-engagement-the-tritongpt-widget",
    "type": "content",
    "content": [
      {
        "heading": "Universal Accessibility",
        "text": "RAG-grounded answers on public sites — no login required."
      },
      {
        "heading": "Technical Consolidation",
        "text": "One-tag JavaScript embed standardizes AI across department sites."
      },
      {
        "heading": "Operational ROI",
        "text": "Replaces a $300K/year vendor contract; local SDSC inference avoids per-query vendor charges within available campus capacity."
      }
    ],
    "videoSrc": "/media/mobile/media8.mp4",
    "poster": "/media/posters/scaling-engagement.jpg",
    "videoLoop": false,
    "title": "Scaling Engagement: The TritonGPT Widget",
    "layout": "solution-showcase",
    "subtitle": "High-Quality Public Support Without Per-Query Vendor Charges",
    "backgroundColor": "#F5F0E6",
    "stats": [
      {
        "label": "Cost Avoidance",
        "value": "$300K",
        "sub": "Annual Vendor Cost Avoided",
        "compact": true
      },
      {
        "label": "Deployment",
        "value": "16",
        "sub": "Campus Websites Live",
        "compact": true
      },
      {
        "label": "Access",
        "value": "Public",
        "sub": "No Login Required",
        "compact": true
      }
    ],
    "claimNote": "Classification: realized contract cost avoidance; service scale is current-state · source: TritonAI finance and deployment records · reviewed Jul 2026",
    "audiences": [
      "all",
      "public",
      "internal",
      "technical",
      "ASU-GSV",
      "executive",
      "regent",
      "cabinet"
    ]
  },
  {
    "id": 13.5,
    "slug": "video-tritongpt-mobile-app",
    "type": "content",
    "content": [
      {
        "heading": "Native Campus App Channel",
        "text": "TritonGPT is embedded directly inside the UC San Diego mobile app, extending the same API that powers the web widget into the campus app experience."
      },
      {
        "heading": "Mobile-Aware Context",
        "text": "Voice, location, and app-native signals can shape answers around where the user is, what they are trying to do, and how they prefer to interact."
      },
      {
        "heading": "Real-Time Campus Data",
        "text": "Parking availability, busyness, transit, events, and other live data sources can make responses more useful in the moment."
      }
    ],
    "videoSrc": "/media/tgpt-iphone-demo.mp4",
    "poster": "/media/posters/tritongpt-mobile-app.jpg",
    "videoLoop": false,
    "deviceFrame": "iphone",
    "videoPlaybackRate": 1.3,
    "title": "TritonGPT in the UC San Diego Mobile App",
    "layout": "solution-showcase-video",
    "subtitle": "Same Campus AI API, Now Native to Mobile",
    "backgroundColor": "#F5F0E6",
    "managerLabel": "TritonGPT Mobile App Demo",
    "managerSection": "Demo Video",
    "stats": [
      {
        "label": "Channel",
        "value": "Mobile",
        "sub": "Native UC San Diego App",
        "compact": true
      },
      {
        "label": "Interface",
        "value": "Voice",
        "sub": "Hands-Free Interaction",
        "compact": true
      },
      {
        "label": "Context",
        "value": "Live",
        "sub": "Location + Campus Data",
        "compact": true
      }
    ],
    "audiences": [
      "all",
      "public",
      "internal",
      "technical",
      "ASU-GSV",
      "executive",
      "regent",
      "cabinet"
    ]
  },
  {
    "id": 14,
    "slug": "video-media9",
    "type": "video",
    "content": [],
    "videoSrc": "/media/media9.mov",
    "poster": "/media/image50.png",
    "demoLabel": "Blink AI Overview — Search with Context",
    "audiences": [
      "all",
      "internal",
      "technical"
    ]
  },
  {
    "id": 15,
    "slug": "ai-driven-search-blink-integration",
    "type": "content",
    "content": [
      {
        "heading": "Instant Answers",
        "text": "Synthesizes disparate policies into a single, comprehensive overview."
      },
      {
        "heading": "Faster Resolution",
        "text": "Direct step-by-step guidance replaces browsing individual links."
      },
      {
        "heading": "Grounded Data",
        "text": "Real-time summaries strictly grounded in campus knowledge bases."
      }
    ],
    "videoSrc": "/media/mobile/blink-demo.mp4",
    "poster": "/media/posters/blink-integration.jpg",
    "title": "AI-Driven Search: Blink Integration",
    "layout": "solution-showcase",
    "subtitle": "Providing Answers, Not Just Links",
    "backgroundColor": "#F5F0E6",
    "stats": [
      {
        "label": "Search Results",
        "value": "9,400+",
        "sub": "Total results indexed"
      },
      {
        "label": "Query Speed",
        "value": "0.34s",
        "sub": "Average search time"
      },
      {
        "label": "Feature",
        "value": "AI Overview",
        "sub": "Instant contextual answers"
      }
    ],
    "audiences": [
      "all",
      "public",
      "internal",
      "executive"
    ]
  },
  {
    "id": 16,
    "slug": "instructional-ai-socratic-tutor-faculty-assistant",
    "type": "content",
    "content": [
      {
        "heading": "Socratic AI Tutor",
        "text": "Student-facing assistant that guides learning through Socratic questioning, helping navigate and synthesize course materials."
      },
      {
        "heading": "Faculty AI Assistant",
        "text": "Instructor-only tool for lesson planning, quiz generation, and creating study guides from lecture content."
      },
      {
        "heading": "Instructor Controlled",
        "text": "Connects securely to private Google Drive folders, allowing faculty to strictly define the knowledge base."
      }
    ],
    "title": "Instructional AI: Socratic Tutor & Faculty Assistant",
    "videoSrc": "/media/mobile/media10.mp4",
    "poster": "/media/posters/instructional-ai.jpg",
    "layout": "solution-showcase-video",
    "subtitle": "Dual AI Tools for Learning & Teaching",
    "backgroundColor": "#F5F0E6",
    "stats": [
      {
        "label": "Material Mastery",
        "value": "81%",
        "sub": "Helped understand concepts"
      },
      {
        "label": "Ease of Use",
        "value": "86%",
        "sub": "Reported 'Very/Somewhat Easy'"
      },
      {
        "label": "Future Demand",
        "value": "67%",
        "sub": "Students want in more courses"
      }
    ],
    "claimNote": "Source: instructional AI pilot survey · percentages are pilot results, not campus-wide outcomes · reviewed Jul 2026",
    "audiences": [
      "all",
      "public",
      "internal",
      "technical",
      "ASU-GSV",
      "executive",
      "regent",
      "cabinet"
    ]
  },
  {
    "id": 17,
    "slug": "video-media11",
    "type": "video",
    "content": [],
    "videoSrc": "/media/media11.mov",
    "poster": "/media/image53.png",
    "demoLabel": "Student Assistant — Guided Campus Support",
    "audiences": [
      "all",
      "internal",
      "public",
      "technical"
    ]
  },
  {
    "id": 18,
    "slug": "tritongpt-to-tritonai-comparison",
    "type": "content",
    "layout": "comparison-table",
    "title": "From TritonGPT to Agentic AI",
    "subtitle": "Broad AI access is evolving into governed agentic workflows for campus operations.",
    "backgroundColor": "#F5F0E6",
    "columnHeaders": {
      "left": "Capabilities up to 2025",
      "right": "Agentic capabilities in 2026"
    },
    "tableData": [
      {
        "icon": "Brain",
        "iconColor": "#0d5f93",
        "iconBg": "#EAF7FB",
        "feature": "Primary Interaction",
        "genAI": "Chat and prompt: users ask questions and receive answers.",
        "agenticAI": "Goal-driven execution: users define an outcome and the system advances the workflow."
      },
      {
        "icon": "Layers",
        "iconColor": "#6f9363",
        "iconBg": "#EEF6EA",
        "feature": "Scope of Work",
        "genAI": "Horizontal assistance for drafting, summarizing, Q&A, and embedded support.",
        "agenticAI": "Vertical workflows for contracts, scheduling, onboarding, remediation, and research support."
      },
      {
        "icon": "Zap",
        "iconColor": "#be634d",
        "iconBg": "#FFF0E8",
        "feature": "Action",
        "genAI": "Model output stays mostly inside the chat or embedded interface.",
        "agenticAI": "Agents use tools, skills, APIs, and MCP connectors to touch approved systems."
      },
      {
        "icon": "Users",
        "iconColor": "#182B49",
        "iconBg": "#EEF2F7",
        "feature": "Human Role",
        "genAI": "Prompt engineer, editor, and reviewer of individual outputs.",
        "agenticAI": "Supervisor who reviews outcomes, exceptions, and operational traces."
      },
      {
        "icon": "TrendingUp",
        "iconColor": "#C69214",
        "iconBg": "#FFF7D6",
        "feature": "Impact",
        "genAI": "Saves minutes on individual tasks.",
        "agenticAI": "Takes repeatable workflows off people's plates through governed automation."
      }
    ],
    "audiences": [
      "all",
      "public",
      "internal",
      "ASU-GSV",
      "executive",
      "regent",
      "cabinet"
    ]
  },
  {
    "id": 18.5,
    "slug": "uc-san-diego-ai-strategy-2026",
    "type": "content",
    "content": [
      {
        "heading": "Trust is Infrastructure",
        "text": "Sensitive workflows in HR, finance, legal, and student support require governed infrastructure. Use on-prem models when data must stay on campus, and enterprise-approved hosted models when institutional agreements provide the right security, compliance, and scale.",
        "icon": "Shield"
      },
      {
        "heading": "Make AI a Utility (Horizontal AI)",
        "text": "Shared campus infrastructure reduces marginal vendor charges and makes broader access practical within available capacity. Reach, adoption, and service levels remain measurable operating outcomes.",
        "icon": "Cpu"
      },
      {
        "heading": "Solve Specific Pain Points (Vertical AI)",
        "text": "Prioritize high-friction workflows like contract review, search, scheduling, accessibility, and instructional support. Purpose-built tools create measurable value faster than general-purpose chat.",
        "icon": "Target"
      },
      {
        "heading": "Meet Users in the Workflow",
        "text": "Embed AI in Blink, public websites, teaching tools, mobile, and departmental applications. Adoption rises when AI appears inside the systems people already use.",
        "icon": "Globe"
      },
      {
        "heading": "Stay Model-Agnostic",
        "text": "Build around gateways, connectors, and governance, not a single model vendor. Institutional agreements across AWS, Azure, GCP, and self-hosted models keep the platform flexible.",
        "icon": "Code"
      },
      {
        "heading": "Prepare for Agency",
        "text": "Move from assistants that answer questions to agents that retrieve data, call tools, and complete multi-step work with oversight. Skills, APIs, connectors, and observability are the foundation.",
        "icon": "Blocks"
      }
    ],
    "title": "UC San Diego AI Strategy 2026",
    "subtitle": "From Chatbots to Agentic Workflows",
    "layout": "hero-list",
    "dark": false,
    "backgroundColor": "#F5F0E6",
    "audiences": [
      "all",
      "public",
      "internal",
      "technical",
      "regent"
    ]
  },
  {
    "id": 18.6,
    "slug": "administrative-ai-the-efficiency-imperative",
    "type": "content",
    "layout": "feature-grid",
    "title": "Administrative AI: The Efficiency Imperative",
    "subtitle": "Higher ed runs on processes designed for a pre-digital era. AI eliminates drudgery so people do work that requires human judgment.",
    "backgroundColor": "#F5F0E6",
    "content": [
      {
        "heading": "Enrollment Operations",
        "text": "AI-powered transcript matching, admissions processing, and credential verification. Planning estimate: up to $500K in annual capacity value if production quality and throughput targets are sustained.",
        "icon": "FileCheck"
      },
      {
        "heading": "Legal & Procurement",
        "text": "Automated contract review across 50+ risk categories — NDAs, procurement, software agreements. 91% time reduction: 120 minutes to 11 minutes per contract.",
        "icon": "Scale"
      },
      {
        "heading": "Compliance & Accessibility",
        "text": "PDF remediation for Title II compliance. 17+ automated checks across 9 categories. Hours of manual Acrobat work reduced to minutes with built-in evidence packs.",
        "icon": "ShieldCheck"
      },
      {
        "heading": "IT Service & Support",
        "text": "AI-powered widget live on 16 campus websites with no login required. Potential reach is campus-scale; active use is measured separately. The retired vendor contract represents $300K in annual cost avoidance.",
        "icon": "Headphones"
      },
      {
        "heading": "Academic Operations",
        "text": "Class scheduling assistance, faculty support tools, research proposal risk assessment. Socratic tutor with 81% student satisfaction and faculty-controlled knowledge boundaries.",
        "icon": "GraduationCap"
      },
      {
        "heading": "Financial Management",
        "text": "Fund management coaching for grant compliance, budget analysis, and resource allocation guidance. Institutional knowledge embedded in every interaction.",
        "icon": "DollarSign"
      }
    ],
    "hidden": true,
    "audiences": [
      "all"
    ]
  },
  {
    "id": 18.8,
    "slug": "contract-reviewer-consolidated",
    "type": "content",
    "layout": "solution-showcase-video",
    "title": "AI Contract Reviewer",
    "subtitle": "Turning a 2-hour manual review into an 11-minute automated workflow",
    "backgroundColor": "#F5F0E6",
    "videoSrc": "/media/media7.mp4",
    "poster": "/media/posters/contract-reviewer.jpg",
    "stats": [
      {
        "label": "BEFORE",
        "value": "2+ hrs",
        "sublabel": "MANUAL REVIEW"
      },
      {
        "label": "AFTER",
        "value": "11 min",
        "sublabel": "AUTOMATED REVIEW"
      },
      {
        "label": "TIME SAVINGS",
        "value": "91%",
        "sublabel": "PER CONTRACT"
      }
    ],
    "content": [
      {
        "heading": "Multi-Agent Review",
        "text": "Specialized subagents apply UC San Diego's legal positions to each clause, proposing redlines with policy-backed rationales."
      },
      {
        "heading": "Expandable by Design",
        "text": "Supports NDAs, procurement, and software today. New contract types require only a new playbook — the framework scales automatically."
      },
      {
        "heading": "Complete Output",
        "text": "Redlined contracts with tracked changes and issue summaries — attorneys focus on strategy, not markup."
      },
      {
        "heading": "What Users Are Saying",
        "text": "\"It's like having an extra attorney.\" — \"Saving us hours to days per contract.\" — \"Highlighting issues I might have overlooked... extremely thorough.\""
      }
    ],
    "claimNote": "Source: timed internal workflow benchmark · 120→11 minutes (91%) is a pilot result, not guaranteed performance · reviewed Jul 2026",
    "audiences": [
      "all",
      "public",
      "internal",
      "technical",
      "ASU-GSV",
      "cabinet",
      "regent",
      "executive"
    ]
  },
  {
    "id": 19,
    "slug": "the-contract-review-challenge",
    "type": "content",
    "layout": "contract-review-challenge",
    "title": "The Contract Review Challenge",
    "subtitle": "Legal teams face mounting pressure as contract volumes grow",
    "backgroundColor": "#F5F0E6",
    "content": [
      {
        "heading": "Manual Process Bottleneck",
        "text": "Legal teams spend a minimum of 2 hours per contract manually reviewing vendor agreements, identifying risks, and proposing redlines—but it often takes much longer. Time that could be spent on strategic legal counsel.",
        "stat": "2+ hrs",
        "statLabel": "Per Contract"
      },
      {
        "heading": "Inconsistent Application",
        "text": "Policy interpretation varies across reviewers and over time, leading to inconsistent risk management, delayed approvals, and potential compliance gaps.",
        "stat": "Variable",
        "statLabel": "Risk Assessment"
      },
      {
        "heading": "Limited Scalability",
        "text": "Growing contract volume from vendors, software licenses, and research agreements overwhelms legal resources, creating backlogs that slow university operations.",
        "stat": "Growing",
        "statLabel": "Backlog"
      },
      {
        "heading": "Expertise Constraint",
        "text": "Deep institutional knowledge required for contract review is concentrated in a few senior attorneys, creating bottlenecks and succession risks.",
        "stat": "Few",
        "statLabel": "Expert Reviewers"
      }
    ],
    "audiences": [
      "all",
      "public",
      "internal",
      "technical"
    ]
  },
  {
    "id": 20,
    "slug": "video-media7",
    "type": "video",
    "content": [],
    "videoSrc": "/media/media7.mp4",
    "poster": "/media/image47.png",
    "demoLabel": "AI Contract Reviewer — Policy-Grounded Redlining",
    "audiences": [
      "all",
      "internal",
      "public",
      "technical",
      "executive"
    ]
  },
  {
    "id": 21,
    "slug": "ai-contract-reviewer",
    "type": "content",
    "content": [
      {
        "heading": "Automated Review & Redlining",
        "text": "Applies UC San Diego playbooks to propose redlines with policy-backed rationales across multiple contract types."
      },
      {
        "heading": "Multi-Type Contract Support",
        "text": "Handles NDAs, Procurement T&Cs, and Software agreements with specialized rule sets."
      },
      {
        "heading": "50+ Risk Categories",
        "text": "Analyzes liability, indemnification, data rights, security, SLAs, IP, and compliance."
      },
      {
        "heading": "Complete Output Package",
        "text": "Redlined contracts with tracked changes, issue summaries, and routing metadata."
      }
    ],
    "title": "AI Contract Reviewer",
    "layout": "case-study-hero",
    "subtitle": "From 120 Minutes to 11 Minutes Per Contract",
    "backgroundColor": "#F5F0E6",
    "quotes": [
      {
        "text": "It's like having an extra attorney, basically.",
        "author": "Procurement Lead"
      },
      {
        "text": "Highlighting issues I might have overlooked... extremely thorough.",
        "author": "Legal Team"
      },
      {
        "text": "It's saving us so much time... I think it's a matter of hours to days [saved] in terms of each contract.",
        "author": "Legal Team"
      },
      {
        "text": "It's enabling me to work on other things... I can run the tool, jump on something else, and then go back. It only takes minutes to process the contract.",
        "author": "Procurement Lead"
      }
    ],
    "audiences": [
      "all",
      "public",
      "internal",
      "technical",
      "executive"
    ]
  },
  {
    "id": 21.5,
    "slug": "transcript-matching-validation",
    "type": "content",
    "layout": "solution-showcase-video",
    "title": "AI Transcript Matching & Validation",
    "subtitle": "Automating Enrollment Management's most labor-intensive workflow",
    "backgroundColor": "#F5F0E6",
    "videoSrc": "/media/tms-onbase-demo.mp4",
    "poster": "/media/posters/transcript-matching.jpg",
    "stats": [
      {
        "label": "ANNUAL VOLUME",
        "value": "60,000",
        "sublabel": "TRANSCRIPTS PER YEAR"
      },
      {
        "label": "AI THROUGHPUT",
        "value": "225/hr",
        "sublabel": "TRANSCRIPTS PROCESSED"
      },
      {
        "label": "MATCH ACCURACY",
        "value": "98%+",
        "sublabel": "AND IMPROVING"
      }
    ],
    "content": [
      {
        "heading": "The Problem",
        "text": "Peak-season transcript matching previously required temporary hires and redirected career staff to process thousands of incoming records manually."
      },
      {
        "heading": "AI-Powered OCR",
        "text": "Reads transcripts in any format — scanned, stained, or distorted — and matches each one to the correct student record."
      },
      {
        "heading": "Phased Trust-Building",
        "text": "Year 1: career staff review AI matches with a smaller temporary workforce. Year 2: high-confidence matches are approved automatically."
      },
      {
        "heading": "Validation Roadmap",
        "text": "Next phases cover self-reported discrepancies, admissions requirements, and course transferability, each measured for quality and staff time returned."
      }
    ],
    "claimNote": "Source: Enrollment Management operating baseline and pilot benchmark · 60K annual volume; 225/hour and 98%+ are pilot results · reviewed Jul 2026",
    "audiences": [
      "all",
      "public",
      "internal",
      "technical",
      "ASU-GSV",
      "cabinet",
      "executive",
      "regent"
    ]
  },
  {
    "id": 23,
    "slug": "tritonai-developer-api-program",
    "type": "content",
    "content": [],
    "layout": "harness-definition",
    "variant": "harness-developer-api-program",
    "marker": "CITIZEN DEVELOPER PROGRAM · API PATH",
    "aliases": [
      "cabinet-harness-11c-developer-api-program"
    ],
    "programTitle": "Citizen Developer Program: API Path",
    "usersLabel": "Citizen developers",
    "harnessLabel": "Supported harnesses",
    "parts": [
      {
        "text": "The Developer API is the "
      },
      {
        "text": "paved path",
        "accent": true
      },
      {
        "text": " for citizen developers."
      }
    ],
    "users": [
      {
        "title": "Dept. Staff",
        "icon": "people"
      },
      {
        "title": "Research Labs",
        "icon": "builder"
      },
      {
        "title": "Admin Analysts",
        "icon": "lane"
      },
      {
        "title": "Faculty Teams",
        "icon": "library"
      }
    ],
    "harnesses": [
      {
        "title": "Claude Code",
        "subtitle": "Anthropic",
        "icon": "mcp",
        "color": "#d47a5f",
        "fill": "#fff5ee"
      },
      {
        "title": "CODEX",
        "subtitle": "OpenAI",
        "icon": "builder",
        "color": "#10b981",
        "fill": "#ecfdf5"
      },
      {
        "title": "TritonAI",
        "subtitle": "Campus solution",
        "icon": "code",
        "color": "#15243d",
        "fill": "#eef1f5"
      }
    ],
    "providers": [
      {
        "title": "Azure OpenAI",
        "icon": "gateway",
        "color": "#1f78d1",
        "fill": "#e8f2ff"
      },
      {
        "title": "Google Cloud",
        "icon": "gateway",
        "color": "#4b82f6",
        "fill": "#eef4ff"
      },
      {
        "title": "AWS Bedrock",
        "icon": "pipeline",
        "color": "#f28c00",
        "fill": "#fff5e6"
      },
      {
        "title": "SDSC Self-Hosted",
        "icon": "lane",
        "color": "#15243d",
        "fill": "#eef1f5"
      }
    ],
    "capabilities": [
      "CHAT",
      "REASONING",
      "VISION",
      "IMAGE GEN",
      "OCR",
      "CODING"
    ],
    "accessSteps": [
      {
        "title": "Request",
        "body": "Start with Citizen Developer Program intake: use case, audience, and campus data",
        "color": "#15243d"
      },
      {
        "title": "Receive",
        "body": "Get API key, starter credits, template repo, and agent instructions",
        "color": "#0d5f93"
      },
      {
        "title": "Build",
        "body": "Use approved stacks, campus auth patterns, and curated integrations",
        "color": "#11c5d6"
      },
      {
        "title": "Host",
        "body": "Move through Campus App Hosting or graduate to enterprise delivery",
        "color": "#ffc928"
      }
    ],
    "ownership": [
      {
        "title": "ITS owns",
        "items": [
          "Templates & Standards",
          "Hosting, SSO & Logs",
          "Baseline Risk Review",
          "Right to Remove Apps"
        ]
      },
      {
        "title": "Department owns",
        "items": [
          "App Logic & Dependencies",
          "Accessibility & Testing",
          "End-User Support",
          "Named Technical POC"
        ]
      }
    ],
    "footerBadges": [
      "P1-P3 data only",
      "Approved stacks",
      "Curated integrations",
      "Campus auth pattern",
      "Usage tracking",
      "No model training",
      "Citizen developer intake"
    ],
    "audiences": [
      "all",
      "internal",
      "public",
      "ASU-GSV",
      "executive",
      "regent",
      "PK"
    ]
  },
  {
    "id": 23.2,
    "slug": "dsmlp-datahub-shared-compute",
    "type": "content",
    "layout": "dsmlp-foundation",
    "backgroundColor": "#F5F0E6",
    "kicker": "SHARED CAMPUS INFRASTRUCTURE",
    "title": "One platform, two ways in",
    "subtitle": "DataHub and command-line tools open different doors to the same Data Science and Machine Learning Platform.",
    "entryPaths": [
      {
        "name": "DataHub",
        "label": "Browser-based",
        "description": "Jupyter, RStudio, terminals, and curated course environments",
        "icon": "Monitor",
        "color": "#00C6D7"
      },
      {
        "name": "Command line",
        "label": "Advanced workflows",
        "description": "Interactive, batch, and custom-container workloads through DSMLP launch tools",
        "icon": "Code",
        "color": "#FFCD00"
      }
    ],
    "platform": {
      "name": "DSMLP",
      "label": "Shared computing platform",
      "description": "Managed, isolated workspaces with the computing resources each workload needs",
      "capabilities": [
        {
          "name": "Containers",
          "icon": "Blocks"
        },
        {
          "name": "CPU and GPU",
          "icon": "Cpu"
        },
        {
          "name": "Storage",
          "icon": "Database"
        },
        {
          "name": "Datasets",
          "icon": "FolderOpen"
        }
      ]
    },
    "outcomes": [
      {
        "name": "Coursework and student projects",
        "icon": "GraduationCap",
        "color": "#00629B"
      },
      {
        "name": "Selected TritonAI workloads",
        "icon": "Brain",
        "color": "#00C6D7"
      }
    ],
    "sourceLabel": "TritonAI: DSMLP and DataHub",
    "sourceUrl": "https://tritonai.ucsd.edu/developer-apis/dsmlp-datahub.html",
    "audiences": [
      "all",
      "public",
      "internal",
      "technical",
      "conference",
      "executive",
      "regent",
      "LMU"
    ]
  },
  {
    "id": 23.3,
    "slug": "dsmlp-tritonai-complementary-layers",
    "type": "content",
    "layout": "dsmlp-tritonai-boundary",
    "backgroundColor": "#F5F0E6",
    "kicker": "WHERE TRITONAI FITS",
    "title": "Compute and model access are complementary layers",
    "subtitle": "DSMLP can run selected TritonAI workloads, while approved model requests continue through the TritonAI LLM Gateway.",
    "layers": [
      {
        "label": "Shared compute",
        "name": "DSMLP",
        "description": "Containerized CPU/GPU capacity, storage, and platform operations",
        "icon": "Server",
        "color": "#00629B"
      },
      {
        "label": "Selected workloads",
        "name": "TritonAI services",
        "description": "Applications, evaluation, automation, and supporting processes",
        "icon": "Layers",
        "color": "#FFCD00"
      },
      {
        "label": "Approved model access",
        "name": "TritonAI LLM Gateway",
        "description": "Managed routes to enterprise cloud and SDSC-hosted models",
        "icon": "GitBranch",
        "color": "#00C6D7"
      }
    ],
    "boundaryTitle": "Related, but not the same service",
    "boundaryNote": "DataHub is the web interface for authorized notebook and computational work. TritonAI users work through TritonGPT, the TritonAI Harness, APIs, or department applications.",
    "sourceLabel": "TritonAI: DSMLP and DataHub",
    "sourceUrl": "https://tritonai.ucsd.edu/developer-apis/dsmlp-datahub.html",
    "audiences": [
      "all",
      "public",
      "internal",
      "technical",
      "conference",
      "executive",
      "regent",
      "LMU"
    ]
  },
  {
    "id": 23.4,
    "slug": "tritonai-operating-review-summary",
    "type": "content",
    "content": [],
    "title": "Going from Skunkworks to Pilots to Scale",
    "subtitle": "Where each program sits on the arc, and who it now reaches",
    "layout": "program-summary",
    "backgroundColor": "#F5F0E6",
    "managerLabel": "Summary: what this review covers",
    "managerSummary": "Agenda opener for the operating review, using the skunkworks-to-pilots-to-scale framing. One row per program: what it is, who it reaches, and the single number that matters. Details follow on each program's own slides.",
    "summary": {
      "stages": [
        "Skunkworks",
        "Pilots",
        "Scale"
      ],
      "items": [
        {
          "icon": "Cpu",
          "title": "TritonAI Harness",
          "audience": "Citizen developers",
          "color": "#C69214",
          "stage": 1,
          "text": "Staff and faculty build their own tools. ITS hosts what they ship. Campus rollout begins in October.",
          "metric": "3.2x",
          "metricLabel": "Growth in weekly use since July"
        },
        {
          "icon": "GraduationCap",
          "title": "Instructional AI Tutor",
          "audience": "Every Canvas course",
          "color": "#6E963B",
          "stage": 2,
          "text": "Tutors inside Canvas, grounded in what the instructor chooses.",
          "metric": "Fall 2026",
          "metricLabel": "Available campus-wide this term"
        },
        {
          "icon": "Users",
          "title": "TritonGPT and Standalone Class Planner",
          "audience": "Cumulative daily user counts",
          "color": "#FC8900",
          "stage": 2,
          "text": "The campus assistant and both class planners, available to all 45,087 students.",
          "metric": "~180K",
          "metricLabel": "Both Class Planners, Jul 22–Sep 20, 2026"
        },
        {
          "icon": "Server",
          "title": "Inference as a Service",
          "audience": "Campus developers and systems",
          "color": "#00629B",
          "stage": 2,
          "text": "One governed door to every model, for any team building on campus.",
          "metric": "173M",
          "metricLabel": "API request records, Jan–Nov 2026"
        }
      ]
    },
    "claimNote": "Sources: Harness telemetry; Class Planner analytics; gateway report (updated Dec 2, 2026); ucsd.edu/about.",
    "audiences": [
      "all",
      "PK"
    ]
  },
  {
    "id": 23.5,
    "slug": "llm-api-usage-attribution",
    ...gatewayUsageDashboard,
    "audiences": [
      "internal",
      "technical",
      "all",
      "PK",
      "regent"
    ]
  },
  {
    "id": 201.9,
    "slug": "video-tritonai-harness-walkthrough",
    "type": "video",
    "content": [],
    "title": "TritonAI Harness in Action",
    "managerLabel": "Video: TritonAI Harness in action, real outcomes with captions (Oct 2026)",
    "managerSummary": "Narrated video, a little over two minutes, of the real TritonAI Harness at work, following a made-up fall workshop pilot recorded from the app with fictional demo files: a survey summarized in seconds, a presentation-ready Excel dashboard, a nine-slide briefing deck on the UC San Diego template, the five campus plugins, an n8n workflow explained, a GitHub code change reviewed, and a branded sign-up web app wired to an n8n workflow, with self-service hosting coming soon, and a closing reminder to use a campus tool when it does the job and build with the Harness when you need it your way. Closed captions show by default, so it reads while muted.",
    "videoSrc": "/media/tritonai-harness-capabilities-2026-10-02-v4.mp4",
    "poster": "/media/tritonai-harness-capabilities-2026-10-01-v2-poster.jpg",
    "captionsSrc": "/media/tritonai-harness-capabilities-2026-10-02-v4.vtt",
    "videoLoop": false,
    "videoClearNav": true,
    "hideDemoBadge": true,
    "audiences": [
      "PK"
    ]
  },
  {
    "id": 201.95,
    "slug": "tritonai-harness-capabilities",
    "type": "content",
    "content": [],
    "title": "TritonAI Harness: Built by the People Who Do the Work",
    "subtitle": "A desktop AI workspace where staff turn know-how into working tools, without writing code",
    "layout": "project-roster",
    "backgroundColor": "#F5F0E6",
    "managerLabel": "TritonAI Harness: capabilities, connections, safeguards",
    "managerSummary": "Citizen-developer framing of the Harness from the nightly build installed on Brett's Mac (Sep 22, 2026): skills, projects, and computer use; Microsoft 365, Google Workspace, GitHub, Kuali Build, and n8n connectors plus campus and commercial models; approvals, protected keys, and central management.",
    "roster": {
      "columns": 3,
      "groups": [
        {
          "label": "What it does",
          "color": "#00629B",
          "items": [
            {
              "icon": "Blocks",
              "name": "Skills",
              "text": "Packaged know-how, like the UC San Diego branding skill, that anyone can call on in plain language to build a tool, a report, or a page.",
              "detail": "Describe what you need · no programming required"
            },
            {
              "icon": "FolderOpen",
              "name": "Projects",
              "text": "Each piece of work keeps its own files, conversations, and context, so a request tracker or a daily briefing picks up where it left off.",
              "detail": "Plan first, then build · by typing or by voice"
            },
            {
              "icon": "Monitor",
              "name": "Computer Use",
              "text": "When a system has no connector, it can work a desktop app or its built-in browser the way a person would, and show what it did.",
              "detail": "Turned on in the current build"
            }
          ]
        },
        {
          "label": "What it connects to",
          "color": "#C69214",
          "items": [
            {
              "icon": "Calendar",
              "name": "Microsoft 365 and Google Workspace",
              "text": "Reads mail, calendars, Teams chats, and Drive files, manages meetings, and drafts email for review.",
              "detail": "Email stays a draft · a person always presses send"
            },
            {
              "icon": "GitBranch",
              "name": "Campus Systems",
              "text": "Kuali Build forms and approvals, GitHub for code, and n8n workflows that keep running after the conversation ends.",
              "detail": "Five connectors installed in the current build"
            },
            {
              "icon": "Server",
              "name": "Campus and Commercial Models",
              "text": "Campus-hosted open models keep sensitive work on UC San Diego infrastructure; leading commercial models are there when a task needs them.",
              "detail": "TritonAI On-Prem and TritonAI Cloud in one app"
            }
          ]
        },
        {
          "label": "What keeps it safe",
          "color": "#182B49",
          "items": [
            {
              "icon": "ShieldCheck",
              "name": "Approvals",
              "text": "Supervised, Auto, and Full access modes set how far it goes on its own; consequential steps wait for a yes.",
              "detail": "The person stays accountable for every action"
            },
            {
              "icon": "Shield",
              "name": "Protected Keys",
              "text": "Sign-ins and keys sit in the computer's secure store. The AI works through them without ever seeing them.",
              "detail": "No passwords pasted into prompts"
            },
            {
              "icon": "Building2",
              "name": "Campus-Managed",
              "text": "Code-signed, updated with one click, and governed by a TritonAI policy, with UC San Diego branding and accessibility built in.",
              "detail": "One supported app instead of a dozen personal tools"
            }
          ]
        }
      ],
      "footnote": "Features from the current nightly build. A non-programmer administrator used it to build a complete desktop app, the OnBase API Explorer."
    },
    "claimNote": "Source: TritonAI Harness nightly build installed on a TritonAI workstation (integrations, model catalog, and settings inspected Sep 22, 2026) · team knowledge vault · reviewed Sep 22, 2026",
    "audiences": [
      "all",
      "PK"
    ]
  },
  {
    "id": 202.7,
    "slug": "instructional-ai-tutor",
    "type": "content",
    "layout": "solution-showcase",
    "title": "Instructional AI: The AI Tutor in Canvas",
    "subtitle": "TritonGPT-powered tutors, configured and controlled by the instructor",
    "backgroundColor": "#F5F0E6",
    "imageSrc": "/media/instructional-ai-page.png",
    "managerLabel": "Instructional AI: AI Tutor in Canvas",
    "managerSummary": "Overview of the Canvas-native TritonGPT AI Tutor from tritonai.ucsd.edu/tritongpt/instruction.html: instructor-selected sources, Socratic or directive mode, and 2025-2026 pilot survey results.",
    "content": [
      {
        "heading": "Native to Canvas, Instructor-Controlled",
        "text": "One click from the course material, grounded only in instructor-selected Canvas pages and files, Google Drive folders, and approved websites. Hold back assignments and study guides; the tutor learns and unlearns as content changes."
      },
      {
        "heading": "Socratic or Directive",
        "text": "Guide students to explain their reasoning, or give direct explanations. Separate tutors per unit, lab section, or study purpose."
      }
    ],
    "stats": [
      {
        "label": "Helped learning",
        "value": "81%"
      },
      {
        "label": "Easy to use",
        "value": "86%"
      },
      {
        "label": "Want it again",
        "value": "67%"
      }
    ],
    "claimNote": "Source: tritonai.ucsd.edu/tritongpt/instruction.html · 2025-2026 pilot, 68 student survey responses · reviewed Sep 21, 2026",
    "audiences": [
      "PK"
    ]
  },
  {
    "id": 202.8,
    "slug": "instructional-ai-tutor-demo",
    "type": "video",
    "content": [],
    "title": "Demo: Setting Up an AI Tutor in Canvas",
    "managerLabel": "Video: AI Tutor setup in Canvas (Sep 2026)",
    "managerSummary": "Screen capture (1m48s, Sep 2026) of the TritonGPT AI Tutor being set up inside a Canvas course: choosing the teaching style, connecting Canvas pages and files as knowledge sources, and deploying the tutor. Source: 2026-09_TritonAIInstructionalPilot_v1.mp4, re-encoded for the deck.",
    "videoSrc": "/media/instructional-ai-tutor-demo.mp4",
    "poster": "/media/instructional-ai-tutor-demo-poster.jpg",
    "videoLoop": false,
    "videoClearNav": true,
    "hideDemoBadge": true,
    "audiences": [
      "PK"
    ]
  },
  {
    "id": 202,
    "slug": "tritonai-harness-sessions",
    "type": "content",
    "content": [],
    "title": "TritonAI Harness Adoption: Sessions",
    "subtitle": "Weekly sessions since launch (Jul-Sep 2026)",
    "layout": "analytics-chart",
    "backgroundColor": "#F5F0E6",
    "chartData": {
      "title": "How often people use the Harness: weekly sessions since launch",
      "xAxis": [
        "17 Jul",
        "24 Jul",
        "31 Jul",
        "7 Aug",
        "14 Aug",
        "21 Aug",
        "28 Aug",
        "4 Sep",
        "11 Sep",
        "18 Sep"
      ],
      "headline": "Weekly sessions more than tripled from the first full week to a record 640 in the week through September 18, with adoption stepping up rather than plateauing.",
      "insights": [
          {
            "icon": "Layers",
            "stat": "3.5K sessions",
            "label": "Total sessions since the July launch",
            "color": "#00629B"
          },
          {
            "icon": "BarChart3",
            "stat": "~390 / week",
            "label": "Average weekly sessions across the nine full weeks since launch",
            "color": "#6E963B"
          },
          {
            "icon": "TrendingUp",
            "stat": "3.2x growth",
            "label": "Weekly sessions, first full week (200) to latest full week (640)",
            "color": "#FC8900"
          }
        ],
      "footnote": "A session is counted each time the Harness starts a model session on a user's computer. Approximate weekly counts through September 18, 2026, from Harness usage telemetry.",
      "xAxisTitle": "Week (approximate counts)",
      "yAxis": [
        "800",
        "700",
        "600",
        "500",
        "400",
        "300",
        "200",
        "100",
        "0"
      ],
      "maxValue": 800,
      "series": [
        {
          "name": "Sessions (Weekly)",
          "color": "#00629B",
          "data": [
            0,
            200,
            310,
            280,
            390,
            350,
            590,
            410,
            355,
            640
          ],
          "areaFill": true
        }
      ]
    },
    "audiences": [
      "internal",
      "technical",
      "all",
      "PK",
      "regent"
    ]
  },
  {
    "id": 203,
    "slug": "tritonai-harness-prompts",
    "type": "content",
    "content": [],
    "title": "TritonAI Harness Adoption: Prompts",
    "subtitle": "Weekly prompts since launch (Jul-Sep 2026)",
    "layout": "analytics-chart",
    "backgroundColor": "#F5F0E6",
    "chartData": {
      "title": "How much work runs through the Harness: weekly prompts since launch",
      "xAxis": [
        "17 Jul",
        "24 Jul",
        "31 Jul",
        "7 Aug",
        "14 Aug",
        "21 Aug",
        "28 Aug",
        "4 Sep",
        "11 Sep",
        "18 Sep"
      ],
      "headline": "Prompts tripled alongside sessions while depth of use held just under 3 prompts per session, so new users are doing real work, not just trying the app once.",
      "insights": [
          {
            "icon": "Zap",
            "stat": "9.7K prompts",
            "label": "Total prompts sent to models since the July launch",
            "color": "#00A99D"
          },
          {
            "icon": "RefreshCw",
            "stat": "~2.8 per session",
            "label": "Prompts per session, steady from July through September",
            "color": "#00629B"
          },
          {
            "icon": "TrendingUp",
            "stat": "1,800 in a week",
            "label": "Record week through September 18, 3.2x the first full week (570)",
            "color": "#FC8900"
          }
        ],
      "footnote": "A prompt is counted each time a user sends a turn to a model through the Harness. Approximate weekly counts through September 18, 2026, from Harness usage telemetry.",
      "xAxisTitle": "Week (approximate counts)",
      "yAxis": [
        "2,000",
        "1,750",
        "1,500",
        "1,250",
        "1,000",
        "750",
        "500",
        "250",
        "0"
      ],
      "maxValue": 2000,
      "series": [
        {
          "name": "Prompts (Weekly)",
          "color": "#00A99D",
          "data": [
            0,
            570,
            800,
            830,
            830,
            960,
            1600,
            1180,
            950,
            1800
          ],
          "areaFill": true
        }
      ]
    },
    "audiences": [
      "internal",
      "technical",
      "all",
      "PK",
      "regent"
    ]
  },
  {
    "id": 24,
    "slug": "campus-app-hosting",
    "type": "content",
    "layout": "hosting-pipeline",
    "title": "Campus App Hosting",
    "subtitle": "What happens after you build — the hosting path for campus apps",
    "contextNote": "Step 4 of the Citizen Developer Program API path",
    "backgroundColor": "#F5F0E6",
    "pipelineSteps": [
      {
        "number": "1",
        "name": "Prototype",
        "description": "Build locally with Claude Code, CODEX, TritonAI, or curated ITS templates through the Citizen Developer Program API path",
        "icon": "Code",
        "color": "#00629B"
      },
      {
        "number": "2",
        "name": "Apply",
        "description": "Submit department sponsor, technical POC, audience, and data classification",
        "icon": "FileText",
        "color": "#006A96"
      },
      {
        "number": "3",
        "name": "Review",
        "description": "Automated checks plus guided ITS review of data sensitivity, restricted APIs, and stack fit",
        "icon": "ClipboardCheck",
        "color": "#00C6D7"
      },
      {
        "number": "4",
        "name": "Deploy",
        "description": "Campus-only hosting with SSO, logging, and network controls — available on campus or VPN",
        "icon": "Globe",
        "color": "#FFCD00"
      },
      {
        "number": "5",
        "name": "Operate",
        "description": "Department supports the app; ITS manages platform health and may remove non-compliant apps",
        "icon": "RefreshCw",
        "color": "#FC8900"
      },
      {
        "number": "6",
        "name": "Promote",
        "description": "High-value apps graduate to enterprise support; unsupported apps are retired",
        "icon": "TrendingUp",
        "color": "#6E963B"
      }
    ],
    "ownership": {
      "its": {
        "title": "ITS Owns",
        "items": [
          "Templates & Standards",
          "Hosting, SSO & Logs",
          "Baseline Risk Review",
          "Right to Remove Apps"
        ],
        "color": "#00629B"
      },
      "builder": {
        "title": "Department Owns",
        "items": [
          "App Logic & Dependencies",
          "Accessibility & Testing",
          "End-User Support",
          "Named Technical POC"
        ],
        "color": "#FFCD00"
      }
    },
    "boundaries": {
      "whatItIs": {
        "items": [
          "Department Workflows",
          "Single-Purpose Tools"
        ],
        "color": "#00629B"
      },
      "whatItIsNot": {
        "items": [
          "Public Websites",
          "HIPAA Workloads",
          "Payment Processing"
        ],
        "color": "#B56200"
      }
    },
    "audiences": [
      "all",
      "internal",
      "public"
    ]
  },
  {
    "id": 24.3,
    "slug": "harness-memory-architecture",
    "type": "content",
    "content": [],
    "layout": "harness-definition",
    "variant": "harness-memory-architecture",
    "marker": "MEMORY",
    "parts": [
      {
        "text": "A governed memory pipeline turns daily evidence into "
      },
      {
        "text": "durable judgment",
        "accent": true
      },
      {
        "text": "."
      }
    ],
    "subhead": "Evidence is curated, retrieved selectively, and written back only after review.",
    "sources": [
      {
        "label": "Daily evidence",
        "sub": "email, calendar, transcripts",
        "icon": "calendar",
        "color": "#0d5f93"
      },
      {
        "label": "Recent context",
        "sub": "commitments, open work, decisions",
        "icon": "observe",
        "color": "#0d5f93"
      },
      {
        "label": "Human correction",
        "sub": "what changed, what matters, why",
        "icon": "people",
        "color": "#0d5f93"
      }
    ],
    "knowledgeLayers": [
      {
        "label": "Curation",
        "sub": "promote signal; reject noise",
        "icon": "pipeline",
        "color": "#6f9363"
      },
      {
        "label": "Wiki + graph",
        "sub": "people, projects, relationships",
        "icon": "mcp",
        "color": "#6f9363"
      },
      {
        "label": "Provenance",
        "sub": "source, date, owner",
        "icon": "library",
        "color": "#6f9363"
      },
      {
        "label": "Freshness",
        "sub": "review, reconcile, expire",
        "icon": "template",
        "color": "#6f9363"
      }
    ],
    "actions": [
      {
        "label": "Selective retrieval",
        "sub": "load only what this task needs",
        "icon": "reasoning",
        "color": "#d47a5f"
      },
      {
        "label": "Grounded action",
        "sub": "brief, decide, build, remind",
        "icon": "code",
        "color": "#d47a5f"
      },
      {
        "label": "Write-back proposal",
        "sub": "offer updates for human review",
        "icon": "chat",
        "color": "#d47a5f"
      }
    ],
    "jobs": [],
    "audiences": [
      "all",
      "internal",
      "cabinet",
      "citizen",
      "LMU"
    ],
    "sourcesLabel": "Evidence + daily context",
    "coreKicker": "Curation + durable memory",
    "coreTitle": "Daily signals become reviewed, retrievable context.",
    "coreFootnote": "promote signal · preserve provenance · check freshness · expire stale context",
    "actionsLabel": "Retrieve → act → propose",
    "bottomLineLabel": "TRUST RAIL",
    "bottomLine": "Provenance · freshness · privacy · human correction"
  },
  {
    "id": 24.4,
    "slug": "harness-memory-scale-ucsd",
    "type": "content",
    "content": [],
    "layout": "harness-definition",
    "variant": "harness-memory-scale",
    "marker": "SCALE",
    "parts": [
      {
        "text": "Memory scales through "
      },
      {
        "text": "explicit promotion",
        "accent": true
      },
      {
        "text": ", not automatic copying."
      }
    ],
    "subhead": "Personal → Team Shared → Agent Integration",
    "audiences": [
      "all",
      "internal",
      "cabinet",
      "citizen"
    ],
    "stages": [
      {
        "kicker": "PRIVATE BY DEFAULT",
        "label": "Personal",
        "body": "Each person’s agent keeps isolated working memory and retrieves it only for that person’s tasks.",
        "items": [
          "own evidence and corrections",
          "own wiki and graph context",
          "no automatic upward sharing"
        ],
        "color": "#0d5f93"
      },
      {
        "kicker": "REVIEWED SHARING",
        "label": "Team Shared",
        "body": "People choose what becomes reusable team context; reviewed proposals enter shared vaults and runbooks.",
        "items": [
          "opt-in contribution",
          "named reviewer and owner",
          "freshness and expiry checks"
        ],
        "color": "#2563eb"
      },
      {
        "kicker": "GOVERNED USE",
        "label": "Agent Integration",
        "body": "Agents retrieve approved shared context and propose updates without silently rewriting institutional memory.",
        "items": [
          "selective retrieval",
          "scoped permissions",
          "auditable write-back proposals"
        ],
        "color": "#6E963B"
      }
    ],
    "aggregationRule": "Departments and campus services receive approved aggregates and patterns—not copies of personal memory.",
    "governingLine": "Agents propose; humans promote."
  },
  {
    "id": 24.45,
    "slug": "a-meeting-becomes-memory-and-then-action",
    "type": "content",
    "content": [],
    "layout": "harness-definition",
    "variant": "harness-memory-action-loop",
    "marker": "MEMORY · ACTION LOOP",
    "parts": [
      {
        "text": "A meeting becomes memory—"
      },
      {
        "text": "and then action",
        "accent": true
      },
      {
        "text": "."
      }
    ],
    "subhead": "A reviewed path from raw transcript to reusable institutional context.",
    "steps": [
      {
        "label": "Transcript",
        "body": "Raw conversation and source evidence.",
        "color": "#0d5f93"
      },
      {
        "label": "Debrief",
        "body": "Summary, open questions, and what changed.",
        "color": "#0076a8"
      },
      {
        "label": "Decision + owner",
        "body": "Commitment, accountable person, and due date.",
        "color": "#009cad"
      },
      {
        "label": "Reviewed proposal",
        "body": "Draft memory update with provenance.",
        "color": "#6E963B"
      },
      {
        "label": "Wiki + graph",
        "body": "Approved facts and relationships are promoted.",
        "color": "#4f7f38"
      },
      {
        "label": "Briefing or reminder",
        "body": "Relevant context returns when needed.",
        "color": "#C69214"
      },
      {
        "label": "Artifact",
        "body": "A document, slide, task, or working tool.",
        "color": "#d47a5f"
      }
    ],
    "reviewRule": "The transcript is evidence, not memory. A person reviews the proposed decision, owner, and durable update before promotion.",
    "outcome": "Evidence → judgment → follow-through",
    "audiences": [
      "all",
      "technical",
      "citizen",
      "internal",
      "conference"
    ]
  },
  {
    "id": 24.5,
    "slug": "memory-quality-is-an-operational-service",
    "type": "content",
    "content": [],
    "layout": "harness-definition",
    "variant": "harness-memory-health",
    "marker": "MEMORY · OPERATIONS",
    "parts": [
      {
        "text": "Memory quality is an "
      },
      {
        "text": "operational service",
        "accent": true
      },
      {
        "text": "."
      }
    ],
    "subhead": "Mission Control monitors whether trusted context is current, complete, and promotable.",
    "signals": [
      {
        "kicker": "FRESHNESS",
        "label": "Source freshness",
        "body": "Has the source changed since the memory was last reviewed?",
        "color": "#0d5f93"
      },
      {
        "kicker": "PIPELINE",
        "label": "Missing enrichment",
        "body": "Did a transcript, feed, or reconciliation job fail to run?",
        "color": "#0076a8"
      },
      {
        "kicker": "CURATION",
        "label": "Stale wiki pages",
        "body": "Which pages are past their review date or missing an owner?",
        "color": "#2563eb"
      },
      {
        "kicker": "CONSISTENCY",
        "label": "Graph/wiki drift",
        "body": "Do facts and relationships disagree across durable stores?",
        "color": "#6E963B"
      },
      {
        "kicker": "PROMOTION",
        "label": "Failed promotion",
        "body": "Which reviewed proposals did not reach their approved destination?",
        "color": "#C69214"
      },
      {
        "kicker": "ALERTING",
        "label": "Reconciliation + alerts",
        "body": "Who needs to correct, approve, or retire the affected context?",
        "color": "#d47a5f"
      }
    ],
    "operatingLoop": [
      "Observe",
      "Detect drift",
      "Reconcile",
      "Alert + resolve"
    ],
    "audiences": [
      "all",
      "technical",
      "citizen",
      "internal"
    ]
  },
  {
    "id": 24.6,
    "slug": "harness-perf-review-demo",
    "type": "video",
    "content": [],
    "videoSrc": "/media/screen-recording-2026-06-03-trimmed-hardcut-1m48-3m15-2.0x.mp4",
    "demoLabel": "Performance Review Evaluator — Evidence to Feedback",
    "videoAutoPlay": true,
    "videoLoop": false,
    "audiences": [
      "all",
      "internal",
      "cabinet",
      "citizen"
    ]
  },
  {
    "id": 25,
    "slug": "campus-app-hosting-intake",
    "type": "content",
    "content": [],
    "layout": "harness-definition",
    "variant": "harness-campus-hosting",
    "marker": "HOSTING",
    "aliases": [
      "cabinet-harness-11d-campus-app-hosting-intake"
    ],
    "parts": [
      {
        "text": "Built artifacts need a "
      },
      {
        "text": "hosting lane",
        "accent": true
      },
      {
        "text": "."
      }
    ],
    "subhead": "Tiered intake for agentic builds — from individual desktops to enterprise. Volume drops as governance increases.",
    "hostingTiers": [
      {
        "tierLabel": "Tier 0",
        "users": "Individual Users",
        "volume": "~1000+/y",
        "color": "#4f7f38",
        "softColor": "#c8dac1",
        "fill": "#eef6ea",
        "process": "Citizen-Initiated Development",
        "userDeployments": [
          {
            "label": "User Desktop / Laptop",
            "tools": [
              "Claude Code",
              "CODEX",
              "Onyx Craft + OpenCode",
              "Campus Jupyter + OpenCode"
            ]
          },
          {
            "label": "User Sandbox",
            "tools": [
              "Claude Code",
              "CODEX",
              "TritonAI"
            ],
            "note": "May be required for some API/MCP tooling"
          }
        ]
      },
      {
        "tierLabel": "Tier 1",
        "users": "Scattered Users",
        "volume": "~200/y",
        "color": "#0076a8",
        "softColor": "#b9d4e6",
        "fill": "#e7f0f7",
        "review": "Citizen App Risk / Scope Review",
        "deployment": "Citizen-Curated Deployment",
        "domain": "*.apps.ucsd.edu",
        "recurring": "Recurring Risk / Scope Review"
      },
      {
        "tierLabel": "Tier 2",
        "users": "Many Users",
        "volume": "~20/y",
        "color": "#009cad",
        "softColor": "#b9e0e5",
        "fill": "#e6f6f8",
        "review": "TritonAI Tools & Rapid Dev",
        "deployments": [
          {
            "name": "TritonAI Dev",
            "domain": "*.tritonai.ucsd.edu"
          },
          {
            "name": "Rapid ITS Dev",
            "domain": "*.ucsd.edu"
          }
        ],
        "recurring": "Recurring Risk / Scope Review"
      },
      {
        "tierLabel": "Tier 3",
        "users": "Campus-Wide Usage",
        "volume": "~1-5/y",
        "color": "#00629b",
        "softColor": "#9eb9d6",
        "fill": "#dfeaf3",
        "review": "Enterprise Architecture / Dev",
        "deployment": "Traditional Enterprise Dev / Deployment",
        "domain": "iPaaS Patterns"
      }
    ],
    "audiences": [
      "all",
      "internal",
      "public",
      "ASU-GSV",
      "executive",
      "regent"
    ]
  },
  {
    "id": 26,
    "slug": "agent-engineering-strategy",
    "type": "content",
    "layout": "agent-dev-strategy",
    "title": "Agent Engineering Strategy",
    "subtitle": "CODEX and Claude Code as primary engineering interfaces — with Gemini Antigravity also supported",
    "backgroundColor": "#F5F0E6",
    "recharge": {
      "title": "Campus Recharge + On-Prem Controls",
      "text": "Faculty and staff leverage a managed recharge service for LLM API usage, backed by UC San Diego institutional agreements and on-prem governance."
    },
    "platforms": [
      "AWS",
      "Azure",
      "GCP"
    ],
    "models": [
      {
        "name": "CODEX",
        "vendor": "OpenAI",
        "icon": "CheckCircle",
        "primary": true
      },
      {
        "name": "Claude Code",
        "vendor": "Anthropic",
        "icon": "Brain",
        "primary": true
      },
      {
        "name": "Gemini Antigravity",
        "vendor": "Google",
        "icon": "Star",
        "primary": false
      }
    ],
    "codex": {
      "brand": "OpenAI",
      "title": "CODEX: Autonomous Delegation",
      "tag": "Command Center",
      "strengths": [
        "High-correctness execution for self-contained software tasks.",
        "Parallel isolated environments for independent workstreams.",
        "Strong fit where accuracy and verification are non-negotiable."
      ]
    },
    "claude": {
      "brand": "Anthropic",
      "title": "Claude Code: Collaborative Coordination",
      "tag": "Open Office",
      "strengths": [
        "Cross-tool coordination across GitHub, docs, chat, and planning tools.",
        "Handles interdependent work where teams and agents must stay aligned.",
        "Best for human-in-the-loop delivery with rapid iteration."
      ]
    },
    "routingFactors": [
      {
        "factor": "Error Tolerance",
        "codex": "Use CODEX when correctness and autonomous recovery are critical.",
        "claude": "Use Claude Code when iterative drafting and review are acceptable."
      },
      {
        "factor": "Environment Scope",
        "codex": "Prefer CODEX for self-contained repo or dataset execution.",
        "claude": "Prefer Claude Code for workflows spanning multiple systems."
      },
      {
        "factor": "Task Dependencies",
        "codex": "Best for independent tasks that can run in parallel.",
        "claude": "Best for interdependent outputs that require coordination."
      }
    ],
    "audiences": [
      "all",
      "public",
      "internal"
    ]
  },
  {
    "id": 27,
    "slug": "the-flywheel-in-action-pdf-remediator",
    "type": "content",
    "layout": "flywheel-case-study",
    "title": "The Flywheel in Action: PDF Remediator",
    "subtitle": "How a staff member — not an engineer — solved a campus-wide compliance challenge with AI",
    "backgroundColor": "#F5F0E6",
    "flywheelStages": [
      {
        "name": "Identify Problem",
        "shortLabel": "Identify",
        "description": "Title II requires accessible PDFs, but the volume is massive and the people publishing them aren't accessibility experts.",
        "icon": "Target",
        "color": "#00629B"
      },
      {
        "name": "Build with AI",
        "shortLabel": "Build",
        "description": "A staff member used Claude Code and CODEX through the Citizen Developer Program API path to build the solution — no engineering background required.",
        "icon": "Code",
        "color": "#00C6D7"
      },
      {
        "name": "Host on Campus",
        "shortLabel": "Host",
        "description": "Browser-first, no database, SSO-ready — maps directly to the Campus App Hosting pipeline and shared responsibility model.",
        "icon": "Globe",
        "color": "#FC8900"
      },
      {
        "name": "Solve & Promote",
        "shortLabel": "Scale",
        "description": "Hours of manual Acrobat work reduced to minutes; non-experts get clear guidance; compliance documentation is built in.",
        "icon": "TrendingUp",
        "color": "#6E963B"
      }
    ],
    "impactMetrics": [
      {
        "value": "17+",
        "label": "Automated Checks",
        "sub": "9 categories"
      },
      {
        "value": "Hours → Min",
        "label": "Time Savings",
        "sub": "Per document"
      },
      {
        "value": "Built-in",
        "label": "Compliance Evidence",
        "sub": "Auditable packs"
      }
    ],
    "videoSrc": "/media/mobile/pdf-remediator-1.6x.mp4",
    "poster": "/media/posters/pdf-remediator.jpg",
    "demoLabel": "PDF Remediator Demo",
    "toolHighlights": [
      "veraPDF Validation",
      "PDF/UA Standard",
      "Evidence Packs"
    ],
    "keyMessage": "Identified by someone close to the work, built with AI tools, ready for lightweight review and campus-only deployment",
    "audiences": [
      "all",
      "internal",
      "ASU-GSV",
      "executive",
      "regent"
    ]
  },
  {
    "id": 27.02,
    "slug": "the-flywheel-in-action-biobib-formatter",
    "type": "content",
    "layout": "flywheel-case-study",
    "title": "The Flywheel in Action: BioBib Formatter",
    "subtitle": "Turning a faculty CV into a UCSD Academic Biography and Bibliography draft with AI-routed review",
    "backgroundColor": "#F5F0E6",
    "flywheelStages": [
      {
        "name": "Identify Problem",
        "shortLabel": "Identify",
        "description": "Academic personnel workflows depend on detailed BioBib formatting, but source CVs vary widely and require time-consuming translation into UCSD format.",
        "icon": "Target",
        "color": "#00629B"
      },
      {
        "name": "Build with AI",
        "shortLabel": "Build",
        "description": "The app splits a Word CV into review parts, routes section work through TritonAI, and keeps notes for items that still need human confirmation.",
        "icon": "Code",
        "color": "#00C6D7"
      },
      {
        "name": "Host on Campus",
        "shortLabel": "Host",
        "description": "A browser-first UC San Diego interface gives faculty and academic personnel teams a lightweight path from upload to downloadable Word output.",
        "icon": "Globe",
        "color": "#FC8900"
      },
      {
        "name": "Solve & Promote",
        "shortLabel": "Scale",
        "description": "Standardized drafts reduce manual reformatting and create a repeatable pattern for document-heavy academic workflows.",
        "icon": "TrendingUp",
        "color": "#6E963B"
      }
    ],
    "impactMetrics": [
      {
        "value": "20",
        "label": "Review Parts",
        "sub": "Section-level routing"
      },
      {
        "value": ".docx",
        "label": "Output",
        "sub": "BioBib draft"
      },
      {
        "value": "UCSD",
        "label": "Workflow",
        "sub": "Academic personnel"
      }
    ],
    "videoSrc": "/media/product-previews/biobib-formatter-preview.mp4",
    "poster": "/media/product-previews/biobib-formatter-poster.png",
    "demoLabel": "BioBib Formatter Preview",
    "toolHighlights": [
      "Word CV Input",
      "Section Review",
      "TritonAI Routing"
    ],
    "keyMessage": "Another document-heavy campus workflow becomes a focused AI-assisted tool instead of a one-off manual process",
    "audiences": [
      "all",
      "public",
      "internal",
      "executive",
      "regent",
      "citizen"
    ]
  },
  {
    "id": 27.04,
    "slug": "the-flywheel-in-action-ai-use-case-meeting",
    "type": "content",
    "layout": "flywheel-case-study",
    "title": "The Flywheel in Action: AI Use Case Meeting",
    "subtitle": "A full-stack platform for collecting, scheduling, and archiving campus AI knowledge-sharing sessions",
    "backgroundColor": "#F5F0E6",
    "flywheelStages": [
      {
        "name": "Identify Problem",
        "shortLabel": "Identify",
        "description": "AI practices were spreading across campus faster than centralized teams could manually collect, schedule, and redistribute examples.",
        "icon": "Target",
        "color": "#00629B"
      },
      {
        "name": "Build with AI",
        "shortLabel": "Build",
        "description": "A session management app captures presenter submissions, meeting length, topic context, upcoming sessions, and archive metadata.",
        "icon": "Code",
        "color": "#00C6D7"
      },
      {
        "name": "Host on Campus",
        "shortLabel": "Host",
        "description": "The public UC San Diego front end gives staff, faculty, and researchers a simple way to participate without requiring a separate event system.",
        "icon": "Globe",
        "color": "#FC8900"
      },
      {
        "name": "Solve & Promote",
        "shortLabel": "Scale",
        "description": "A repeatable forum turns individual experiments into shared institutional learning, with agendas and recordings becoming reusable assets.",
        "icon": "TrendingUp",
        "color": "#6E963B"
      }
    ],
    "impactMetrics": [
      {
        "value": "Biweekly",
        "label": "Cadence",
        "sub": "Every other Friday"
      },
      {
        "value": "5-60",
        "label": "Minutes",
        "sub": "Presenter-selected"
      },
      {
        "value": "All",
        "label": "Audience",
        "sub": "Staff, faculty, researchers"
      }
    ],
    "videoSrc": "/media/product-previews/ai-use-case-meeting-preview.mp4",
    "poster": "/media/product-previews/ai-use-case-meeting-poster.png",
    "demoLabel": "AI Use Case Meeting Preview",
    "toolHighlights": [
      "Presenter Intake",
      "Agenda Generation",
      "Recording Archive"
    ],
    "keyMessage": "The same product pattern can support community learning, not just individual automation",
    "audiences": [
      "all",
      "public",
      "internal",
      "executive",
      "regent",
      "citizen"
    ]
  },
  {
    "id": 27.06,
    "slug": "the-flywheel-in-action-dissertation-formatter",
    "type": "content",
    "layout": "flywheel-case-study",
    "title": "The Flywheel in Action: Dissertation Formatter",
    "subtitle": "Checking UCSD GEPA dissertation and thesis formatting rules before students reach a manual review bottleneck",
    "backgroundColor": "#F5F0E6",
    "flywheelStages": [
      {
        "name": "Identify Problem",
        "shortLabel": "Identify",
        "description": "Dissertation and thesis formatting issues create avoidable back-and-forth for students and graduate education reviewers near filing deadlines.",
        "icon": "Target",
        "color": "#00629B"
      },
      {
        "name": "Build with AI",
        "shortLabel": "Build",
        "description": "The agent validates Word documents against UCSD GEPA rules, auto-corrects common issues, and separates results by what was fixed versus what needs review.",
        "icon": "Code",
        "color": "#00C6D7"
      },
      {
        "name": "Host on Campus",
        "shortLabel": "Host",
        "description": "A UC San Diego-branded upload workflow keeps the experience simple: choose document type, upload a .docx, run checks, and download the result.",
        "icon": "Globe",
        "color": "#FC8900"
      },
      {
        "name": "Solve & Promote",
        "shortLabel": "Scale",
        "description": "Students get earlier feedback and GEPA can reserve expert review time for exceptions, policy judgment, and edge cases.",
        "icon": "TrendingUp",
        "color": "#6E963B"
      }
    ],
    "impactMetrics": [
      {
        "value": "84",
        "label": "Rules Checked",
        "sub": "13 categories"
      },
      {
        "value": "17+",
        "label": "Auto-Fixes",
        "sub": "Common issues"
      },
      {
        "value": "3",
        "label": "Result Buckets",
        "sub": "Fixed, action, verify"
      }
    ],
    "videoSrc": "/media/product-previews/dissertation-formatter-preview.mp4",
    "poster": "/media/product-previews/dissertation-formatter-poster.png",
    "demoLabel": "Dissertation Formatter Preview",
    "toolHighlights": [
      "GEPA Rules",
      "Auto-Corrections",
      "Compliance Report"
    ],
    "keyMessage": "Policy-heavy review becomes a guided self-service workflow, while expert review remains focused where it matters",
    "audiences": [
      "all",
      "public",
      "internal",
      "executive",
      "regent",
      "citizen"
    ]
  },
  {
    "id": 27.1,
    "slug": "the-new-workforce-competency",
    "type": "content",
    "layout": "bold-manifesto",
    "headline": "The skill isn't using AI.\nIt's building with it.",
    "headlineAccent": "building",
    "evidence": [
      {
        "claim": "Non-coders building > engineers adapting",
        "detail": "Two-thirds believe non-coders building with code will have bigger long-term impact than engineers changing how they code.",
        "color": "#00629B",
        "barWidth": 66
      },
      {
        "claim": "93% already use multiple AI models",
        "detail": "87% of organizations have wide or selective AI access. Graduates who can't work with AI are already behind.",
        "color": "#00C6D7",
        "barWidth": 93
      },
      {
        "claim": "Domain experts build the best solutions",
        "detail": "Palantir CTO: 'Incredible AI developers who aren't formally trained computer scientists — they've always been there.'",
        "color": "#6E963B",
        "barWidth": 72
      },
      {
        "claim": "Entrepreneurship cost → zero",
        "detail": "The marginal cost of starting a business has never been lower. Anthropic: economic benefit skews toward entrepreneurs and side-project workers.",
        "color": "#FC8900",
        "barWidth": 80
      }
    ],
    "hidden": true,
    "audiences": [
      "all"
    ]
  },
  {
    "id": 27.2,
    "slug": "preparing-the-ai-ready-graduate",
    "type": "content",
    "layout": "feature-grid",
    "title": "Preparing the AI-Ready Graduate",
    "subtitle": "A layered framework for workforce-ready AI education",
    "backgroundColor": "#F5F0E6",
    "content": [
      {
        "heading": "AI Literacy & Ethics",
        "text": "How AI actually works, its limitations, biases, and appropriate use boundaries. The human-to-machine judgment of when to delegate vs. stay hands-on.",
        "icon": "BookOpen"
      },
      {
        "heading": "Domain-Specific AI Application",
        "text": "AI tools embedded in discipline-specific workflows — research, analysis, creative work. Faculty-controlled knowledge boundaries ensure academic integrity.",
        "icon": "Layers"
      },
      {
        "heading": "Building & Problem-Solving",
        "text": "Low-code tool creation, identifying pain points, prototyping solutions. Working with AI coding agents as collaborative partners — not just using pre-built apps.",
        "icon": "Code"
      },
      {
        "heading": "Entrepreneurial Capacity",
        "text": "Launching ventures at near-zero cost, managing AI agent teams, building a portfolio of what you've created. The marginal cost of starting a business is approaching zero.",
        "icon": "Rocket"
      },
      {
        "heading": "Continuous Reskilling Mindset",
        "text": "The job you graduate into won't be the job you have in five years. Traditional courses and badges aren't enough — graduates need the capacity to continuously adapt.",
        "icon": "RefreshCw"
      },
      {
        "heading": "Portfolio Over Resume",
        "text": "Show what you built, not what you studied. In an AI-enabled economy, demonstrable capability matters more than credentials on paper.",
        "icon": "Star"
      }
    ],
    "hidden": true,
    "audiences": [
      "all"
    ]
  },
  {
    "id": 22,
    "slug": "from-tritongpt-to-tritonai",
    "type": "content",
    "content": [],
    "layout": "harness-definition",
    "variant": "harness-citizen-ecosystem",
    "marker": "CITIZEN DEVELOPER PROGRAM",
    "hideSpine": true,
    "compactProgramLayout": true,
    "spineActive": "action",
    "parts": [
      {
        "text": "TritonAI supports the "
      },
      {
        "text": "Citizen Developer Program",
        "accent": true
      },
      {
        "text": "."
      }
    ],
    "subhead": "A concrete set of artifacts units can use to build, reuse, and operate AI-enabled applications safely.",
    "backgroundColor": "#F5F0E6",
    "center": {
      "kicker": "OVERARCHING HARNESS",
      "title": "TritonAI",
      "body": "The harness solution that gives citizen developers one place to compose apps, use approved components, and route work through TritonAI."
    },
    "interfaceImage": "/media/tritonai-craft-interface.png",
    "interfaceImageAlt": "TritonAI interface screenshot",
    "interfaceCaption": "TritonAI is the working harness where the Citizen Developer Program components show up in the build surface.",
    "kitArtifacts": [
      {
        "title": "Developer APIs",
        "label": "model and tool access",
        "body": "Program participants get governed API access for campus-authenticated model calls, app services, and automation workflows.",
        "icon": "api",
        "tone": "blue"
      },
      {
        "title": "Embedded Skills Library",
        "label": "inside TritonAI",
        "body": "Reusable UC San Diego skills, task playbooks, and workflow instructions are built into the harness instead of living off to the side.",
        "icon": "library",
        "tone": "coral"
      },
      {
        "title": "MCP Service Hub",
        "label": "personal + enterprise context",
        "body": "Connectors expose approved personal and enterprise context with scoped access, identity, and audit boundaries.",
        "icon": "mcp",
        "tone": "green"
      },
      {
        "title": "Templates & Frameworks",
        "label": "UCSD branded front ends",
        "body": "Supported starting points for front-end development, including UC San Diego branding and technologies such as Next.js.",
        "icon": "template",
        "tone": "gold"
      }
    ],
    "governanceLayer": {
      "title": "Observability Tools",
      "label": "governance layer",
      "body": "Monitor what citizen developers are building and running across the program.",
      "items": [
        "usage",
        "tool calls",
        "model routing",
        "cost",
        "reliability",
        "policy signals"
      ]
    },
    "pillars": [
      {
        "title": "Build workflows",
        "label": "create",
        "body": "Agent Builder, TritonAI, and Developer APIs help teams turn use cases into working campus tools.",
        "items": [
          "Agent Builder",
          "TritonAI",
          "Developer APIs"
        ],
        "icon": "builder",
        "tone": "blue"
      },
      {
        "title": "Reuse campus components",
        "label": "share",
        "body": "Skills and MCP connectors let teams start from trusted patterns instead of one-off integrations.",
        "items": [
          "Skills Library",
          "MCP Server Hub",
          "Templates"
        ],
        "icon": "library",
        "tone": "coral"
      },
      {
        "title": "Operate safely",
        "label": "govern",
        "body": "The gateway, pre-packaged tools, and observability provide model routing, specialized capabilities, cost tracking, and reliability signals.",
        "items": [
          "Gateway models",
          "Ready tools",
          "Observability"
        ],
        "icon": "observe",
        "tone": "green"
      }
    ],
    "bottomLine": "The visual center is the kit: TritonAI plus the components, context, templates, and monitoring tools made available through the Citizen Developer Program.",
    "bottomLineLabel": "WHAT UNITS RECEIVE",
    "hideBottomLine": true,
    "ecosystem": [
      {
        "title": "Agent Builder",
        "label": "low-code workflows",
        "body": "Guided construction for repeatable automations and agent-backed services.",
        "icon": "builder",
        "tone": "blue"
      },
      {
        "title": "Developer APIs",
        "label": "custom integrations",
        "body": "A paved path for technical teams to build with campus-authenticated models and gateway patterns.",
        "icon": "api",
        "tone": "blue"
      },
      {
        "title": "Skills Library",
        "label": "reusable workflows",
        "body": "Shared instructions, templates, and task playbooks that teams can adapt instead of starting from scratch.",
        "icon": "library",
        "tone": "coral"
      },
      {
        "title": "MCP Server Hub",
        "label": "secure connectors",
        "body": "Reusable bridges to campus systems and enterprise data with auth, scope, and audit built in.",
        "icon": "mcp",
        "tone": "coral"
      },
      {
        "title": "Pre-Packaged Tools Pipeline",
        "label": "ready capabilities",
        "body": "Turnkey services for transcription, captioning, summarization, accessibility, OCR, and other repeatable needs.",
        "icon": "pipeline",
        "tone": "green"
      },
      {
        "title": "Campus App Hosting",
        "label": "production path",
        "body": "A route from prototype to SSO, logging, network controls, and shared support responsibilities.",
        "icon": "container",
        "tone": "green"
      }
    ],
    "gateway": {
      "title": "Gateway models and capabilities",
      "body": "The pre-packaged pipeline is backed by language models plus specialized capabilities available through the gateway.",
      "items": [
        "language models",
        "OCR and document models",
        "research-tuned models",
        "vision and image generation",
        "accessibility services",
        "summarization and extraction"
      ]
    },
    "observability": {
      "title": "Observability wraps the workflow",
      "items": [
        "costing",
        "chargeback",
        "metering",
        "agent behavior",
        "tool calls",
        "reliability"
      ]
    },
    "audiences": [
      "all",
      "internal",
      "public",
      "ASU-GSV",
      "executive",
      "regent"
    ]
  },
  {
    "id": 29,
    "slug": "the-agentic-ai-stack",
    "type": "content",
    "layout": "compound-architecture",
    "title": "The Agentic AI Stack",
    "subtitle": "UC San Diego environment build out to support agentic workflows",
    "backgroundColor": "#F5F0E6",
    "architectureLayers": [
      {
        "name": "Agent Orchestrator",
        "description": "The Brain: Task Planning & Delegation",
        "details": "Receives goals → Breaks into subtasks → Assigns specialized agents → Monitors completion.",
        "color": "#6B9BD1",
        "icon": "Cpu"
      },
      {
        "name": "Model Context Protocol",
        "description": "Universal Connector: Apps ↔ AI",
        "details": [
          {
            "label": "What AI Can Do",
            "text": "Execute actions (send email, approve purchase, run analysis)"
          },
          {
            "label": "What AI Can Know",
            "text": "Access data (employee records, invoices, contracts)"
          }
        ],
        "color": "#8FB89C",
        "icon": "GitBranch"
      },
      {
        "name": "Enterprise Tools",
        "description": "Existing Systems Become Agent Tools",
        "details": "Finance, HR, Research, and Student systems transformed into callable functions agents use to complete work.",
        "color": "#A8C5DD",
        "tools": [
          "Finance",
          "HR",
          "Research",
          "Student"
        ],
        "icon": "Grid3x3"
      },
      {
        "name": "Institutional Knowledge",
        "description": "Governed Memory + Context for Decisions",
        "details": "Curated wiki and graph context with provenance, freshness, privacy controls, and human-approved promotion.",
        "color": "#B8D4A8",
        "tools": [
          "Policies",
          "People + Projects",
          "Decision History",
          "Provenance"
        ],
        "icon": "Database"
      },
      {
        "name": "Agent Teams",
        "description": "How Agents Work Together",
        "details": "Complex workflows require coordination between multiple specialized agents.",
        "structures": [
          {
            "type": "Peer Networks",
            "description": "Agents collaborate as equals"
          },
          {
            "type": "Supervisor Teams",
            "description": "Lead agent coordinates subordinates"
          }
        ],
        "color": "#C4A8D4",
        "icon": "Network"
      }
    ],
    "audiences": [
      "all",
      "internal",
      "public",
      "regent"
    ]
  },
  {
    "id": 30,
    "slug": "multi-agent-incident-response-orchestration",
    "type": "content",
    "layout": "agent-workflow",
    "title": "Illustrative Target State: Multi-Agent Incident Response",
    "subtitle": "Concept workflow for governed orchestration—not a claim of current production automation",
    "backgroundColor": "#F5F0E6",
    "workflowStages": [
      {
        "number": "1",
        "name": "Task Decomposition",
        "description": "Trigger: PagerDuty alert 'High Latency on API Gateway'",
        "example": "Orchestrator: Analyze alert → Identify root cause → Fix → Document",
        "color": "#00629B",
        "icon": "GitBranch"
      },
      {
        "number": "2",
        "name": "Agent Planning",
        "description": "Diagnostics Agent queries Splunk for error logs and Datadog for CPU/Memory spikes",
        "example": "Policy Agent checks ServiceNow Knowledge Base for 'Safe Restart' protocols",
        "color": "#6B9BD1",
        "icon": "Brain"
      },
      {
        "number": "3",
        "name": "Parallel Execution",
        "description": "Diagnostics Agent finds 'Memory Leak in Container X' via Datadog APM",
        "example": "Policy Agent confirms auto-restart permitted for non-production containers",
        "color": "#8FB89C",
        "icon": "Network"
      },
      {
        "number": "4",
        "name": "Observe & Adapt",
        "description": "Ops Agent executes restart. Error: Service hanging",
        "example": "Agent adapts → Attempts 'Force Kill' command → Success: Service restarts",
        "color": "#FFCD00",
        "icon": "RefreshCw"
      },
      {
        "number": "5",
        "name": "Coordination",
        "description": "Diagnostics Agent verifies metrics in Datadog have stabilized",
        "example": "Hand-off complete to Results phase",
        "color": "#FC8900",
        "icon": "ArrowRightLeft"
      },
      {
        "number": "6",
        "name": "Results & Learning",
        "description": "Creates/Closes ServiceNow Incident ticket with logs attached",
        "example": "Posts to Teams: 'Resolved API latency via restart. Ticket #INC1234 closed.'",
        "color": "#6E963B",
        "icon": "CheckCircle"
      }
    ],
    "centralConcept": {
      "title": "Incident Response Team",
      "agents": [
        {
          "name": "Diagnostics Agent",
          "icon": "Monitor"
        },
        {
          "name": "Policy Agent",
          "icon": "Shield"
        },
        {
          "name": "Ops Agent",
          "icon": "RefreshCw"
        }
      ]
    },
    "supportingLayers": [
      {
        "name": "Tools",
        "items": [
          "PagerDuty",
          "Splunk",
          "Datadog",
          "ServiceNow"
        ],
        "color": "#A8C5DD"
      },
      {
        "name": "Knowledge",
        "items": [
          "Restart Protocols",
          "Runbooks",
          "Incident History",
          "Teams"
        ],
        "color": "#B8D4A8"
      }
    ],
    "claimNote": "Classification: illustrative target-state scenario · tools and actions shown are conceptual until operational validation is complete · reviewed Jul 2026",
    "audiences": [
      "all",
      "internal",
      "public",
      "regent"
    ]
  },
  {
    "id": 30.5,
    "slug": "efficiency-ai-vs-opportunity-ai",
    "type": "content",
    "layout": "versus-split",
    "leftTitle": "Efficiency AI",
    "leftSubtitle": "Do the same with less",
    "leftItems": [
      "Reduce staff, automate roles",
      "Ration AI access to save costs",
      "Central IT builds everything",
      "Fewer services, more self-service",
      "Brittle, cost-optimized"
    ],
    "rightTitle": "Opportunity AI",
    "rightSubtitle": "Do more with more",
    "rightItems": [
      "Amplify people, expand capability",
      "Make intelligence a utility for all",
      "Anyone closest to the problem builds",
      "New services previously impossible",
      "Expansionary, talent-attracting"
    ],
    "quote": {
      "text": "For companies with imagination, you will do more with more. For companies where the leadership is just out of ideas... they don't do more.",
      "attribution": "Jensen Huang, NVIDIA CEO"
    },
    "hidden": true,
    "audiences": [
      "all"
    ]
  },
  {
    "id": 30.6,
    "slug": "ucsd-ai-by-the-numbers",
    "type": "content",
    "layout": "data-dashboard",
    "title": "UC San Diego AI by the Numbers",
    "subtitle": "Aggregate impact across TritonAI initiatives — FY 2025-26",
    "backgroundColor": "#F5F0E6",
    "dashboardSections": [
      {
        "type": "metric-grid",
        "items": [
          {
            "value": "$300K",
            "label": "Realized Annual Vendor Cost Avoidance",
            "icon": "DollarSign",
            "color": "#6E963B"
          },
          {
            "value": "Campus",
            "label": "Potential Reach (Not Active Users)",
            "icon": "Users",
            "color": "#00629B"
          },
          {
            "value": "91%",
            "label": "Time Reduction (Contracts)",
            "icon": "FileCheck",
            "color": "#FC8900"
          },
          {
            "value": "16",
            "label": "Websites with AI Widget",
            "icon": "Globe",
            "color": "#00C6D7"
          },
          {
            "value": "Seasonal",
            "label": "Peak Staffing Baseline",
            "icon": "TrendingDown",
            "color": "#E85D75"
          },
          {
            "value": "81%",
            "label": "Student Satisfaction",
            "icon": "GraduationCap",
            "color": "#00629B"
          }
        ]
      },
      {
        "type": "horizontal-bars",
        "sectionTitle": "Realized vs. Planned Value",
        "items": [
          {
            "label": "Transcript Matching (planning estimate)",
            "value": 63,
            "displayValue": "$500K",
            "color": "#00629B"
          },
          {
            "label": "Widget Vendor Contract (realized)",
            "value": 38,
            "displayValue": "$300K",
            "color": "#00C6D7"
          },
          {
            "label": "Contract Review Labor Savings",
            "value": 15,
            "displayValue": "Est. TBD",
            "color": "#FC8900"
          }
        ],
        "caption": "Do not add realized cost avoidance to planning estimates without a shared measurement period"
      }
    ],
    "hidden": true,
    "audiences": [
      "all"
    ]
  },
  {
    "id": 30.7,
    "slug": "training-and-outreach",
    "type": "content",
    "layout": "feature-grid",
    "title": "Training & Outreach",
    "subtitle": "Building AI fluency across a campus-scale potential audience",
    "backgroundColor": "#F5F0E6",
    "content": [
      {
        "heading": "Self-Paced Learning",
        "text": "Two UC Learning modules — AI Foundations covers concepts and UC policies; TritonGPT Training teaches hands-on tool application to real workflows.",
        "icon": "GraduationCap"
      },
      {
        "heading": "START Prompting Framework",
        "text": "Situation, Task, Action, References, Tone — a repeatable method for getting strong results from any AI tool, with a prompt library of ready-made templates.",
        "icon": "Target"
      },
      {
        "heading": "Live Webinars & Workshops",
        "text": "Recurring sessions covering real use cases — from Lean Six Sigma + AI to TritonGPT deep dives. Recordings and slide decks available for async learning.",
        "icon": "Presentation"
      },
      {
        "heading": "Everyday I AI Video Series",
        "text": "Short YouTube videos demonstrating practical applications — showing staff how to apply TritonGPT to the tasks they already do every day.",
        "icon": "Rocket"
      },
      {
        "heading": "TritonAI Champions",
        "text": "Community of Practice connecting AI advocates across departments — collaborative learning, shared use cases, and peer support for adoption.",
        "icon": "Users"
      },
      {
        "heading": "UC-Wide Resources",
        "text": "Shared training materials and responsible AI guidance across the University of California system — leveraging the federation for consistent standards.",
        "icon": "Globe"
      }
    ],
    "hidden": true,
    "audiences": [
      "all"
    ]
  },
  {
    "id": 31,
    "slug": "key-takeaways",
    "type": "content",
    "layout": "key-takeaways",
    "title": "Our Principles",
    "subtitle": "How UC San Diego Is Building AI for the Enterprise",
    "backgroundColor": "#F5F0E6",
    "content": [
      {
        "heading": "Solve Specific Pain Points",
        "text": "Don't buy ChatGPT for everyone. Build 'Contract Review for Legal.' Specialized agents drive 90%+ efficiency; general-purpose chat just drives curiosity.",
        "icon": "Target"
      },
      {
        "heading": "Prepare for Agency",
        "text": "Chatbots are 2025. Agents are 2026. The integration work you do today (connecting APIs, cleaning data) is the prerequisite for the autonomous workforce of tomorrow.",
        "icon": "Blocks"
      },
      {
        "heading": "Trust is Infrastructure",
        "text": "Sensitive HR and Finance workflows require approved hosting, contracts, data controls, and human oversight. Local infrastructure is one governed option—not a blanket requirement.",
        "icon": "Shield"
      },
      {
        "heading": "Make Intelligence a Utility",
        "text": "Shared local capacity can reduce marginal vendor charges and broaden potential campus reach. Capacity, service levels, and active adoption still require measurement.",
        "icon": "Cpu"
      },
      {
        "heading": "Don't Build Alone",
        "text": "We built the stack so you don't have to. Join the UC AI Federation (BearGPT/TritonGPT) and leverage our shared architecture.",
        "icon": "Globe"
      },
      {
        "heading": "Stay Model-Agnostic",
        "text": "Models are a commodity; your architecture is the asset. Fine-tuning locks you in; prompt engineering and RAG let you upgrade. Users pick their model; you stay flexible.",
        "icon": "TrendingUp"
      }
    ],
    "audiences": [
      "all",
      "internal",
      "public",
      "ASU-GSV"
    ]
  },
  {
    "id": 31.5,
    "slug": "cost-of-inaction",
    "type": "content",
    "layout": "data-dashboard",
    "title": "The Cost of Inaction",
    "subtitle": "What happens if higher ed doesn't adapt — the evidence is accumulating",
    "backgroundColor": "#F5F0E6",
    "dashboardSections": [
      {
        "type": "horizontal-bars",
        "sectionTitle": "Peer Institution AI Adoption",
        "items": [
          {
            "label": "Arizona State (AI across operations)",
            "value": 90,
            "color": "#00629B"
          },
          {
            "label": "Georgia Tech (AI curriculum mandate)",
            "value": 85,
            "color": "#00C6D7"
          },
          {
            "label": "Carnegie Mellon (AI research integration)",
            "value": 95,
            "color": "#FC8900"
          },
          {
            "label": "UC San Diego (current trajectory)",
            "value": 70,
            "color": "#6E963B",
            "highlight": true
          }
        ],
        "caption": "Approximate institutional AI maturity across operations, curriculum, and research"
      },
      {
        "type": "stat-callouts",
        "items": [
          {
            "icon": "AlertTriangle",
            "stat": "Work Intensification",
            "detail": "AI doesn't save time — it raises the bar. Without institutional support, burnout replaces efficiency.",
            "color": "#E85D75"
          },
          {
            "icon": "Users",
            "stat": "Graduate Employability at Risk",
            "detail": "87% of orgs have AI access. Graduates who can't work with AI are behind before they start.",
            "color": "#FC8900"
          },
          {
            "icon": "Lightbulb",
            "stat": "Imagination Is the Differentiator",
            "detail": "Institutions with vision do more with more. Those without simply do less.",
            "source": "Adapted from Jensen Huang, NVIDIA CEO",
            "color": "#00629B"
          }
        ]
      }
    ],
    "hidden": true,
    "audiences": [
      "all"
    ]
  },
  {
    "id": 32,
    "slug": "ai-roadmap-2026",
    "type": "content",
    "layout": "assistant-categories",
    "title": "AI Delivery 2026 — Quarter 1 Outcomes",
    "backgroundColor": "#F5F0E6",
    "categories": [
      {
        "name": "January",
        "color": "#182B49",
        "assistants": [
          {
            "heading": "Transcript Verification POC",
            "text": "Transcript OCR and matching to student records.",
            "icon": "FileCheck"
          },
          {
            "heading": "Instructional AI Expansion",
            "text": "Expanded to eight courses; instructional AI pilot launched.",
            "icon": "GraduationCap"
          },
          {
            "heading": "AI Contract Review Rollout",
            "text": "Pilot access delivered to the Procurement buyer group, with workflow feedback captured for refinement.",
            "icon": "FileText"
          }
        ]
      },
      {
        "name": "February",
        "color": "#00629B",
        "assistants": [
          {
            "heading": "Class Scheduling Assistant",
            "text": "Pilot scope and workflow design completed for AI-assisted course scheduling.",
            "icon": "Calendar"
          },
          {
            "heading": "Research Proposal Risk POC",
            "text": "Proof of concept completed for assessing and prioritizing proposal risk in compliance workflows.",
            "icon": "Shield"
          },
          {
            "heading": "Launched New TritonAI Site",
            "text": "Centralized hub for campus AI resources and documentation.",
            "icon": "Globe"
          },
          {
            "heading": "API Access to Local LLMs",
            "text": "Direct API access to locally hosted large language and commercial LLMs.",
            "icon": "Code"
          }
        ]
      },
      {
        "name": "March",
        "color": "#00C6D7",
        "assistants": [
          {
            "heading": "Transcript Matching → OnBase",
            "text": "Integration with Hyland OnBase; handed over to Enrollment Management.",
            "icon": "FileCheck"
          },
          {
            "heading": "Research Alignment Agent POC",
            "text": "Proof of concept matching faculty expertise to funding opportunities and collaborations across schools using enriched profiles from academic and institutional data sources.",
            "icon": "Search"
          },
          {
            "heading": "Instructional AI Spring Enhancements",
            "text": "Continued pilot enhancements with one-click assistant creation.",
            "icon": "Presentation"
          }
        ]
      }
    ],
    "saasOnboarding": {
      "text": "Onboard new institutions adopting TritonGPT as a Software-as-a-Service AI platform"
    },
    "claimNote": "Source: TritonAI Q1 delivery log · completed outcomes only · reviewed Jul 2026",
    "audiences": [
      "internal",
      "all",
      "regent"
    ]
  },
  {
    "id": "32b",
    "slug": "ai-roadmap-2026-q2",
    "type": "content",
    "layout": "assistant-categories",
    "title": "AI Delivery 2026 — Quarter 2 Outcomes",
    "backgroundColor": "#F5F0E6",
    "categories": [
      {
        "name": "April",
        "color": "#182B49",
        "assistants": [
          {
            "heading": "Transcript Validation Kick-Off",
            "text": "Validation workflow aligned with the admissions timeline and production-readiness criteria.",
            "icon": "FileCheck"
          },
          {
            "heading": "N8N Agent Builder",
            "text": "Agentic workflow orchestration platform is now available.",
            "icon": "Share2"
          },
          {
            "heading": "Contract Review — Configurable Rule Sets",
            "text": "Configurable redlining rule sets and A/B testing delivered for faster tuning across contract types.",
            "icon": "FileText"
          },
          {
            "heading": "TritonAI Developer API Launch",
            "text": "Developer API launched for approved campus builders using local and commercial models through the LLM gateway.",
            "icon": "Code"
          },
          {
            "heading": "Onyx Platform 3.0 Release",
            "text": "Features additional personalization and updated state-of-the-art large language models.",
            "icon": "Cpu"
          }
        ]
      },
      {
        "name": "May",
        "color": "#00629B",
        "assistants": [
          {
            "heading": "Financial Agent POC",
            "text": "Initial proof of concept for finance data assistance, later expanded to additional BFS and campus finance users.",
            "icon": "DollarSign"
          },
          {
            "heading": "TritonGPT Live Campus Data",
            "text": "Live parking availability and Geisel Library busyness expanded beyond the widget into TritonGPT, with improved response traceability.",
            "icon": "Monitor"
          },
          {
            "heading": "UCSD Mobile Integration",
            "text": "TritonGPT enabled within the campus flagship mobile app. UC San Diego Assistant now live on iOS and Android.",
            "icon": "Cpu"
          },
          {
            "heading": "Platform Upgrade + Guardrails Expansion",
            "text": "Onyx 3.3 improved document search and retrieval while conversation guardrails expanded from the widget into TritonGPT.",
            "icon": "Server"
          }
        ]
      },
      {
        "name": "June",
        "color": "#00C6D7",
        "assistants": [
          {
            "heading": "Canvas Integration — Onyx Instructional Assistant",
            "text": "First delivery of a collaborative instructional assistant with Onyx, fully integrated into the Canvas LMS.",
            "icon": "GraduationCap"
          },
          {
            "heading": "Transcript Matching Launch Readiness",
            "text": "Production-readiness review completed for the July admissions influx; monitoring and reporting criteria were defined.",
            "icon": "FileCheck"
          },
          {
            "heading": "Risk-Based Review Partnership",
            "text": "Proof-of-concept partnership established to triage sponsor proposals by risk before submission.",
            "icon": "Shield"
          },
          {
            "heading": "Citizen Developer — UCSD Harness Prototype",
            "text": "Gateway-connected harness with UCSD-specific components, early skills and MCP patterns, data-source roadmap, and hosting-model groundwork.",
            "icon": "Globe"
          },
          {
            "heading": "BioBib Formatter POC",
            "text": "Academic personnel BioBib formatting automation. CV translation into UCSD format. Part of the AI flywheel — use case meeting → prototype.",
            "icon": "FileText"
          },
          {
            "heading": "AI IT Observability Pilot",
            "text": "Pilot tested AI-assisted log analysis and anomaly triage; automated remediation remains a target state.",
            "icon": "Target"
          }
        ]
      }
    ],
    "saasOnboarding": {
      "text": "Onboard new institutions adopting TritonGPT as a Software-as-a-Service AI platform"
    },
    "claimNote": "Source: TritonAI Q2 delivery log · completed outcomes only; target-state language removed · reviewed Jul 2026",
    "audiences": [
      "internal",
      "all",
      "regent"
    ]
  },
  {
    "id": "32c",
    "slug": "ai-roadmap-2026-q3",
    "type": "content",
    "layout": "assistant-categories",
    "title": "AI Roadmap 2026 — Quarter 3 Status & Targets",
    "backgroundColor": "#F5F0E6",
    "categories": [
      {
        "name": "July",
        "color": "#182B49",
        "assistants": [
          {
            "heading": "Student Scheduling Assistant Launch",
            "text": "Student registration use begins July 10 after June development, testing, and UAT readiness; rollout in waves by registration priority.",
            "icon": "GraduationCap"
          },
          {
            "heading": "Citizen Developer — Pilot Launch",
            "text": "Initial pilot group begins using the gateway-connected harness, with tiered model access and early project billing patterns.",
            "icon": "Code"
          },
          {
            "heading": "Citizen Developer Hosting — Initial Apps",
            "text": "Initial tier 1/tier 2 POC apps deployed through the hosting model; pilot intake begins without implying full production intake.",
            "icon": "Globe"
          },
          {
            "heading": "Financial Agent — POC Expansion",
            "text": "Move and expand the proof of concept into a broader rollout, extending financial data assistance to more BFS and campus finance users.",
            "icon": "Target"
          }
        ]
      },
      {
        "name": "August",
        "color": "#00629B",
        "assistants": [
          {
            "heading": "Citizen Developer — Skills Pipeline",
            "text": "Skills pipeline and front end for creating, enhancing, and publishing reusable UCSD skills, MCP integrations, and data-source patterns.",
            "icon": "FileText"
          },
          {
            "heading": "Workforce / Employee Agent POC",
            "text": "Proof of concept using employee activity and workforce-view data for headcount, compensation comparisons, equity, and reclassification support.",
            "icon": "Users"
          },
          {
            "heading": "Shared Knowledge Management System",
            "text": "Team-memory pilot targets weekly freshness checks, reviewed promotion rate, faster onboarding, and self-service project-status retrieval.",
            "icon": "Database"
          },
          {
            "heading": "Cash Management Agent — Design",
            "text": "BFS partnership to OCR cash receipts and match them to invoices, focusing first on high-volume ACH/wire/EFT receipts to reduce manual lookup and undistributed balances.",
            "icon": "DollarSign"
          }
        ]
      },
      {
        "name": "September",
        "color": "#00C6D7",
        "assistants": [
          {
            "heading": "Citizen Developer Program — Broad Access",
            "text": "Broader self-guided access to the harness, skills library, documentation, and pilot hosting pathway.",
            "icon": "Code"
          },
          {
            "heading": "Academic Advising Agent POC — Build",
            "text": "Development sprint for AI-assisted academic advising, including integration planning with SAH, TSS, and ServiceNow data sources.",
            "icon": "GraduationCap"
          },
          {
            "heading": "AI Governance Framework — Operationalized",
            "text": "Data usage/security requirements documented. Vendor contract AI addendum standards. Policy refresh vs AI-specific policy decision.",
            "icon": "Shield"
          },
          {
            "heading": "Agent Observability Full Scale Deployment",
            "text": "AI-assisted alert filtering for enterprise monitoring. Self-healing patterns. Dedicated monitoring practice.",
            "icon": "Target"
          }
        ]
      }
    ],
    "saasOnboarding": {
      "text": "Onboard and support institutions adopting TritonGPT as Software-as-a-Service and using the TritonAI API program"
    },
    "claimNote": "Classification: current delivery status and targets, not completed outcomes · source: TritonAI Q3 plan · reviewed Jul 2026",
    "audiences": [
      "internal",
      "all",
      "regent"
    ]
  },
  {
    "id": 32.8,
    "slug": "tritongpt-adoption-synthesis",
    "type": "content",
    "layout": "data-dashboard",
    "title": "TritonGPT Usage This Fall",
    "subtitle": "Monthly production and widget activity, September–November 2026",
    "backgroundColor": "#F5F0E6",
    "dashboardSections": [
      {
        "type": "metric-grid",
        "items": [
          {
            "value": "52,376",
            "label": "Production prompts in November",
            "icon": "TrendingUp",
            "color": "#00629B"
          },
          {
            "value": "17,828",
            "label": "Production sessions in November",
            "icon": "BarChart3",
            "color": "#00C6D7"
          },
          {
            "value": "5,655",
            "label": "Unique production users in November",
            "icon": "Globe",
            "color": "#6E963B"
          },
          {
            "value": "9,328",
            "label": "Widget prompts in November",
            "icon": "Users",
            "color": "#FC8900"
          }
        ]
      },
      {
        "type": "stat-callouts",
        "items": [
          {
            "icon": "TrendingUp",
            "stat": "Production prompts",
            "detail": "Prompt volume fell from 97,867 in September to 61,954 in October and 52,376 in November.",
            "color": "#00629B"
          },
          {
            "icon": "Globe",
            "stat": "Monthly users",
            "detail": "Unique users fell from 11,939 in September to 5,147 in October, then rose to 5,655 in November.",
            "color": "#6E963B"
          },
          {
            "icon": "TrendingDown",
            "stat": "Widget activity",
            "detail": "Widget sessions fell from 8,215 in September to 6,067 in October and 5,331 in November.",
            "color": "#FC8900"
          }
        ]
      }
    ],
    "claimNote": "TritonGPT production and widget analytics, September–November 2026",
    "audiences": [
      "all",
      "technical",
      "executive",
      "internal",
      "regent",
      "LMU"
    ],
    "speakerNotes": "Matthew Holland, December 1, 2026, Teams. Unique users are counted for each month. The widget has its own prompt and session series."
  },
  {
    "id": 33,
    "slug": "tritongpt-usage-analytics",
    "type": "content",
    "content": [],
    "title": "TritonGPT Usage Analytics",
    "subtitle": "Sessions and Prompts (Jan 2025–Nov 2026)",
    "layout": "analytics-chart",
    "backgroundColor": "#F5F0E6",
    "chartData": {
      "title": "TritonGPT Sessions vs. Prompts (Jan 2025–Nov 2026)",
      "xAxis": [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
        "Jan '26",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov"
      ],
      "xAxisTitle": "Month",
      "yAxis": [
        "180,000",
        "160,000",
        "140,000",
        "120,000",
        "100,000",
        "80,000",
        "60,000",
        "40,000",
        "20,000",
        "0"
      ],
      "maxValue": 180000,
      "series": [
        {
          "name": "Prompts (Total)",
          "color": "#00A99D",
          "data": [
            16874,
            20425,
            16457,
            23437,
            29403,
            25103,
            26873,
            21806,
            25282,
            35823,
            29017,
            20586,
            32934,
            30648,
            39436,
            43494,
            57964,
            45821,
            154902,
            170939,
            97867,
            61954,
            52376
          ],
          "areaFill": true
        },
        {
          "name": "Sessions (Total)",
          "color": "#E85A4F",
          "data": [
            6528,
            7387,
            6725,
            9504,
            9921,
            9466,
            9765,
            7382,
            9001,
            11371,
            9464,
            6283,
            10837,
            10507,
            12544,
            14098,
            15676,
            13513,
            44413,
            49820,
            32787,
            18521,
            17828
          ],
          "areaFill": false
        }
      ]
    },
    "claimNote": "TritonGPT monthly analytics through November 2026",
    "audiences": [
      "all",
      "PK"
    ],
    "speakerNotes": "Historical figures through August come from the TritonGPT analytics export. Matthew Holland supplied the September, October and November 2026 production and widget counts in Teams on December 1, 2026."
  },
  {
    "id": 34,
    "slug": "tritongpt-widget-analytics",
    "type": "content",
    "content": [],
    "title": "TritonGPT Widget Analytics",
    "subtitle": "Widget Sessions and Prompts (Jul 2025–Nov 2026)",
    "layout": "analytics-chart",
    "backgroundColor": "#F5F0E6",
    "chartData": {
      "title": "TritonGPT Widget - Sessions vs. Prompts (Jul 2025–Nov 2026)",
      "xAxis": [
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
        "Jan '26",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov"
      ],
      "xAxisTitle": "Month",
      "yAxis": [
        "16,000",
        "14,000",
        "12,000",
        "10,000",
        "8,000",
        "6,000",
        "4,000",
        "2,000",
        "0"
      ],
      "maxValue": 16000,
      "series": [
        {
          "name": "Widget Prompts",
          "color": "#00A99D",
          "data": [
            8120,
            5478,
            7085,
            11318,
            8457,
            5982,
            8339,
            7590,
            13945,
            12124,
            10296,
            11590,
            10532,
            10527,
            15346,
            11185,
            9328
          ],
          "areaFill": true
        },
        {
          "name": "Widget Sessions",
          "color": "#E85A4F",
          "data": [
            2763,
            1916,
            3403,
            4446,
            4034,
            2932,
            4285,
            3978,
            6788,
            5742,
            5531,
            6010,
            5597,
            5562,
            8215,
            6067,
            5331
          ],
          "areaFill": false
        }
      ]
    },
    "claimNote": "TritonGPT monthly analytics through November 2026",
    "audiences": [
      "all",
      "PK"
    ],
    "speakerNotes": "Historical figures through August come from the TritonGPT analytics export. Matthew Holland supplied the September, October and November 2026 production and widget counts in Teams on December 1, 2026."
  },
  {
    "id": 35,
    "slug": "tritongpt-user-growth",
    "type": "content",
    "content": [],
    "title": "TritonGPT User Growth",
    "subtitle": "Unique Users (Aug 2025–Nov 2026)",
    "layout": "analytics-chart",
    "backgroundColor": "#F5F0E6",
    "chartData": {
      "title": "TritonGPT Unique Users (Aug 2025–Nov 2026)",
      "xAxis": [
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
        "Jan '26",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov"
      ],
      "xAxisTitle": "Month",
      "yAxis": [
        "18,000",
        "15,000",
        "12,000",
        "9,000",
        "6,000",
        "3,000",
        "0"
      ],
      "maxValue": 18000,
      "series": [
        {
          "name": "Unique Users",
          "color": "#F5A962",
          "data": [
            1723,
            2027,
            2529,
            2199,
            1837,
            2363,
            2303,
            2453,
            3033,
            3161,
            2516,
            16396,
            16996,
            11939,
            5147,
            5655
          ],
          "areaFill": true
        }
      ]
    },
    "claimNote": "TritonGPT monthly analytics through November 2026",
    "audiences": [
      "all",
      "PK"
    ],
    "speakerNotes": "Historical figures through August come from the TritonGPT analytics export. Matthew Holland supplied the September, October and November 2026 production and widget counts in Teams on December 1, 2026."
  },
  {
    "id": 35.1,
    "slug": "tritonai-harness-usage-analytics",
    "type": "content",
    "content": [],
    "title": "TritonAI Harness Usage",
    "subtitle": "Monthly activity, July–November 2026",
    "layout": "analytics-chart",
    "backgroundColor": "#F5F0E6",
    "chartData": {
      "title": "Completed turns and visits, July–November 2026",
      "xAxis": [
        "Jul*",
        "Aug",
        "Sep",
        "Oct",
        "Nov"
      ],
      "xAxisTitle": "Month in 2026",
      "yAxis": [
        "40,000",
        "30,000",
        "20,000",
        "10,000",
        "0"
      ],
      "maxValue": 40000,
      "series": [
        {
          "name": "Completed turns",
          "color": "#00629B",
          "data": [
            1310,
            4393,
            6721,
            17375,
            34791
          ],
          "areaFill": true
        },
        {
          "name": "Visits",
          "color": "#00A99D",
          "data": [
            431,
            1503,
            2198,
            7208,
            13219
          ],
          "areaFill": false
        }
      ],
      "insights": [
        {
          "icon": "BarChart3",
          "stat": "34,791",
          "label": "Completed turns in November, up 100% from October",
          "color": "#00629B"
        },
        {
          "icon": "Layers",
          "stat": "5,599",
          "label": "Threads created in November",
          "color": "#6E963B"
        },
        {
          "icon": "Users",
          "stat": "5,561",
          "label": "Plausible visitors in November",
          "color": "#FC8900"
        }
      ],
      "footnote": "*July tracking began July 17. A visit is a Plausible session. The same person can count as a visitor on multiple days."
    },
    "sourceUrl": "https://tritonai-analytics.ucsd.edu/tritonai-harness",
    "speakerNotes": "Source: the TritonAI Harness Plausible dashboard, exported December 2, 2026. The all-time export grouped by calendar month supplies visits and visitors. Each month’s conversions export supplies completed provider turns (provider.turn.completed) and new threads (thread.created). November recorded 34,791 completed turns versus 17,375 in October and 13,219 visits versus 7,208 in October. The November visitor count is Plausible’s telemetry measure. Unique installations and authenticated people are separate measures. July is partial and December is still in progress.",
    "audiences": [
      "all",
      "PK"
    ]
  },
  {
    "id": 35.3,
    "slug": "class-planner-indexed-comparison",
    "type": "content",
    "content": [],
    "title": "TritonGPT Class Planner and Standalone Class Planner",
    "subtitle": "Daily usage across the summer 2026 enrollment passes",
    "layout": "daily-usage-chart",
    "backgroundColor": "#F5F0E6",
    "managerLabel": "Class Planner metrics: daily usage, both planners",
    "managerSummary": "Daily users of the two Class Planner tools from launch through Sep 20, 2026 on a square-root axis, with enrollment-pass windows marked. TritonGPT counts distinct authenticated accounts per day; the standalone planner counts estimated daily visitors from Plausible.",
    "chartData": {
      "title": "Class Planner daily usage",
      "subtitle": "Daily counts, Jul 18-Sep 20, 2026 \u00b7 square-root y-axis, labels show actual daily users",
      "dates": [
        "Jul 18",
        "Jul 19",
        "Jul 20",
        "Jul 21",
        "Jul 22",
        "Jul 23",
        "Jul 24",
        "Jul 25",
        "Jul 26",
        "Jul 27",
        "Jul 28",
        "Jul 29",
        "Jul 30",
        "Jul 31",
        "Aug 1",
        "Aug 2",
        "Aug 3",
        "Aug 4",
        "Aug 5",
        "Aug 6",
        "Aug 7",
        "Aug 8",
        "Aug 9",
        "Aug 10",
        "Aug 11",
        "Aug 12",
        "Aug 13",
        "Aug 14",
        "Aug 15",
        "Aug 16",
        "Aug 17",
        "Aug 18",
        "Aug 19",
        "Aug 20",
        "Aug 21",
        "Aug 22",
        "Aug 23",
        "Aug 24",
        "Aug 25",
        "Aug 26",
        "Aug 27",
        "Aug 28",
        "Aug 29",
        "Aug 30",
        "Aug 31",
        "Sep 1",
        "Sep 2",
        "Sep 3",
        "Sep 4",
        "Sep 5",
        "Sep 6",
        "Sep 7",
        "Sep 8",
        "Sep 9",
        "Sep 10",
        "Sep 11",
        "Sep 12",
        "Sep 13",
        "Sep 14",
        "Sep 15",
        "Sep 16",
        "Sep 17",
        "Sep 18",
        "Sep 19",
        "Sep 20"
      ],
      "series": [
        {
          "name": "TritonGPT Class Planner",
          "color": "#1f4e79",
          "data": [
            1,
            1,
            2727,
            3962,
            2064,
            1175,
            752,
            476,
            671,
            828,
            579,
            572,
            655,
            1070,
            329,
            406,
            783,
            968,
            644,
            412,
            262,
            281,
            667,
            1185,
            628,
            390,
            357,
            247,
            189,
            200,
            519,
            757,
            891,
            997,
            805,
            286,
            300,
            540,
            604,
            673,
            691,
            528,
            442,
            696,
            1537,
            1331,
            309,
            278,
            352,
            158,
            118,
            271,
            734,
            183,
            139,
            105,
            175,
            128,
            196,
            203,
            169,
            191,
            161,
            147,
            173
          ]
        },
        {
          "name": "Standalone Class Planner",
          "color": "#2a8a6b",
          "data": [
            null,
            null,
            null,
            null,
            591,
            606,
            3500,
            1717,
            1875,
            2063,
            1449,
            1543,
            2734,
            3435,
            1112,
            1236,
            2479,
            3686,
            2430,
            1484,
            1287,
            1121,
            2245,
            4668,
            2644,
            1652,
            1438,
            1103,
            825,
            915,
            1974,
            2878,
            3489,
            4428,
            3720,
            1240,
            1284,
            2205,
            2352,
            2695,
            2845,
            2480,
            2088,
            3163,
            7048,
            8434,
            2708,
            2380,
            2841,
            1374,
            1359,
            2544,
            6816,
            2523,
            1954,
            1686,
            1684,
            1424,
            2232,
            2056,
            2053,
            2258,
            2366,
            2354,
            2699
          ]
        }
      ],
      "yMax": 10000,
      "yTicks": [
        0,
        100,
        500,
        1000,
        2000,
        4000,
        6000,
        10000
      ],
      "yAxisTitle": "Daily user count",
      "xTicks": [
        "Jul 20",
        "Jul 27",
        "Aug 3",
        "Aug 10",
        "Aug 17",
        "Aug 24",
        "Aug 31",
        "Sep 7",
        "Sep 14"
      ],
      "xAxisTitle": "Date (2026)",
      "markers": [
        {
          "date": "Aug 3",
          "label": "Aug 3-5",
          "detail": "Juniors\nFirst pass"
        },
        {
          "date": "Aug 10",
          "label": "Aug 10-11",
          "detail": "Sophomores +\ncontinuing first-years\nFirst pass"
        },
        {
          "date": "Aug 17",
          "label": "Aug 17-21",
          "detail": "Continuing\nSecond pass"
        },
        {
          "date": "Aug 31",
          "label": "Aug 31-Sep 1",
          "detail": "Incoming students\nFirst pass"
        },
        {
          "date": "Sep 8",
          "label": "Sep 8",
          "detail": "Incoming first-years\nSecond pass"
        }
      ],
      "peaks": [
        {
          "series": 0,
          "date": "Jul 21",
          "side": "right",
          "dy": -30,
          "text": "3.96k peak \u00b7 Jul 21\nJul 22 priority first pass"
        },
        {
          "series": 1,
          "date": "Sep 1",
          "side": "right",
          "dy": 6,
          "text": "8.43k peak\nSep 1"
        }
      ]
    },
    "claimNote": "Source: Class Planner analytics workbook (daily usage, report through Sep 20, 2026, M. Holland) from TritonGPT and Plausible exports \u00b7 UC San Diego enrollment dates \u00b7 reviewed Sep 21, 2026",
    "audiences": [
      "all",
      "PK"
    ]
  },
  {
    "id": 36,
    "slug": "the-team-behind-tritonai",
    "type": "content",
    "layout": "team-grid",
    "title": "The Team Behind TritonAI",
    "subtitle": "",
    "backgroundColor": "#F5F0E6",
    "teamLeadership": [
      {
        "role": "Service Owner",
        "title": "Strategy & Governance",
        "category": "Strategy",
        "employmentType": "Career Staff",
        "allocation": "20%",
        "icon": "TrendingUp",
        "color": "#C69214",
        "responsibilities": "Sets TritonAI strategy, governance, funding, and cross-campus partnerships."
      },
      {
        "role": "Offering Manager",
        "title": "AI Services Offering Manager",
        "category": "Services",
        "employmentType": "Career Staff",
        "allocation": "30%",
        "icon": "Heart",
        "color": "#00629B",
        "responsibilities": "Turns campus use cases into launch-ready AI services, training, and adoption."
      }
    ],
    "teamMembers": [
      {
        "role": "Lead Architect",
        "title": "AI & DS/ML Platform",
        "category": "Architecture",
        "employmentType": "Career Staff",
        "allocation": "20%",
        "icon": "Cpu",
        "responsibilities": "Designs the secure, model-agnostic architecture behind TritonGPT, APIs, and agents."
      },
      {
        "role": "Platform Lead",
        "title": "Delivery Owner",
        "category": "Delivery",
        "employmentType": "Career Staff",
        "allocation": "80%",
        "icon": "Target",
        "responsibilities": "Owns TritonGPT platform delivery, release planning, and cross-product execution."
      },
      {
        "role": "Project Manager",
        "title": "Program Delivery",
        "category": "Governance",
        "employmentType": "Contractor",
        "allocation": "50%",
        "icon": "ClipboardCheck",
        "responsibilities": "Coordinates intake, roadmap sequencing, risk, and stakeholder alignment across the portfolio."
      },
      {
        "role": "Platform Engineer",
        "title": "Onyx Operations",
        "category": "Platform",
        "employmentType": "Contract Employee",
        "allocation": "80%",
        "icon": "Code",
        "responsibilities": "Operates Onyx, identity controls, indexing, and shared application services."
      },
      {
        "role": "Infra/DevOps",
        "title": "LLM Hosting",
        "category": "Infrastructure",
        "employmentType": "Contract Employee",
        "allocation": "80%",
        "icon": "Database",
        "responsibilities": "Runs SDSC GPU infrastructure, Kubernetes, CI/CD, and production reliability."
      },
      {
        "role": "Knowledge Engineer",
        "title": "Enrollment Management",
        "category": "Knowledge",
        "employmentType": "Contract Employee",
        "allocation": "80%",
        "icon": "Network",
        "responsibilities": "Builds knowledge graphs, semantic models, and RAG workflows for student services."
      }
    ],
    "studentWorkers": [
      {
        "role": "Student Developer",
        "allocation": "20%"
      },
      {
        "role": "Student Developer",
        "allocation": "20%"
      },
      {
        "role": "Student Developer",
        "allocation": "20%"
      },
      {
        "role": "Student Developer",
        "allocation": "20%"
      }
    ],
    "teamStats": [
      {
        "value": "25K",
        "label": "Avg Chats/Month"
      },
      {
        "value": "5.7",
        "label": "FTE Equivalent"
      },
      {
        "value": "Campus",
        "label": "Potential Reach"
      }
    ],
    "teamBanner": {
      "value": "5.7",
      "label": "FTE equivalent supporting TritonAI",
      "text": "Supports TritonGPT, APIs, citizen developer tooling, LLM hosting, Onyx/RAG, observability, security controls, and production operations."
    },
    "teamSupportAreas": [
      {
        "title": "Campus AI Platform",
        "text": "TritonGPT, embedded app experiences, web widgets, shared APIs, and reusable AI services."
      },
      {
        "title": "Citizen Developer Program",
        "text": "Agent Builder, skills library, MCP connectors, templates, training, and intake for unit-built solutions."
      },
      {
        "title": "Governed AI Operations",
        "text": "Gateway routing, LLM hosting, Onyx/RAG, observability, security controls, and production support."
      }
    ],
    "claimNote": "Source: TritonAI staffing plan and usage reports · staffing allocations and 25K chats/month are current operating snapshots; reach is potential, not trained or active users · reviewed Jul 2026",
    "audiences": [
      "all",
      "internal",
      "executive",
      "regent",
      "citizen"
    ]
  },
  {
    "id": 36.5,
    "slug": "research-alignment-poc",
    "type": "content",
    "layout": "solution-showcase-video",
    "title": "Research Alignment",
    "subtitle": "Connecting expertise with funding, collaborations, and partnerships, regardless of who knows who",
    "backgroundColor": "#F5F0E6",
    "videoSrc": "/media/Research Alignment _ UC San Diego - 27 March 2026.mp4",
    "poster": "/media/posters/research-alignment.jpg",
    "videoPlaybackRate": 1.9,
    "content": [
      {
        "heading": "How It Works",
        "text": "Parses the requirements of an opportunity and identifies experts whose published research, grants, and methods are a strong fit. Searches can be within or across divisions and schools."
      },
      {
        "heading": "Real Research Data",
        "text": "Profiles start from Employee Activity Hub and are enriched weekly from public sources: NIH RePORTER, NSF Awards, PubMed, ORCID, and Semantic Scholar."
      },
      {
        "heading": "Surface the Right Expertise",
        "text": "Finds relevant expertise across schools, starting from a federal solicitation, an industry inquiry, or an internal question."
      },
      {
        "heading": "Built to Grow",
        "text": "The underlying data serves more than one purpose: opportunity matching today, collaboration discovery, and strategic planning over time."
      }
    ],
    "audiences": [
      "all",
      "regent"
    ]
  },
  {
    "id": 36.6,
    "slug": "ai-engagement-at-scale",
    "type": "content",
    "layout": "feature-grid",
    "title": "AI Engagement at Scale",
    "backgroundColor": "#F5F0E6",
    "gridColumns": 2,
    "content": [
      {
        "heading": "Faculty AI Symposium — 29 May",
        "status": "Confirmed",
        "statusType": "confirmed",
        "bullets": [
          "A 150-person in-person event, livestreamed campus-wide",
          "Faculty-led AI use cases, panel discussions, and genuine community building",
          "AI use-case submissions analysis",
          "Three seats per school allocation for in-person participation",
          "Open call first-come, first-serve invitations"
        ],
        "icon": "GraduationCap"
      },
      {
        "heading": "My TritonAI Learning Journey",
        "status": "In Development",
        "statusType": "in-development",
        "bullets": [
          "<b>What:</b> Self-directed, scaled-up AI education resource built with the Teaching & Learning Commons",
          "<b>Features:</b> Role-appropriate pathways, optional orientation activities, and peer learning communities",
          "<b>Approach:</b> Voluntary for faculty; support-focused and building from the GenAI learning community"
        ],
        "icon": "BookOpen"
      },
      {
        "heading": "AI Council Concept",
        "status": "Exploring Options",
        "statusType": "exploring",
        "bullets": [
          "Exploring a campus-wide hub for AI guidance, communication, and two-way dialogue",
          "Builds on the AI Development Workgroup within IT Governance",
          "Aims to strengthen partnership with Academic Senate"
        ],
        "icon": "Landmark"
      },
      {
        "heading": "Workshops & Roadshows",
        "status": "Continuing",
        "statusType": "continuing",
        "bullets": [
          "<b>Ongoing:</b> OSI runs operational and administrative AI training and workflow support across campus",
          "<b>Model:</b> No changes to the current engagement approach"
        ],
        "icon": "Presentation"
      }
    ],
    "audiences": [
      "all",
      "regent"
    ]
  },
  {
    "id": 37,
    "slug": "thank-you",
    "type": "title",
    "content": [],
    "title": "Questions—and the Next Decision",
    "subtitle": "Where should TritonAI create the next measurable outcome?",
    "layout": "title-hero",
    "presenterName": "Brett Pollak",
    "presenterTitle": "Executive Director, IT Services",
    "presenterImage": "/media/headshot.jpg",
    "presenterWebsite": "brettcpollak.com",
    "qrCodeUrl": "https://brettcpollak.com/tritongpt",
    "audiences": [
      "all",
      "internal",
      "public",
      "executive",
      "regent"
    ]
  },
  {
    "id": 37.5,
    "slug": "thank-you-duo",
    "type": "title",
    "content": [],
    "title": "Thank You",
    "subtitle": "See us after if you have questions",
    "layout": "title-hero",
    "presenters": [
      {
        "name": "Courtney Giordano",
        "title": "Associate Chancellor",
        "image": "/media/giordano.jpg"
      },
      {
        "name": "Brett Pollak",
        "title": "Executive Director, IT Services",
        "image": "/media/headshot.jpg",
        "imageScale": 1.6,
        "imagePosition": "center 15%"
      }
    ],
    "linkUrl": "https://tritonai.ucsd.edu",
    "linkLabel": "tritonai.ucsd.edu",
    "hidden": true,
    "audiences": [
      "all",
      "public",
      "internal",
      "ASU-GSV"
    ]
  },
  {
    "id": 37.6,
    "slug": "thank-you-cabinet",
    "type": "title",
    "content": [],
    "title": "Thank You",
    "subtitle": "Questions?",
    "layout": "title-hero",
    "presenters": [],
    "linkUrl": "https://tritonai.ucsd.edu",
    "linkLabel": "tritonai.ucsd.edu",
    "audiences": [
      "cabinet"
    ]
  },
  {
    "id": 38,
    "slug": "thank-you-questions",
    "type": "title",
    "content": [],
    "title": "Thank You",
    "subtitle": "Questions?",
    "layout": "title-hero",
    "audiences": [
      "all",
      "public",
      "technical"
    ]
  },
  {
    "id": 115,
    "slug": "cabinet-harness-02-convergence",
    "type": "content",
    "content": [],
    "layout": "harness-definition",
    "variant": "harness-convergence",
    "marker": "WHY NOW",
    "kicker": "Two trends, one moment",
    "parts": [
      {
        "text": "In "
      },
      {
        "text": "2026",
        "accent": true
      },
      {
        "text": ", the model got "
      },
      {
        "text": "smart enough",
        "accent": "blue"
      },
      {
        "text": ".\nThe "
      },
      {
        "text": "harness",
        "accent": true
      },
      {
        "text": " arrived to put it to work."
      }
    ],
    "streams": [
      {
        "kicker": "STREAM 1 · CAPABILITY",
        "title": "Models that reason, plan, and use tools.",
        "body": "Frontier models crossed a threshold: they sustain multi-step work, hold long context, and call tools natively — not just chat.",
        "examples": [
          {
            "name": "Claude Opus",
            "logoUrl": "https://cdn.simpleicons.org/anthropic/0d5f93"
          },
          {
            "name": "GPT-5 series",
            "logoUrl": "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/openai.svg"
          }
        ]
      },
      {
        "kicker": "STREAM 2 · ARCHITECTURE",
        "title": "Harnesses arrived off the shelf.",
        "body": "Production scaffolding now ships from the major vendors — loop, tools, memory, permissions — ready to accomplish real work.",
        "examples": [
          {
            "name": "Claude Code",
            "logoUrl": "https://cdn.simpleicons.org/anthropic/be634d"
          },
          {
            "name": "OpenAI CODEX",
            "logoUrl": "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/openai.svg"
          },
          {
            "name": "TritonAI",
            "logoType": "ucsd"
          }
        ]
      }
    ],
    "audiences": [
      "all",
      "citizen",
      "regent",
      "cabinet",
      "executive"
    ]
  },
  {
    "id": 116,
    "slug": "cabinet-harness-03-question",
    "type": "content",
    "content": [],
    "layout": "harness-definition",
    "variant": "harness-question",
    "marker": "DEFINITION",
    "kicker": "2026 inflection point",
    "parts": [
      {
        "text": "2026 is the year of the "
      },
      {
        "text": "agent harness",
        "accent": true
      },
      {
        "text": "."
      }
    ],
    "topTagline": "Same model inside both. The harness is everything around it.",
    "contextCards": [
      {
        "kicker": "Chat app",
        "title": "A model answers.",
        "body": "ChatGPT or Claude in the browser is primarily a conversation surface: prompt in, answer back."
      },
      {
        "kicker": "Harness",
        "title": "A model works.",
        "body": "A harness wraps models with context, tools, permissions, memory, and a loop so it can act on real work."
      }
    ],
    "audiences": [
      "citizen",
      "regent",
      "executive"
    ]
  },
  {
    "id": 118,
    "slug": "cabinet-harness-04b-fixed-architecture",
    "type": "content",
    "content": [],
    "layout": "harness-definition",
    "variant": "harness-definition-equation",
    "marker": "DEFINITION",
    "kicker": "Three pieces, one outcome",
    "parts": [
      {
        "text": "A harness is the "
      },
      {
        "text": "fixed architecture",
        "accent": true
      },
      {
        "text": " that turns\n"
      },
      {
        "text": "a "
      },
      {
        "text": "model",
        "muted": true
      },
      {
        "text": " into an "
      },
      {
        "text": "agent",
        "accent": "blue"
      },
      {
        "text": "."
      }
    ],
    "equation": [
      {
        "title": "Model",
        "kicker": "is the",
        "word": "engine",
        "icon": "model",
        "color": "#3f4139",
        "wordColor": "#be634d",
        "chips": [
          "reasons",
          "plans",
          "long context",
          "calls tools"
        ]
      },
      {
        "title": "Harness",
        "kicker": "is the",
        "word": "chassis",
        "icon": "harness",
        "color": "#d47a5f",
        "wordColor": "#be634d",
        "chips": [
          "loop",
          "tools",
          "memory",
          "permissions"
        ]
      },
      {
        "title": "Together",
        "kicker": "they make",
        "word": "a car",
        "icon": "agent",
        "result": true,
        "color": "#d47a5f",
        "wordColor": "#0d5f93",
        "chips": [
          "a product",
          "a slide deck",
          "an automation"
        ]
      }
    ],
    "audiences": [
      "citizen",
      "regent",
      "executive"
    ]
  },
  {
    "id": 119,
    "slug": "cabinet-harness-06-already-in-toolbox",
    "type": "content",
    "content": [],
    "layout": "harness-definition",
    "variant": "harness-toolbox",
    "marker": "ALREADY HERE",
    "aliases": [
      "cabinet-harness-05-work-product-example"
    ],
    "parts": [
      {
        "text": "This is not future-state. "
      },
      {
        "text": "harnesses",
        "accent": true
      },
      {
        "text": " are already here."
      }
    ],
    "subhead": "They show up as command-line tools, desktop apps, and editor surfaces that can work with files, commands, and systems on your computer.",
    "vendors": [
      {
        "name": "Claude Code",
        "color": "#d88465",
        "logoUrl": "https://cdn.simpleicons.org/anthropic/d88465",
        "surface": "terminal · IDE · desktop · web",
        "origin": "Feb 2025 — terminal-only research preview from Anthropic.",
        "now": "Multi-agent coding and knowledge-work platform with subagents, MCP, skills, and desktop/web surfaces; enterprise adoption continues to expand.",
        "sourceLabel": "Anthropic product update · reviewed Jul 2026",
        "sourceUrl": "https://www.anthropic.com/news/enabling-claude-code-to-work-more-autonomously"
      },
      {
        "name": "CODEX",
        "color": "#333333",
        "logoUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4d/OpenAI_Logo.svg",
        "surface": "CLI · desktop · cloud",
        "origin": "April 2025 — open-source Rust CLI (relaunch; original CODEX API closed in 2023).",
        "now": "More than 5M weekly active users; developers remain the largest group while knowledge workers are growing quickly. GPT-5.4 spans coding and professional work.",
        "sourceLabel": "OpenAI · 2 Jun 2026",
        "sourceUrl": "https://openai.com/index/codex-for-knowledge-work/"
      },
      {
        "name": "TritonAI",
        "color": "#111111",
        "logoType": "ucsd",
        "logoText": "T3 Code",
        "surface": "terminal · IDE · desktop",
        "powersBadge": "POWERS UCSD HARNESS",
        "origin": "Built on T3 Code, a multi-agent desktop client for AI agents.",
        "now": "Connects agents to large language models through the TritonAI gateway, keeping model access centralized and governed.",
        "sourceLabel": "TritonAI architecture record · reviewed Jul 2026",
        "highlight": "UC San Diego can build campus-specific scaffolding on T3 Code: MCP integrations, UCSD skills, permissions, templates, gateway routing, and harness hooks that connect agents to campus systems and workflows."
      }
    ],
    "audiences": [
      "citizen",
      "regent",
      "executive"
    ]
  },
  {
    "id": 121.5,
    "slug": "cabinet-harness-08b-component-framework",
    "type": "content",
    "content": [],
    "layout": "harness-definition",
    "variant": "harness-components-framework",
    "marker": "ARCHITECTURE",
    "parts": [
      {
        "text": "Inside the harness: "
      },
      {
        "text": "four jobs",
        "accent": true
      },
      {
        "text": "."
      }
    ],
    "subhead": "Each piece does work the model alone cannot. The next four slides go deeper on each.",
    "components": [
      {
        "kicker": "Loop",
        "title": "How does it keep going?",
        "visual": "loop",
        "color": "#d47a5f",
        "body": "Act → observe → adjust → repeat. Until the work is done or a control stops it.",
        "question": "Without it: the model gives one answer and stops — it cannot do real work.",
        "examples": [
          "while loop",
          "observe",
          "adjust"
        ]
      },
      {
        "kicker": "Context",
        "title": "What does it know?",
        "visual": "context",
        "color": "#0d5f93",
        "body": "The harness decides which files, instructions, memory, and prior results stay in view while the work happens.",
        "question": "Without it: the model forgets what it's working on as soon as the page turns.",
        "examples": [
          "context window",
          "system prompt",
          "session persistence"
        ]
      },
      {
        "kicker": "Action",
        "title": "What can it touch?",
        "visual": "action",
        "color": "#be634d",
        "body": "Tools, skills, hooks, and permission boundaries — the only things the agent can actually reach into.",
        "highlight": true,
        "question": "Without it: the model can only talk about the work, not produce a deliverable.",
        "examples": [
          "skills & tools",
          "lifecycle hooks",
          "permissions"
        ]
      },
      {
        "kicker": "Scale",
        "title": "When should work split?",
        "visual": "scale",
        "color": "#6f9363",
        "body": "For bigger jobs, planning, building, and verification can run as separate focused sub-agents.",
        "question": "Without it: big jobs collapse under their own weight in one long run.",
        "examples": [
          "sub-agents",
          "planning",
          "verification"
        ]
      }
    ],
    "audiences": [
      "citizen",
      "regent",
      "cabinet",
      "executive"
    ]
  },
  {
    "id": 122,
    "slug": "cabinet-harness-08c-while-loop",
    "type": "content",
    "content": [],
    "layout": "harness-definition",
    "variant": "harness-while-loop",
    "marker": "LOOP · keep going",
    "spineActive": "loop",
    "parts": [
      {
        "text": "The loop is what makes the model "
      },
      {
        "text": "agentic",
        "accent": true
      },
      {
        "text": "."
      }
    ],
    "subhead": "A chat app answers once. A harness keeps acting, observing, and adjusting until the work is done.",
    "scenarioGoal": "Reconcile this month's P-card transactions.",
    "iterations": [
      {
        "act": "pull the statement and match to purchase orders",
        "observe": "23 transactions, 4 without matching POs",
        "adjust": "flag the 4 unmatched for review"
      },
      {
        "act": "check the 4 against email receipts and approvals",
        "observe": "3 have email trails, 1 is a duplicate charge",
        "adjust": "initiate dispute for the duplicate"
      },
      {
        "act": "generate the reconciliation report with attachments",
        "observe": "complete, all documentation linked",
        "adjust": "ready for supervisor signature"
      }
    ],
    "audiences": [
      "citizen",
      "regent"
    ]
  },
  {
    "id": 122.15,
    "slug": "cabinet-harness-09b-context-management",
    "type": "content",
    "content": [],
    "layout": "harness-definition",
    "variant": "harness-context-layers",
    "marker": "CONTEXT · retrieve what matters",
    "spineActive": "context",
    "audiences": [
      "citizen",
      "regent"
    ],
    "parts": [
      {
        "text": "Context is not memory—and "
      },
      {
        "text": "not everything should load",
        "accent": true
      },
      {
        "text": "."
      }
    ],
    "subhead": "What is always present · what is retrieved · what persists · what expires with the run.",
    "contextLayers": [
      {
        "kicker": "ALWAYS LOADED",
        "label": "Instructions + recent context",
        "body": "System rules, current goals, recent messages, and the minimum working state needed to begin.",
        "color": "#00629B"
      },
      {
        "kicker": "TRIGGERED RETRIEVAL",
        "label": "Wiki, graph, project + people",
        "body": "Relevant durable context is fetched only when the task, person, project, or decision calls for it.",
        "color": "#6E963B"
      },
      {
        "kicker": "ACROSS SESSIONS",
        "label": "Durable memory",
        "body": "Human-reviewed facts, decisions, relationships, and operating patterns remain available for later work.",
        "color": "#2563eb"
      },
      {
        "kicker": "THIS RUN ONLY",
        "label": "Temporary working context",
        "body": "Tool results, scratch reasoning, and transient state help finish the task but do not automatically become memory.",
        "color": "#C69214"
      }
    ],
    "activeRun": "The harness assembles the smallest trusted context set for the current job, then releases temporary state when the run ends.",
    "durableRule": "Durable only after review"
  },
  {
    "id": 122.2,
    "slug": "cabinet-harness-08e-tools-hooks-safety",
    "type": "content",
    "content": [],
    "layout": "harness-definition",
    "variant": "harness-action",
    "marker": "ACTION · touch real systems",
    "spineActive": "action",
    "parts": [
      {
        "text": "Every tool call passes through "
      },
      {
        "text": "guardrails",
        "accent": true
      },
      {
        "text": "."
      }
    ],
    "pipeline": [
      {
        "label": "Agent intent",
        "sub": "what it wants to do",
        "color": "#0d5f93"
      },
      {
        "label": "Pre-hook",
        "sub": "identity · scope · policy",
        "color": "#d47a5f"
      },
      {
        "label": "Tool call",
        "sub": "the actual work",
        "color": "#6f9363"
      },
      {
        "label": "Post-hook",
        "sub": "log · audit · verify",
        "color": "#be634d"
      }
    ],
    "traceGoal": "Submit a purchase requisition for $420 in office supplies.",
    "traceSteps": [
      {
        "stage": "Agent intent",
        "detail": "create_requisition(vendor=Staples, amount=420, fund=DEPT-OPS-24)"
      },
      {
        "stage": "Pre-hook",
        "detail": "vendor approved? · under cardholder limit? · fund has balance?"
      },
      {
        "stage": "Tool call",
        "detail": "Oracle Procurement · creates req · returns PO number"
      },
      {
        "stage": "Post-hook",
        "detail": "audit log entry · receipt attached · monthly recon queue"
      }
    ],
    "approvalPrompt": {
      "kicker": "the agent stops and asks before any write",
      "question": "Should I run",
      "code": "create_requisition(vendor=Staples, amount=420, fund=DEPT-OPS-24)",
      "actions": [
        "allow",
        "deny",
        "always allow"
      ]
    },
    "audiences": [
      "citizen",
      "regent"
    ]
  },
  {
    "id": 123,
    "slug": "cabinet-harness-10-subagents",
    "type": "content",
    "content": [],
    "layout": "harness-definition",
    "variant": "harness-subagents",
    "marker": "SCALE · split the work",
    "spineActive": "scale",
    "aliases": [
      "cabinet-harness-05-04-sub-agents"
    ],
    "parts": [
      {
        "text": "Bigger tasks can be "
      },
      {
        "text": "split",
        "accent": true
      },
      {
        "text": " across sub-agents."
      }
    ],
    "subhead": "Planning, drafting, and verification can run separately, then roll back up into one coherent result.",
    "agents": [
      {
        "kicker": "PLAN · read-only",
        "letter": "P",
        "name": "planning · recon",
        "mode": "restricted tools",
        "tools": [
          "read",
          "grep",
          "glob",
          "web"
        ],
        "purpose": "explore without changing work",
        "fill": "#eef6f8",
        "stroke": "#83a9bc"
      },
      {
        "kicker": "BUILD · full",
        "letter": "B",
        "name": "everyday worker",
        "mode": "bounded execution",
        "tools": [
          "bash",
          "read",
          "edit",
          "+more"
        ],
        "purpose": "produce the artifact",
        "locked": true,
        "fill": "#f8eee6",
        "stroke": "#d88465"
      },
      {
        "kicker": "VERIFY · execute+read",
        "letter": "V",
        "name": "testing · confirmation",
        "mode": "check the result",
        "tools": [
          "bash",
          "read",
          "grep",
          "todo"
        ],
        "purpose": "confirm before collecting",
        "fill": "#f6f8ee",
        "stroke": "#8aa67a"
      }
    ],
    "audiences": [
      "citizen",
      "regent"
    ]
  },
  {
    "id": 124.4,
    "slug": "cabinet-harness-11c-developer-api-program",
    "type": "content",
    "content": [],
    "layout": "harness-definition",
    "variant": "harness-developer-api-program",
    "marker": "CITIZEN DEVELOPER PROGRAM · API PATH",
    "aliases": [
      "tritonai-developer-api-program"
    ],
    "programTitle": "Citizen Developer Program: API Path",
    "usersLabel": "Citizen developers",
    "harnessLabel": "Supported harnesses",
    "parts": [
      {
        "text": "The Developer API is the "
      },
      {
        "text": "paved path",
        "accent": true
      },
      {
        "text": " for citizen developers."
      }
    ],
    "users": [
      {
        "title": "Dept. Staff",
        "icon": "people"
      },
      {
        "title": "Research Labs",
        "icon": "builder"
      },
      {
        "title": "Admin Analysts",
        "icon": "lane"
      },
      {
        "title": "Faculty Teams",
        "icon": "library"
      }
    ],
    "harnesses": [
      {
        "title": "Claude Code",
        "subtitle": "Anthropic",
        "icon": "mcp",
        "color": "#d47a5f",
        "fill": "#fff5ee"
      },
      {
        "title": "CODEX",
        "subtitle": "OpenAI",
        "icon": "builder",
        "color": "#10b981",
        "fill": "#ecfdf5"
      },
      {
        "title": "TritonAI",
        "subtitle": "Campus solution",
        "icon": "code",
        "color": "#15243d",
        "fill": "#eef1f5"
      }
    ],
    "providers": [
      {
        "title": "Azure OpenAI",
        "icon": "gateway",
        "color": "#1f78d1",
        "fill": "#e8f2ff"
      },
      {
        "title": "Google Cloud",
        "icon": "gateway",
        "color": "#4b82f6",
        "fill": "#eef4ff"
      },
      {
        "title": "AWS Bedrock",
        "icon": "pipeline",
        "color": "#f28c00",
        "fill": "#fff5e6"
      },
      {
        "title": "SDSC Self-Hosted",
        "icon": "lane",
        "color": "#15243d",
        "fill": "#eef1f5"
      }
    ],
    "capabilities": [
      "CHAT",
      "REASONING",
      "VISION",
      "IMAGE GEN",
      "OCR",
      "CODING"
    ],
    "accessSteps": [
      {
        "title": "Request",
        "body": "Start with Citizen Developer Program intake: use case, audience, and campus data",
        "color": "#15243d"
      },
      {
        "title": "Receive",
        "body": "Get API key, starter credits, template repo, and agent instructions",
        "color": "#0d5f93"
      },
      {
        "title": "Build",
        "body": "Use approved stacks, campus auth patterns, and curated integrations",
        "color": "#11c5d6"
      },
      {
        "title": "Host",
        "body": "Move through Campus App Hosting or graduate to enterprise delivery",
        "color": "#ffc928"
      }
    ],
    "ownership": [
      {
        "title": "ITS owns",
        "items": [
          "Templates & Standards",
          "Hosting, SSO & Logs",
          "Baseline Risk Review",
          "Right to Remove Apps"
        ]
      },
      {
        "title": "Department owns",
        "items": [
          "App Logic & Dependencies",
          "Accessibility & Testing",
          "End-User Support",
          "Named Technical POC"
        ]
      }
    ],
    "footerBadges": [
      "P1-P3 data only",
      "Approved stacks",
      "Curated integrations",
      "Campus auth pattern",
      "Usage tracking",
      "No model training",
      "Citizen developer intake"
    ],
    "audiences": [
      "citizen",
      "regent",
      "cabinet",
      "executive"
    ]
  },
  {
    "id": 124.41,
    "slug": "video-harness-api-demo-2026-06-25-810",
    "type": "video",
    "content": [],
    "managerLabel": "Video: TritonAI API demo June 30",
    "managerSummary": "June 30 screen recording sped up to 1.5x, inserted after the Citizen Developer Program API path slide.",
    "videoSrc": "/media/harness-api-demo-2026-06-30-1.5x.mp4",
    "demoLabel": "Harness + TritonAI API — Build a Campus App",
    "videoAutoPlay": true,
    "videoLoop": false,
    "audiences": [
      "citizen",
      "regent",
      "cabinet",
      "executive"
    ]
  },
  {
    "id": 124.42,
    "slug": "video-harness-api-demo-2026-06-25-842",
    "type": "video",
    "content": [],
    "managerLabel": "Video: TritonAI API demo 8:42 AM",
    "managerSummary": "June 25 screen recording sped up to 1.8x, inserted after the Citizen Developer Program API path slide.",
    "videoSrc": "/media/screen-recording-2026-06-25-8.42.16-am-1.8x.mp4",
    "demoLabel": "Harness + TritonAI API — Connect Campus Context",
    "videoAutoPlay": true,
    "videoLoop": false,
    "audiences": [
      "citizen",
      "regent",
      "cabinet",
      "executive"
    ]
  },
  {
    "id": 124,
    "slug": "cabinet-harness-11-ucsd-safe-path",
    "type": "content",
    "content": [],
    "layout": "harness-definition",
    "variant": "harness-data-unlock",
    "marker": "DATA GOVERNANCE · ACCESS",
    "parts": [
      {
        "text": "How agents reach campus data — "
      },
      {
        "text": "safely",
        "accent": true
      },
      {
        "text": "."
      }
    ],
    "harnesses": [
      {
        "name": "Claude Code",
        "logoUrl": "https://cdn.simpleicons.org/anthropic/171814"
      },
      {
        "name": "CODEX",
        "logoUrl": "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/openai.svg"
      },
      {
        "name": "TritonAI",
        "logoType": "ucsd"
      }
    ],
    "priorityHeading": "Your personal context—private by default",
    "prioritySystems": [
      {
        "name": "Microsoft Graph"
      },
      {
        "name": "Google Workspace"
      },
      {
        "name": "Confluence"
      },
      {
        "name": "Campus Resources"
      },
      {
        "name": "Zoom meeting transcripts / AI summaries"
      }
    ],
    "alsoHeading": "Plus the campus enterprise data sources you have access to",
    "alsoSystems": [
      "ServiceNow",
      "Activity Hubs",
      "Kuali Research",
      "Kuali Build",
      "Oracle FIS",
      "UCPath",
      "Concur",
      "DocuSign",
      "OnBase",
      "Canvas",
      "Slate",
      "Interfolio",
      "Kaltura",
      "Splunk",
      "Blackbaud CRM",
      "Tririga",
      "EcoTime",
      "Library Apps",
      "+ 150 more across the campus catalog"
    ],
    "governance": [
      {
        "label": "SSO + MFA",
        "note": "Campus IdP via SAML / OIDC + Duo"
      },
      {
        "label": "Delegated OAuth 2.1",
        "note": "Agent acts on the user's behalf — never as itself"
      },
      {
        "label": "Scoped tokens",
        "note": "Per-system, least-privilege, short-lived"
      },
      {
        "label": "Audit log",
        "note": "Every tool call: user · agent · scope · timestamp"
      },
      {
        "label": "Approval gates",
        "note": "Human review before writes, sharing, or memory promotion"
      },
      {
        "label": "Proposal first",
        "note": "Agents propose changes; people approve shared-memory promotion"
      }
    ],
    "tiersFooter": "Personal by default. Team sharing is opt-in. Department and campus receive reviewed aggregates, each with its own governance boundary.",
    "audiences": [
      "citizen",
      "regent",
      "cabinet",
      "executive"
    ]
  },
  {
    "id": 124.3,
    "slug": "cabinet-harness-11a-two-environments",
    "type": "content",
    "content": [],
    "layout": "harness-definition",
    "variant": "harness-two-environments",
    "marker": "ENVIRONMENTS",
    "parts": [
      {
        "text": "Where the agent "
      },
      {
        "text": "runs",
        "accent": true
      },
      {
        "text": " decides what it can "
      },
      {
        "text": "reach",
        "accent": true
      },
      {
        "text": "."
      }
    ],
    "environments": [
      {
        "kicker": "DESKTOP",
        "title": "Personal productivity",
        "titleBadge": "Proposed",
        "caveat": "Personal context via ITS-vetted MCP connectors — connector list pending review, no P3 data, no writes to shared systems",
        "tone": "blue",
        "chassis": "laptop",
        "reachable": [
          {
            "icon": "gateway",
            "label": "TritonAI gateway"
          },
          {
            "icon": "calendar",
            "label": "Microsoft Graph",
            "proposed": true
          },
          {
            "icon": "people",
            "label": "Google Workspace",
            "proposed": true
          },
          {
            "icon": "library",
            "label": "Confluence",
            "proposed": true
          },
          {
            "icon": "folder",
            "label": "Local files"
          }
        ],
        "footnote": "supported by local computer security mechanisms"
      },
      {
        "kicker": "DSMLP SANDBOX",
        "title": "Tools that touch real systems",
        "titleBadge": "Proposed",
        "caveat": "Credentials injected at container runtime — never on the laptop",
        "tone": "coral",
        "chassis": "container",
        "reachable": [
          {
            "icon": "gateway",
            "label": "TritonAI gateway"
          },
          {
            "icon": "enterprise",
            "label": "Research Data"
          },
          {
            "icon": "enterprise",
            "label": "Employee Data"
          },
          {
            "icon": "enterprise",
            "label": "Finance Data"
          },
          {
            "icon": "enterprise",
            "label": "Other Enterprise Systems"
          }
        ],
        "footnote": "supported path for shared, real-data work"
      }
    ],
    "transition": {
      "kicker": "TRANSITION TRIGGER",
      "from": "Desktop",
      "to": "Sandbox",
      "rule": "The moment a developer tries to connect enterprise data — or share their build — the harness surfaces the sandbox request.",
      "optIn": {
        "kicker": "OR BY CHOICE",
        "rule": "Users, departments, and orgs may also opt into the sandbox for non-enterprise work — to cleanly separate desktop activity from agentic work."
      }
    },
    "configRepo": {
      "kicker": "ONE CONFIG REPO",
      "name": "github.com/ucsd-its/tritonai-dev-config",
      "files": "CLAUDE.md · .codex/config.json + network policy",
      "lanes": [
        "MDM push (managed staff)",
        "Install script (Kuali Build)",
        "git clone (researchers)"
      ]
    },
    "audiences": [
      "citizen",
      "regent",
      "executive"
    ]
  },
  {
    "id": 124.6,
    "slug": "cabinet-harness-11d-campus-app-hosting-intake",
    "audienceOverrides": {"smt":{"section":{"part":1,"total":5,"label":"Since May"}}},
    "mobileSnapshot": "/media/cabinet/snap/cabinet-harness-11d-campus-app-hosting-intake.jpg",
    "type": "content",
    "content": [],
    "layout": "harness-definition",
    "variant": "harness-campus-hosting",
    "aliases": [
      "campus-app-hosting-intake"
    ],
    "parts": [
      {
        "text": "ITS hosts applications built by "
      },
      {
        "text": "citizen developers",
        "accent": true
      },
      {
        "text": "."
      }
    ],
    "subhead": "When a tool outgrows one desktop, ITS reviews it and hosts it on campus, from a single team's app to campus-wide services. Volume drops as governance increases.",
    "hostingTiers": [
      {
        "tierLabel": "Tier 0",
        "users": "Individual Users",
        "volume": "~1000+/y",
        "color": "#4f7f38",
        "softColor": "#c8dac1",
        "fill": "#eef6ea",
        "process": "Citizen-Initiated Development",
        "userDeployments": [
          {
            "label": "User Desktop / Laptop"
          },
          {
            "label": "User Sandbox"
          }
        ]
      },
      {
        "tierLabel": "Tier 1",
        "users": "Scattered Users",
        "volume": "~200/y",
        "color": "#0076a8",
        "softColor": "#b9d4e6",
        "fill": "#e7f0f7",
        "review": "Citizen App Risk / Scope Review",
        "deployment": "Citizen-Curated Deployment",
        "domain": "*.apps.ucsd.edu",
        "recurring": "Recurring Risk / Scope Review"
      },
      {
        "tierLabel": "Tier 2",
        "users": "Many Users",
        "volume": "~20/y",
        "color": "#009cad",
        "softColor": "#b9e0e5",
        "fill": "#e6f6f8",
        "review": "TritonAI Tools & Rapid Dev",
        "deployments": [
          {
            "name": "TritonAI Dev",
            "domain": "*.tritonai.ucsd.edu"
          },
          {
            "name": "Rapid ITS Dev",
            "domain": "*.ucsd.edu"
          }
        ],
        "recurring": "Recurring Risk / Scope Review"
      },
      {
        "tierLabel": "Tier 3",
        "users": "Campus-Wide Usage",
        "volume": "~1-5/y",
        "color": "#00629b",
        "softColor": "#9eb9d6",
        "fill": "#dfeaf3",
        "review": "Enterprise Architecture / Dev",
        "deployment": "Traditional Enterprise Dev / Deployment",
        "domain": "iPaaS Patterns"
      }
    ],
    "audiences": [
      "citizen",
      "regent",
      "cabinet",
      "executive"
    ],
    "durationSeconds": 45,
    "speakerNotes": "Title (Brett, Oct 11): ITS hosts applications built by citizen developers. 45 seconds. The path to hosting: Tier 0 individual desktops to Tier 3 enterprise; volume drops as governance increases. Tier 0 tool chips removed from the Cabinet slide (Oct 9) for less text: Claude Code, Codex, Onyx Craft + OpenCode, Campus Jupyter + OpenCode; a user sandbox may be required for some API/MCP tooling."
  },
  {
    "id": 1042,
    "slug": "cabinet-divider-outcomes",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "What people build",
    "subtitle": "What have people already built with it?",
    "content": [],
    "divider": {
      "part": 3
    },
    "section": {
      "part": 3,
      "label": "What people build"
    },
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Divider",
    "durationSeconds": 8,
    "speakerNotes": "Eight seconds. Read the question and move on: \"What have staff already built with it, for themselves and their departments?\""
  },
  {
    "id": 126,
    "slug": "cabinet-harness-13-recap",
    "type": "content",
    "content": [],
    "layout": "harness-definition",
    "variant": "harness-recap",
    "marker": "PERFORMANCE REVIEW",
    "aliases": [
      "cabinet-harness-06-recap",
      "cabinet-harness-12-action-plan"
    ],
    "parts": [
      {
        "text": "ITS now evaluates staff on "
      },
      {
        "text": "agentic AI adoption",
        "accent": true
      },
      {
        "text": "."
      }
    ],
    "subhead": "A single 5-point scale. Reliability and stewardship are folded into the anchors — to score above a 3, work must be operationally sound and respect P1–P3 controls.",
    "dimensionsHeading": "Four dimensions inside every score",
    "dimensions": [
      {
        "label": "Scope",
        "expectation": "one real workflow",
        "color": "#0d5f93"
      },
      {
        "label": "Path",
        "expectation": "use the program",
        "color": "#d47a5f"
      },
      {
        "label": "Delivery",
        "expectation": "make it supportable",
        "color": "#be634d"
      },
      {
        "label": "Scale",
        "expectation": "raise the bar",
        "color": "#6f9363"
      }
    ],
    "rubric": [
      {
        "score": 1,
        "label": "Below baseline",
        "color": "#a04848",
        "fill": "#fbeded",
        "anchor": "**Avoids the harnesses** (browser chat doesn't count), **pattern of refusal**, or has shipped automations that created **reliability or compliance issues**."
      },
      {
        "score": 2,
        "label": "Developing",
        "color": "#a89878",
        "fill": "#f5f0e6",
        "anchor": "Aware of the tools and **has tried them**, but **hasn't produced** a harness-built artifact meeting the **reliability and stewardship bar**."
      },
      {
        "score": 3,
        "label": "Practitioner",
        "kicker": "Expected baseline",
        "color": "#d47a5f",
        "fill": "#fff8f2",
        "highlight": true,
        "anchor": "**Uses an AI harness routinely.** Has produced **at least one tangible artifact** (document, presentation, small tool, automation) with **concrete time savings** — documented and within **data-classification boundaries**."
      },
      {
        "score": 4,
        "label": "Active automator",
        "color": "#83a06f",
        "fill": "#f0f5e9",
        "anchor": "**Owns 2+ harness-produced artifacts** that materially reduced toil — **at least one reusable** by teammates. Documented, monitored, compliant. **Shares patterns with peers.**"
      },
      {
        "score": 5,
        "label": "Force multiplier",
        "color": "#5d8350",
        "fill": "#e8f1e1",
        "anchor": "**Builds harness-produced workflows or tools that other teams adopt.** Demonstrably reliable, monitored, documented. **Mentors others** on harness selection and agent patterns."
      }
    ],
    "poweredByLabel": "Backed by the program we just walked through",
    "poweredBy": [
      "Claude Code",
      "CODEX",
      "TritonAI",
      "MCP gateway",
      "Activity Hubs",
      "Campus App Hosting"
    ],
    "audiences": [
      "citizen",
      "regent",
      "cabinet",
      "executive"
    ]
  },
  {
    "id": 200,
    "slug": "lmu-title",
    "type": "title",
    "content": [],
    "conference": "Loyola Marymount University",
    "title": "The AI-Enabled University",
    "subtitle": "From TritonGPT to Agentic AI — UC San Diego's Journey to Vertical AI at Scale",
    "presenterName": "Brett Pollak",
    "presenterTitle": "Executive Director, IT Services, UC San Diego",
    "layout": "title-hero",
    "audiences": [
      "LMU"
    ]
  },
  {
    "id": 201,
    "slug": "lmu-thank-you",
    "type": "title",
    "content": [],
    "title": "Thank You",
    "subtitle": "Questions?",
    "layout": "title-hero",
    "presenterName": "Brett Pollak",
    "presenterTitle": "Executive Director, IT Services, UC San Diego",
    "presenterImage": "/media/headshot.jpg",
    "presenterWebsite": "brettcpollak.com",
    "qrCodeUrl": "https://brettcpollak.com/tritongpt",
    "audiences": [
      "LMU"
    ]
  },
  {
    "id": 240,
    "slug": "tritongpt-established-assistants",
    "type": "content",
    "content": [],
    "title": "TritonGPT Assistants and Agents",
    "subtitle": "Selected public and shared tools across campus",
    "layout": "project-roster",
    "mobileReading": true,
    "backgroundColor": "#F5F0E6",
    "managerLabel": "TritonGPT public and shared assistants",
    "managerSummary": "Current admin catalog reviewed Sep 29, 2026: 21 selected non-course assistants (11 Public, 10 Shared). Excludes private agents, individual courses, templates, tests, narrower departmental variants, and solutions covered on the following slides. Catalog access does not establish launch dates or usage.",
    "roster": {
      "columns": 3,
      "density": "expanded",
      "groups": [
        {
          "color": "#00629B",
          "items": [
            {
              "icon": "Building2",
              "name": "UC San Diego Assistant",
              "text": "Public · Campus guidance and content generation."
            },
            {
              "icon": "FileText",
              "name": "General AI Assistant",
              "text": "Public · Summarize, paraphrase, and draft content."
            },
            {
              "icon": "Globe",
              "name": "Internet Search Assistant",
              "text": "Public · Find current information on the web."
            },
            {
              "icon": "FileEdit",
              "name": "Expert Notetaker",
              "text": "Public · Meeting summaries and action items."
            },
            {
              "icon": "FileText",
              "name": "Job Description Helper",
              "text": "Public · Draft Career Tracks position overviews."
            },
            {
              "icon": "ClipboardCheck",
              "name": "Performance Review Evaluator",
              "text": "Public · Check ratings against supervisor comments."
            },
            {
              "icon": "DollarSign",
              "name": "Fund Manager Coach",
              "text": "Public · Budgeting, grants, payroll, and compliance."
            },
            {
              "icon": "Database",
              "name": "Activity Hub Assistant",
              "text": "Public · Campus data definitions and user guides."
            },
            {
              "icon": "Database",
              "name": "Cloud ODS Assistant",
              "text": "Public · Discover enterprise data and draft SQL."
            },
            {
              "icon": "Shield",
              "name": "Email Phishing Analyzer",
              "text": "Public · Assess suspicious emails and warning signs."
            },
            {
              "icon": "BookOpen",
              "name": "Analytic Rubric Creator",
              "text": "Public · Design evidence-based analytic rubrics."
            },
            {
              "icon": "Search",
              "name": "Accessibility Assistance",
              "text": "Shared · Find guidance on campus accessibility.",
              "color": "#007C83"
            },
            {
              "icon": "Code",
              "name": "Triton Developer Assistant",
              "text": "Shared · Software development guidance.",
              "color": "#007C83"
            },
            {
              "icon": "FolderOpen",
              "name": "Project Charter Assistant",
              "text": "Shared · Draft professional project charters.",
              "color": "#007C83"
            },
            {
              "icon": "TrendingUp",
              "name": "AI Workplace Opportunity Assistant v0.1",
              "text": "Shared · Identify AI use cases and ready-to-use prompts.",
              "color": "#007C83"
            },
            {
              "icon": "Search",
              "name": "Supplier Search Tool",
              "text": "Shared · Find suppliers and purchasing guidance.",
              "color": "#007C83"
            },
            {
              "icon": "ClipboardCheck",
              "name": "Procurement Document Filler",
              "text": "Shared · Draft source selection and price justification.",
              "color": "#007C83"
            },
            {
              "icon": "BookOpen",
              "name": "SET Assistant",
              "text": "Shared · Support Student Evaluations of Teaching.",
              "color": "#007C83"
            },
            {
              "icon": "BookOpen",
              "name": "AI Use in Research Assistant",
              "text": "Shared · Support the AI in Research Workgroup.",
              "color": "#007C83"
            },
            {
              "icon": "Shield",
              "name": "General Counsel Curated Knowledge Assistant",
              "text": "Shared · Find guidance in curated institutional knowledge.",
              "color": "#007C83"
            },
            {
              "icon": "Building2",
              "name": "ITS - Intelligent Operations",
              "text": "Shared · Intelligent operations support for ITS.",
              "color": "#007C83"
            }
          ]
        }
      ],
      "footnote": "Shared tools require group access. This broader library complements the newer solutions that follow."
    },
    "claimNote": "Source: TritonGPT agent catalog. Reviewed Sep 29, 2026.",
    "audiences": [
      "all",
      "PK"
    ]
  },
  {
    "id": 240.1,
    "slug": "ai-portfolio-at-scale",
    "type": "content",
    "content": [],
    "title": "Recently Developed Solutions: At Scale",
    "subtitle": "Seven built in the last year and now running campus-wide",
    "layout": "project-roster",
    "backgroundColor": "#F5F0E6",
    "managerLabel": "Recently developed solutions: at scale",
    "managerSummary": "First of three portfolio slides. The seven recently built solutions now in production. Companions: ai-portfolio-pilots, ai-portfolio-skunkworks.",
    "roster": {
      "groups": [
        {
          "label": "In production",
          "color": "#00629B",
          "items": [
            {
              "icon": "Calendar",
              "name": "Class Planner",
              "text": "Students say what they need and the planner builds a schedule around real constraints: preferred times, personal commitments, and requirements. It compares viable options, then hands off to booking.",
              "detail": "Students \u00b7 carried every enrollment pass this season"
            },
            {
              "icon": "FileCheck",
              "name": "Transcript Matching",
              "text": "Reads incoming high school transcripts, matches each course to the student's record, and carries them through the validation admissions requires. It replaced hand entry into spreadsheets.",
              "detail": "Admissions \u00b7 tens of thousands of coursework entries, better than 99% accurate"
            },
            {
              "icon": "GraduationCap",
              "name": "Instructional AI Tutor",
              "text": "Instructors turn on a tutor for their course and choose exactly what it can draw from: their Canvas pages, files, and approved sources. Socratic or direct, their choice, set up in minutes.",
              "detail": "Faculty and students \u00b7 every course via Canvas this fall, opt-in"
            },
            {
              "icon": "Search",
              "name": "College Selection Assistant",
              "text": "Answers questions from prospective and incoming students as they weigh which college to join, grounded in campus sources rather than whatever they find online.",
              "detail": "Students \u00b7 rolling out across campus web pages"
            },
            {
              "icon": "Server",
              "name": "Inference as a Service",
              "text": "One gateway gives every campus team the same governed set of models, with usage tracked and rates that reflect the market. Most requests never leave our own hardware.",
              "detail": "Developers and campus systems \u00b7 the foundation the rest of this list runs on"
            },
            {
              "icon": "FileText",
              "name": "Contract Review",
              "text": "Reads a contract clause by clause against our own policy rules and returns redlines with the reason for each one. Now built into Word, where the reviewers already work.",
              "detail": "Procurement and legal \u00b7 took review from days to near-immediate"
            },
            {
              "icon": "Headphones",
              "name": "Ticket Routing",
              "text": "Suggests which team should own an incoming ticket, with a confidence score, trained on our own case history. The human agent accepts or overrides it.",
              "detail": "Service desk \u00b7 our first production machine learning inside the ticketing system"
            }
          ]
        }
      ]
    },
    "claimNote": "Source: TritonAI program records and team knowledge vault \u00b7 a selection of recent work, not a full inventory \u00b7 reviewed Sep 22, 2026",
    "audiences": [
      "all",
      "PK"
    ]
  },
  {
    "id": 240.2,
    "slug": "ai-portfolio-pilots",
    "type": "content",
    "content": [],
    "title": "Recently Developed Solutions: In Pilot",
    "subtitle": "Five with real users today, not yet campus-wide",
    "layout": "project-roster",
    "backgroundColor": "#F5F0E6",
    "managerLabel": "Recently developed solutions: in pilot",
    "managerSummary": "Second of three portfolio slides. Pilots have real users but are not yet campus-wide. Companions: ai-portfolio-at-scale, ai-portfolio-skunkworks.",
    "roster": {
      "groups": [
        {
          "label": "In pilot",
          "color": "#C69214",
          "items": [
            {
              "icon": "Cpu",
              "name": "TritonAI Harness",
              "text": "A desktop agent that lets staff and faculty build their own tools. Skills and plugins package repeatable work, sub-agents split larger jobs, and approval hooks keep every action inside policy.",
              "detail": "Citizen developers \u00b7 weekly use more than tripled since July; campus rollout in October"
            },
            {
              "icon": "Blocks",
              "name": "Citizen Developer Hosting",
              "text": "Takes what someone builds and puts it on campus infrastructure through a governed path: package, review, deploy. Tiers run from a laptop sandbox to full enterprise hosting.",
              "detail": "Departments \u00b7 automating the review step is what lets it scale"
            },
            {
              "icon": "DollarSign",
              "name": "Financial Agent",
              "text": "Ask about revenues and expenses in plain language and get an answer drawn from campus financial data, returned as a table or chart rather than a raw query result.",
              "detail": "Finance staff \u00b7 the pattern every assistant since has copied"
            },
            {
              "icon": "Users",
              "name": "Employee Compensation Analyst",
              "text": "The same approach applied to payroll and workforce data, so compensation and staffing questions can be answered without commissioning a report first.",
              "detail": "HR and ITS \u00b7 first version scoped to a limited audience"
            },
            {
              "icon": "FlaskConical",
              "name": "Faculty Finder",
              "text": "Makes principal-investigator-eligible faculty findable from authoritative campus data instead of word of mouth, for anyone assembling a research team or routing an opportunity.",
              "detail": "Research teams \u00b7 first test of the sign-on pattern campus apps will share"
            }
          ]
        }
      ]
    },
    "claimNote": "Source: TritonAI program records and team knowledge vault \u00b7 a selection of recent work, not a full inventory \u00b7 reviewed Sep 22, 2026",
    "audiences": [
      "all",
      "PK"
    ]
  },
  {
    "id": 240.3,
    "slug": "ai-portfolio-skunkworks",
    "type": "content",
    "content": [],
    "title": "Recently Developed Solutions: Skunkworks",
    "subtitle": "Four proving the idea before they earn a wider audience",
    "layout": "project-roster",
    "backgroundColor": "#F5F0E6",
    "managerLabel": "Recently developed solutions: skunkworks",
    "managerSummary": "Third of three portfolio slides. Early efforts proving the idea. Companions: ai-portfolio-at-scale, ai-portfolio-pilots.",
    "roster": {
      "groups": [
        {
          "label": "Skunkworks",
          "color": "#6E963B",
          "items": [
            {
              "icon": "Wallet",
              "name": "Cash Application Modernization",
              "text": "Generalizes the transcript matching engine to money: match incoming payments to open invoices, apply the clear ones automatically, research the rest, and chase what cannot be matched.",
              "detail": "Business and Financial Services \u00b7 a small human-reviewed pilot comes next"
            },
            {
              "icon": "ClipboardCheck",
              "name": "Payment Request Review",
              "text": "Reads a payment request and its attachments, checks documentation and policy, confirms the amounts and suppliers match, then drafts the approval or rejection for a reviewer.",
              "detail": "Finance staff \u00b7 humans review everything until confidence is earned"
            },
            {
              "icon": "Scale",
              "name": "RFX Evaluation Agent",
              "text": "Screens supplier proposals against the minimum requirements before anyone reads them, then scores the qualifying ones against the weighted criteria the buyer set.",
              "detail": "Procurement \u00b7 built for a bid expecting seventy or more responses"
            },
            {
              "icon": "ShieldCheck",
              "name": "Security Review Agent",
              "text": "Extends contract review into security: reads a software agreement for where data goes, what the vendor commits to, and what the terms expose the campus to.",
              "detail": "Information assurance \u00b7 the deeper review software contracts require"
            }
          ]
        }
      ],
      "footnote": "A selection of recent work, not a full inventory. Every project runs on the same governed platform."
    },
    "claimNote": "Source: TritonAI program records and team knowledge vault \u00b7 a selection of recent work, not a full inventory \u00b7 reviewed Sep 22, 2026",
    "audiences": [
      "all",
      "PK"
    ]
  },
  {
    "id": 240.4,
    "slug": "tritonai-collaborations",
    "type": "content",
    "content": [],
    "title": "TritonAI Partnerships and Initiatives",
    "layout": "project-roster",
    "backgroundColor": "#F5F0E6",
    "managerLabel": "TritonAI partnerships and initiatives: SaaS partners and other work",
    "managerSummary": "TritonGPT software as a service: UC San Diego hosts and supports partner AI assistants for annual service fees. First partner began August 2024. Annual fee snapshots at December 31 using agreement start/end dates. 2024: Berkeley $80,000 + SDSU $60,000 = $140,000. 2025: ANR $58,502 + FDU $87,600 + Merced $48,000 + CSU $29,400 = $223,502. Berkeley and SDSU original terms ended before December 31, 2025. 2026 scenario: Berkeley signed renewal $60,000 + pending ANR $58,502 + pending FDU $87,600 = $206,102. Merced expires November 30, 2026; no renewal assumed. A same-rate Merced renewal would bring the 2026 scenario to $254,102. Gross annual fees before Onyx share; excludes separately priced setup and project work. ANR original fee bundles setup and service without a separate price. FDU base term may extend for setup delays; no unsupported extension is assumed. Dates and rates checked against original PDFs and current renewal drafts Sep 22, 2026. These snapshots are not calendar-year receipts or earned revenue. Partner agreement dates and fee scope, verified against original PDFs and current renewal drafts on Sep 22, 2026. Total partner revenue $613,502: Berkeley $160,000 including original setup and signed renewal; ANR $58,502 original; FDU $107,600 original; Merced $68,000; former SDSU $170,000 and CSU $49,400. Annualized partner revenue of $254,102 is $60,000 Berkeley + $58,502 ANR + $87,600 FDU + $48,000 Merced, excluding setup and conditional on ANR/FDU renewals at listed rates. Historical total revenue spans the original contracts and signed Berkeley renewal, not YTD receipts. Annual service fees are shown separately. ANR and FDU renewal drafts are excluded from totals. FDU base term may extend for setup delays. Hardware, training, gateway interest, and vendor discussion items retained.",
    "roster": {
      "groups": [
        {
          "label": "Annualized revenue at December 31",
          "color": "#00629B",
          "columns": 3,
          "items": [
            {
              "name": "2024 · $140.0K",
              "text": ""
            },
            {
              "name": "2025 · $223.5K",
              "text": ""
            },
            {
              "name": "2026 estimate · $206.1K",
              "text": "",
              "color": "#C69214"
            }
          ],
          "sectionTitle": "TritonGPT Software as a Service · $613.5K total partner revenue"
        },
        {
          "label": "Active SaaS partners · $394.1K total revenue",
          "color": "#00629B",
          "columns": 4,
          "items": [
            {
              "icon": "Landmark",
              "name": "UC Berkeley",
              "text": "Runs its campus assistant, BearGPT, on TritonAI.",
              "detail": "Original: Aug 23, 2024–Aug 22, 2025\nRenewal: Mar 26, 2026–Mar 25, 2027\nTotal: $160K, including $20K setup\nAnnualized revenue: $60K"
            },
            {
              "icon": "Landmark",
              "name": "UC ANR",
              "text": "Hosts the Agriculture and Natural Resources AI assistant.",
              "detail": "Original: Mar 25, 2025–Mar 24, 2026\nTotal: $58.5K, including setup\nAnnualized revenue: $58.5K (est.)\nRenewal draft: Sep 23, 2026–Sep 22, 2027"
            },
            {
              "icon": "Landmark",
              "name": "Fairleigh Dickinson",
              "text": "Runs FredGPT on TritonAI.",
              "detail": "Original: Jun 4, 2025–Jun 3, 2026\nTotal: $107.6K, including $20K setup\nAnnualized revenue: $87.6K (est.)\nRenewal draft: Jul 1, 2026–Jun 30, 2027"
            },
            {
              "icon": "Landmark",
              "name": "UC Merced",
              "text": "Runs Scout, its campus AI assistant, on TritonAI.",
              "detail": "Term: Dec 1, 2025–Nov 30, 2026\nTotal: $68K, including $20K setup\nAnnualized revenue: $48K"
            }
          ]
        },
        {
          "label": "Former SaaS partners · $219.4K total revenue · did not renew",
          "color": "#8A97A5",
          "columns": 2,
          "items": [
            {
              "icon": "Landmark",
              "name": "San Diego State",
              "text": "Ran SDSU-GPT on TritonAI.",
              "detail": "Term: Aug 28, 2024–Aug 27, 2025\nTotal: $170K · $60K annual operations + $110K setup and other work"
            },
            {
              "icon": "Landmark",
              "name": "CSU Chancellor's Office",
              "text": "Ran a TritonAI pilot for the Cal State system office.",
              "detail": "Term: Feb 11, 2025–Feb 10, 2026\nTotal: $49.4K · $29.4K annual operations + $20K setup"
            }
          ]
        },
        {
          "color": "#C69214",
          "columns": 4,
          "items": [
            {
              "icon": "Server",
              "name": "$650K in New Hardware",
              "text": "Expands TritonAI at the Halıcıoğlu School of Data Science and Computing for teaching and learning with large language models.",
              "detail": "Teaching and learning capacity"
            },
            {
              "icon": "Presentation",
              "name": "AI Training Video Series",
              "text": "Promotion to the research community and beyond, in partnership with the Vice Chancellor for Research.",
              "detail": "Begins the first week of October"
            },
            {
              "icon": "GitBranch",
              "name": "API Gateway Interest",
              "text": "UC Berkeley is testing our API gateway; we just met with UCLA Samueli School of Engineering about the same.",
              "detail": "Gateway access beyond a hosted assistant"
            },
            {
              "icon": "Handshake",
              "name": "OpenAI and Anthropic",
              "text": "Negotiations under way with both companies.",
              "detail": "Commercial models alongside campus-hosted ones"
            }
          ],
          "sectionTitle": "Other TritonAI Initiatives"
        }
      ],
      "footnote": "Partner revenue spans 2024–27 and includes setup. Annualized rates exclude separately priced setup and project work; 2026 is an estimate. Partner figures are before Onyx’s share."
    },
    "claimNote": "Source: partner service agreements · Sep 22, 2026 · ANR’s original annual fee bundles setup",
    "audiences": [
      "PK"
    ]
  },
  {
    "id": 1001,
    "slug": "cabinet-citizen-developer-story",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "We're hoping to help you better understand the following",
    "subtitle": "Four questions, with real examples and real numbers.",
    "compact": true,
    "content": [
      {
        "heading": "Which practical AI solutions is ITS building, and what will they pay back?",
        "text": "Cash application, contract review, transcript matching, ticket routing, and more, with the savings each is delivering or projected to deliver."
      },
      {
        "heading": "What is citizen development, and how can you and your staff use the Harness?",
        "text": "An AI workspace that lets staff turn what they know into working tools, with campus controls and a supported path to hosting."
      },
      {
        "heading": "What have people already built with it?",
        "text": "Examples for personal productivity and for departments, from inbox triage and daily briefings to a service check-in app."
      },
      {
        "heading": "Why does UC San Diego need its own AI foundation?",
        "text": "Models we run ourselves keep costs predictable, our data under our rules, and our tools working as vendors change, and other UC campuses are starting to use it too."
      }
    ],
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Opening",
    "durationSeconds": 60,
    "speakerNotes": "One minute. Set up the four questions the rest of the talk answers. Part 1 answers the first: the vertical solutions ITS is building and the impact of each. Part 2 answers the second: what citizen development is, what the Harness can do, a live demonstration, and the path to hosting. Part 3 answers the third: what people have built for themselves and their departments. Part 4 answers the fourth: why the university needs its own AI supply, the gateway already carrying campus load, and sovereign inference as a service for UC. Then a thank-you and questions with Kevin. Keep the payback claims measured: the impact slide labels each figure as a timed pilot, a planning estimate, a scenario, or cost avoided. One line on governance posture: data classification and UC policy alignment apply throughout, and every workflow has an accountable owner."
  },
  {
    "id": 1040,
    "slug": "cabinet-divider-verticals",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "Vertical solutions",
    "subtitle": "Which practical AI solutions is ITS building for specific business needs, and what will they pay back?",
    "content": [],
    "divider": {
      "part": 1
    },
    "section": {
      "part": 1,
      "label": "Vertical solutions"
    },
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Divider",
    "durationSeconds": 8,
    "speakerNotes": "Eight seconds. Read the question and move on: \"Which practical AI solutions is ITS building, and what will they pay back?\""
  },
  {
    "id": 1030,
    "slug": "cabinet-verticals-impact",
    "type": "content",
    "content": [],
    "title": "Vertical solutions: AI for specific business needs",
    "subtitle": "Each uses AI to solve one specific campus business need, with its impact today or projected.",
    "layout": "cabinet-outline",
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Vertical Solutions",
    "managerLabel": "Cabinet: vertical solutions and their impact",
    "durationSeconds": 75,
    "section": {
      "part": 1,
      "label": "Vertical solutions"
    },
    "speakerNotes": "About 75 seconds. These are the vertical solutions IT Services builds for whole campus processes. Group them: delivering now, and in progress. Say the impact type with each number. Contract review 120 to 11 minutes is a timed internal pilot benchmark, not a guarantee (CLAIM-LEDGER contract-reviewer-consolidated). Transcript matching (Brett, Oct 10): cost avoidance of temporary labor; it avoids hiring dozens of temporary staff for transcript entry. Further validation work begins in 2027 after TSS go-live. Supporting figures if asked: ~60K transcripts a year, ~225/hour at 98%+ in pilot; earlier planning estimate up to $500K a year in capacity. Frame as avoided temporary hiring, not reductions to existing staff. Ticket routing: the hours figure is a scenario at an assumed 90% accuracy per 10,000 eligible tickets (backup slide cabinet-routing-savings), not measured performance. Website assistants: the retired vendor contract is $300K a year in cost avoided (scaling-engagement-the-tritongpt-widget); 16 websites live; College Selection Assistant is one of them. Cash application (Brett, Oct 11): the row shows the problem size: a person has to handle 61% of receipts (75,199 of 123,108, Jan 2025–Jan 2026, 81% of the $2.66B), per the BFS March 2026 business case. The headline now says '$70M+ backlog of unallocated cash' (Brett, Oct 12): the BFS business case puts the average monthly undistributed cash balance at about $79M over Jan 2025–Jan 2026, so 'more than $70M' is conservative; it is cash received but not yet applied, not a loss and not a monthly inflow. The $1.3–3.0M a year proposed benefit is off the slide; mention it only if asked, as an initial business-case estimate BFS is still reconciling, not measured or net ROI. TritonAI Harness (added Oct 10): the platform row and the bridge to Part 2; generally available from the TritonAI website, 400+ users (Brett, Oct 10; up from 100+ active at the Sep 21 rollout review); automations still in beta for a subset of users. The Faculty Expertise Directory moved to Part 3 as a citizen developer project. Items drawn from the PK portfolio slides ai-portfolio-at-scale and ai-portfolio-pilots.",
    "impactTable": {
      "rows": [
        {
          "name": "Cash Application Modernization",
          "status": "In progress",
          "tone": "progress",
          "impact": "$70M+ backlog of unallocated cash",
          "basis": "60%+ of receipts need a person today"
        },
        {
          "name": "TritonAI Harness",
          "status": "Available",
          "tone": "live",
          "impact": "400+ users building their own tools",
          "basis": "Citizen development platform (Part 2)"
        },
        {
          "name": "Contract Review",
          "status": "In production",
          "tone": "live",
          "impact": "120 → 11 minutes per contract",
          "basis": "Timed pilot"
        },
        {
          "name": "Ticket Routing",
          "status": "In production",
          "tone": "live",
          "impact": "~85% fewer routing hours",
          "basis": "Scenario, not yet measured"
        },
        {
          "name": "AI Tutor in Canvas",
          "status": "Launched fall",
          "tone": "live",
          "impact": "5 instructors this fall; scaling in winter",
          "basis": "81% of pilot students said it helped them understand"
        },
        {
          "name": "Transcript Matching",
          "status": "In production",
          "tone": "live",
          "impact": "Avoids hiring dozens of temporary staff",
          "basis": "Validation continues in 2027 after TSS go-live"
        },
        {
          "name": "Website Assistants",
          "status": "In production",
          "tone": "live",
          "impact": "$300K a year saved",
          "basis": "Retired vendor contract"
        }
      ]
    },
    "compact": false
  },
  {
    "id": 1002,
    "slug": "cabinet-class-planner-demo",
    "type": "video",
    "title": "Turn a course list into schedule options",
    "subtitle": "Class Planner helps students compare schedules and check the walk between classes.",
    "content": [],
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Citizen Developer Showcase",
    "durationSeconds": 40,
    "videoSrc": "/media/cabinet/cabinet-class-planner-guided-fast.mp4",
    "poster": "/media/cabinet/cabinet-class-planner-guided-poster.jpg",
    "videoLoop": false,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "demoOnly": true,
    "managerSummary": "Continuous recording of the live Class Planner: later-starts preference, MATH-010A, CSE-008A and COGS-001, schedule alternatives, Details, and Map.",
    "recording": {
      "label": "Guide → auto planning with later starts → three courses → compare schedules → details and walking map",
      "format": "One continuous take with guided highlights and zooms; zoom/highlight moments at real speed, course entry and transitions sped up 1.8–2.5x (Oct 10) • silent for presenter voice-over",
      "mediaStem": "cabinet-class-planner-flow",
      "status": "captured and reviewed"
    },
    "releaseContext": {
      "channel": "stable",
      "label": "Live Class Planner web app",
      "captureNote": "Public course data • fresh browser session • no sign-in or enrollment"
    },
    "speakerNotes": "Side-by-side slide (Brett, Oct 12): the overview sits on the left while the recording loops on the right; no separate demo slide. About 40 seconds: a six-second intro card, then a 34-second recording (sped up Oct 10, slower during the zoomed highlights). Voice-over: Class Planner turns a list of courses into schedule options students can compare, then brings section details and the walk between classes into one place. Connect it to the builder story: a focused campus app made a recurring student task easier. Use Kevin's framing: built quickly, robust usage, now extended by student developers. That is presenter-provided framing, not a verified personnel history; do not name builders or say the original development used TritonAI Harness. Capture: the live public app (FA26) in a fresh browser profile, light theme. Sequence: guide page, Open Class Planner, Auto planning, Later starts, then MATH-010A, CSE-008A and COGS-001, two alternative schedules in the condensed week, Details, and Map. No student identity, sign-in, TSS booking, enrollment, or shared schedule. Seat counts and walking estimates are live data at capture time; a generated option is not a guarantee, and booking is completed in TSS. Recorded October 9, 2026 as one continuous take: a headless Chromium session scripted with Playwright, captured frame by frame through the DevTools screencast at 2560x1440 and then sped up between the zoomed highlights (Oct 10). No cuts or held frames. The cursor is drawn over the real mouse events so the room can follow it. Recording scripts: ~/dev/cabinet-recapture-20261009. Source: https://classplanner.apps.ucsd.edu/ Guided edit Oct 9: highlights and zooms on Auto planning, Later starts, the schedule switcher, and the walk between classes (spec_cp.json).",
    "section": {
      "part": 3,
      "label": "What people build"
    },
    "intro": {
      "sideVideo": true,
      "videoWide": true,
      "kicker": "Live public app",
      "title": "Class Planner",
      "label": "Class Planner · courses to schedule options",
      "setup": "Students list the courses they need. Class Planner builds schedule options to compare, with section details and the walk between classes.",
      "watchFor": "Three courses and a later-start preference become ranked schedules and a walking map.",
      "seconds": 6
    }
  },
  {
    "id": 1018,
    "slug": "cabinet-directory-demo",
    "audienceOverrides": {"smt":{"section":{"part":3,"total":5,"label":"What others build"}}},
    "type": "video",
    "title": "Faculty Expertise Directory",
    "subtitle": "A research-support team built a tool that turns a research need into faculty leads to review.",
    "content": [],
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Citizen Developer Showcase",
    "managerSummary": "Citizen developer project (Part 3): Faculty Expertise Directory whole-app recording, expertise request to ranked faculty leads.",
    "durationSeconds": 38,
    "videoSrc": "/media/cabinet/cabinet-directory-live.mp4",
    "poster": "/media/cabinet/cabinet-directory-live-poster.jpg",
    "releaseContext": {
      "channel": "pilot",
      "label": "Faculty Expertise Directory · In development",
      "captureNote": "Live web app · Sample query · Profiles and matches need review"
    },
    "recording": {
      "label": "Enter Expertise → plain-language request → analysis → opportunity summary → ranked faculty",
      "format": "Continuous live recording (Oct 10), waits sped up, request zoomed, top match highlighted • silent",
      "mediaStem": "cabinet-directory-live",
      "status": "captured and reviewed"
    },
    "speakerNotes": "About 38 seconds (6s intro + 32s clip). Live recording of the Faculty Expertise Directory (directory.apps.ucsd.edu; the app still shows its earlier name, Faculty Finder), Oct 10. 0:00–0:08 a plain-language request typed into Enter Expertise (zoomed): researchers in coastal flooding, sea-level rise, climate adaptation, and data-driven methods for protecting coastal communities. 0:08–0:12 the analysis runs (sped up 3x). 0:12–0:17 an opportunity summary with themes. 0:17–0:32 ranked Aligned Faculty; the top match is highlighted with its score (92) and the breakdown: expertise, methods, track record, plus a one-paragraph rationale. Moved from vertical solutions to Part 3 as a citizen developer project (Brett, Oct 10). After the successful VCRI demonstration with Faith and Corey, Nicole's team continues development and is planning the rollout; arts and humanities coverage is the focus (public-source data has gaps). Scores need human review; don't describe ranking as an institutional faculty evaluation. Confirm the final name with Nicole.",
    "videoLoop": false,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "demoOnly": true,
    "layout": "cabinet-demo",
    "section": {
      "part": 3,
      "label": "What people build"
    },
    "intro": {
      "kicker": "Citizen developer project",
      "title": "Faculty Expertise Directory",
      "setup": "A research-support team built this to match a research or funding need to UC San Diego faculty with the right expertise. It is planning its rollout after a successful VCRI demo.",
      "watchFor": "A plain-language expertise request becomes a summary and ranked faculty leads for a person to review.",
      "seconds": 6
    }
  },
  {
    "id": 1003,
    "slug": "cabinet-passport-demo",
    "audienceOverrides": {"smt":{"section":{"part":3,"total":5,"label":"What others build"}}},
    "type": "video",
    "layout": "cabinet-demo",
    "title": "Turn staff knowledge into a service app",
    "subtitle": "Department staff define the workflow; a supported app carries it through.",
    "content": [],
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Citizen Developer Showcase",
    "durationSeconds": 26,
    "recording": {
      "label": "Location → walk-in → contact details → readiness checks → check-in complete",
      "format": "One continuous take, sped up (2x through the form, 1.4x through the readiness checks) • silent for presenter voice-over",
      "mediaStem": "cabinet-passport-flow",
      "status": "captured and reviewed"
    },
    "speakerNotes": "About 25 seconds: five-second intro card, then a 20-second recording (sped up from 35 seconds, Oct 10). Voice-over: the people who run a service understand its bottlenecks. Passport turns that knowledge into check-in, readiness prompts, and a clear next step. Don't narrate every field. Capture: the real application source in a local copy (127.0.0.1) backed by a throwaway copy of the demo database, with a fictional walk-in visitor, Jordan Rivera, 858-555-0142. No production queue, real visitor records, or eligibility decision. The clip covers the visitor flow, not staff reporting. The official use-case source documents Passport Services/IPPS workflow design and AI-assisted development with specialists preparing production; do not claim our Harness built it. Nikki's October 8 email confirms the Citizen Developer program context. Recorded October 9, 2026 as one continuous take: a headless Chromium session scripted with Playwright, captured frame by frame through the DevTools screencast at 2560x1440 and sped up to 20 seconds on Oct 10; no cuts, held frames, crops, or digital zoom. The cursor is drawn over the real mouse events so the room can follow it. Recording scripts: ~/dev/cabinet-recapture-20261009.",
    "videoLoop": false,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "managerSummary": "Continuous recording of the Passport visitor check-in, from location choice through readiness checks to completion.",
    "videoSrc": "/media/cabinet/cabinet-passport-flow.mp4",
    "poster": "/media/cabinet/cabinet-passport-flow-poster.jpg",
    "releaseContext": {
      "channel": "stable",
      "label": "Passport · Production service",
      "captureNote": "Local copy of the app source • fictional visitor • no live queue"
    },
    "demoOnly": true,
    "section": {
      "part": 3,
      "label": "What people build"
    },
    "intro": {
      "kicker": "department-designed service",
      "title": "Passport Services check-in",
      "label": "Passport Services · visitor check-in",
      "setup": "Passport Services staff designed the visitor flow they needed: check in, answer readiness questions, and get a clear next step.",
      "watchFor": "The readiness questions that catch a missing photo, ID, or fee before the counter.",
      "seconds": 5
    }
  },
  {
    "id": 1004,
    "slug": "cabinet-cash-receipts-demo",
    "type": "content",
    "layout": "cabinet-cash-receipts",
    "title": "Apply received cash faster",
    "subtitle": "Today a person has to handle more than 60 percent of the payments UC San Diego receives. Cash application modernization matches payments to the right invoices automatically, so staff focus on the hard cases.",
    "content": [],
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Administrative Verticals",
    "durationSeconds": 75,
    "speakerNotes": "75 seconds. Frame it: cash already received can sit unapplied while staff research where it belongs. This project matches incoming payments to the right invoices automatically, with staff reviewing anything uncertain. Phase 1, receipt population (Oct 12–Dec 18, 2026, planning): collect and normalize payment data from Bank of America daily files, lockbox, ACH and wire remittances, and ServiceNow pending-payment and claim tickets. Phase 2, high-confidence matching (Jan 4–Mar 31, 2027): direct-match rules on invoice number, payment reference, and payer, with confidence scores; deploy auto-match in March. Phases 3 and 4 run in parallel (Apr 1–Jun 30, 2027): Phase 3 captures how accountants match the hard cases today and turns it into deep-research matching; Phase 4 resolves what's left (apply, human review, payer outreach, asking campus units for missing invoices) and ends with operational readiness review and go-live in June 2027. The slide says a person has to handle more than 60 percent of receipts (Brett, Oct 11). Source: BFS business case 'Modernizing Cash Application ROI' (March 2026; sent by Cheryl Kaino May 19): of 123,108 receipts from January 2025 to January 2026 ($2.66B), 75,199 (61%) needed human touch, carrying $2.53B (81% of the dollars); 47,909 (39%) were applied automatically. Manual receipts take a few minutes (25%), 15–30 minutes (55%), or are very complex or unresolved (20%). Also in the business case, if asked: the average monthly undistributed cash balance over those 13 months was about $79M (cash waiting to be applied, not a loss or a monthly inflow); about 10 FTE across AR, Cashiers, Health, and SPF support the process today. If asked about value: the initial business case proposes $1.3–3.0M a year (being reconciled, not measured). Dates from the Implementation Roadmap in Confluence (re-read Oct 12; Phases 2–4 moved since Oct 9; the page's Phase 2 row says 'Mar 31, 2026', a typo for 2027 per its Q1 2027 heading; milestones after Phase 1 are marked preliminary). The biggest schedule risk is getting Bank of America and ServiceNow data access.",
    "videoLoop": false,
    "videoClearNav": true,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "cashReceipts": {
      "phases": [
        {
          "title": "Collect payments",
          "when": "Oct – Dec 2026",
          "text": "Gather and clean payment data from bank files and tickets."
        },
        {
          "title": "Match the clear cases",
          "when": "Jan – Mar 2027",
          "text": "Auto-match high-confidence payments."
        },
        {
          "title": "Research the hard cases",
          "when": "Apr – Jun 2027",
          "text": "Capture how accountants match today."
        },
        {
          "title": "Resolve and go live",
          "when": "Apr – Jun 2027",
          "text": "Close out unmatched payments; go live in June."
        }
      ]
    },
    "section": {
      "part": 1,
      "label": "Vertical solutions"
    }
  },
  {
    "id": 1031,
    "slug": "cabinet-cash-roadmap",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "Cash application roadmap",
    "subtitle": "Phases 1 and 2 finish in calendar 2026; Phases 3 and 4 run through mid-2027.",
    "content": [
      {
        "heading": "Phase 1 · Receipt population · Oct 12 – Dec 11, 2026",
        "text": "Collect and normalize payments from bank files and ServiceNow tickets, then build the receipt queue."
      },
      {
        "heading": "Phase 2 · High-confidence matching · Nov 9 – Dec 18, 2026",
        "text": "Match on invoice numbers and payment references, with confidence scores; auto-match only the clear cases."
      },
      {
        "heading": "Phase 3 · Deep-research matching · Jan – Mar 2027",
        "text": "Capture how accountants match the hard cases today and encode it, with accountants reviewing proposed matches."
      },
      {
        "heading": "Phase 4 · Resolution and go-live · Apr – Jun 2027",
        "text": "Ask payers to label payments clearly, request missing invoices from campus units, and go live."
      }
    ],
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Vertical Solutions",
    "durationSeconds": 45,
    "section": {
      "part": 1,
      "label": "Vertical solutions"
    },
    "speakerNotes": "45 seconds. Dates come from the Implementation Roadmap page in the AI Confluence space, read October 9, 2026. Phase 1 is in planning; Phases 2–4 not started. Longest-lead risk: Bank of America daily CSV provisioning and ServiceNow ticket API access, which should start the first week. December 21–31 is a hard stop. Phase 3 needs accounting staff time for knowledge-capture interviews in January. Phase 4 includes change management with external payers and campus units. Phase 3 scope may grow depending on how many receipts remain unmatched after Phase 2.",
    "compact": true
  },
  {
    "id": 1052,
    "slug": "cabinet-transcript-matching-demo",
    "type": "video",
    "layout": "cabinet-demo",
    "title": "Transcript matching",
    "subtitle": "AI matches incoming transcripts to the right student record for Enrollment Management.",
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Vertical Solutions",
    "durationSeconds": 45,
    "section": {
      "part": 1,
      "label": "Vertical solutions"
    },
    "intro": {
      "sideVideo": true,
      "videoWide": true,
      "kicker": "Enrollment Management",
      "title": "Transcript matching",
      "setup": "Incoming transcripts arrive in every format. AI reads each one, matches it to the right student record, and sends only the uncertain cases to staff for review.",
      "impact": [
        {
          "value": "60,000",
          "label": "transcripts a year"
        },
        {
          "value": "225/hr",
          "label": "at 98%+ accuracy in the pilot"
        }
      ],
      "watchFor": "Each transcript's candidate student matches, with a confidence score and the reasons behind it, for a person to confirm."
    },
    "videoSrc": "/media/tms-onbase-demo.mp4",
    "poster": "/media/posters/transcript-matching.jpg",
    "videoLoop": true,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "demoOnly": true,
    "managerSummary": "Cabinet side-by-side copy of transcript-matching-validation, using the same OnBase review recording.",
    "speakerNotes": "About 45 seconds; side by side, the recording loops on the right (Brett, Oct 12). Transcript matching for Enrollment Management: AI extracts data from transcripts in any format (scanned, stained, distorted), matches each to the right student record, and routes uncertain matches to staff, who confirm in OnBase. Impact is cost avoidance: it avoids hiring dozens of temporary staff for peak-season transcript entry; don't frame it as reductions to existing staff. Figures: about 60,000 transcripts a year; about 225 an hour at 98%+ accuracy in the pilot (Enrollment Management operating baseline and pilot benchmark, reviewed Jul 2026). Earlier planning estimate up to about $500K a year in capacity, if asked. The clip is the same recording used on the main deck's transcript matching slide; names shown are in the review queue, so don't linger on a single record."
  },
  {
    "id": 1005,
    "slug": "cabinet-contract-review-demo",
    "type": "video",
    "layout": "cabinet-demo",
    "title": "Bring document review into Word",
    "subtitle": "Institutional rules produce tracked changes and explanations for a reviewer.",
    "content": [],
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Administrative Verticals",
    "durationSeconds": 55,
    "recording": {
      "label": "Select three rules → Start Review → tracked changes and comments appear → Talk to agent → answer",
      "format": "One native take of the Word window, speed-ramped • silent for voice-over",
      "mediaStem": "cabinet-contract-review-live",
      "status": "captured and reviewed"
    },
    "speakerNotes": "Side-by-side slide (Brett, Oct 12): overview and impact on the left while the recording loops on the right; no separate demo slide. Plant the ask while the recording plays: prioritize the next eligible contract groups and types, starting with OCGA (subject to Nicole's contract-type list). Advancement and real estate were reviewed and do not fit; do not list them. About 55 seconds: six-second intro card, then the 40-second recording (sped up further Oct 10: setup 2.2x, processing and Q&A wait 3.5x, results 1.4x). Voice-over: staff choose institutional rules, the review runs inside Word, and every proposed change arrives as a tracked change with a comment naming its rule. Then you can ask the agent questions about the result. Capture: native screen recording of the real Word window and installed UC San Diego Contract Reviewer add-in, October 9, 2026, about 12:44 PM PT, on a local copy of the public SolarWinds SaaS agreement (unreviewed demonstration copy). Three rules were selected on camera (Terms of Purchase, Term and Termination, Indemnity and Liability); business context said it was a demonstration with no purchase, customer data, UC Health, federal funding, order form, or DPA; Risk assessment and rule names in author labels were on. The add-in reported Review complete, 3 of 3 rules, 1m 31s. Question asked: \"Which of these changes matters most for UC San Diego, and what should a reviewer confirm before accepting it?\" Answer (actual): UC terms prevail; data-security appendix and AI/analytics approval; UC convenience termination, supplier indemnity, no conflicting liability cap; remove automatic renewal. Speed: real time for rule selection, completion, and reading the answer; processing sped up 8x and the question/answer 2–3x. Nothing was accepted, signed, sent, or saved over the source. Single run time is not a benchmark. The existing supervised Procurement inbox/portal workflow is in production; broad Word add-in deployment still requires Microsoft trusted-app setup; do not claim campus-wide availability. OCGA is the next candidate subject to Nicole's contract-type list. Edit script: ~/dev/cabinet-recapture-20261009/word/edit_contract.sh Guided edit Oct 9: yellow highlights and zooms on the three rules, Start Review, the tracked changes, Review complete, and the agent's answer (docs/recapture-20261009/spec_contract.json).",
    "videoLoop": false,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "managerSummary": "Native Word recording: three rules selected, a live review adds tracked changes and rule-linked comments (3 of 3 rules, 1m 31s), then the agent answers which changes matter most and what to confirm.",
    "videoSrc": "/media/cabinet/cabinet-contract-review-fast.mp4",
    "poster": "/media/cabinet/cabinet-contract-review-fast-poster.jpg",
    "releaseContext": {
      "channel": "pilot",
      "label": "Production workflow · Word add-in availability unconfirmed",
      "captureNote": "Live run Oct 9 • public vendor agreement • 3 rules in 1m 31s • nothing accepted"
    },
    "demoOnly": true,
    "section": {
      "part": 1,
      "label": "Vertical solutions"
    },
    "intro": {
      "sideVideo": true,
      "videoWide": true,
      "impact": [{"value": "11 min", "label": "per contract, down from 120, in a timed pilot"}, {"value": "~90%", "label": "less reviewer time; a person approves every edit"}],
      "kicker": "Word add-in",
      "title": "Contract review inside Word",
      "label": "Contract review · Word add-in",
      "setup": "Institutional rules run inside Word and produce tracked changes, each with a comment naming the rule behind it.",
      "watchFor": "Three rules selected, tracked changes appearing, then the agent answering what a reviewer should confirm. A person approves every edit.",
      "seconds": 6
    }
  },
  {
    "id": 1032,
    "slug": "cabinet-servicenow-routing-demo",
    "type": "video",
    "layout": "cabinet-demo",
    "title": "Routing tickets to the right team",
    "subtitle": "ServiceNow suggests the specialist team; the agent chooses the assignment.",
    "content": [],
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Vertical Solutions",
    "durationSeconds": 31,
    "section": {
      "part": 1,
      "label": "Vertical solutions"
    },
    "intro": {
      "sideVideo": true,
      "videoWide": true,
      "impact": [{"value": "~140 hours", "label": "of routing time saved per 10,000 tickets (scenario)"}, {"value": "~85%", "label": "fewer routing hours at 90% accuracy"}],
      "kicker": "ServiceNow",
      "title": "Routing tickets to the right team",
      "label": "ServiceNow · ticket routing",
      "setup": "Two tickets that would normally go to the Service Desk first. A model trained on our case history routes each to the specialist team.",
      "watchFor": "A broken desktop goes to Field Support (80%); a DNS request goes to Hostmaster (97%).",
      "seconds": 5
    },
    "videoSrc": "/media/cabinet/cabinet-servicenow-routing-two-cases.mp4",
    "poster": "/media/cabinet/cabinet-servicenow-routing-two-cases-poster.jpg",
    "videoLoop": false,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "demoOnly": true,
    "releaseContext": {
      "channel": "pilot",
      "label": "Current ServiceNow interface",
      "captureNote": "Support requests · actual recommendations · staff selects · nothing saved"
    },
    "managerSummary": "ServiceNow routing, two cases: desktop hardware to ITS-FieldSupport-Intake (79.9%) and a DNS request to ITS-Hostmaster (96.9%), with the Suggest button, top recommendation, and filled assignment group highlighted and zoomed.",
    "speakerNotes": "Side-by-side slide (Brett, Oct 12): the overview and impact figures sit on the left while the 25-second recording loops silently on the right; no click to start, and next goes straight to the following slide. Talk through the overview while it plays. Impact on the intro card (Oct 12): ~140 hours per 10,000 tickets is a scenario, not measured: manual routing at 60 seconds per ticket is 167 staff hours per 10,000; at 90% correct suggestions, 1,000 misroutes at 90 seconds each is 25 hours; savings about 142 hours (85%). Volume if asked: the classifier was trained on about 300,000 ServiceNow cases from six months (all queues, roughly 50,000 a month); a planning estimate puts the Service Desk alone at 50,000+ tickets a year. At 50,000 Service Desk tickets that is roughly 700 staff hours a year; the bigger gain is specialists starting sooner without a hand-off. Confirm actual Service Desk volume with Chuck's team before quoting an annual number. About 31 seconds (6s intro + 25s clip); voice over. Today most tickets land with the Service Desk first and get handed off. Here the agent clicks Suggest Assignment Group. First case: a department desktop won't power on; the model recommends ITS-FieldSupport-Intake at 79.9% and the group fills in. Second case: a request for DNS records on a university server; it recommends ITS-Hostmaster at 96.9%. The value is skipping the hand-off so the specialist team starts sooner. The agent stays in control and can pick another group. Scores are model confidence for these examples, not measured accuracy. Recording: October 8, 2026 capture on unsaved new-case forms in production ServiceNow; nothing saved or submitted. Built from captured frames; the yellow highlights and zooms were added in editing on Oct 9 (docs/recapture-20261009/sn_edit.py). The VPN example that routed to the Service Desk was dropped. Clip sped up 1.6x on Oct 10 (about 25s)."
  },
  {
    "id": 1043,
    "slug": "cabinet-ai-tutor-demo",
    "type": "video",
    "layout": "cabinet-demo",
    "title": "AI Tutor in Canvas",
    "subtitle": "Instructors set up a course tutor in minutes; students get a Socratic guide grounded in course materials.",
    "content": [],
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Vertical Solutions",
    "durationSeconds": 48,
    "section": {
      "part": 1,
      "label": "Vertical solutions"
    },
    "intro": {
      "sideVideo": true,
      "videoWide": true,
      "impact": [{"value": "81%", "label": "of pilot students said it helped them understand"}, {"value": "5", "label": "instructors this fall; more courses in winter"}],
      "kicker": "Canvas",
      "title": "AI Tutor in Canvas",
      "setup": "Instructors pick the course materials and teaching style; students get a tutor that guides them to answers instead of handing them out.",
      "watchFor": "Choosing the knowledge sources and Socratic style, then a student conversation.",
      "seconds": 6
    },
    "videoSrc": "/media/cabinet/cabinet-ai-tutor-canvas.mp4",
    "poster": "/media/cabinet/cabinet-ai-tutor-canvas-poster.jpg",
    "videoLoop": false,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "demoOnly": true,
    "managerSummary": "Cabinet cut of the PK AI Tutor video: opens on the Canvas course, then tutor configuration, Socratic style, student chat. Pilot title card removed.",
    "speakerNotes": "Side-by-side slide (Brett, Oct 12): the overview sits on the left while the recording loops silently on the right; no separate demo slide. About 48 seconds. Launched this fall with 5 instructors; scaling to more courses in winter (Brett, Oct 10). Instructors choose which Canvas pages, files, and sites the tutor may use, and the teaching style (Socratic or direct). Pilot feedback 2025–26: 81% said it helped them understand concepts, 86% found it easy to use, 67% want it in future courses (68 student responses; tritonai.ucsd.edu/tritongpt/instruction.html). Video: the September 2026 instructional pilot capture used in the PK view, trimmed to the current Canvas-integrated tutor (the \"TritonGPT Initial Pilot\" title card is cut, Oct 10) and sped up 1.8x for Cabinet."
  },
  {
    "id": 1006,
    "slug": "cabinet-administrative-quick-hits",
    "type": "video",
    "title": "From requests to the right people",
    "subtitle": "AI recommends a team; the staff member chooses the assignment.",
    "content": [],
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Administrative Verticals",
    "durationSeconds": 45,
    "speakerNotes": "45 seconds. Actual excerpts from the existing whole-app recordings: ServiceNow specialist routing, then Directory expertise matching. Different workflows and recorded takes; no continuous cross-system action is implied. ServiceNow suggests and staff selects; no case is saved. Model scores are not measured accuracy. Directory remains early-phase, with incomplete public-source data. Following the successful VCRI demonstration with Faith and Corey, Nicole’s team is continuing development; backend data quality, including arts and humanities coverage, is a focus. State those caveats briefly in voice-over. Full recordings remain available in the library for questions. The routing savings model is also retained as backup, with the original assumed 90% accuracy and timing qualifications.",
    "videoSrc": "/media/cabinet/cabinet-administrative-montage.mp4",
    "videoLoop": false,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "poster": "/media/cabinet/cabinet-administrative-montage-poster.jpg",
    "managerSummary": "Brief actual ServiceNow routing and Faculty Expertise Directory results in full app context.",
    "releaseContext": {
      "channel": "pilot",
      "label": "Current ServiceNow interface · Rollout scope pending",
      "captureNote": "Support requests · Actual recommendations · Staff selects"
    },
    "recording": {
      "label": "Case description → ranked group suggestions → staff selection",
      "format": "Whole app at high resolution • silent for presenter voice-over • no crop or digital zoom",
      "mediaStem": "cabinet-servicenow-routing",
      "status": "captured and reviewed"
    },
    "demoOnly": true
  },
  {
    "id": 1015,
    "slug": "cabinet-chat-and-harness",
    "audienceOverrides": {"ir-demo":{"tone":"dark","section":{"part":1,"total":3,"label":"Overview"}},"senate":{"tone":"dark"},"smt":{"section":{"part":1,"total":5,"label":"Since May"}}},
    "type": "content",
    "layout": "cabinet-harness-around",
    "harnessAround": {
      "kicker": "What a harness adds",
      "lead": "The same approved models sit inside TritonGPT and the TritonAI Harness. A chat app answers a prompt. The Harness wraps the model with context, tools, permissions, and memory, and runs a loop so it can act on real work.",
      "chat": {
        "product": "TritonGPT",
        "name": "Chat app",
        "tagline": "A model answers.",
        "facts": [
          [
            "Best for",
            "Questions, document review, drafting"
          ],
          [
            "Where",
            "In the browser"
          ],
          [
            "Connects to",
            "Campus sources and purpose-built assistants"
          ],
          [
            "You stay in charge",
            "Review the answer before you use it"
          ]
        ]
      },
      "harness": {
        "product": "TritonAI Harness",
        "name": "Harness",
        "tagline": "A model works.",
        "inputs": [
          "files",
          "rules",
          "memory"
        ],
        "actions": [
          "read",
          "edit",
          "verify"
        ],
        "outputs": [
          {
            "icon": "FileText",
            "label": "contract.docx"
          },
          {
            "icon": "CheckCircle",
            "label": "routed for sign-off"
          },
          {
            "icon": "ClipboardList",
            "label": "logged"
          }
        ],
        "facts": [
          [
            "Best for",
            "Multi-step work that ends in a saved result"
          ],
          [
            "Where",
            "Installed on Mac or Windows; a phone can direct it"
          ],
          [
            "Connects to",
            "Microsoft 365, Google, GitHub, Kuali Build, Lucid, n8n, within your access"
          ],
          [
            "You stay in charge",
            "You set how much it does on its own"
          ]
        ]
      }
    },
    "title": "A chat answers. The Harness does the work.",
    "subtitle": "The model can stay the same. The workspace changes what you can get done.",
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Platform",
    "durationSeconds": 60,
    "content": [
      {
        "heading": "TritonGPT chat workflow",
        "text": "Campus questions, document review, drafting, and purpose-built assistants."
      },
      {
        "heading": "TritonAI Harness workflow",
        "text": "Multi-step work through project files, connected tools, and checks to a saved result you review."
      }
    ],
    "speakerNotes": "One minute. Part 2 opens here: IT Services can't build every vertical, so the Harness lets staff build their own. Two sentences: \"TritonGPT helps staff find, understand, and draft. The Harness carries a task through files and campus tools to a result they review.\" Then go straight to 'The Harness at work' (the capabilities slide moved to the backup view, Oct 12). Visual (Oct 11, Brett): the chat app vs. Harness diagram from the TritonAI site (M is the model; the Harness wraps it with context, tools, and a loop), (Oct 12: the comparison rows were removed from the slide; say them aloud if useful: TritonGPT is for questions and drafting in the browser, you review the answer; the Harness is installed on Mac or Windows, connects to Microsoft 365, Google, GitHub, Kuali Build, Lucid, and n8n within your access, and you set how much it does on its own). The full matrix data is kept in workflowComparison for backup. Data storage and classification are on the control slide. Complementary products, not a smarter-model claim. Plugin list matches the plugin catalog on https://tritonai.ucsd.edu/training/harness/ (checked October 9). Harness task history and project files are local, but prompts and selected context go to the chosen model, and tools exchange data with connected services. The public site describes desktop Harness as a supported pilot; mobile remains preview. Sources: https://tritonai.ucsd.edu/developer-apis/harness.html ; https://tritonai.ucsd.edu/tritongpt/index.html ; https://tritonai.ucsd.edu/tritongpt/privacy.html",
    "websiteVisual": "comparison",
    "workflowComparison": {
      "matrixTitle": "A chat answers. The Harness does the work.",
      "matrixLead": "TritonGPT and TritonAI Harness, side by side. You stay in charge of both.",
      "matrixRows": [
        {
          "label": "What it does",
          "icon": "FolderOpen",
          "tritongpt": {
            "title": "Find, understand, draft",
            "detail": "Answers and drafts from campus sources and your files."
          },
          "harness": {
            "title": "Carries a task to a saved result",
            "detail": "Works through project files and checks its work."
          }
        },
        {
          "label": "Best fit",
          "icon": "Target",
          "tritongpt": {
            "title": "Questions, review, drafting",
            "detail": "Campus questions, document review, assistants."
          },
          "harness": {
            "title": "Multi-step work",
            "detail": "Changes files, analyzes data, builds artifacts."
          }
        },
        {
          "label": "What it connects to",
          "icon": "Plug",
          "tritongpt": {
            "title": "Campus sources and assistants",
            "detail": "Websites, knowledge bases, and assistant tools."
          },
          "harness": {
            "title": "Campus tools, within your access",
            "detail": "Microsoft 365, Google Workspace, GitHub, Kuali Build, n8n."
          }
        },
        {
          "label": "Where you work",
          "icon": "Monitor",
          "tritongpt": {
            "title": "In the browser",
            "detail": "Campus-hosted web service."
          },
          "harness": {
            "title": "Installed workspace",
            "detail": "Mac or Windows; a paired phone can direct it."
          }
        },
        {
          "label": "Typical result",
          "icon": "FileCheck",
          "tritongpt": {
            "title": "A sourced answer or draft",
            "detail": "A comparison, summary, or draft text."
          },
          "harness": {
            "title": "A saved deliverable",
            "detail": "A workbook, deck, website change, or workflow."
          }
        },
        {
          "label": "Who stays in charge",
          "icon": "Eye",
          "tritongpt": {
            "title": "You review the response",
            "detail": "Check it before you use it."
          },
          "harness": {
            "title": "You set how much it does alone",
            "detail": "Supervised mode asks before commands and file changes."
          }
        }
      ],
      "title": "Choose the workspace for the task.",
      "lead": "TritonGPT helps you find, understand, and draft. The Harness can carry a task through files, tools, and checks to a result you review.",
      "taskRows": [
        {
          "label": "Best fit",
          "tritongpt": "Campus questions, document review, drafting, and purpose-built assistants.",
          "harness": "Multi-step work that changes files, analyzes data, builds artifacts, or updates an application."
        },
        {
          "label": "Where you work",
          "tritongpt": "Campus-hosted web service; open in a browser.",
          "harness": "Installed Mac/Windows workspace; a paired phone can direct the host."
        },
        {
          "label": "Typical result",
          "tritongpt": "A sourced answer, comparison, or draft to review.",
          "harness": "A saved workbook, briefing deck, checked website change, or workflow to review."
        }
      ],
      "dataRule": "P1–P3 only within approved services and setups; P4 prohibited. Check the service, model route, and use case.",
      "accessRule": "Access follows your account permissions and the abilities enabled for each tool.",
      "verifiedDate": "October 8, 2026",
      "kicker": "The engine",
      "singleView": true
    },
    "section": {
      "part": 2,
      "label": "Citizen development"
    }
  },
  {
    "id": 1034,
    "slug": "cabinet-harness-capabilities",
    "type": "content",
    "content": [],
    "title": "TritonAI Harness: built by the people who do the work",
    "subtitle": "A desktop AI workspace where staff turn know-how into working tools, without writing code.",
    "layout": "cabinet-outline",
    "managerLabel": "TritonAI Harness: capabilities, connections, safeguards",
    "managerSummary": "Citizen-developer framing of the Harness from the nightly build installed on Brett's Mac (Sep 22, 2026): skills, projects, and computer use; Microsoft 365, Google Workspace, GitHub, Kuali Build, and n8n connectors plus campus and commercial models; approvals, protected keys, and central management.",
    "audiences": [
      "cabinet"
    ],
    "section": {
      "part": 2,
      "label": "Citizen development"
    },
    "managerSection": "Platform",
    "durationSeconds": 60,
    "speakerNotes": "One minute. Capabilities in three bands: what it does (skills, projects, computer use), what it connects to (Microsoft 365, Google Workspace, Kuali Build, GitHub, Lucid, n8n, campus and commercial models), and what keeps it safe (approval modes, protected keys, campus-managed). Source: the installed nightly build, Sept 22, 2026, and the plugin catalog on the Harness training page. Email stays a draft; a person presses send. Other details from the full card version: skills like the UC San Diego branding skill build a tool, a report, or a page; projects let a request tracker or a daily briefing pick up where it left off; seven plugins are enabled in the current build (shown in the settings tour on the next slide); TritonAI On-Prem and TritonAI Cloud sit in one app; UC San Diego branding and accessibility are built in; one supported app instead of a dozen personal tools. A non-programmer administrator used it to build a complete desktop app, the OnBase API Explorer.",
    "columns": [
      {
        "label": "What it does",
        "items": [
          {
            "heading": "Skills",
            "text": "Packaged know-how, like UC San Diego branding, that anyone can call on in plain language."
          },
          {
            "heading": "Projects",
            "text": "Each piece of work keeps its own files, conversations, and context."
          },
          {
            "heading": "Computer use",
            "text": "With no connector, it works a desktop app or browser the way a person would."
          }
        ]
      },
      {
        "label": "What it connects to",
        "items": [
          {
            "heading": "Microsoft 365 and Google",
            "text": "Mail, calendars, chats, and files. Email stays a draft; a person presses send."
          },
          {
            "heading": "Campus systems",
            "text": "Kuali Build, GitHub, and Lucid, plus n8n workflows that keep running after the conversation."
          },
          {
            "heading": "Campus and commercial models",
            "text": "Campus-hosted open models for sensitive work; commercial models when a task needs them."
          }
        ]
      },
      {
        "label": "What keeps it safe",
        "items": [
          {
            "heading": "Approvals",
            "text": "Supervised, Auto, or Full access; consequential steps wait for a yes."
          },
          {
            "heading": "Protected keys",
            "text": "Sign-ins stay in the computer's secure store; the AI never sees them."
          },
          {
            "heading": "Campus-managed",
            "text": "Code-signed, one-click updates, and governed by a TritonAI policy."
          }
        ]
      }
    ],
    "note": "Features from the current nightly build."
  },
  {
    "id": 1036,
    "slug": "cabinet-harness-in-action",
    "audienceOverrides": {"smt":{"section":{"part":1,"total":5,"label":"Since May"}}},
    "type": "video",
    "layout": "cabinet-demo",
    "title": "The Harness at work",
    "subtitle": "What it connects to and what it costs, then one project start to finish: build the survey, analyze it, report it, and keep it running.",
    "content": [],
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Platform",
    "durationSeconds": 161,
    "section": {
      "part": 2,
      "label": "Citizen development"
    },
    "intro": {
      "kicker": "TritonAI Harness · one project, start to finish",
      "title": "The Harness at work",
      "label": "TritonAI Harness · a fall workshop pilot",
      "setup": "A quick look at its settings, then one staff member's workshop pilot: the Harness builds a feedback survey, then turns the results into a summary, a dashboard, and a briefing deck.",
      "watchFor": "The connected plugins, the AI Team skills, and 30 days of usage cost; then the UCSD Branding skill in the request and each result feeding the next.",
      "seconds": 7
    },
    "videoSrc": "/media/cabinet/cabinet-harness-story-v7.mp4",
    "poster": "/media/cabinet/cabinet-harness-story-v6-poster.jpg",
    "videoLoop": false,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "demoOnly": true,
    "recording": {
      "label": "Settings tour (General → Plugins → Skills → Runtime → Usage cost) → new thread with $ucsd-branding → work → results.html in the side panel",
      "format": "Native screen recording of the Harness window, speed-ramped • silent for voice-over",
      "mediaStem": "cabinet-harness-in-action",
      "status": "captured and reviewed"
    },
    "releaseContext": {
      "channel": "nightly",
      "label": "TritonAI Harness Nightly",
      "captureNote": "Settings tour recorded Oct 10 • story recorded Oct 9–10 on fictional practice-kit data • shown in 154 seconds"
    },
    "managerSummary": "Silent cut (130s): a 40s settings tour (model and permissions, all seven plugins, the AI Team skills, runtime providers, and the 30-day usage cost), then the story cut: a native Oct 10 recording of the Harness building a Decorator 5 feedback survey with the UCSD Branding skill, then the PK walkthrough's survey analysis, Excel dashboard, briefing deck, n8n workflow, and sign-up app.",
    "speakerNotes": "About 161 seconds (7s intro + 154s clip, silent; you narrate). Edited Oct 11–12 (Brett): the sign-up app and the n8n workflow check are cut, Tableau is hidden from the plugin list, and the settings tour and every output run slower for voice-over. Settings tour (0:00–1:00): 0:00 General: default model and permissions for new threads (highlighted); 0:06 Plugins: GitHub, Google Workspace, Kuali Build, Lucid, Microsoft 365, and n8n, all enabled (toggles highlighted), each on the person's own sign-in and permissions; 0:21 Skills: the AI Team set (9 of 10 installed), shared by TritonAI Commons; 0:36 Runtime: TritonAI Cloud, TritonAI On-Prem, and cloud models (highlighted); 0:42 Cmd+K to Usage; 0:45 cost for Brett's own use: $426.44 API estimate over 30 days, 1,422 sessions, 1.93B tokens processed, $1,430 cache savings; the quota card shows the on-prem key at $342 of a $2,000 30-day budget (17.1%); 0:56 cost by model. Access-key digits are masked and a Tableau reconnect notice is hidden. The story (from 1:00): Jordan, a staff member, runs a fall workshop pilot (made-up project, fictional files). 1:00 the request with the UCSD Branding skill chip; 1:16 'Created survey.html' (highlighted); 1:30 the campus-branded survey page (zoom); 1:51 survey results go in and the findings come back: averages, top comments, 4 of 42 room ratings missing (highlighted); 1:59 an Excel dashboard for leaders; 2:05 a nine-slide briefing deck on the campus template, 'By the Numbers' highlighted; 2:28 close: use the standard tool, or build it your way. Thinking and waiting run at 3–4x; requests at real speed; outputs slowed to about 0.6–0.75x. Sources: settings tour native recording Oct 10; survey segment native recording Oct 10; the rest is the Oct 2 capabilities video with narration removed. Build: ~/dev/cabinet-recapture-20261009/settings/build.py (tour), hs/retime.py then the v6 retime (story), joined with a 0.4s fade."
  },
  {
    "id": 1026,
    "slug": "cabinet-harness-training-demo",
    "type": "video",
    "layout": "cabinet-demo",
    "title": "What the Harness does",
    "subtitle": "Real results from the staff training, shown as the training opens.",
    "content": [],
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Platform",
    "durationSeconds": 60,
    "section": {
      "part": 2,
      "label": "Citizen development"
    },
    "intro": {
      "kicker": "TritonAI Harness training",
      "title": "What the Harness does",
      "label": "TritonAI Harness training · opening",
      "setup": "Our staff training opens with real Harness results: a spreadsheet becomes a dashboard, notes become a campus deck, a small sign-up app, an n8n workflow explained, Microsoft 365 connected, and skills to share.",
      "watchFor": "Every frame in the opening is a real capture. Staff can learn the essentials in eight minutes.",
      "seconds": 7
    },
    "videoSrc": "/media/cabinet/cabinet-harness-training-opening.mp4",
    "poster": "/media/cabinet/cabinet-harness-training-opening-poster.jpg",
    "videoLoop": false,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "demoOnly": true,
    "recording": {
      "label": "tritonai.ucsd.edu → Learn to use TritonAI Harness → training player → opening sequence",
      "format": "One continuous take at real speed • silent; the training's captions stay on screen",
      "mediaStem": "cabinet-harness-training-opening",
      "status": "captured and reviewed"
    },
    "releaseContext": {
      "channel": "stable",
      "label": "Public TritonAI training page",
      "captureNote": "Opening captures recorded September 2026 on fictional practice files"
    },
    "managerSummary": "Continuous recording from the TritonAI home page into the Harness training, then its real-capture opening: Harness window, Excel dashboard, campus deck, sign-up app, n8n, survey summary, deck follow-up, Microsoft 365, Skills Library.",
    "speakerNotes": "75 seconds: seven-second intro card, then the 46-second recording. Let the opening play and voice over it: \"You hand it real work: a spreadsheet, notes for a deck, a small app. It does that work with your files and campus tools while you stay in charge.\" Name what is on screen as it passes: the Harness window, an Excel dashboard from workshop feedback, a slide on the campus template, a sign-up app, an n8n workflow explained, a finished survey summary, a deck with a follow-up fix, Microsoft 365 connected, and the Skills Library. Then the training callout: 14 chapters, an eight-minute Essentials path, a practice kit of made-up files, and a use case library, at tritonai.ucsd.edu/training/harness. Facts: the opening's nine captures were recorded in September 2026 on the Harness Nightly build with fictional practice data (see docs/cabinet-harness-outputs-manifest.json). The navigation from the home page was scripted in a browser for this recording; it was not the Harness driving the browser. Do not call this the Harness navigating. Narration audio is not included; the training's own captions are visible. Recorded October 9, 2026 as one continuous take: a headless Chromium session scripted with Playwright, captured frame by frame through the DevTools screencast at 2560x1440 and played back at real speed. No cuts, held frames, crops, or digital zoom. The cursor is drawn over the real mouse events so the room can follow it. Recording scripts: ~/dev/cabinet-recapture-20261009."
  },
  {
    "id": 1027,
    "slug": "cabinet-harness-discovery-demo",
    "audienceOverrides": {"smt":{"section":{"part":4,"total":5,"label":"What it means for ITS"}}},
    "type": "video",
    "layout": "cabinet-demo",
    "title": "Start here: the TritonAI Discovery Series",
    "subtitle": "Fifteen short lessons on tritonai.ucsd.edu, from UC San Diego's AI vision to building with the Harness.",
    "content": [],
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Platform",
    "durationSeconds": 56,
    "section": {
      "part": 4,
      "label": "Foundation"
    },
    "intro": {
      "kicker": "Training · tritonai.ucsd.edu",
      "title": "TritonAI Discovery Series",
      "label": "TritonAI Discovery Series · tritonai.ucsd.edu",
      "setup": "Fifteen short lessons for staff and faculty, from UC San Diego's AI vision to building with the Harness. Lessons 1–9 are live; 10–15 arrive October 15.",
      "watchFor": "The Chancellor's opening lesson, a quick knowledge check, and the Building track where people learn the Harness.",
      "seconds": 6
    },
    "videoSrc": "/media/cabinet/cabinet-discovery-series.mp4",
    "poster": "/media/cabinet/cabinet-discovery-series-poster.jpg",
    "videoLoop": false,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "demoOnly": true,
    "recording": {
      "label": "tritonai.ucsd.edu home → Discovery Series tracks → lesson 1 video → knowledge check (3 of 3) → Building track",
      "format": "Continuous browser recording, navigated directly (no Harness) • silent • speed-ramped",
      "mediaStem": "cabinet-discovery-series",
      "status": "captured and reviewed"
    },
    "releaseContext": {
      "channel": "stable",
      "label": "tritonai.ucsd.edu · public training site",
      "captureNote": "Recorded October 10 in a fresh browser • quiz answers stay in that browser"
    },
    "managerSummary": "Direct recording of the TritonAI Discovery Series site: home page, the three tracks, the Chancellor's 'UC San Diego AI vision' lesson playing, the knowledge check (3 of 3), and the Building track with the Harness lessons.",
    "speakerNotes": "About 56 seconds (6s intro + 50s clip). Closing call to action before questions: this is where anyone on campus starts. Recorded October 10 by navigating tritonai.ucsd.edu directly (not the Harness), in a fresh browser: home page, 'Watch the training videos', the three tracks (Foundations, Using the Tools, Building), lesson 1 'UC San Diego AI vision' with Chancellor Khosla, the three-question knowledge check (3 of 3 correct on the first try; answers stay in that browser), then the Building track, where 'Citizen Developer: Strategy' and 'Citizen Developer: Harnesses and automation' arrive October 15. Discovery Series videos 1–9 launched October 5; 10–15 launch October 15. Edit: scrolling and quiz clicks sped up 1.2–1.6x; about 12 seconds of the video player loading are cut. The earlier Harness-driven version is kept as cabinet-harness-discovery-demo.mp4 for backup."
  },
  {
    "id": 1033,
    "slug": "cabinet-harness-automation-use-cases",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "What staff automate with it",
    "subtitle": "Starter use cases from our Harness training, each with a review step built in",
    "content": [
      {
        "heading": "Morning briefing",
        "text": "Today's meetings with context, carried-over actions, and what to prepare, from calendar and mail."
      },
      {
        "heading": "Meeting follow-up drafts",
        "text": "Decisions, owners, and dates turned into an email draft that the person reviews and sends."
      },
      {
        "heading": "Kuali Build queue check",
        "text": "Which requests are stuck, who each is waiting on, and for how long, without changing anything."
      },
      {
        "heading": "Request intake triage with n8n",
        "text": "A workflow that sorts new requests and routes each to the right queue, saved inactive until reviewed."
      },
      {
        "heading": "Website change review",
        "text": "Checks a pull request for headings, link text, and plain language with the accessibility skill."
      }
    ],
    "audiences": [
      "cabinet-backup"
    ],
    "managerSection": "Platform",
    "durationSeconds": 45,
    "section": {
      "part": 2,
      "label": "Citizen development"
    },
    "speakerNotes": "Cabinet backup (moved Oct 9 for time and to avoid repeating the morning briefing shown in Part 3). 45 seconds. These come from the use case library in the Harness training, each tied to a plugin ability: Microsoft 365 read and opt-in drafts, Kuali Build read-only, the campus n8n plugin, and GitHub with the UCSD Accessibility Compliance skill. Drafts are never sent automatically; the n8n workflow stays inactive until reviewed; the Kuali Build check is read-only.",
    "compact": true
  },
  {
    "id": 1016,
    "slug": "cabinet-subagents",
    "type": "content",
    "layout": "cabinet-website-visual",
    "websiteVisual": "subagents",
    "title": "Bigger tasks split across sub-agents",
    "subtitle": "Focused planning, building, and checking produce one reviewed result.",
    "content": [
      {
        "heading": "Focused work",
        "text": "Each sub-agent gets a goal and a bounded toolset. The assembled result can be a deck, a document, an application, or a workflow."
      }
    ],
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Platform",
    "durationSeconds": 15,
    "speakerNotes": "Fifteen seconds. Use the original website animated SVG as a brief visual explanation; do not read every tool label. We are using focused delegation to prepare this presentation while the other task works on the simulator recording. The person running the Harness reviews consequential output. Original SVG, figure caption, and heading copied as is from https://tritonai.ucsd.edu/developer-apis/harness.html#sub-agents, verified October 8, 2026. Original moving dashed paths and their reduced-motion behavior are retained."
  },
  {
    "id": 1007,
    "slug": "cabinet-harness-mobile-demo",
    "type": "content",
    "layout": "cabinet-harness-overview",
    "title": "TritonAI Harness",
    "harnessOverview": {
      "captureNote": "Nightly 0.3.6-nightly.20261008.63 · October 8, 2026. Feature availability checked against stable 0.3.6.",
      "views": [
        {
          "label": "Plugins",
          "heading": "Connected services",
          "releaseAvailability": {
            "channel": "stable",
            "version": "0.3.6",
            "label": "Available in stable 0.3.6",
            "source": "https://github.com/dbalders/TritonAI-Harness/releases/tag/v0.3.6"
          },
          "initialScene": 1,
          "scenes": [
            {
              "label": "GitHub · Google Workspace · Kuali Build",
              "src": "plugins-campus-current-excerpt.png",
              "alt": "Fresh Harness Plugins view showing GitHub, Google Workspace, and Kuali Build",
              "note": "Connected services use bounded tools and the user's access."
            },
            {
              "label": "Microsoft 365 · n8n",
              "src": "plugins-microsoft-n8n-current-excerpt.png",
              "alt": "Fresh Harness Plugins view showing Microsoft 365 and n8n with their access descriptions",
              "note": "Microsoft 365 connects cloud services. The next demo creates local Excel and PowerPoint files."
            },
            {
              "label": "Lucid · Tableau",
              "src": "plugins-lucid-tableau-current-excerpt.png",
              "alt": "Fresh Harness Plugins view excerpts showing Lucid and Tableau",
              "note": "Diagramming and analytics services use the connected user's permissions."
            }
          ]
        },
        {
          "label": "Skills",
          "heading": "Reusable instructions",
          "releaseAvailability": {
            "channel": "stable",
            "version": "0.3.6",
            "label": "Available in stable 0.3.6",
            "source": "https://github.com/dbalders/TritonAI-Harness/releases/tag/v0.3.6"
          },
          "scenes": [
            {
              "label": "Accessibility",
              "src": "skills-accessibility-current-excerpt.png",
              "alt": "Fresh Harness Skills view showing UCSD Accessibility Compliance",
              "note": "Skills bring repeatable task instructions. The person reviews the result."
            },
            {
              "label": "Branding",
              "src": "skills-branding-current-excerpt.png",
              "alt": "Fresh Harness Skills view showing the UCSD Branding skill",
              "note": "This installed skill covers UC San Diego website branding and its accessibility checks."
            }
          ]
        },
        {
          "label": "Functions",
          "heading": "Workspace controls",
          "releaseAvailability": {
            "channel": "stable",
            "version": "0.3.6",
            "label": "Available in stable 0.3.6",
            "source": "https://github.com/dbalders/TritonAI-Harness/releases/tag/v0.3.6"
          },
          "scenes": [
            {
              "label": "Browser access",
              "src": "browser-access-current-excerpt.png",
              "alt": "Fresh Harness Browser settings excerpts showing agent browser access, profiles, and the default viewport",
              "note": "Browser access has project overrides, with profiles for separate logins."
            },
            {
              "label": "Model & permissions",
              "src": "model-permissions-current-excerpt.png",
              "alt": "Fresh Harness task controls showing GLM selected and the Supervised, Auto-accept edits, Auto, and Full access permission choices",
              "note": "Captured with GLM and Full access on fictional files."
            }
          ]
        }
      ]
    },
    "subtitle": "A visible workspace brings the task, tools, and review together.",
    "content": [
      {
        "heading": "Workspace and tasks",
        "text": "Talk through a fresh screenshot of the current Harness interface."
      },
      {
        "heading": "Plugins and skills",
        "text": "Show where capabilities and reusable instructions enter the workflow."
      }
    ],
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Platform",
    "durationSeconds": 45,
    "recording": {
      "label": "Harness interface talk-through",
      "status": "captured",
      "format": "Fresh Harness UI screenshots",
      "mediaStem": "cabinet-harness-overview"
    },
    "speakerNotes": "One minute. 0–24s: three Plugins stages cover all seven rows; start with Microsoft 365/n8n. Cloud-service tools differ from local Excel/PowerPoint creation in the next demo. 24–40s: show actual Accessibility and Branding instructions; no Office-specific skill title was confirmed. 40–60s: Browser access, then GLM and permission choices. The captured fictional task uses Full access; do not imply it ran in Supervised mode or that this is an institutional default. A person chooses the mode and reviews the outputs. Runtime host/key details and the uninstalled Device hub are excluded. All captures are October 8 Nightly 0.3.6-nightly.20261008.63. For narration: these capabilities are available in stable 0.3.6; the actual screenshots show Nightly .63. Stable 0.3.6 was published October 8 and includes all seven plugins, including Lucid and Tableau. Skill installation/use, browser settings, and approval controls are in the stable source. These screenshots are not separate stable-binary captures. Do not claim that the nightly saved-catalog refresh behavior or /feedback routing is in stable: the exact tag comparison shows those two extra commits only in Nightly .63. Keep sixty seconds; native mobile website task is separate. Presentation treatment: show only the original captured app or document. No added titles, status banners, explanatory panels, burned captions, or provenance footers. Explain source, release status, fictional data, shortened waits, and review boundaries verbally. Native app labels and document content remain unchanged. Revised allocation: 45 seconds. Use just two screenshots, Plugins then Skills; avoid the detailed settings tour. Describe plugins as connected tools and skills as reusable working instructions. Native Nightly labels remain visible; distinguish released desktop capabilities from the mobile preview. The phone itself appears in the following enablement film. Do not imply this desktop catalog is the current mobile UI.",
    "videoLoop": false,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "demoOnly": true
  },
  {
    "id": 1008,
    "slug": "cabinet-governance",
    "audienceOverrides": {"smt":{"section":{"part":1,"total":5,"label":"Since May"}}},
    "type": "content",
    "layout": "cabinet-outline",
    "title": "It stays in your control",
    "subtitle": "Limits the person sets, and limits the campus sets.",
    "content": [
      {
        "heading": "You choose how much it does alone",
        "text": "Supervised mode asks before it runs a command or changes a file. Auto or Full access is for trusted work."
      },
      {
        "heading": "Connected tools are scoped",
        "text": "Plugins use your own account permissions. Microsoft 365 reads by default; drafts and calendar edits are opt-in, and it cannot send email or delete mail or events."
      },
      {
        "heading": "Data rules still apply",
        "text": "P1 to P3 data in approved setups, never P4. An accountable owner validates results before a workflow expands."
      }
    ],
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Platform",
    "durationSeconds": 45,
    "speakerNotes": "45 seconds. Right after showing what it can do, show the limits. Supervised behavior and the Microsoft 365 abilities come from the training and its plugin catalog (https://tritonai.ucsd.edu/training/harness/, checked October 9, 2026): Read mail and calendars start on; drafts, mail organizing, calendar create/edit, Teams chat read and send are opt-in; the plugin never sends email, deletes mail or events, or responds to invitations. Account permissions still apply on top of plugin abilities, and the thread's access mode decides whether it asks first. P1–P3 only in approved services/setups, model routes and use cases; P4 prohibited under current product guidance. Selected context is sent to the selected model; campus-managed inference keeps processing on campus for those routes, but commercial routes are distinct. TSS downstream behavior is one concrete validation gate. Do not invent an institutional certification.",
    "section": {
      "part": 2,
      "label": "Citizen development"
    }
  },
  {
    "id": 1019,
    "slug": "cabinet-training-discovery-demo",
    "type": "video",
    "title": "Help staff get started",
    "subtitle": "Find the tools, examples, and short learning resources on TritonAI.",
    "content": [],
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Enablement",
    "durationSeconds": 30,
    "releaseContext": {
      "channel": "production",
      "label": "Live TritonAI website",
      "captureNote": "Discovery Series · Captured October 8, 2026"
    },
    "recording": {
      "label": "Homepage → Learn → Discovery Series → instructor excerpt → brief knowledge-check feedback",
      "format": "Fresh 3200 × 2000 full-app captures, delivered at 2560 × 1600 • silent • no added framing",
      "mediaStem": "cabinet-training-discovery",
      "status": "captured and reviewed"
    },
    "speakerNotes": "Thirty seconds including an approximately 22-second fresh full-app cut. Voice-over: Staff can start at the TritonAI website, find short videos relevant to their work, and use the knowledge checks and discussion prompts with their teams. The live sequence goes from homepage through Learn and Discovery Series into What is AI? with Trevor Bonjour, shows six seconds of actual instructor playback from midway through the lesson, then briefly shows correct-answer feedback. This is a capability overview, not a lesson walkthrough. Prior browser-local quiz progress was preserved; the recording revisits one answer and does not demonstrate completing a lesson or earning an institutional credential. Waits and navigation are shortened without changing speed; timestamped source captures run about 3 fps in a 30 fps encoding. Full app pixels, no overlays or digital zoom. Current public page lists videos 1–9 as available and 10–15 for October 15; do not imply all fifteen are live. Source checked October 8, 2026: https://tritonai.ucsd.edu/training-resources/videos/index.html . Transition: Ask your team to choose one workflow and one owner. Traceability: docs/cabinet-final-media-manifest.json.",
    "videoLoop": false,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "videoSrc": "/media/cabinet/cabinet-learning-wide.mp4",
    "poster": "/media/cabinet/cabinet-learning-wide-poster.jpg",
    "demoOnly": true,
    "managerSummary": "Brief homepage-to-lesson navigation, actual instructor playback, and revisited knowledge-check feedback."
  },
  {
    "id": 1009,
    "slug": "cabinet-training-website-demo",
    "type": "video",
    "layout": "cabinet-demo",
    "title": "Learn, then put the tools to work",
    "subtitle": "A phone can direct work on the paired Harness host.",
    "content": [],
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Enablement",
    "durationSeconds": 180,
    "releaseContext": {
      "channel": "nightly",
      "label": "Mobile preview · Nightly capture",
      "captureNote": "Nightly .63 host + development simulator · production mobile rollout unverified"
    },
    "recording": {
      "label": "Mobile workspace → website before and after",
      "format": "Short executive cut • silent for presenter voice-over • actual captured app pixels",
      "mediaStem": "cabinet-mobile-results",
      "status": "captured and reviewed"
    },
    "speakerNotes": "Three minutes including narration and one approximately 61-second fallback film. Begin at the TritonAI site, find training, play a short instructor excerpt and show brief knowledge-check feedback. Pivot within the same video block to the actual mobile workspace and website before/after, then the original Excel graphs and native PowerPoint output. Say: The same workspace helps people learn and produce work they can use. This is an edited fallback made from separate actual captured sessions; it is not one continuous live run or a new production publication. The mobile preview directed a Nightly host and changed a separate local website checkout. Publication remains separate, and temporary simulator pairing is revoked. Do not claim the recorded website update went live or reactivate pairing for a stitched playback. If doing a live sequence, use the existing approved demo checkout and stop at review rather than inventing a public website edit. Training: prior browser-local quiz feedback, not a new certificate completion. The original Excel training captures and October 9 native PowerPoint output remain full frame. No added demo headers, footers, Markdown file views, code, logs, captions or digital zoom. Transition: The same pattern can help an executive prepare and follow through each day.",
    "videoLoop": false,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "videoSrc": "/media/cabinet/cabinet-enablement-combined.mp4",
    "poster": "/media/cabinet/cabinet-enablement-combined-poster.jpg",
    "demoOnly": true,
    "managerSummary": "Single fallback film: training discovery and playback, mobile website update result, then Excel and PowerPoint outputs."
  },
  {
    "id": 1010,
    "slug": "cabinet-personal-productivity-demo",
    "type": "video",
    "layout": "cabinet-demo",
    "title": "Close the loop on the working day",
    "subtitle": "“It closes the loop on the daily briefing.”",
    "content": [],
    "audiences": [
      "cabinet-backup"
    ],
    "managerSection": "Personal Productivity",
    "durationSeconds": 50,
    "speakerNotes": "90 seconds. Show the actual October 8 morning briefing and Chief of Staff debrief emails in Outlook. Brett confirmed the debrief arrives by email. Say: In the morning, I have the context for the meetings and previous commitments. At the end of the day, the debrief brings together the decisions and what I need to carry forward. It closes the loop on the daily briefing. This is Brett’s configured personal workflow, not a default feature enabled for every Harness user. Two presentation-safe message views were recorded October 9 and edited morning then evening; this is not a continuous live generation. The full messages include protected material, which is excluded from the capture. Original message text and Outlook framing are preserved; no fabricated output, subtitles or demo banners. Native capture is 1685x1052 pixels; the video pads one pixel rather than claiming an upscaled source is higher resolution. The recorded evening summary is a personal synthesis, not the authoritative source for project dates or availability. Use the separately verified source notes for those claims. Excel and PowerPoint outputs now appear in the enablement film. Redacted Oct 9: the morning attendee list and context, and the evening debrief body text, are blurred because the deck URL is public; section headings stay readable.",
    "videoLoop": false,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "managerSummary": "Actual morning briefing and evening Chief of Staff debrief emails, with protected details excluded.",
    "demoOnly": true,
    "videoSrc": "/media/cabinet/cabinet-daily-briefing-debrief.mp4",
    "poster": "/media/cabinet/cabinet-daily-briefing-debrief-poster.jpg",
    "section": {
      "part": 3,
      "label": "What people build"
    },
    "intro": {
      "kicker": "How I use it",
      "title": "Close the loop on the working day",
      "label": "Morning briefing and evening debrief",
      "setup": "Each morning I get a briefing on the day's meetings and open commitments. Each evening a debrief captures decisions and what carries forward.",
      "watchFor": "The evening debrief picks up where the morning briefing left off.",
      "seconds": 6
    }
  },
  {
    "id": 1022,
    "slug": "cabinet-research-data-trust",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "Research breakthroughs raise data questions",
    "subtitle": "Navier–Stokes: a major AI result and a dispute over unpublished research.",
    "content": [
      {
        "heading": "A breakthrough claim · September 8",
        "text": "OpenAI announced a proof for forced 3D Navier–Stokes, with a Lean formalization. [4]"
      },
      {
        "heading": "Researcher concerns · Early accounts",
        "text": "Tristan Buckmaster questioned whether private Codex drafts influenced the effort. CoinDesk and The Atlantic reported the controversy. [1–3]"
      },
      {
        "heading": "OpenAI’s response · September 10 update",
        "text": "OpenAI says the preceding two months of Buckmaster’s prompts could not have influenced the system, including through training. Misuse is not established. [4]"
      }
    ],
    "pendingNote": "Campus implication: protect unpublished work with clear data-use terms and an approved inference environment.",
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Sovereign AI and Scale",
    "durationSeconds": 60,
    "sources": [
      {
        "label": "Buckmaster · NYU statement",
        "href": "https://cims.nyu.edu/~tristanb/statement.pdf"
      },
      {
        "label": "CoinDesk · Sep 9, 2026",
        "href": "https://www.coindesk.com/tech/2026/09/09/openai-says-10-000-ai-agents-solved-a-usd1-million-math-problem-now-mathematicians-are-fighting"
      },
      {
        "label": "The Atlantic · Sep 15, 2026",
        "href": "https://www.theatlantic.com/technology/2026/09/math-crisis-openai-millennium-prize/688631/"
      },
      {
        "label": "OpenAI · Sep 8; updated Sep 10, 2026",
        "href": "https://openai.com/index/navier-stokes-solution/"
      }
    ],
    "speakerNotes": "One minute. The result concerns finite-time blowup for forced 3D Navier–Stokes. Describe it as OpenAI’s announced proof; do not claim a Clay prize or general resolution of the unforced physical problem. Buckmaster and Alpöge worked on related forced Euler results. Buckmaster’s statement says he asked about training on their private Codex drafts; he explicitly says he does not know whether their data was used and is not accusing anyone. September 9 reporting described uncertainty about indirect use. OpenAI’s September 10 update states that the preceding two months of Buckmaster’s prompts could not have influenced the system, including training, and denies accessing their work before publication. Early reporting must be read alongside that later response. There is no established public evidence of misuse in the sources reviewed. Consumer research-tool usage is not evidence about UCSD enterprise/API data terms. The campus implication is our recommendation: choose approved services, clear terms and data handling, with campus-controlled inference available for appropriate unpublished work. This controversy does not prove that self-hosting automatically resolves all intellectual-property or security questions. Sources checked October 8, 2026."
  },
  {
    "id": 1047,
    "slug": "cabinet-why-sovereign",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "Why the university needs its own AI supply",
    "subtitle": "Everything you've seen today runs on AI models. We shouldn't rent all of it.",
    "content": [
      {
        "heading": "Access can change overnight",
        "text": "Frontier models arrive on someone else's timeline: previews, pauses, and policy changes."
      },
      {
        "heading": "Costs grow with every request",
        "text": "Commercial APIs meter every token. Models we host turn campus growth into a cost we can plan for."
      },
      {
        "heading": "Our data stays under our rules",
        "text": "Student, research, and business data can be processed on infrastructure UC San Diego runs and governs."
      },
      {
        "heading": "Tools keep working",
        "text": "We decide when a model is retired, not a vendor, so apps like Class Planner keep working."
      }
    ],
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Sovereign AI and Scale",
    "durationSeconds": 45,
    "section": {
      "part": 4,
      "label": "Foundation"
    },
    "speakerNotes": "About 45 seconds; sets up the sovereign inference slide (Brett, Oct 10). Keep to describing the news, not criticizing or naming any lab, and not as a replacement for the enterprise commercial agreements (they stay in the mix; see next slide). Row 1: release pacing, limited previews, and government review are outside university control; the June federal order sets a voluntary framework with up to 30 days of early government access, not mandatory licensing. Row 2: the gateway carried 752B tokens Jan–Nov 2026, 88.6% on self-hosted and internal routes (not all of that is campus GPU inference). Row 3: data handling still follows UC policy and the P1–P4 classification; sovereign means control over the service, not 'risk free'. Row 4: hosted open-weight models don't get deprecated by a vendor; Class Planner is the gateway's biggest daily load. Now opens Part 4 (Oct 10 swap). Transition: 'And the foundation is already carrying real load.' → gateway usage, then sovereign inference.",
    "compact": true
  },
  {
    "id": 1011,
    "slug": "cabinet-sovereign-ai",
    "type": "content",
    "layout": "cabinet-sovereign-gateway",
    "title": "Sovereign inference as a service",
    "subtitle": "One campus-run AI gateway: open-weight models on campus GPUs plus approved commercial APIs, now serving UC campuses beyond San Diego.",
    "content": [
      {
        "heading": "Campus control",
        "text": "Evaluate and serve open-weight models through UCSD-managed infrastructure and access controls."
      },
      {
        "heading": "Model choice",
        "text": "Keep campus-hosted inference and approved commercial APIs available for different needs."
      },
      {
        "heading": "UC-wide opportunity",
        "text": "Berkeley researchers already use the gateway. Explore expansion with campus support and clear cost attribution."
      }
    ],
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Sovereign AI and Scale",
    "durationSeconds": 60,
    "speakerNotes": "One minute. Visual (Oct 10, Brett): models flow into the campus-run gateway, which already serves more than UC San Diego. Left: open-weight models on campus-managed GPUs at SDSC (sovereign: we control access, deployment, model choice) plus approved commercial APIs for frontier needs. Center: the same public Jan–Nov 2026 aggregates as the usage slide (751.5B tokens, 173.2M request records, 88.6% on self-hosted and internal routes; bars are monthly totals with the cloud share in gold). Right: UC Berkeley researchers already use the gateway with their own tools (not the Harness); UC Merced's Scout already runs on TritonAI and gateway onboarding is under way (Brett, Oct 10); more UC campuses is the opportunity, not an approved UC-wide launch. A support liaison at each campus and token attribution would support expansion. Sovereign inference as a service is a core ecosystem pillar alongside approved commercial frontier APIs. Model capability, release pacing and government review are outside university control; retaining a deployable open-weight option gives us more control over operations. The August 18 OpenAI source documents historical pauses, not an assertion that all commercial models are currently unavailable. EO 14409 section 3 establishes a voluntary framework with up to 30 days of early government access, expressly not mandatory licensing or preclearance. NVIDIA is a U.S. company; its coalition is global. NVIDIA reports strong open-model benchmarks, not universal parity with every proprietary frontier model. These models are candidates to evaluate, not a claim that Nemotron is already deployed at UCSD. Sovereign means control over the service and deployment; it does not mean risk-free, no oversight, or every gateway request on campus GPUs. Campus-managed inference still requires evaluation, isolation, access controls and monitoring. Routing, hardware capacity, support and model licensing determine the operational benefit. Our recommendation in row 3 is a strategic inference from the source facts. Sources checked October 8, 2026. Lead with sovereign AI, the second pillar powering the citizen developer ecosystem and research. Berkeley gateway use is confirmed in Brett/Shawn’s October 8 discussion; expanded campus operationalization and UCOP funding/broker options remain discussion, not an approved UC-wide launch. A support liaison at each campus and token attribution would support expansion. Keep commercial/open-weight comparison, NVIDIA sources and Navier–Stokes detail in backup for questions. Sovereign refers to service/deployment control, not a promise that every route is on campus GPUs or that data never leaves a workstation.",
    "section": {
      "part": 4,
      "label": "Foundation"
    },
    "gatewayMap": {
      "modelsLabel": "Models",
      "models": [
        {
          "tag": "Sovereign",
          "name": "Open-weight models",
          "text": "Served on UC San Diego-managed GPUs at SDSC. We control access, deployment, and model choice."
        },
        {
          "tag": "Choice",
          "name": "Approved commercial APIs",
          "text": "Frontier models when a task needs them, through the same front door and access controls."
        }
      ],
      "hub": {
        "name": "TritonAI Gateway",
        "value": "752B",
        "detail": "tokens · Jan–Nov 2026",
        "foot": "173M requests · 88.6% on self-hosted and internal routes (blue), cloud in gold"
      },
      "campusesLabel": "Who it serves",
      "campuses": [
        {
          "name": "UC San Diego",
          "text": "TritonGPT, the Harness, vertical solutions, campus apps",
          "status": "Live",
          "tone": "live"
        },
        {
          "name": "UC Berkeley",
          "text": "Researchers using the gateway with their own tools",
          "status": "Live",
          "tone": "live"
        },
        {
          "name": "UC Merced",
          "text": "Scout runs on TritonAI; gateway onboarding now",
          "status": "Onboarding",
          "tone": "onboarding"
        },
        {
          "name": "More UC campuses",
          "text": "Inference as a shared UC service, with clear cost attribution",
          "status": "Next",
          "tone": "next"
        }
      ]
    }
  },
  {
    "id": 1012,
    "slug": "cabinet-scale",
    "mobileSnapshot": "/media/cabinet/snap/cabinet-scale.jpg",
    "mobileSnapshotMedia": "(max-height: 500px)",
    ...gatewayUsageDashboard,
    "title": "The foundation already carries substantial campus use",
    "claimNote": null,
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Sovereign AI and Scale",
    "managerLabel": "Gateway scale: January–November 2026",
    "managerSummary": "Eleven-month token chart, November route mix, and cumulative Gateway totals from the current TritonAI website.",
    "durationSeconds": 30,
    "speakerNotes": `Follows the why-sovereign slide (Oct 10 swap): the foundation is already carrying real load. Thirty seconds. Show that campus use is already substantial; distinguish tokens from users or measured productivity. Source line moved off the slide: TritonAI Gateway usage, Jan–Nov 2026, reviewed Dec 2, 2026. ${gatewayUsageDashboard.speakerNotes}`
  },
  {
    "id": 1013,
    "slug": "cabinet-asks-close",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "More builders. More useful workflows.",
    "subtitle": "ITS-built verticals, staff-built tools, and a campus-controlled foundation. Three asks:",
    "content": [
      {
        "heading": "Prioritize contract review",
        "text": "Confirm the next eligible groups and contract types, starting with OCGA."
      },
      {
        "heading": "Support cash receipts",
        "text": "Advance the integrations, ownership, and validated financial benefit case."
      },
      {
        "heading": "Endorse validation gates",
        "text": "Require workflow checks and accountable owners before expansion."
      }
    ],
    "audiences": [
      "cabinet-backup"
    ],
    "managerSection": "Closing",
    "durationSeconds": 60,
    "speakerNotes": "One minute. Three explicit asks: prioritize the next eligible contract review groups/types, support the cash receipts path, and endorse validation before expansion including TSS. Close: more campus builders, more useful verticals, and a sovereign inference foundation that can support wider UC collaboration. Avoid claiming campus-wide contracts, UCOP funding, or an approved Berkeley quote. Ten minutes of Q&A follows separately. Nikki’s power-user example and Nicole’s contract-type list remain coordination inputs, not placeholders visible to Cabinet. The first two asks were tagged on screen during Part 1 (cash receipts and contract review), so this slide is the recap. Mobile timeline: add one sentence only once the date is confirmed; mobile remains a preview.",
    "actionLink": {
      "label": "tritonai.ucsd.edu",
      "href": "https://tritonai.ucsd.edu/"
    }
  },
  {
    "id": 1014,
    "slug": "cabinet-berkeley-quote",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "Berkeley perspective",
    "subtitle": "Approved quotation pending",
    "content": [
      {
        "heading": "Cross-campus validation",
        "text": "Insert the approved quote and attribution only after permission is confirmed."
      }
    ],
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Optional Appendix",
    "durationSeconds": 0,
    "pendingNote": "Optional slide; excluded from the Cabinet sequence until approved.",
    "speakerNotes": "Berkeley quote from Dan awaits AVC approval. Keep this slide removed until exact approved text and attribution arrive. Delete if it does not land. UC Tech News article is a draft and must not be described as published."
  },
  {
    "id": 1017,
    "slug": "cabinet-harness-components-backup",
    "type": "content",
    "layout": "cabinet-website-visual",
    "websiteVisual": "components",
    "title": "How the Harness works",
    "subtitle": "The original website component graphics.",
    "content": [
      {
        "heading": "Loop",
        "text": "Act, observe, adjust within task limits."
      },
      {
        "heading": "Context",
        "text": "Instructions, files and memory, prior results."
      },
      {
        "heading": "Action",
        "text": "Enabled tools and granted permissions."
      },
      {
        "heading": "Scale",
        "text": "Focused sub-agents for planning, building and verification."
      }
    ],
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Optional Appendix",
    "durationSeconds": 0,
    "speakerNotes": "Original website component cards, HTML and inline SVGs copied as is. These cards are static on the current website; no invented animation has been added. Removed from the timed sequence as an optional Q&A backup. Source https://tritonai.ucsd.edu/developer-apis/harness.html#how-the-harness-works, verified October 8, 2026."
  },
  {
    "id": 1020,
    "slug": "cabinet-routing-savings",
    "type": "content",
    "layout": "cabinet-routing-savings",
    "title": "Less time sorting, more time helping",
    "subtitle": "Illustrative estimate per 10,000 eligible cases, assuming 90% routing accuracy.",
    "content": [
      {
        "heading": "~142 staff hours freed with automatic routing",
        "text": "167 hours of manual routing → 25 hours correcting the 10% assigned incorrectly."
      },
      {
        "heading": "~114 hours freed with staff review",
        "text": "Allow 10 seconds to review every suggestion, plus the same correction time."
      },
      {
        "heading": "Timing assumptions to validate",
        "text": "60 seconds to route manually; 90 seconds per incorrect assignment. Volume and accuracy are assumptions, not measured results."
      }
    ],
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Administrative Verticals",
    "durationSeconds": 60,
    "managerSummary": "Potential routing labor savings at assumed 90% accuracy, normalized per 10,000 eligible cases; assisted and automatic scenarios.",
    "speakerNotes": "One minute. This is a scenario requested for the presentation, not a performance claim. At N=10,000 eligible cases, manual routing takes 60 seconds each: 166.67 staff hours. At 90% correct automatic assignment, 1,000 incorrect assignments require 90 seconds each (60 seconds manual handling plus 30 seconds correction overhead): 25 hours. Potential savings: 141.67 hours, or 85% of baseline routing labor. Assisted routing adds 10 seconds to review/select on all 10,000 cases (27.78 hours) plus the same 25 hours correcting errors, leaving 52.78 hours and saving 113.89 hours (68.33%). The clip shows staff selection, not automatic assignment; automatic routing is a potential future operating scenario. The 90% assumption is from Brett, not the displayed model confidence scores. Timing and reference volume are illustrative pending owner validation. These are eligible cases, not all service desk cases: for monthly estimates multiply total case volume by the eligible share, then scale the per-case savings. No campus monthly volume was supplied. Every misroute is assumed detected and corrected in the stated time; downstream delays, quality effects, system costs, audit/monitoring, and implementation overhead are excluded. Do not call these cash or staffing reductions. Measure manual touch time, eligible coverage, actual destination accuracy, and correction effort in a pilot. Detailed arithmetic: docs/cabinet-routing-savings.json. Transition: This is one example of the capacity we can test. Now let us look at the workspace staff can use for their own tasks.",
    "routingSavings": {
      "baselineHours": 166.66666666666666,
      "assumptions": {
        "eligibleCases": 10000,
        "accuracy": 0.9,
        "manualSeconds": 60,
        "correctionSeconds": 90,
        "reviewSeconds": 10
      },
      "scenarios": [
        {
          "label": "Automatic routing",
          "hours": 25,
          "description": "Correct the 10% assigned incorrectly."
        },
        {
          "label": "With staff review",
          "hours": 52.77777777777778,
          "description": "Review every suggestion, then correct misroutes."
        }
      ]
    }
  },
  {
    "id": 1021,
    "slug": "cabinet-class-planner-utilization",
    "mobileSnapshot": "/media/cabinet/snap/cabinet-class-planner-utilization.jpg",
    "mobileSnapshotMedia": "(max-height: 500px)",
    "type": "content",
    "content": [],
    "title": "Class Planner demand peaks with enrollment passes",
    "subtitle": "Daily usage across the summer 2026 enrollment passes",
    "layout": "daily-usage-chart",
    "backgroundColor": "#F5F0E6",
    "managerLabel": "Class Planner metrics: daily usage, both planners",
    "managerSummary": "Daily users of the two Class Planner tools from launch through Sep 20, 2026 on a square-root axis, with enrollment-pass windows marked. TritonGPT counts distinct authenticated accounts per day; the standalone planner counts estimated daily visitors from Plausible.",
    "chartData": {
      "title": "Class Planner daily usage",
      "subtitle": "Daily counts, Jul 18-Sep 20, 2026 · square-root y-axis, labels show actual daily users",
      "dates": [
        "Jul 18",
        "Jul 19",
        "Jul 20",
        "Jul 21",
        "Jul 22",
        "Jul 23",
        "Jul 24",
        "Jul 25",
        "Jul 26",
        "Jul 27",
        "Jul 28",
        "Jul 29",
        "Jul 30",
        "Jul 31",
        "Aug 1",
        "Aug 2",
        "Aug 3",
        "Aug 4",
        "Aug 5",
        "Aug 6",
        "Aug 7",
        "Aug 8",
        "Aug 9",
        "Aug 10",
        "Aug 11",
        "Aug 12",
        "Aug 13",
        "Aug 14",
        "Aug 15",
        "Aug 16",
        "Aug 17",
        "Aug 18",
        "Aug 19",
        "Aug 20",
        "Aug 21",
        "Aug 22",
        "Aug 23",
        "Aug 24",
        "Aug 25",
        "Aug 26",
        "Aug 27",
        "Aug 28",
        "Aug 29",
        "Aug 30",
        "Aug 31",
        "Sep 1",
        "Sep 2",
        "Sep 3",
        "Sep 4",
        "Sep 5",
        "Sep 6",
        "Sep 7",
        "Sep 8",
        "Sep 9",
        "Sep 10",
        "Sep 11",
        "Sep 12",
        "Sep 13",
        "Sep 14",
        "Sep 15",
        "Sep 16",
        "Sep 17",
        "Sep 18",
        "Sep 19",
        "Sep 20"
      ],
      "series": [
        {
          "name": "TritonGPT Class Planner",
          "color": "#1f4e79",
          "data": [
            1,
            1,
            2727,
            3962,
            2064,
            1175,
            752,
            476,
            671,
            828,
            579,
            572,
            655,
            1070,
            329,
            406,
            783,
            968,
            644,
            412,
            262,
            281,
            667,
            1185,
            628,
            390,
            357,
            247,
            189,
            200,
            519,
            757,
            891,
            997,
            805,
            286,
            300,
            540,
            604,
            673,
            691,
            528,
            442,
            696,
            1537,
            1331,
            309,
            278,
            352,
            158,
            118,
            271,
            734,
            183,
            139,
            105,
            175,
            128,
            196,
            203,
            169,
            191,
            161,
            147,
            173
          ]
        },
        {
          "name": "Standalone Class Planner",
          "color": "#2a8a6b",
          "data": [
            null,
            null,
            null,
            null,
            591,
            606,
            3500,
            1717,
            1875,
            2063,
            1449,
            1543,
            2734,
            3435,
            1112,
            1236,
            2479,
            3686,
            2430,
            1484,
            1287,
            1121,
            2245,
            4668,
            2644,
            1652,
            1438,
            1103,
            825,
            915,
            1974,
            2878,
            3489,
            4428,
            3720,
            1240,
            1284,
            2205,
            2352,
            2695,
            2845,
            2480,
            2088,
            3163,
            7048,
            8434,
            2708,
            2380,
            2841,
            1374,
            1359,
            2544,
            6816,
            2523,
            1954,
            1686,
            1684,
            1424,
            2232,
            2056,
            2053,
            2258,
            2366,
            2354,
            2699
          ]
        }
      ],
      "yMax": 10000,
      "yTicks": [
        0,
        100,
        500,
        1000,
        2000,
        4000,
        6000,
        10000
      ],
      "yAxisTitle": "Daily user count",
      "xTicks": [
        "Jul 20",
        "Jul 27",
        "Aug 3",
        "Aug 10",
        "Aug 17",
        "Aug 24",
        "Aug 31",
        "Sep 7",
        "Sep 14"
      ],
      "xAxisTitle": "Date (2026)",
      "markers": [
        {
          "date": "Aug 3",
          "label": "Aug 3-5",
          "detail": "Juniors\nFirst pass"
        },
        {
          "date": "Aug 10",
          "label": "Aug 10-11",
          "detail": "Sophomores +\ncontinuing first-years\nFirst pass"
        },
        {
          "date": "Aug 17",
          "label": "Aug 17-21",
          "detail": "Continuing\nSecond pass"
        },
        {
          "date": "Aug 31",
          "label": "Aug 31-Sep 1",
          "detail": "Incoming students\nFirst pass"
        },
        {
          "date": "Sep 8",
          "label": "Sep 8",
          "detail": "Incoming first-years\nSecond pass"
        }
      ],
      "peaks": [
        {
          "series": 0,
          "date": "Jul 21",
          "side": "right",
          "dy": -30,
          "text": "3.96k peak · Jul 21\nJul 22 priority first pass"
        },
        {
          "series": 1,
          "date": "Sep 1",
          "side": "right",
          "dy": 6,
          "text": "8.43k peak\nSep 1"
        }
      ]
    },
    "audiences": [
      "cabinet"
    ],
    "sourceSlide": "class-planner-indexed-comparison",
    "managerSection": "Citizen Developer Showcase",
    "durationSeconds": 30,
    "speakerNotes": "Thirty seconds. The same utilization chart used in the PK view: daily usage July 18–September 20, 2026. Explain that it demonstrates demand for the student service during enrollment passes. The two series use different measures: distinct authenticated TritonGPT accounts per day and estimated standalone visitors from Plausible. Peaks are 3.96k and 8.43k respectively; do not add them or call either a campus-wide count of unique students. This is a historical period, not October usage. Keep the original square-root-axis disclosure and source note. Transition: Department workflow knowledge can produce other focused services too."
  },
  {
    "id": 1023,
    "slug": "cabinet-verticals-at-a-glance",
    "type": "content",
    "layout": "cabinet-demo",
    "title": "More verticals in admissions and research",
    "subtitle": "Each with a clear next step.",
    "audiences": [
      "cabinet-backup"
    ],
    "managerSection": "Administrative Verticals",
    "durationSeconds": 60,
    "content": [
      {
        "heading": "Transcript matching",
        "text": "Matches transcript coursework to the student record, avoiding dozens of temporary hires; validation continues in 2027 after TSS go-live."
      },
      {
        "heading": "College selection",
        "text": "Helps prospective students explore college fit through self-service on campus websites."
      },
      {
        "heading": "Faculty Expertise Directory",
        "text": "Matches research needs to faculty expertise. After the VCRI demo, it is planning its rollout phase."
      }
    ],
    "speakerNotes": "One minute. The Faculty Expertise Directory recording plays on the left. Transcript matching requires the TSS downstream validation/go-live checkpoint before expansion; no new launch date. College selection is an admissions self-service example, not an admission or assignment decision. Faculty Expertise Directory: early phase with incomplete public-source data. After the successful VCRI demonstration with Faith and Corey, Nicole's team continues development; arts and humanities coverage is the focus. Corey is in the room. Do not describe early ranking as an institutional faculty evaluation. Working name \"Faculty Expertise Directory\" (Brett, Oct 9); the app itself still shows an earlier name. Confirm the final name with Nicole.",
    "section": {
      "part": 1,
      "label": "Vertical solutions"
    },
    "videoSrc": "/media/cabinet/cabinet-directory-wide.mp4",
    "poster": "/media/cabinet/cabinet-directory-wide-poster.jpg"
  },
  {
    "id": 1044,
    "slug": "cabinet-college-assistant-demo",
    "type": "video",
    "layout": "cabinet-demo",
    "title": "College Exploration Assistant",
    "subtitle": "Prospective students describe what they want; TritonGPT suggests colleges worth a look, quoting each college's own pages.",
    "content": [],
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Vertical Solutions",
    "durationSeconds": 45,
    "section": {
      "part": 1,
      "label": "Vertical solutions"
    },
    "intro": {
      "sideVideo": true,
      "videoWide": true,
      "impact": [{"value": "$300K", "label": "a year saved by retiring a vendor contract"}, {"value": "16", "label": "campus websites with assistants"}],
      "kicker": "Admissions website",
      "title": "Which of the eight colleges fits me?",
      "setup": "A prospective first-year describes what matters to them: marine biology, sustainability, the outdoors, a flexible gen ed, a close-knit community, and service.",
      "watchFor": "It matches those interests to specific colleges, quoting each college's own pages with citations.",
      "seconds": 6
    },
    "videoSrc": "/media/cabinet/cabinet-college-assistant.mp4",
    "poster": "/media/cabinet/cabinet-college-assistant-poster.jpg",
    "videoLoop": false,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "demoOnly": true,
    "managerSummary": "Live recording (Oct 10, 2026, take 2) of the College Exploration Assistant on admissions.ucsd.edu/why/colleges: detailed persona prompt, one-message answer with four colleges, highlighter on each, match board built from the answer.",
    "speakerNotes": "Side-by-side slide (Brett, Oct 12): the overview and impact sit on the left while the recording loops silently on the right; no click to start. Last slide of Part 1 (What's next moved to the backup view, Oct 11). After the clip, bridge: \"The AI team built these. The next ones, we expect departments to build themselves. Here's how.\" About 45 seconds (6s intro + 39s clip). The public College Exploration Assistant on the admissions Colleges page, powered by TritonGPT. Re-recorded Oct 10 with a richer prompt (Brett): a first-year planning to major in marine biology who cares about climate and sustainability, surfs and hikes, wants a flexible gen ed, prefers a smaller close-knit community, and volunteers. In one message it suggested Muir (individual choice and environmental awareness), Seventh (changing-planet focus, flexible exploration), Eighth (community engagement, interdisciplinary problem solving), and Marshall (scholar-citizen values, social responsibility), quoting each college's own pages with citations. It frames these as suggestions, not an assignment, and notes any major works from any college. Part of the Website Assistants line: about $300K in vendor cost avoided. The persona card and closing board are presentation overlays; the conversation is real, sped up while typing and while it thinks."
  },
  {
    "id": 1035,
    "slug": "cabinet-verticals-roadmap",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "What's next in vertical solutions",
    "subtitle": "In pilot or being built now, each with human review until it earns confidence.",
    "impactTable": {
      "rows": [
        {
          "name": "RFX Evaluation Agent",
          "status": "Building",
          "tone": "progress",
          "impact": "Procurement",
          "basis": "Built for a bid expecting 70+ responses"
        },
        {
          "name": "Security Review Agent",
          "status": "Building",
          "tone": "progress",
          "impact": "Information assurance",
          "basis": "The deeper review software contracts require"
        },
        {
          "name": "Financial and Workforce Agents",
          "status": "Pilot",
          "tone": "pilot",
          "impact": "Finance and HR",
          "basis": "First versions scoped to limited audiences"
        },
        {
          "name": "TA–Student Matching",
          "status": "Q1 2027",
          "tone": "pilot",
          "impact": "Chemistry & Biochemistry",
          "basis": "Resumes after TSS go-live"
        },
        {
          "name": "Contract Review: next groups",
          "status": "Next",
          "tone": "pilot",
          "impact": "OCGA first",
          "basis": "Subject to the contract-type list"
        },
        {
          "name": "Citizen Developer Hosting",
          "status": "Pilot",
          "tone": "pilot",
          "impact": "Departments",
          "basis": "Automating the review step is what lets it scale"
        }
      ],
      "headers": [
        "Solution",
        "Status",
        "For"
      ]
    },
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Vertical Solutions",
    "durationSeconds": 45,
    "section": {
      "part": 1,
      "label": "Vertical solutions"
    },
    "speakerNotes": "45 seconds. The next wave of vertical solutions, from the PK portfolio pilots and skunkworks slides (reviewed Sept 22). No impact figures yet; say who each is for. Close Part 1 here, then bridge: \"The AI team built these. The next ones, we expect departments to build themselves. Here's how.\" The RFX Evaluation Agent keeps humans reviewing everything; Payment Request Review appears on the departments slide as a department-led project in early discussion; the Security Review Agent is the contract reviewer extended into software security terms. Financial and workforce agents are limited-audience pilots. Contract review's next groups start with OCGA, subject to Nicole's list. Citizen Developer Hosting is covered again in Part 2. Cash application has its own roadmap slide; do not repeat it here."
  },
  {
    "id": 1041,
    "slug": "cabinet-divider-harness",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "Citizen development",
    "subtitle": "What is citizen development, and how can you and your staff use the Harness?",
    "content": [],
    "divider": {
      "part": 2
    },
    "section": {
      "part": 2,
      "label": "Citizen development"
    },
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Divider",
    "durationSeconds": 8,
    "speakerNotes": "Eight seconds. Read the question and move on: \"What is the Harness, and how can you and your staff use it?\""
  },
  {
    "id": 1051,
    "slug": "cabinet-spa2-demo",
    "audienceOverrides": {"smt":{"section":{"part":3,"total":5,"label":"What others build"}}},
    "type": "video",
    "layout": "cabinet-demo",
    "title": "Agentic software development: an HR system in months",
    "subtitle": "ITS rebuilt the Staff Performance Appraisal system with AI agents in months, instead of buying a third-party system.",
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Citizen Developer Showcase",
    "durationSeconds": 60,
    "section": {
      "part": 3,
      "label": "What people build"
    },
    "intro": {
      "sideVideo": true,
    "videoWide": true,
      "kicker": "Agentic software development",
      "title": "An HR system in months, not years",
      "setup": "Working with AI agents in the TritonAI Harness, ITS rebuilt the Staff Performance Appraisal system in months, instead of paying hundreds of thousands of dollars for a third-party system. HireOnline and JDOnline are next.",
      "impact": [{"value": "Months", "label": "to build, not years"}, {"value": "6 figures", "label": "saved by not buying a third-party system"}],
      "timeline": [{"when": "Early–mid Nov", "what": "Testing"}, {"when": "Dec–Jan", "what": "OMCP pilot"}, {"when": "Next cycle", "what": "Full campus"}],
    "watchFor": "An employee's appraisal progress and the supervisor review, then the admin side: cycle setup, workflow steps, form fields, and notification templates."
    },
    "videoSrc": "/media/cabinet/cabinet-spa2-walkthrough.mp4",
    "poster": "/media/cabinet/cabinet-spa2-walkthrough-poster.jpg",
    "videoLoop": true,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "demoOnly": true,
    "managerSummary": "Oct 12 walkthrough of the SPA2 rebuild (dev environment, test accounts and fictional employees), trimmed from 2:19 to 56s.",
    "speakerNotes": "About a minute; side by side, the 56-second walkthrough loops on the right while you talk (Brett, Oct 12). Frame: agentic software development. ITS rebuilt the Staff Performance Appraisal system (SPA2) by directing AI agents in the TritonAI Harness: the team designs and reviews, the agents write and test the code. It took months rather than the much longer timeline of a traditional rebuild or procurement, and it avoids paying hundreds of thousands of dollars for a third-party system. The same approach converts HireOnline and JDOnline next. Background: the original SPA was built in a department and later inherited by ITS; HR leadership asked for something new and modern; work started in July 2026 with an 8-12 week MVP target ahead of the next appraisal cycle; HR custom apps are being rebuilt this way instead of buying commercial software. What the clip shows: the employee home with the six steps from supervisor drafting through HR review, discussion, and signing; a supervisor's review; then the admin side where HR sets up the appraisal cycle, workflow steps, form fields, and notification templates. Recorded in a development environment with test accounts and fictional employees. If asked for the dollar figure: 'hundreds of thousands' is your framing, not a quoted vendor price; don't name a vendor. Launch timeline (Brett, Oct 12): testing early to mid November; goal is an OMCP pilot in December–January; full campus for the next appraisal cycle."
  },
  {
    "id": 1024,
    "slug": "cabinet-department-builders",
    "audienceOverrides": {"smt":{"section":{"part":3,"total":5,"label":"What others build"}}},
    "type": "content",
    "layout": "cabinet-outline",
    "title": "Departments are building with it",
    "subtitle": "IPPS and RRSS projects built with n8n, TritonAI APIs, and the Harness.",
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Citizen Developer Showcase",
    "durationSeconds": 60,
    "speakerNotes": "Now follows Class Planner (Brett, Oct 11); rows sorted in use, built, then early discussion. About a minute. Source: Nikki's summary to Brett (Oct 10) of IPPS and RRSS projects. Point: departments are building their own automations; pick two to tell. Core Bio Services pricing (Harness with the n8n plugin): pulls distributor prices, compares them to Core's negotiated pricing, suggests a markup that covers costs and stays under the competitor; runs about 50 times a year; saves about 3 hours per update (~150 hours a year) and delivers suggested pricing the same day. Facilities compliance (RRSS, n8n): State Fire Marshal results must be resolved within 10 days and were scattered across 25+ portal categories per building; now extracted after an email into Excel with work items; a five-building run handled 81 issues in about 13 seconds versus roughly 45 minutes by hand. Custodial staffing (n8n): a time-off form feeds a flow that assigns and reassigns flex custodial tasks; projected to recover about 8 hours of wait time a day across the flex team. Passport check-in app: built through the Citizen Developer program (demo shown earlier). Concur credit memo AR reconciliation (n8n, TritonAI APIs): combines reports, applies matching rules on employee IDs, Concur references, names and amounts; the model comments on ambiguous cases for human review and fills an Oracle FBDI import for confident matches; no impact figure yet. Green spend reporting (n8n): identifies green items in supplier catalogs sent to Oracle and cross-references UC San Diego purchases, replacing year-end supplier outreach. Procurement spend chat (n8n, Google database, TritonAI APIs): natural-language questions on spend data instead of structured queries or ad hoc report requests. Early discussion: a ticket analysis agent in ServiceNow (TritonGPT) for about 12,800 Tier 1 knowledge-gap tickets a year (about 29% of IPPS volume), and a Non-PO payment request review agent for 80–100 daily tickets, expected to grow to 125–145 with the dynamic ServiceNow form. Impact figures are team-reported; custodial is projected.",
    "section": {
      "part": 3,
      "label": "What people build"
    },
    "content": [],
    "impactTable": {
      "headers": [
        "Project",
        "Status",
        "Impact"
      ],
      "rows": [
        {
          "name": "Core Bio Services pricing",
          "what": "Compares distributor prices and suggests a competitive markup",
          "status": "In use",
          "tone": "live",
          "impact": "~150 hours a year saved",
          "basis": "3 hours per update; same-day repricing"
        },
        {
          "name": "Facilities compliance (RRSS)",
          "what": "Turns Fire Marshal inspection results into Excel and work items",
          "status": "In use",
          "tone": "live",
          "impact": "81 issues in 13 seconds",
          "basis": "vs. ~45 minutes by hand"
        },
        {
          "name": "Passport check-in app",
          "what": "Visitor check-in designed by the Passport office",
          "status": "In use",
          "tone": "live",
          "impact": "Readiness checks before the counter",
          "basis": "Demo shown earlier"
        },
        {
          "name": "Custodial staffing assignments",
          "what": "A time-off form auto-assigns and reassigns flex custodial tasks",
          "status": "Built",
          "tone": "live",
          "impact": "~8 hours a day of wait time",
          "basis": "Projected, across the flex team"
        },
        {
          "name": "Concur credit memo reconciliation",
          "what": "Matches card repayments to AP credit memos for Oracle",
          "status": "Built",
          "tone": "live",
          "impact": "People review only unclear matches",
          "basis": "AI explains ambiguous cases"
        },
        {
          "name": "Green spend reporting",
          "what": "Flags green items in supplier catalogs we buy from",
          "status": "Built",
          "tone": "live",
          "impact": "Replaces year-end supplier outreach",
          "basis": "UC Sustainable Practices Policy"
        },
        {
          "name": "Procurement spend chat",
          "what": "Ask procurement spend questions in plain language",
          "status": "Built",
          "tone": "live",
          "impact": "Replaces ad hoc report requests",
          "basis": "n8n and TritonAI APIs"
        },
        {
          "name": "Ticket analysis agent",
          "what": "Answers Tier 1 “knowledge gap” tickets",
          "status": "Early discussion",
          "tone": "progress",
          "impact": "~12,800 tickets a year",
          "basis": "29% of IPPS ticket volume"
        },
        {
          "name": "Non-PO payment request review",
          "what": "Decision support for payment request reviewers",
          "status": "Early discussion",
          "tone": "progress",
          "impact": "80–100 tickets a day",
          "basis": "Growing to 125–145 with the new form"
        }
      ]
    }
  },
  {
    "id": 1050,
    "slug": "cabinet-personal-productivity-list",
    "audienceOverrides": {"smt":{"section":{"part":2,"total":5,"label":"How I use it"}}},
    "type": "content",
    "layout": "cabinet-outline",
    "title": "Personal Productivity with TritonAI Harness",
    "subtitle": "Tools I set up for my own work. They prepare, sort, and draft; I review and decide.",
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Personal Productivity",
    "durationSeconds": 60,
    "section": {
      "part": 3,
      "label": "What people build"
    },
    "impactTable": {
      "headers": [
        "Use case",
        "When",
        "What it does for me"
      ],
      "rows": [
        {
          "name": "Daily brief",
          "what": "Every meeting on my calendar, with its context and open items",
          "status": "Every morning",
          "tone": "live",
          "impact": "I walk into each meeting prepared",
          "basis": "Objective, suggested agenda, questions to ask, what carried over"
        },
        {
          "name": "Inbox priorities",
          "what": "An Outlook add-in that flags what needs me today or this week",
          "status": "All day",
          "tone": "live",
          "impact": "Priority 1 and 2, with the reasons why",
          "basis": "Learns from what I actually answer; it never sends or deletes"
        },
        {
          "name": "Draft replies",
          "what": "Drafts for work email that still needs an answer",
          "status": "Daily",
          "tone": "live",
          "impact": "Replies waiting in my drafts folder",
          "basis": "Nothing goes out until I send it"
        },
        {
          "name": "Meeting debriefs",
          "what": "Decisions and action items pulled from my meeting notes",
          "status": "After meetings",
          "tone": "live",
          "impact": "Follow-ups land on my task list",
          "basis": "Each with an owner and the context behind it"
        },
        {
          "name": "Scheduling assistant",
          "what": "An email assistant that finds times and books meetings",
          "status": "On request",
          "tone": "live",
          "impact": "Holds and reschedules, with me copied",
          "basis": "Cancellations still need my approval"
        },
        {
          "name": "Search across my work",
          "what": "One question across email, calendar, notes, and documents",
          "status": "On request",
          "tone": "live",
          "impact": "An answer with a source for every fact",
          "basis": "From my desk or my phone"
        },
        {
          "name": "Daily focus list",
          "what": "What's open, what's blocked, and what to do first",
          "status": "Every day",
          "tone": "live",
          "impact": "My priorities in one place",
          "basis": "Built from email, meetings, and my task list"
        }
      ]
    },
    "speakerNotes": "About a minute; no demo, you voice over (Brett, Oct 11: replaces the daily brief and inbox demo, which moved to the backup view). Point: the same tools staff use, applied to my own workday. Each one prepares, sorts, or drafts; I review and decide, and nothing is sent or deleted without me. Pick two or three to tell. Daily brief: every morning at 7, each meeting's context, my objective, a suggested agenda, questions to ask, and what carried over from last time. Inbox priorities: an Outlook add-in that marks Priority 1 (today) and Priority 2 (this week) and shows why: who it's from, how it reached me, and what it asks; it learns from what I actually reply to and only sets categories. Draft replies: drafts for work email that still needs an answer, waiting for my review. Meeting debriefs: decisions and action items from my meeting notes, added to my task list. Scheduling assistant: email it to find a time; it places holds and reschedules with me copied, and cancellations need my approval. Search across my work: one question across email, calendar, notes, and documents, answered with sources, from my desk or phone (the phone demo comes next). Daily focus list: what's open, what's blocked, and what to do first. Avoid internal system names on stage."
  },
  {
    "id": 1025,
    "slug": "cabinet-inbox-priority-sorter",
    "type": "video",
    "layout": "cabinet-demo",
    "title": "My daily brief and inbox priorities",
    "subtitle": "Spend less time scanning email and more time on the work that needs you.",
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Personal Productivity",
    "durationSeconds": 48,
    "managerSummary": "Oct 10 native Outlook recording: Friday's daily brief email, then the updated Inbox Triage add-in on a Priority 1 message (score 71/100 and its reasons), ending on a card listing what the sorter weighs.",
    "content": [],
    "speakerNotes": "About 48 seconds (7s intro + 41s clip; you narrate). Personal productivity, two tools together (Brett, Oct 10). 0:00–0:17 Daily brief email for Monday Oct 5 (generated at 7 AM from the live calendar, prior meeting notes, and email), opening on the ITS AI Daily Sync Up card: why it matters, my objective, a suggested agenda, questions to ask, and what carried forward from the last meeting; then the ESR Financials card. The brief's first meeting (a 1:1) is not shown. 0:17–0:33 Inbox Triage add-in (updated Oct 10): a Priority 1 email from Kevin; 'What they want' in one line; 'Why this tier?' shows a priority score of 71/100 and the reasons: asks you directly, your manager, you reply to them 36% of the time, you often write to them. 0:33–0:41 What the sorter weighs to flag an email: (1) who it's from per my professional context (meets with me, manager or direct report, key person, tied to an open item); (2) who it's from per my habits (reply rate, reply speed, how often I write to them, last 90 days); (3) how it reached me (sole recipient, To vs CC, list/bulk mail, my own thread, a meeting soon, high importance, and spoof checks so a faked ucsd.edu sender can't borrow trust); (4) what it asks, read by a campus-hosted TritonAI model (decision, request, question, or scheduling; asked of me personally; a deadline within 2 days). Then explicit rules: a direct ask moves up about one tier; open direct asks older than a day climb each day (capped); replying or forwarding marks it Done. Labels are just two: Priority 1 · Today and Priority 2 · This week; everything else stays unlabeled. It learns weekly from what I actually reply to and from my manual corrections (which count triple), and keeps a new model only if accuracy doesn't drop. It only sets Outlook categories: no send, move, or delete; email content stays on campus. Oct 10 update: retries for failed writes and classifications, explicit feedback wins, the pane groups Today and This week and keeps explanations across refreshes. Shown unredacted at Brett's request (Oct 10).",
    "demoOnly": true,
    "videoSrc": "/media/cabinet/cabinet-personal-productivity-oct10b.mp4",
    "poster": "/media/cabinet/cabinet-personal-productivity-oct10b-poster.jpg",
    "videoAutoPlay": true,
    "videoLoop": false,
    "videoClearNav": false,
    "hideDemoBadge": true,
    "section": {
      "part": 3,
      "label": "What people build"
    },
    "intro": {
      "kicker": "How I use it · personal productivity",
      "title": "Daily brief + inbox priorities",
      "label": "Daily brief and Inbox Triage · Outlook",
      "setup": "Two tools I set up for myself. Every morning a brief lands in my inbox with each meeting's context, follow-through, and agenda. An Outlook add-in flags the mail that needs me today or this week, and says why.",
      "watchFor": "Monday's brief for the AI daily sync, then a Priority 1 email with its score and the reasons behind it.",
      "seconds": 7
    }
  },
  {
    "id": 1045,
    "slug": "cabinet-mobile-briefing-demo",
    "audienceOverrides": {"smt":{"section":{"part":2,"total":5,"label":"How I use it"}}},
    "type": "video",
    "layout": "cabinet-demo",
    "content": [],
    "audiences": [
      "cabinet"
    ],
    "managerSection": "Citizen Developer Showcase",
    "section": {
      "part": 3,
      "label": "What people build"
    },
    "videoLoop": false,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "demoOnly": true,
    "title": "The Harness from my phone",
    "subtitle": "Most of this presentation was built from the TritonAI Harness mobile app.",
    "durationSeconds": 32,
    "intro": {
      "kicker": "TritonAI Harness · mobile app",
      "title": "The Harness from my phone",
      "setup": "I built most of this presentation from my phone with the TritonAI Harness mobile app. Here is one edit to this deck, start to finish.",
      "watchFor": "It finds the right slide among three similar ones, updates it, rebuilds the deck, and shows me the result on my phone.",
      "seconds": 6
    },
    "videoSrc": "/media/cabinet/cabinet-mobile-harness-8.mp4",
    "poster": "/media/cabinet/cabinet-mobile-harness-8-poster.jpg",
    "managerSummary": "Oct 10 recording: Harness mobile app (simulator) paired to Brett's desktop Harness edits this Cabinet deck's Thank You subtitle in a local copy, builds, and shows the updated slide. Website-update clip removed Oct 10; cash-receipts milestones task removed Oct 11. Phone footage framed in an iPhone casing.",
    "speakerNotes": "About 32 seconds (6s intro + 26s clip; you narrate). Framing (Brett, Oct 11): most of this presentation was built from the TritonAI Harness mobile app; this clip shows one edit to this deck from the phone. Don't call it sped up and don't frame it as a website update. From the phone: update the Thank You slide's subtitle, run the slide checks and build, show me a screenshot, don't commit. It found the Cabinet Thank You slide among three similar ones, changed one line, rebuilt the deck, and showed the updated slide in the chat on the phone. If asked: the phone directs the Harness running on my desktop; the clip is condensed from about 13 minutes of work; it was done in a local copy, so the Thank You slide at the end is unchanged. Captions no longer mention the speed-up (Oct 11)."
  },
  {
    "id": 1046,
    "slug": "cabinet-mobile-milestones-demo",
    "type": "video",
    "layout": "cabinet-demo",
    "content": [],
    "audiences": [
      "cabinet-backup"
    ],
    "managerSection": "Citizen Developer Showcase",
    "section": {
      "part": 3,
      "label": "What people build"
    },
    "videoLoop": false,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "demoOnly": true,
    "title": "Project milestones, from my phone",
    "subtitle": "One question, answered from email, calendar, meeting notes, and memory.",
    "durationSeconds": 54,
    "intro": {
      "kicker": "TritonAI Harness · on my phone",
      "title": "What are the milestones, and which are on track?",
      "setup": "Before Monday's BFS Cash Receipts meeting I ask the Harness on my phone for the project's milestones and target dates.",
      "watchFor": "A milestone table with target dates, current status, and a source for every row. Read only.",
      "seconds": 6
    },
    "videoSrc": "/media/cabinet/cabinet-mobile-milestones.mp4",
    "poster": "/media/cabinet/cabinet-mobile-milestones-poster.jpg",
    "managerSummary": "Oct 10 recording: from the Harness mobile app, a read-only question about BFS Cash Receipts Automation milestones and target dates, answered from email, calendar, meeting notes, and memory with a source per row.",
    "speakerNotes": "About 54 seconds (6s intro + 47s clip); you narrate. Real, read-only question from the Harness mobile app (Oct 10): 'What are the milestones and target dates for BFS Cash Receipts Automation, and which are on track? Check my email, calendar, meeting notes, and memory, and cite each source. Keep it to milestones and dates.' About 5 minutes of searching shown at 30x. The answer: a milestone table (project start July 2026, charter, current-state documentation, data access and match rules, Phase 1 build and pilot, then later phases) with target date, status, and source for each row; Phase 1 is described as on track for end of calendar year 2026. The answer's raw source notes are not shown. Dates in the charter are proposed; say 'the plan' rather than committing to dates."
  },
  {
    "id": 2001,
    "slug": "smt-title",
    "type": "title",
    "content": [],
    "title": "TritonAI Harness",
    "subtitle": "What I've built with it, and what you'll build with it today",
    "layout": "title-hero",
    "audiences": [
      "smt"
    ],
    "arc": [
      {
        "label": "See it",
        "note": "What it does and what's been built"
      },
      {
        "label": "Try it",
        "note": "An exercise from your own work"
      },
      {
        "label": "Decide",
        "note": "What SMT commits to"
      }
    ],
    "durationSeconds": 30,
    "conference": "ITS Senior Management Team Retreat · Tuesday, October 20, 2026",
    "managerSection": "SMT Retreat",
    "speakerNotes": "Thirty seconds. Three parts today: see what the Harness does and what's been built with it, try it on something from your own work, and decide what SMT commits to before we leave Wednesday. Most of the time is hands-on."
  },
  {
    "id": 2002,
    "slug": "smt-since-may",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "Since we approved the harness pattern in May",
    "subtitle": "SMT made harnesses the governed path for AI work on May 6. Here is what happened next.",
    "content": [],
    "audiences": [
      "smt"
    ],
    "managerSection": "SMT Retreat",
    "durationSeconds": 90,
    "section": {
      "part": 1,
      "total": 5,
      "label": "Since May"
    },
    "impactTable": {
      "headers": [
        "Since May",
        "Status",
        "Where it stands"
      ],
      "rows": [
        {
          "name": "Harness governance pattern",
          "what": "Intake, risk review, evaluation, and deployment gates",
          "status": "Approved May 6",
          "tone": "live",
          "impact": "The rule we build under",
          "basis": "Contract review and the data agent went first"
        },
        {
          "name": "TritonAI Harness",
          "what": "UC San Diego's desktop AI workspace",
          "status": "Available",
          "tone": "live",
          "impact": "400+ users",
          "basis": "Record 640 sessions in the week through September 18"
        },
        {
          "name": "Training",
          "what": "Harness course and the Discovery Series",
          "status": "Live",
          "tone": "live",
          "impact": "Self-serve on tritonai.ucsd.edu",
          "basis": "Narrated lessons with knowledge checks"
        },
        {
          "name": "Cabinet briefing",
          "what": "Citizen developers and campus-hosted AI",
          "status": "October 12",
          "tone": "live",
          "impact": "Campus webinars requested",
          "basis": "November and December, with staff builders presenting"
        },
        {
          "name": "SMT as the test group",
          "what": "Install, use it on our own work, report what breaks",
          "status": "Starts today",
          "tone": "progress",
          "impact": "Then the Chancellor's Office",
          "basis": "Today's exercise is step one"
        }
      ]
    },
    "speakerNotes": "About 90 seconds. Callback: on May 6 this group approved harnesses as the required pattern for AI workflows: intake, risk review, evaluation, deployment gates. Since then the Harness became generally available (400+ users per the Oct 10 count; the record week was 640 sessions, the week through Sep 18, about 3.2x the first full week). Training and the Discovery Series are live. At Cabinet on Oct 12 the questions ran long and campus webinars were requested for November and December. The rollout sequence Kevin proposed in September: SMT first as the test group, then the Chancellor's Office. That starts today."
  },
  {
    "id": 2003,
    "slug": "smt-divider-mine",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "How I use it",
    "subtitle": "What does it do for one person's working day?",
    "content": [],
    "divider": {
      "part": 2
    },
    "section": {
      "part": 2,
      "total": 5,
      "label": "How I use it"
    },
    "audiences": [
      "smt"
    ],
    "managerSection": "Divider",
    "durationSeconds": 8,
    "speakerNotes": "Eight seconds. Read the question and move on."
  },
  {
    "id": 2004,
    "slug": "smt-built-by-me",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "What I've built with it",
    "subtitle": "Beyond my own inbox: tools other people use, built by describing the work to the Harness.",
    "content": [],
    "audiences": [
      "smt"
    ],
    "managerSection": "SMT Retreat",
    "durationSeconds": 120,
    "section": {
      "part": 2,
      "total": 5,
      "label": "How I use it"
    },
    "impactTable": {
      "headers": [
        "Build",
        "Status",
        "What it does"
      ],
      "rows": [
        {
          "name": "TritonAI Insights",
          "what": "Leadership questions answered in plain language",
          "status": "Pilot",
          "tone": "progress",
          "impact": "Answers, not reports",
          "basis": "Research, finance, workforce, students, rankings; campus-hosted model"
        },
        {
          "name": "Meeting scheduling assistant",
          "what": "Email it; it finds a time and books the meeting",
          "status": "In use since Oct 4",
          "tone": "live",
          "impact": "Built in an evening",
          "basis": "Harness plus campus n8n; cancellations need my approval"
        },
        {
          "name": "Website release automation",
          "what": "Watches for a new Harness release every morning",
          "status": "In use",
          "tone": "live",
          "impact": "Eight pages updated by 8 AM",
          "basis": "Release notes and guidance, no manual edits"
        },
        {
          "name": "Harness training course",
          "what": "Narrated course with knowledge checks and a practice kit",
          "status": "Live",
          "tone": "live",
          "impact": "Self-serve onboarding",
          "basis": "Recorded and assembled with AI agents"
        },
        {
          "name": "Service health checks",
          "what": "Checks my automations and files Jira tickets with evidence",
          "status": "Running",
          "tone": "live",
          "impact": "Problems ticketed before I notice",
          "basis": "Nothing is changed without my approval"
        }
      ]
    },
    "speakerNotes": "About two minutes; pick two to tell. TritonAI Insights: leadership questions answered in plain language across research, finance, workforce, students, and rankings. It started as a research IDC explorer built overnight; the answering agent runs on campus-hosted models only, and existing Tableau workbooks gave it the context to be accurate. Pilot, sign-in required; don't demo person-level data. Scheduling assistant: live since Oct 4, built in one evening on the Harness and campus n8n; it books, reschedules, and places holds; cancellations need my approval. Release automation: an n8n workflow checks for a new Harness release at 8 AM and updates release notes and guidance across eight tritonai.ucsd.edu pages. Training course: the narrated Harness course on tritonai.ucsd.edu, produced with AI agents. Service health checks: sweeps my agents' services and files ITS Pro Jira tickets with logs attached. The point for this room: none of these needed a project team."
  },
  {
    "id": 2005,
    "slug": "smt-divider-others",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "What others build",
    "subtitle": "What have staff outside ITS already built?",
    "content": [],
    "divider": {
      "part": 3
    },
    "section": {
      "part": 3,
      "total": 5,
      "label": "What others build"
    },
    "audiences": [
      "smt"
    ],
    "managerSection": "Divider",
    "durationSeconds": 8,
    "speakerNotes": "Eight seconds. Read the question and move on."
  },
  {
    "id": 2006,
    "slug": "smt-divider-its",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "What it means for ITS",
    "subtitle": "Is this table stakes, or where we differentiate?",
    "content": [],
    "divider": {
      "part": 4
    },
    "section": {
      "part": 4,
      "total": 5,
      "label": "What it means for ITS"
    },
    "audiences": [
      "smt"
    ],
    "managerSection": "Divider",
    "durationSeconds": 8,
    "speakerNotes": "Eight seconds. Ties to this afternoon's table stakes vs. differentiating exercise."
  },
  {
    "id": 2007,
    "slug": "smt-its-implications",
    "type": "content",
    "layout": "cabinet-outline",
    "compact": true,
    "title": "What changes for ITS",
    "subtitle": "Five questions to carry into this afternoon's table stakes vs. differentiating session.",
    "content": [
      {
        "heading": "Capacity, not headcount",
        "text": "Budgets stay flat and retirements are coming. Vertical automation is where labor savings are real, and the FY28 asks have to show them."
      },
      {
        "heading": "Table stakes vs. differentiating",
        "text": "A governed AI workspace is becoming table stakes. Verticals we build for campus processes are where ITS differentiates."
      },
      {
        "heading": "We become the host",
        "text": "Staff-built tools need intake, review, hosting tiers, and someone who answers the phone. Who owns each tier?"
      },
      {
        "heading": "Cost stays predictable",
        "text": "Campus-hosted models are free for administrative work; cloud models have limits. Heavy users get steered to campus models."
      },
      {
        "heading": "Start with our own queues",
        "text": "Ticket routing, knowledge-gap tickets, alert filtering, release notes, status reports: ITS work is the first test."
      }
    ],
    "audiences": [
      "smt"
    ],
    "managerSection": "SMT Retreat",
    "durationSeconds": 240,
    "section": {
      "part": 4,
      "total": 5,
      "label": "What it means for ITS"
    },
    "speakerNotes": "About four minutes; this is the discussion slide, so let it run if the room engages. 1) Capacity: flat budgets and upcoming retirements mean the same work with fewer hands; FY28 asks are one-time funds with hard labor savings attached, and vertical automation is where those savings are credible. 2) Table stakes vs. differentiating: a governed AI workspace is quickly becoming expected of any IT org; what differentiates ITS is the verticals (contract review, cash application, transcript matching, Class Planner). 3) Hosting: citizen-built tools move from desktop sandbox to ITS-reviewed tiers up to enterprise hosting; we need named owners for review and support at each tier. 4) Cost: on-prem campus models are free for ITS and administrative use under fair use; cloud usage is capped per user, with outreach to heavy users first. 5) Our own operations first: ServiceNow routing and the ticket analysis agent, monitoring alert filtering, release automation, portfolio status. Avoid framing this as replacing staff."
  },
  {
    "id": 2008,
    "slug": "smt-divider-try",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "Your turn",
    "subtitle": "What would you hand it from your own week?",
    "content": [],
    "divider": {
      "part": 5
    },
    "section": {
      "part": 5,
      "total": 5,
      "label": "Your turn"
    },
    "audiences": [
      "smt"
    ],
    "managerSection": "Divider",
    "durationSeconds": 8,
    "speakerNotes": "Eight seconds, then laptops open."
  },
  {
    "id": 2009,
    "slug": "smt-exercise-howto",
    "type": "content",
    "layout": "cabinet-outline",
    "compact": true,
    "title": "How the exercise works",
    "subtitle": "25 minutes on your own work, then one minute each to show what it made.",
    "content": [
      {
        "heading": "Before you start",
        "text": "Harness installed and your Gateway key approved, from tritonai.ucsd.edu › Developer APIs › Get Started. No install yet? Pair with someone."
      },
      {
        "heading": "Stay in Supervised mode",
        "text": "It asks before each step. Read what it plans to do, then Approve, Decline, or Stop."
      },
      {
        "heading": "Use safe data and the campus model",
        "text": "Your own files, P1 to P3 only: no individual pay, student records, or health data. Keep the campus-hosted GLM model selected."
      },
      {
        "heading": "Check the result",
        "text": "Open what it made. Ask it to explain how it got a number before you trust it."
      },
      {
        "heading": "Show and tell",
        "text": "One screen, one minute each: what it made, what it got wrong, and whether you'd use it again."
      }
    ],
    "audiences": [
      "smt"
    ],
    "managerSection": "SMT Retreat",
    "durationSeconds": 90,
    "section": {
      "part": 5,
      "total": 5,
      "label": "Your turn"
    },
    "speakerNotes": "About 90 seconds. Each person has a printed card with their exercise and a prompt they can paste. Check before the session: retreat Wi-Fi, installers downloaded ahead of time, keys approved for everyone in the room and on Zoom. Supervised mode is recommended while learning, not required. Record or demo on GLM, not Flash (Flash has been dropping plugin tool calls). Remote attendees share their screen in Zoom for the show and tell."
  },
  {
    "id": 2010,
    "slug": "smt-exercise-assignments",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "Your exercise",
    "subtitle": "Each one starts from something on your plate this quarter. Your card has the prompt.",
    "content": [],
    "audiences": [
      "smt"
    ],
    "managerSection": "SMT Retreat",
    "durationSeconds": 120,
    "section": {
      "part": 5,
      "total": 5,
      "label": "Your turn"
    },
    "impactTable": {
      "headers": [
        "Who",
        "Uses",
        "Exercise and what you leave with"
      ],
      "rows": [
        {
          "name": "Kevin Chou",
          "what": "Interim CIO",
          "status": "Excel · PowerPoint",
          "tone": "live",
          "impact": "FY28 asks, one page each",
          "basis": "One-time cost with the labor savings attached, and a five-slide summary"
        },
        {
          "name": "Anna Nordeen",
          "what": "IT Business Office",
          "status": "Excel",
          "tone": "live",
          "impact": "Five-year outlook as a what-if model",
          "basis": "Change a driver and watch the gap move"
        },
        {
          "name": "Dan Suchy",
          "what": "Academic Technology Services",
          "status": "Kuali Build · Excel",
          "tone": "live",
          "impact": "Instructor AI request intake",
          "basis": "A request form and a weekly demand-vs-capacity view"
        },
        {
          "name": "Erin Kilburn",
          "what": "Project & Portfolio Management",
          "status": "Excel · PowerPoint",
          "tone": "live",
          "impact": "Portfolio roll-up from a status export",
          "basis": "Status, risks, and slipping dates in one table, plus review slides"
        },
        {
          "name": "Say-Ho Tan",
          "what": "Business Technology Services",
          "status": "Excel",
          "tone": "live",
          "impact": "Conversion exceptions sorted by root cause",
          "basis": "Clusters, suggested fixes, and a burn-down tracker"
        },
        {
          "name": "Adrienne Esposito",
          "what": "Enterprise Network & Data Center",
          "status": "Excel · Word",
          "tone": "live",
          "impact": "Data center capacity and tenant cost model",
          "basis": "Racks, power, and cost per tenant, plus a one-page offering sheet"
        },
        {
          "name": "Arlene Yetnikoff",
          "what": "Information Assurance, Trust & Identity",
          "status": "PowerPoint · Word",
          "tone": "live",
          "impact": "Which AI tool for which data",
          "basis": "A one-page P1–P4 guide and a town hall section with a quiz"
        },
        {
          "name": "Matt Bellino",
          "what": "Office of the CIO",
          "status": "Kuali Build · Outlook drafts",
          "tone": "live",
          "impact": "Run of show for the campus AI webinars",
          "basis": "Timeline, speaker outreach drafts, and a branded sign-up page"
        },
        {
          "name": "Izabella Sekowska",
          "what": "Retreat facilitator",
          "status": "Excel · Word",
          "tone": "live",
          "impact": "Retreat decisions with owners and dates",
          "basis": "Tomorrow's wrap-up tracker, built from today's notes"
        },
        {
          "name": "Melissa FitzGerald",
          "what": "Events",
          "status": "Excel · PowerPoint",
          "tone": "live",
          "impact": "Event feedback summary",
          "basis": "Survey results into a chart and a two-slide recap"
        }
      ]
    },
    "speakerNotes": "About two minutes. Walk the table quickly; the detail and a paste-ready prompt are on each person's card. Every exercise uses your own files and P1–P3 data, ends with a file you can keep, and has a stretch goal for anyone who finishes early. Anything that touches forms or workflows is saved inactive or as a draft: nothing gets sent or published during the exercise."
  },
  {
    "id": 2011,
    "slug": "smt-decisions",
    "type": "content",
    "layout": "cabinet-outline",
    "compact": true,
    "title": "What we decide before Wednesday",
    "subtitle": "Four commitments for the wrap-up session.",
    "content": [
      {
        "heading": "SMT is the test group",
        "text": "Each of us keeps using our exercise through November and reports what broke. Then the Chancellor's Office."
      },
      {
        "heading": "Name two builders per division",
        "text": "Staff who could present at the November and December campus webinars, or join the next cohort."
      },
      {
        "heading": "One ITS process each for FY28",
        "text": "A vertical automation with hard labor savings attached, ready for the FY28 request."
      },
      {
        "heading": "Who supports what",
        "text": "Named owners for review, hosting, and support at each tier for staff-built tools."
      }
    ],
    "audiences": [
      "smt"
    ],
    "managerSection": "SMT Retreat",
    "durationSeconds": 300,
    "section": {
      "part": 5,
      "total": 5,
      "label": "Your turn"
    },
    "speakerNotes": "About five minutes; after the show and tell. The retreat goal is to leave Wednesday with decisions, owners, and dates; these four go on the Day 3 wrap-up board. 1) SMT test group through November, feedback through the TritonAI Feedback skill. 2) Two builder nominations per division for the campus webinars. 3) One ITS process per division as an FY28 vertical automation candidate with labor savings attached (timed to the FY28 budget review). 4) Owners for review, hosting, and support by hosting tier."
  },
  {
    "id": 2012,
    "slug": "smt-thank-you",
    "type": "title",
    "content": [],
    "title": "Thank You",
    "subtitle": "Questions?",
    "layout": "title-hero",
    "presenters": [
      {
        "name": "Brett Pollak",
        "title": "Executive Director, IT Services",
        "image": "/media/headshot.jpg",
        "imageScale": 1.6,
        "imagePosition": "center 15%"
      }
    ],
    "linkUrl": "https://tritonai.ucsd.edu",
    "linkLabel": "tritonai.ucsd.edu",
    "audiences": [
      "smt"
    ],
    "managerSection": "SMT Retreat"
  },
  {
    "id": 3000,
    "slug": "smt-work-opening",
    "title": "How AI fits into\nmy working day",
    "subtitle": "Recurring work, useful outputs, and what I still review",
    "rows": [],
    "contextHref": null,
    "speakerNotes": "30 seconds. Tour the work I use AI for regularly. Some tasks run on a schedule; others are tasks I give to the Harness. This is a personal implementation with work-related examples, not a campuswide offering. Pacing: about 22 minutes for the examples and exercise, then five minutes of discussion. For a 20-minute slot, shorten the public walkthrough and exercise, and skip the tools slide.",
    "durationSeconds": 30,
    "kind": "cover",
    "type": "content",
    "content": [],
    "layout": "smt-work",
    "audiences": [
      "smt-work"
    ],
    "managerSection": "SMT daily work",
    "dark": true,
    "footer": "Brett Pollak · Executive Director, IT Services\nITS Senior Management Team Retreat · October 20, 2026"
  },
  {
    "id": 3001,
    "slug": "smt-work-day",
    "title": "A working day with recurring jobs",
    "subtitle": "The output arrives at a useful point in the day",
    "rows": [
      {
        "label": "6:25 AM",
        "text": "Scripted calendar and email snapshot on weekdays"
      },
      {
        "label": "6:35 AM",
        "text": "Daily AI Digest research and publication job"
      },
      {
        "label": "7:00 AM",
        "text": "Harness meeting brief and campus opportunity scan"
      },
      {
        "label": "8:10 AM / 3:10 PM",
        "text": "Work email reply drafts on weekdays"
      },
      {
        "label": "6:15 PM",
        "text": "Meeting debrief and action review on weekdays"
      },
      {
        "label": "7:15 PM",
        "text": "Agent session recaps feed future context"
      }
    ],
    "contextHref": "/smt-job-guide.html#morning-snapshot",
    "speakerNotes": "60 seconds. There are separate briefing paths: the always-on calendar/email brief at 6:25 and the Harness briefing at 7. These are start schedules, not completion promises. Source: live job registry verified October 20, 2026. Configured schedules use Pacific time. Scheduler OK does not independently prove downstream output.\n\nJOB CONTEXT\nMorning calendar and email snapshot (6:25 AM, weekdays)\nWhy: Give me a quick view of the day before I open several applications.\nReads: A fresh Microsoft 365 calendar and email snapshot, plus selected follow-up tracking.\nHow: A script ranks meetings and email highlights, assembles a dated briefing, and formats a short version for delivery. This particular job uses scripted rules rather than an open-ended agent run.\nProduces: A dated calendar/email briefing and a concise delivered summary.\nMy role: I assess what actually deserves attention. A meeting ranking or suggested talking point is a preparation aid.\nExample: I can see the day’s key meetings and recent correspondence together instead of reconstructing them separately.\n\nDaily AI Digest (6:35 AM, daily)\nWhy: Keep up with relevant AI developments and turn the research into a useful public edition.\nReads: A curated RSS feed, supplementary web research, relevant interests, and a list of recently published article URLs.\nHow: The job selects one to seven qualifying stories, checks source links and dates, excludes recent repeats, writes the edition, and follows the website publication process. It is instructed to publish fewer items rather than fill the edition with weak or invented material.\nProduces: A dated AI Digest edition on the personal website, with source links and commentary.\nMy role: I can inspect the published edition and its links. Recurring publication has a defined scope; that permission does not extend to unrelated public statements.\nExample: The public October 19 edition is the concrete output shown in the deck. It can be read without access to private systems.\n\nHarness daily meeting brief (7:00 AM, daily)\nWhy: Help me walk into a meeting with the relevant history already assembled.\nReads: Live calendar entries, prior meeting notes, relevant work context, and recorded follow-through. The collector can also research relevant background.\nHow: The collector prepares one card per meeting: context, my follow-through, proposed agenda, and desired outcome. The delivery process checks freshness and attempts the Harness chat and email separately.\nProduces: A dated chat in the daily-briefing project and the same briefing in work email. Receipts help prevent duplicate deliveries during retries.\nMy role: I check the cited evidence and decide what belongs on the actual agenda. The brief does not change calendar events or perform the actions it finds.\nExample: Before a recurring project meeting, I can review what we last discussed and which of my follow-ups remain open.\n\nCampus AI opportunity scan (7:00 AM, daily)\nWhy: Turn broad higher-education research into a specific idea worth evaluating.\nReads: Recent higher-education use cases, known work priorities, and an inventory of potential campus data sources.\nHow: The job performs up to three searches and scores candidates on recency, impact, relevance, data feasibility, and urgency. It selects the strongest candidate above its threshold, identifies required data and access considerations, and adds a nonduplicate idea to the opportunity pipeline.\nProduces: A dated opportunity note and a concise proposed use case, or “No strong signal today.”\nMy role: I decide whether the idea deserves investigation, a sponsor, and an owner. The score does not establish a business case or grant data access.\nExample: The useful output describes what a person would submit, what a proposed tool would do, and what the person would receive back.\n\nWork email reply drafts (8:10 AM and 3:10 PM, weekdays)\nWhy: Reduce the effort of starting a reply to important messages I have not answered.\nReads: Recent work inbox messages, their conversation history, Sent Items, existing drafts, and relevant professional context.\nHow: The scheduled scan looks back 14 days and scans up to 50 inbox messages. It skips noise, acknowledgments, threads already answered, and threads with an existing draft. It selects high-scoring candidates and creates at most three reply drafts per run, then checks wording quality.\nProduces: Reviewable reply drafts in Exchange, plus a report of created drafts and skipped candidates.\nMy role: I check the facts, proposed commitments, wording, and recipients before sending. This job never sends email.\nExample: A request that deserves a response arrives with a short draft grounded in the thread; an unknown answer stays something I need to confirm.\n\nMeeting debrief and action review (6:15 PM, weekdays)\nWhy: Keep useful meeting follow-through from disappearing into notes.\nReads: Available meeting notes/transcripts and the existing confirmed action list. The action review looks back over three days.\nHow: One step writes a dated debrief and structured extracts. A second separates confirmed actions from explicit requests addressed to me that still need review. It excludes casual statements that do not establish a confirmed task.\nProduces: A meeting debrief, structured extracts, and a concise action-review report.\nMy role: I confirm ownership and intended commitments. The job is instructed not to create task-board items from transcript heuristics.\nExample: “Could Brett review this?” can become a review candidate; it should not silently turn into an accepted assignment.\n\nWork session recap ingestion (7:15 PM, daily)\nWhy: Carry useful decisions and corrections from one agent-assisted work session into the next.\nReads: Pending recaps of coding and work sessions, including completed artifacts, explicit corrections, and open follow-ups.\nHow: The job selects durable professional facts, adds dated decisions, and updates relevant reference pages. When facts conflict, it prefers the newer dated evidence and records the discrepancy. It marks recaps as processed to avoid ingesting the same recap repeatedly.\nProduces: Updated professional reference material and a short ingestion summary.\nMy role: I correct inaccurate or outdated context. The instructions exclude credentials and sensitive personal information.\nExample: A naming correction or a decision about an artifact can remain available when I return to that work next week.",
    "durationSeconds": 60,
    "type": "content",
    "content": [],
    "layout": "smt-work",
    "audiences": [
      "smt-work"
    ],
    "managerSection": "SMT daily work",
    "dark": true
  },
  {
    "id": 3002,
    "slug": "smt-work-environments",
    "title": "Interactive work and scheduled work",
    "subtitle": "Different ways to start the work",
    "rows": [
      {
        "label": "TritonAI Harness",
        "text": "I describe a task, work with connected tools, and review the result"
      },
      {
        "label": "Always-on jobs",
        "text": "A schedule or a new signal starts a bounded workflow"
      },
      {
        "label": "Common requirement",
        "text": "Define the approved sources, useful output, and review rule"
      }
    ],
    "contextHref": "/smt-job-guide.html#harness-brief",
    "speakerNotes": "60 seconds. Hermes runs the always-on jobs; the Harness is the interactive campus workspace. The 7 AM briefing also creates a Harness chat through its automation interface. Do not imply all jobs run inside the Harness. Access and authorization belong to each workflow separately. Sources: live job registry and existing retreat deck.\n\nJOB CONTEXT\nHarness daily meeting brief (7:00 AM, daily)\nWhy: Help me walk into a meeting with the relevant history already assembled.\nReads: Live calendar entries, prior meeting notes, relevant work context, and recorded follow-through. The collector can also research relevant background.\nHow: The collector prepares one card per meeting: context, my follow-through, proposed agenda, and desired outcome. The delivery process checks freshness and attempts the Harness chat and email separately.\nProduces: A dated chat in the daily-briefing project and the same briefing in work email. Receipts help prevent duplicate deliveries during retries.\nMy role: I check the cited evidence and decide what belongs on the actual agenda. The brief does not change calendar events or perform the actions it finds.\nExample: Before a recurring project meeting, I can review what we last discussed and which of my follow-ups remain open.\n\nMorning calendar and email snapshot (6:25 AM, weekdays)\nWhy: Give me a quick view of the day before I open several applications.\nReads: A fresh Microsoft 365 calendar and email snapshot, plus selected follow-up tracking.\nHow: A script ranks meetings and email highlights, assembles a dated briefing, and formats a short version for delivery. This particular job uses scripted rules rather than an open-ended agent run.\nProduces: A dated calendar/email briefing and a concise delivered summary.\nMy role: I assess what actually deserves attention. A meeting ranking or suggested talking point is a preparation aid.\nExample: I can see the day’s key meetings and recent correspondence together instead of reconstructing them separately.\n\nWork email reply drafts (8:10 AM and 3:10 PM, weekdays)\nWhy: Reduce the effort of starting a reply to important messages I have not answered.\nReads: Recent work inbox messages, their conversation history, Sent Items, existing drafts, and relevant professional context.\nHow: The scheduled scan looks back 14 days and scans up to 50 inbox messages. It skips noise, acknowledgments, threads already answered, and threads with an existing draft. It selects high-scoring candidates and creates at most three reply drafts per run, then checks wording quality.\nProduces: Reviewable reply drafts in Exchange, plus a report of created drafts and skipped candidates.\nMy role: I check the facts, proposed commitments, wording, and recipients before sending. This job never sends email.\nExample: A request that deserves a response arrives with a short draft grounded in the thread; an unknown answer stays something I need to confirm.",
    "durationSeconds": 60,
    "type": "content",
    "content": [],
    "layout": "smt-work",
    "audiences": [
      "smt-work"
    ],
    "managerSection": "SMT daily work",
    "dark": true
  },
  {
    "id": 3003,
    "slug": "smt-work-briefing",
    "title": "Meeting preparation, delivered at 7 AM",
    "subtitle": "A brief I can use before the first meeting",
    "rows": [
      {
        "label": "Inputs",
        "text": "Today’s calendar, prior meeting notes, and open follow-through"
      },
      {
        "label": "Output",
        "text": "Meeting purpose, relevant history, and what needs my attention"
      },
      {
        "label": "Delivery",
        "text": "A daily Harness chat and a copy in work email"
      },
      {
        "label": "My part",
        "text": "Check the sources and decide what belongs on the agenda"
      }
    ],
    "contextHref": "/smt-job-guide.html#harness-brief",
    "speakerNotes": "75 seconds. Before: reconstruct the last conversation before the meeting. After: review an assembled brief. Distinguish recorded follow-through from a proposed agenda. Today’s receipts verify Harness delivery at 7:04 AM Pacific and email sent at 7:08 AM. Do not show private attendees or meeting content. Source: October 20 local delivery receipts.\n\nJOB CONTEXT\nHarness daily meeting brief (7:00 AM, daily)\nWhy: Help me walk into a meeting with the relevant history already assembled.\nReads: Live calendar entries, prior meeting notes, relevant work context, and recorded follow-through. The collector can also research relevant background.\nHow: The collector prepares one card per meeting: context, my follow-through, proposed agenda, and desired outcome. The delivery process checks freshness and attempts the Harness chat and email separately.\nProduces: A dated chat in the daily-briefing project and the same briefing in work email. Receipts help prevent duplicate deliveries during retries.\nMy role: I check the cited evidence and decide what belongs on the actual agenda. The brief does not change calendar events or perform the actions it finds.\nExample: Before a recurring project meeting, I can review what we last discussed and which of my follow-ups remain open.\n\nMorning calendar and email snapshot (6:25 AM, weekdays)\nWhy: Give me a quick view of the day before I open several applications.\nReads: A fresh Microsoft 365 calendar and email snapshot, plus selected follow-up tracking.\nHow: A script ranks meetings and email highlights, assembles a dated briefing, and formats a short version for delivery. This particular job uses scripted rules rather than an open-ended agent run.\nProduces: A dated calendar/email briefing and a concise delivered summary.\nMy role: I assess what actually deserves attention. A meeting ranking or suggested talking point is a preparation aid.\nExample: I can see the day’s key meetings and recent correspondence together instead of reconstructing them separately.",
    "durationSeconds": 90,
    "kind": null,
    "takeaway": "Today’s app and email deliveries both verified",
    "type": "content",
    "content": [],
    "layout": "smt-work",
    "audiences": [
      "smt-work"
    ],
    "managerSection": "SMT daily work",
    "dark": true
  },
  {
    "id": 3004,
    "slug": "smt-work-inbox",
    "title": "Inbox triage and reply preparation",
    "subtitle": "Sorting, drafting, and sending have separate permissions",
    "rows": [
      {
        "label": "Every four hours",
        "text": "Inbox sorting: Priority 1 · Today; Priority 2 · This week"
      },
      {
        "label": "On demand",
        "text": "Manual sorting when I need it"
      },
      {
        "label": "Twice each weekday",
        "text": "A separate job prepares work reply drafts"
      },
      {
        "label": "My part",
        "text": "Review the priority judgment and decide on the reply"
      }
    ],
    "contextHref": "/smt-job-guide.html#inbox-sorter",
    "speakerNotes": "75 seconds. The sorter launchd interval is 14,400 seconds. It uses campus TritonAI processing. Work reply preparation is a separate script at 8:10 AM and 3:10 PM weekdays; latest run reported OK today. Priority is a judgment, not certainty. Sources: current launchd configuration, inbox-classifier source, and live registry.\n\nJOB CONTEXT\nInbox priority sorting (Every four hours; manual sorting remains available)\nWhy: Make the messages that need my attention easier to find.\nReads: Work email content and metadata, together with configured priority rules.\nHow: Campus TritonAI classification and local rules estimate whether the message asks something of me and how urgently I need to respond. The system applies Outlook priority categories.\nProduces: Messages labeled Priority 1 · Today or Priority 2 · This week, with decision reasons available in the tool.\nMy role: I can correct the ranking. A priority score is a judgment under uncertainty, not a guarantee that a message is urgent.\nExample: A direct request with a near deadline should be easier to spot than an informational announcement.\n\nWork email reply drafts (8:10 AM and 3:10 PM, weekdays)\nWhy: Reduce the effort of starting a reply to important messages I have not answered.\nReads: Recent work inbox messages, their conversation history, Sent Items, existing drafts, and relevant professional context.\nHow: The scheduled scan looks back 14 days and scans up to 50 inbox messages. It skips noise, acknowledgments, threads already answered, and threads with an existing draft. It selects high-scoring candidates and creates at most three reply drafts per run, then checks wording quality.\nProduces: Reviewable reply drafts in Exchange, plus a report of created drafts and skipped candidates.\nMy role: I check the facts, proposed commitments, wording, and recipients before sending. This job never sends email.\nExample: A request that deserves a response arrives with a short draft grounded in the thread; an unknown answer stays something I need to confirm.",
    "durationSeconds": 75,
    "type": "content",
    "content": [],
    "layout": "smt-work",
    "audiences": [
      "smt-work"
    ],
    "managerSection": "SMT daily work",
    "dark": true
  },
  {
    "id": 3005,
    "slug": "smt-work-meetings",
    "title": "Meeting notes become follow-through",
    "subtitle": "The next meeting starts with the previous discussion available",
    "rows": [
      {
        "label": "6:15 PM weekdays",
        "text": "A scheduled job produces a debrief and action review"
      },
      {
        "label": "Action review",
        "text": "Confirmed actions stay distinct from candidates that need review"
      },
      {
        "label": "My part",
        "text": "Resolve ambiguity about ownership and commitments"
      },
      {
        "label": "Later use",
        "text": "Bring relevant history into the next briefing"
      }
    ],
    "contextHref": "/smt-job-guide.html#meeting-debrief",
    "speakerNotes": "75 seconds. Current instructions prohibit creating tasks from transcript heuristics. Direct asks become needs-review candidates; casual self-commitments are excluded unless already confirmed. Latest run on October 19 reported OK. Do not show private transcripts, sentiment, participation, or colleague-level judgments. Source: live job registry verified October 20, 2026. Configured schedules use Pacific time. Scheduler OK does not independently prove downstream output.\n\nJOB CONTEXT\nMeeting debrief and action review (6:15 PM, weekdays)\nWhy: Keep useful meeting follow-through from disappearing into notes.\nReads: Available meeting notes/transcripts and the existing confirmed action list. The action review looks back over three days.\nHow: One step writes a dated debrief and structured extracts. A second separates confirmed actions from explicit requests addressed to me that still need review. It excludes casual statements that do not establish a confirmed task.\nProduces: A meeting debrief, structured extracts, and a concise action-review report.\nMy role: I confirm ownership and intended commitments. The job is instructed not to create task-board items from transcript heuristics.\nExample: “Could Brett review this?” can become a review candidate; it should not silently turn into an accepted assignment.",
    "durationSeconds": 75,
    "kind": null,
    "takeaway": "An inferred task is a candidate for review",
    "type": "content",
    "content": [],
    "layout": "smt-work",
    "audiences": [
      "smt-work"
    ],
    "managerSection": "SMT daily work",
    "dark": true
  },
  {
    "id": 3006,
    "slug": "smt-work-continuity",
    "title": "Overnight work improves tomorrow’s context",
    "subtitle": "A recap can outlast the conversation that produced it",
    "rows": [
      {
        "label": "7:15 PM",
        "text": "Session recaps capture work completed and decisions made"
      },
      {
        "label": "Evening",
        "text": "Relevant context is consolidated for later retrieval"
      },
      {
        "label": "Team proposals",
        "text": "A weekday job prepares candidate updates for a shared knowledge space"
      },
      {
        "label": "My part",
        "text": "Review what becomes a shared statement or a lasting decision"
      }
    ],
    "contextHref": "/smt-job-guide.html#session-recaps",
    "speakerNotes": "75 seconds. Explain a familiar problem: the reasoning behind a decision stays in one conversation and disappears from the next. Session ingestion reported OK October 19 at 7:21 PM; context promotion at 7:36 PM. Team proposal generation is configured for 8 PM weekdays, and proposal monitoring for 9 AM weekdays. These jobs prepare or surface candidate updates; do not claim they automatically approve shared decisions. Source: live registry reviewed October 20, plus the public architecture description at https://brettcpollak.com/ai-agent-architecture. No private context or individual notes on screen.\n\nJOB CONTEXT\nWork session recap ingestion (7:15 PM, daily)\nWhy: Carry useful decisions and corrections from one agent-assisted work session into the next.\nReads: Pending recaps of coding and work sessions, including completed artifacts, explicit corrections, and open follow-ups.\nHow: The job selects durable professional facts, adds dated decisions, and updates relevant reference pages. When facts conflict, it prefers the newer dated evidence and records the discrepancy. It marks recaps as processed to avoid ingesting the same recap repeatedly.\nProduces: Updated professional reference material and a short ingestion summary.\nMy role: I correct inaccurate or outdated context. The instructions exclude credentials and sensitive personal information.\nExample: A naming correction or a decision about an artifact can remain available when I return to that work next week.\n\nNightly context consolidation (7:35 PM, weekdays)\nWhy: Connect the day’s separate reports so useful context is available later.\nReads: Available briefings, meeting debriefs, evening summaries, opportunity research, and work artifacts from the day.\nHow: The job extracts decisions, commitments, and open follow-ups, then appends dated context and structured records. It is instructed to keep working when some inputs are missing and to preserve existing content.\nProduces: A consolidated daily record and updated professional reference material.\nMy role: I correct the record where necessary. A consolidated statement should remain traceable to the source artifacts; aggregation does not make an inference certain.\nExample: A project decision discussed in a meeting and clarified during a later work session can be retrieved together.\n\nTeam knowledge proposals (8:00 PM, weekdays)\nWhy: Offer useful updates to shared team knowledge without directly rewriting the team’s established pages.\nReads: Selected opportunities, decisions, and commitments extracted from daily work outputs.\nHow: A script prepares up to five proposals per night, including source references and action items, and can commit and push them to the team’s proposal area.\nProduces: Candidate updates in the shared proposal area, separate from established team pages.\nMy role: A person reviews a proposal before copying approved content into the relevant shared page. The proposal itself is visible to the team, so its content still needs an appropriate sharing boundary.\nExample: A proposed update to a project decision can wait for the page owner’s review instead of automatically becoming the team’s stated position.\n\nTeam proposal reminder (9:00 AM, weekdays)\nWhy: Bring pending knowledge proposals back to someone’s attention.\nReads: Proposal files currently waiting in the team’s proposal area.\nHow: A script lists up to 12 proposals and their age, then reminds the reviewer to copy approved material to the target page.\nProduces: A short reminder listing pending proposals. If none exist, the script has nothing to report.\nMy role: The reviewer accepts, corrects, or rejects each proposal. This job does not approve or merge a proposal.\nExample: A useful proposal prepared overnight appears in the morning review queue instead of being forgotten.",
    "durationSeconds": 75,
    "kind": null,
    "takeaway": "Useful continuity requires a way to correct the record",
    "type": "content",
    "content": [],
    "layout": "smt-work",
    "audiences": [
      "smt-work"
    ],
    "managerSection": "SMT daily work",
    "dark": true
  },
  {
    "id": 3007,
    "slug": "smt-work-digest",
    "title": "The AI Digest",
    "subtitle": "A recurring publication people can read",
    "rows": [
      {
        "label": "Daily · 6:35 AM",
        "text": "Research recent AI news against my interests"
      },
      {
        "label": "Editorial rules",
        "text": "Require real source links, recent dates, and no repeat stories"
      },
      {
        "label": "Output",
        "text": "A dated edition on my personal website"
      }
    ],
    "contextHref": "/smt-job-guide.html#ai-digest",
    "speakerNotes": "75 seconds. Show the public output. The prompt rejects fabricated URLs and stories without verifiable recent dates, and checks a recent-publication list for duplicates. Screenshot: October 19 public edition. October 20 run reports OK, but that alone is not proof of an October 20 publication. Sources: https://brettcpollak.com/ai-digest/2026-10-19 and current briefing-ai-news job definition.\n\nJOB CONTEXT\nDaily AI Digest (6:35 AM, daily)\nWhy: Keep up with relevant AI developments and turn the research into a useful public edition.\nReads: A curated RSS feed, supplementary web research, relevant interests, and a list of recently published article URLs.\nHow: The job selects one to seven qualifying stories, checks source links and dates, excludes recent repeats, writes the edition, and follows the website publication process. It is instructed to publish fewer items rather than fill the edition with weak or invented material.\nProduces: A dated AI Digest edition on the personal website, with source links and commentary.\nMy role: I can inspect the published edition and its links. Recurring publication has a defined scope; that permission does not extend to unrelated public statements.\nExample: The public October 19 edition is the concrete output shown in the deck. It can be read without access to private systems. Walkthrough: spend up to one minute opening the public edition, following one source link, and showing the dated archive. Use the embedded screenshot if connectivity is poor. No private systems are needed.",
    "durationSeconds": 120,
    "kind": "evidence",
    "type": "content",
    "content": [],
    "layout": "smt-work",
    "audiences": [
      "smt-work"
    ],
    "managerSection": "SMT daily work",
    "dark": true,
    "image": "/media/smt-work/digest.jpg",
    "link": "https://brettcpollak.com/ai-digest/2026-10-19"
  },
  {
    "id": 3008,
    "slug": "smt-work-weekly",
    "title": "UC San Diego AI Weekly",
    "subtitle": "A Monday update on tools, training, and campus AI",
    "rows": [
      {
        "label": "Monday · 5 AM",
        "text": "A job prepares the weekly newsletter"
      },
      {
        "label": "Publishing",
        "text": "Update site data, check the build, and verify deployment"
      },
      {
        "label": "Output",
        "text": "A dated public edition and homepage update"
      }
    ],
    "contextHref": "/smt-job-guide.html#ai-weekly",
    "speakerNotes": "75 seconds. This differs from the daily digest. Sections cover supported AI tools, workshops and training, and TritonAI news. The job includes build/deployment verification; campus-site sync runs separately. Recurring publication has existing scoped authorization. This presentation does not authorize a new publication. Sources: https://brettcpollak.com/ucsd-ai-news/2026-10-19 and weekly-ucsd-ai-newsletter job definition, latest run OK October 19.\n\nJOB CONTEXT\nUC San Diego AI Weekly (5:00 AM, Mondays)\nWhy: Provide one recurring update on supported AI tools, campus training, and TritonAI news.\nReads: Current tool updates, upcoming training information, and campus AI news gathered for that week.\nHow: The job prepares the established newsletter sections, updates website data, runs the site checks, pushes the edition, and checks deployment and the homepage. The campus website synchronization runs separately.\nProduces: A dated newsletter edition and an updated homepage module.\nMy role: I can inspect the published copy and links. Information about availability or upcoming events still needs a current authoritative source.\nExample: A reader can see what changed in supported tools and which workshops are coming up in a single Monday update.",
    "durationSeconds": 90,
    "kind": "evidence",
    "type": "content",
    "content": [],
    "layout": "smt-work",
    "audiences": [
      "smt-work"
    ],
    "managerSection": "SMT daily work",
    "dark": true,
    "image": "/media/smt-work/weekly.jpg",
    "link": "https://brettcpollak.com/ucsd-ai-news/2026-10-19"
  },
  {
    "id": 3009,
    "slug": "smt-work-watchers",
    "title": "Research and maintenance jobs",
    "subtitle": "A watcher can surface a change for a person to assess",
    "rows": [
      {
        "label": "Daily",
        "text": "Campus AI opportunity scan scores relevance and feasibility"
      },
      {
        "label": "Every four hours",
        "text": "Vendor-terms watcher flags new documents for research"
      },
      {
        "label": "Every 72 hours",
        "text": "TritonAI roadmap review checks evidence within its authorized scope"
      },
      {
        "label": "Sunday",
        "text": "Decision brief separates my decisions from status updates"
      }
    ],
    "contextHref": "/smt-job-guide.html#opportunity-scan",
    "speakerNotes": "90 seconds. Opportunity scan can say no strong signal. Vendor watcher stages a document and alerts; it does not make procurement decisions. Roadmap has explicit standing permission for bounded evidence-backed updates. Decision brief includes only decisions Brett owns and can remain silent. Latest runs reported OK. Do not disclose vendors, contract terms, or internal decisions. Source: live job registry verified October 20, 2026. Configured schedules use Pacific time. Scheduler OK does not independently prove downstream output.\n\nJOB CONTEXT\nCampus AI opportunity scan (7:00 AM, daily)\nWhy: Turn broad higher-education research into a specific idea worth evaluating.\nReads: Recent higher-education use cases, known work priorities, and an inventory of potential campus data sources.\nHow: The job performs up to three searches and scores candidates on recency, impact, relevance, data feasibility, and urgency. It selects the strongest candidate above its threshold, identifies required data and access considerations, and adds a nonduplicate idea to the opportunity pipeline.\nProduces: A dated opportunity note and a concise proposed use case, or “No strong signal today.”\nMy role: I decide whether the idea deserves investigation, a sponsor, and an owner. The score does not establish a business case or grant data access.\nExample: The useful output describes what a person would submit, what a proposed tool would do, and what the person would receive back.\n\nVendor document watcher (Every four hours)\nWhy: Notice when an important new commercial document arrives without repeatedly checking the inbox myself.\nReads: A bounded scan of recent work email for defined agreement and commercial-document triggers.\nHow: The watcher checks for a new matching document and stages its subject, sender, date, and attachment names for follow-on research. If it finds no trigger, it stays quiet.\nProduces: A short alert identifying a document ready for research.\nMy role: A person decides whether to begin analysis. The watcher does not assess the terms itself, accept an agreement, or make a purchasing decision.\nExample: A newly received order form can prompt a research review without the watcher attempting to negotiate or approve it.\n\nTritonAI roadmap review (Every 72 hours)\nWhy: Keep the public roadmap consistent with evidence about what has actually shipped or changed.\nReads: Current roadmap data, recent decisions and project records, primary meeting evidence where needed, and public service pages.\nHow: The job compares the evidence with the roadmap, makes supported changes within its standing authorization, runs repository checks, and verifies the actual public result. Unsupported new commitments stay questions for review.\nProduces: Supported roadmap corrections and a private review record; no cosmetic freshness update when there is no substantive change.\nMy role: I resolve uncertain commitments and scope questions. Standing authorization covers this roadmap maintenance, not unrelated site or policy changes.\nExample: A supported delivery can move from a tentative description to an accurate current status; an announced date alone does not prove delivery.\n\nWeekly decision brief (6:00 AM, Sundays)\nWhy: Spend my attention on calls that require my judgment rather than another list of status updates.\nReads: The week’s briefings, meeting debriefs, and evening summaries.\nHow: The job keeps decisions I own, explains the stakes and consequences of delay, lists deadlines and missing facts, and ranks up to seven items. It is instructed not to invent deadlines or decisions.\nProduces: A concise decision brief. If fewer than three genuine decisions qualify, the job can remain silent.\nMy role: I make the decision, seek missing evidence, or explicitly defer it. The job cannot approve a course of action for me.\nExample: A question with an approaching deadline and unresolved evidence appears as a decision to prepare for, rather than a generic follow-up task.",
    "durationSeconds": 60,
    "type": "content",
    "content": [],
    "layout": "smt-work",
    "audiences": [
      "smt-work"
    ],
    "managerSection": "SMT daily work",
    "dark": true
  },
  {
    "id": 3010,
    "slug": "smt-work-opportunity",
    "title": "The campus opportunity scan",
    "subtitle": "A specific candidate to assess, rather than another list of headlines",
    "rows": [
      {
        "label": "Research",
        "text": "Look for recent higher-education use cases and workflow problems"
      },
      {
        "label": "Score",
        "text": "Consider impact, relevance, available data, and urgency"
      },
      {
        "label": "Select",
        "text": "Choose the strongest candidate, or report no strong signal"
      },
      {
        "label": "My part",
        "text": "Decide whether the idea deserves an owner and further investigation"
      }
    ],
    "contextHref": "/smt-job-guide.html#opportunity-scan",
    "speakerNotes": "90 seconds. Describe the actual job instructions: at most three searches, a weighted rubric, and the single strongest idea. The instructions require a score above 60 out of 100; otherwise it says no strong signal. Required data sources and access tiers accompany an idea. A score is a prioritization aid, not proof of feasibility or value. Do not show the private pipeline or imply any idea is an approved project. Ask the room what recurring scan they now do manually. Source: current opportunity-scan job definition reviewed October 20.\n\nJOB CONTEXT\nCampus AI opportunity scan (7:00 AM, daily)\nWhy: Turn broad higher-education research into a specific idea worth evaluating.\nReads: Recent higher-education use cases, known work priorities, and an inventory of potential campus data sources.\nHow: The job performs up to three searches and scores candidates on recency, impact, relevance, data feasibility, and urgency. It selects the strongest candidate above its threshold, identifies required data and access considerations, and adds a nonduplicate idea to the opportunity pipeline.\nProduces: A dated opportunity note and a concise proposed use case, or “No strong signal today.”\nMy role: I decide whether the idea deserves investigation, a sponsor, and an owner. The score does not establish a business case or grant data access.\nExample: The useful output describes what a person would submit, what a proposed tool would do, and what the person would receive back.",
    "durationSeconds": 90,
    "type": "content",
    "content": [],
    "layout": "smt-work",
    "audiences": [
      "smt-work"
    ],
    "managerSection": "SMT daily work",
    "dark": true
  },
  {
    "id": 3011,
    "slug": "smt-work-decision",
    "title": "The weekly decision brief",
    "subtitle": "A Sunday job focuses on calls that require my judgment",
    "rows": [
      {
        "label": "Gather",
        "text": "Read the week’s briefings, meeting debriefs, and evening summaries"
      },
      {
        "label": "Filter",
        "text": "Keep decisions I own; leave out routine status updates"
      },
      {
        "label": "Frame",
        "text": "State the stakes, deadline, known facts, and missing information"
      },
      {
        "label": "My part",
        "text": "Make the decision or identify what evidence is still needed"
      }
    ],
    "contextHref": "/smt-job-guide.html#decision-brief",
    "speakerNotes": "90 seconds. This job runs Sunday at 6 AM Pacific. Its instructions cap the brief at seven decisions and rank them by deadline and stakes. Missing deadlines stay explicitly unknown. If fewer than three genuine decision items qualify, it can remain silent. Tell the room why this differs from a task list: it should spend attention where judgment is required. Do not disclose current decisions or negotiations. Source: decision-brief-weekly job definition and latest OK run on October 18, verified October 20.\n\nJOB CONTEXT\nWeekly decision brief (6:00 AM, Sundays)\nWhy: Spend my attention on calls that require my judgment rather than another list of status updates.\nReads: The week’s briefings, meeting debriefs, and evening summaries.\nHow: The job keeps decisions I own, explains the stakes and consequences of delay, lists deadlines and missing facts, and ranks up to seven items. It is instructed not to invent deadlines or decisions.\nProduces: A concise decision brief. If fewer than three genuine decisions qualify, the job can remain silent.\nMy role: I make the decision, seek missing evidence, or explicitly defer it. The job cannot approve a course of action for me.\nExample: A question with an approaching deadline and unresolved evidence appears as a decision to prepare for, rather than a generic follow-up task.",
    "durationSeconds": 90,
    "kind": null,
    "takeaway": "The job prepares the decision; I remain accountable for it",
    "type": "content",
    "content": [],
    "layout": "smt-work",
    "audiences": [
      "smt-work"
    ],
    "managerSection": "SMT daily work",
    "dark": true
  },
  {
    "id": 3012,
    "slug": "smt-work-builds",
    "title": "The Harness also helps me build the tools",
    "subtitle": "Tools I use and continue to develop",
    "rows": [
      {
        "label": "Training course",
        "text": "Narrated Harness lessons, knowledge checks, and a practice kit"
      },
      {
        "label": "Website work",
        "text": "Content updates, release preparation, and checks of the public result"
      },
      {
        "label": "Leadership questions",
        "text": "A campus-data assistant prototype for exploring questions"
      },
      {
        "label": "Reusable instructions",
        "text": "Skills capture the steps and checks for work I do again"
      }
    ],
    "contextHref": "/smt-job-guide.html#roadmap-review",
    "speakerNotes": "75 seconds. Reuses examples from smt-built-by-me in repository commit abece21. Training is described there as live; leadership assistant is a pilot/prototype, not a general campus service. Do not open person-level data. Existing inbox and mobile-briefing recordings can be optional demos; the talk stands without them. Source: existing SMT retreat deck. Do not claim measured impact from those examples.\n\nJOB CONTEXT\nTritonAI roadmap review (Every 72 hours)\nWhy: Keep the public roadmap consistent with evidence about what has actually shipped or changed.\nReads: Current roadmap data, recent decisions and project records, primary meeting evidence where needed, and public service pages.\nHow: The job compares the evidence with the roadmap, makes supported changes within its standing authorization, runs repository checks, and verifies the actual public result. Unsupported new commitments stay questions for review.\nProduces: Supported roadmap corrections and a private review record; no cosmetic freshness update when there is no substantive change.\nMy role: I resolve uncertain commitments and scope questions. Standing authorization covers this roadmap maintenance, not unrelated site or policy changes.\nExample: A supported delivery can move from a tentative description to an accurate current status; an announced date alone does not prove delivery.\n\nHarness daily meeting brief (7:00 AM, daily)\nWhy: Help me walk into a meeting with the relevant history already assembled.\nReads: Live calendar entries, prior meeting notes, relevant work context, and recorded follow-through. The collector can also research relevant background.\nHow: The collector prepares one card per meeting: context, my follow-through, proposed agenda, and desired outcome. The delivery process checks freshness and attempts the Harness chat and email separately.\nProduces: A dated chat in the daily-briefing project and the same briefing in work email. Receipts help prevent duplicate deliveries during retries.\nMy role: I check the cited evidence and decide what belongs on the actual agenda. The brief does not change calendar events or perform the actions it finds.\nExample: Before a recurring project meeting, I can review what we last discussed and which of my follow-ups remain open.",
    "durationSeconds": 75,
    "type": "content",
    "content": [],
    "layout": "smt-work",
    "audiences": [
      "smt-work"
    ],
    "managerSection": "SMT daily work",
    "dark": true
  },
  {
    "id": 3013,
    "slug": "smt-work-fleet",
    "title": "What is running behind these examples",
    "subtitle": "Registry verified October 20, 2026",
    "rows": [],
    "contextHref": "/smt-job-guide.html#morning-snapshot",
    "speakerNotes": "45 seconds. There are 99 registered jobs, 95 enabled and four paused. This is the full personal fleet and includes personal jobs excluded from the talk. Of 60 agent runs, 55 select GLM 5.3, three GLM 5.3 Flash, two Gemma 4 31B, through TritonAI. The 35 are configured no_agent scripts; that flag does not prove a script never calls a model internally. Enabled does not mean healthy. Do not reuse older local graph/page counts. Source: live job registry verified October 20, 2026. Configured schedules use Pacific time. Scheduler OK does not independently prove downstream output.\n\nJOB CONTEXT\nMorning calendar and email snapshot (6:25 AM, weekdays)\nWhy: Give me a quick view of the day before I open several applications.\nReads: A fresh Microsoft 365 calendar and email snapshot, plus selected follow-up tracking.\nHow: A script ranks meetings and email highlights, assembles a dated briefing, and formats a short version for delivery. This particular job uses scripted rules rather than an open-ended agent run.\nProduces: A dated calendar/email briefing and a concise delivered summary.\nMy role: I assess what actually deserves attention. A meeting ranking or suggested talking point is a preparation aid.\nExample: I can see the day’s key meetings and recent correspondence together instead of reconstructing them separately.\n\nWork email reply drafts (8:10 AM and 3:10 PM, weekdays)\nWhy: Reduce the effort of starting a reply to important messages I have not answered.\nReads: Recent work inbox messages, their conversation history, Sent Items, existing drafts, and relevant professional context.\nHow: The scheduled scan looks back 14 days and scans up to 50 inbox messages. It skips noise, acknowledgments, threads already answered, and threads with an existing draft. It selects high-scoring candidates and creates at most three reply drafts per run, then checks wording quality.\nProduces: Reviewable reply drafts in Exchange, plus a report of created drafts and skipped candidates.\nMy role: I check the facts, proposed commitments, wording, and recipients before sending. This job never sends email.\nExample: A request that deserves a response arrives with a short draft grounded in the thread; an unknown answer stays something I need to confirm.",
    "durationSeconds": 45,
    "kind": "numbers",
    "takeaway": "Full personal fleet; this talk shows selected work uses",
    "type": "content",
    "content": [],
    "layout": "smt-work",
    "audiences": [
      "smt-work"
    ],
    "managerSection": "SMT daily work",
    "dark": true,
    "metrics": [
      [
        "95",
        "enabled scheduled jobs"
      ],
      [
        "60",
        "configured agent runs"
      ],
      [
        "35",
        "configured script jobs"
      ]
    ]
  },
  {
    "id": 3014,
    "slug": "smt-work-operations",
    "title": "Recurring jobs still need operational care",
    "subtitle": "The work includes maintenance and review",
    "rows": [
      {
        "label": "Permissions",
        "text": "Drafting, watching, and authorized publishing have different scopes"
      },
      {
        "label": "Failure handling",
        "text": "Some enabled jobs reported errors in today’s registry"
      },
      {
        "label": "Verification",
        "text": "Check the delivered artifact or live page beyond scheduler status"
      },
      {
        "label": "Data access",
        "text": "Use only the approved sources each workflow needs"
      }
    ],
    "contextHref": "/smt-job-guide.html#roadmap-review",
    "speakerNotes": "75 seconds. Be candid that this is useful but not maintenance-free. The registry includes errors today; no claim that 95 jobs are all healthy. This presentation work does not repair those jobs. Independently checkable outputs are stronger evidence. Expansion requires approved access, ownership, support, and review rules. Source: live job registry verified October 20, 2026. Configured schedules use Pacific time. Scheduler OK does not independently prove downstream output.\n\nJOB CONTEXT\nTritonAI roadmap review (Every 72 hours)\nWhy: Keep the public roadmap consistent with evidence about what has actually shipped or changed.\nReads: Current roadmap data, recent decisions and project records, primary meeting evidence where needed, and public service pages.\nHow: The job compares the evidence with the roadmap, makes supported changes within its standing authorization, runs repository checks, and verifies the actual public result. Unsupported new commitments stay questions for review.\nProduces: Supported roadmap corrections and a private review record; no cosmetic freshness update when there is no substantive change.\nMy role: I resolve uncertain commitments and scope questions. Standing authorization covers this roadmap maintenance, not unrelated site or policy changes.\nExample: A supported delivery can move from a tentative description to an accurate current status; an announced date alone does not prove delivery.\n\nHarness daily meeting brief (7:00 AM, daily)\nWhy: Help me walk into a meeting with the relevant history already assembled.\nReads: Live calendar entries, prior meeting notes, relevant work context, and recorded follow-through. The collector can also research relevant background.\nHow: The collector prepares one card per meeting: context, my follow-through, proposed agenda, and desired outcome. The delivery process checks freshness and attempts the Harness chat and email separately.\nProduces: A dated chat in the daily-briefing project and the same briefing in work email. Receipts help prevent duplicate deliveries during retries.\nMy role: I check the cited evidence and decide what belongs on the actual agenda. The brief does not change calendar events or perform the actions it finds.\nExample: Before a recurring project meeting, I can review what we last discussed and which of my follow-ups remain open.",
    "durationSeconds": 75,
    "type": "content",
    "content": [],
    "layout": "smt-work",
    "audiences": [
      "smt-work"
    ],
    "managerSection": "SMT daily work",
    "dark": true
  },
  {
    "id": 3015,
    "slug": "smt-work-job-spec",
    "title": "What I specify before a job repeats",
    "subtitle": "Proposed example: a weekly service review",
    "rows": [
      {
        "label": "Input",
        "text": "A defined set of approved service updates"
      },
      {
        "label": "Output",
        "text": "A one-page brief with a source for each item and explicit gaps"
      },
      {
        "label": "Timing",
        "text": "Ready before the weekly review, with an alert if preparation fails"
      },
      {
        "label": "Authority",
        "text": "Draft only; the service owner reviews before sharing"
      },
      {
        "label": "Review",
        "text": "Compare preparation time and corrections with the current approach"
      }
    ],
    "contextHref": null,
    "speakerNotes": "90 seconds. Walk through a job definition, not a deployed service. Example request: Each Monday, prepare a draft weekly service review from this approved folder. Separate reported facts from proposed actions, cite each item, mark missing updates, and do not send it. Ask the room which sentence they would change for their own work. Sources, timing, and authority are part of the request. Before scheduling, run it once and compare the output with a human-prepared review. This is a proposed exercise, not an existing team automation.",
    "durationSeconds": 90,
    "type": "content",
    "content": [],
    "layout": "smt-work",
    "audiences": [
      "smt-work"
    ],
    "managerSection": "SMT daily work",
    "dark": true
  },
  {
    "id": 3016,
    "slug": "smt-work-try",
    "title": "A recurring job from your own work",
    "subtitle": "A small exercise for this retreat",
    "rows": [
      {
        "label": "Choose",
        "text": "One task you reconstruct or repeat every week"
      },
      {
        "label": "Describe",
        "text": "The approved sources, useful output, and when you need it"
      },
      {
        "label": "Try",
        "text": "Ask the Harness for one draft using non-sensitive material"
      },
      {
        "label": "Assess",
        "text": "What needs correction, who reviews it, and is it worth repeating?"
      }
    ],
    "contextHref": null,
    "speakerNotes": "60 seconds, then hands-on time if available. Adapted from the retreat deck’s exercise section. Do not grant new data access. First run is draft-only. Proposed examples: weekly service review, project update, training recap, or source-backed change digest. These are candidate uses, not deployed team capabilities.",
    "durationSeconds": 120,
    "kind": null,
    "takeaway": "Example: “Prepare my weekly service review from these approved updates; cite each item”",
    "type": "content",
    "content": [],
    "layout": "smt-work",
    "audiences": [
      "smt-work"
    ],
    "managerSection": "SMT daily work",
    "dark": true
  },
  {
    "id": 3017,
    "slug": "smt-work-discussion",
    "title": "Which recurring task\nwould you hand over first?",
    "subtitle": "What should the AI prepare, and where does your judgment begin?",
    "rows": [],
    "contextHref": null,
    "speakerNotes": "Discussion. Name one task, its approved inputs, a reviewer, and a review date. Measures could include preparation time, correction rate, missed items, and whether anyone uses the output. This is a proposed next step, not an approved new program.",
    "durationSeconds": 300,
    "kind": "cover",
    "type": "content",
    "content": [],
    "layout": "smt-work",
    "audiences": [
      "smt-work"
    ],
    "managerSection": "SMT daily work",
    "dark": true,
    "footer": "Proposed next step: one bounded workflow, one owner, and a review date"
  },
  {
    "id": 5001,
    "slug": "techcom-title",
    "audiences": [
      "tech-community"
    ],
    "managerSection": "Tech Community",
    "durationSeconds": 30,
    "speakerNotes": "30 seconds. Thanks for having me. This is a show-more, tell-less version: most of what follows is recordings of the tools working. Four parts, bottom up: the TritonAI Gateway that every tool runs on, the vertical AI solutions IT Services builds on it, the Harness, and what people across campus are building with it.",
    "type": "title",
    "content": [],
    "title": "TritonAI at UC San Diego",
    "subtitle": "The TritonAI Gateway, vertical AI solutions, the Harness, and what people build",
    "layout": "title-hero",
    "arc": [
      {
        "label": "The foundation",
        "note": "The Gateway, models, and APIs"
      },
      {
        "label": "Vertical AI solutions",
        "note": "Whole campus processes"
      },
      {
        "label": "The Harness",
        "note": "Chat vs. agents, then see it work"
      },
      {
        "label": "What people build",
        "note": "Research, teaching, departments"
      }
    ],
    "conference": "UC San Diego Tech Community"
  },
  {
    "id": 5003,
    "slug": "techcom-tools",
    "audiences": [
      "tech-community"
    ],
    "managerSection": "Tech Community",
    "section": {
      "part": 1,
      "total": 4,
      "label": "The foundation"
    },
    "durationSeconds": 60,
    "speakerNotes": "One minute. Start with the stage: every supported tool, reviewed for university data, arranged by how much it does on its own. Always your UC San Diego account, never a personal one. Chat on the left: TritonGPT, approved for P1 to P3, plus Copilot with Data Protection and Gemini with Gemini Notebook. In the middle, AI inside apps people already use: Copilot for Microsoft 365, which needs a license, and Zoom AI Companion, where everyone is notified and consents. Agents on the right: the TritonAI Harness, also P1 to P3, plus Claude Code and Codex, which this room will care about because they run on the same TritonAI key. Further right means more autonomy, so more supervision. Coming soon: UCOP is close to securing new contracts with OpenAI and Anthropic, so faculty and staff can choose the tools they want with the data protections the university requires. And the bar along the bottom: these run through the TritonAI Gateway, so that is where we go next. Before presenting: tritonai.ucsd.edu/tools still badges TritonGPT and the Harness P3 / P4; the Harness privacy statement says P1 to P3, never P4.",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "Supported AI tools",
    "subtitle": "Approved for P3 data under supported vendor contracts. Use your UC San Diego account.",
    "content": [],
    "figure": {
      "id": "tools-landscape",
      "alt": "Supported AI tools arranged from answers to actions. Chat: TritonGPT (P1–P3), Copilot with Data Protection (commercial protection), Gemini and Gemini Notebook (campus Google login). In your apps: Copilot for Microsoft 365 (license required), Zoom AI Companion (consent required). Agents: TritonAI Harness (P1–P3, agentic), Claude Code and Codex (same TritonAI key). Coming soon: UCOP is close to securing new contracts with OpenAI and Anthropic, so faculty and staff can choose the AI tools they want, with the data protections the university requires. All served by the TritonAI Gateway; never P4."
    }
  },
  {
    "id": 5004,
    "slug": "techcom-chat-and-harness",
    "type": "content",
    "layout": "cabinet-harness-around",
    "harnessAround": {
      "kicker": "What a harness adds",
      "lead": "The Harness adds files, connected tools, memory, and checks around the model so it can carry a task through to a result.",
      "chat": {
        "product": "TritonGPT",
        "name": "Chat app",
        "tagline": "A model answers.",
        "facts": [
          [
            "Best for",
            "Questions, document review, drafting"
          ],
          [
            "Where",
            "In the browser"
          ],
          [
            "Connects to",
            "Campus sources and purpose-built assistants"
          ],
          [
            "You stay in charge",
            "Review the answer before you use it"
          ]
        ]
      },
      "harness": {
        "product": "TritonAI Harness",
        "name": "Harness",
        "tagline": "A model works.",
        "inputs": [
          "files",
          "rules",
          "memory"
        ],
        "actions": [
          "read",
          "edit",
          "verify"
        ],
        "outputs": [
          {
            "icon": "FileText",
            "label": "briefing.docx"
          },
          {
            "icon": "CheckCircle",
            "label": "checked"
          },
          {
            "icon": "ClipboardList",
            "label": "ready to review"
          }
        ],
        "facts": [
          [
            "Best for",
            "Multi-step work that ends in a saved result"
          ],
          [
            "Where",
            "Installed on Mac or Windows; a phone can direct it"
          ],
          [
            "Connects to",
            "Microsoft 365, Google, GitHub, Kuali Build, Lucid, n8n, within your access"
          ],
          [
            "You stay in charge",
            "You set how much it does on its own"
          ]
        ]
      },
      "tone": "dark"
    },
    "title": "TritonGPT and the TritonAI Harness",
    "subtitle": "Give it a task. It works through the steps and brings back a result.",
    "audiences": [
      "tech-community"
    ],
    "managerSection": "Tech Community",
    "durationSeconds": 45,
    "content": [
      {
        "heading": "TritonGPT chat workflow",
        "text": "Campus questions, document review, drafting, and purpose-built assistants."
      },
      {
        "heading": "TritonAI Harness workflow",
        "text": "Give it a goal and the files it needs. It uses connected tools, checks the work, and returns a result to review."
      }
    ],
    "speakerNotes": "45 seconds. TritonGPT helps with questions, document review, and drafts. The Harness adds the workspace and tools to carry out a task. Give it the result you need and the relevant files, then let it work through the steps. It can use connected apps, check the output, and ask when it needs a decision. Your connected accounts and approval settings determine what it can do. The sample outputs show a saved briefing and its review status. Next, see the key features and connected tools, then watch a complete project using fictional workshop data.",
    "websiteVisual": "comparison",
    "workflowComparison": {
      "matrixTitle": "A chat answers. The Harness does the work.",
      "matrixLead": "TritonGPT and TritonAI Harness, side by side. You stay in charge of both.",
      "matrixRows": [
        {
          "label": "What it does",
          "icon": "FolderOpen",
          "tritongpt": {
            "title": "Find, understand, draft",
            "detail": "Answers and drafts from campus sources and your files."
          },
          "harness": {
            "title": "Carries a task to a saved result",
            "detail": "Works through project files and checks its work."
          }
        },
        {
          "label": "Best fit",
          "icon": "Target",
          "tritongpt": {
            "title": "Questions, review, drafting",
            "detail": "Campus questions, document review, assistants."
          },
          "harness": {
            "title": "Multi-step work",
            "detail": "Changes files, analyzes data, builds artifacts."
          }
        },
        {
          "label": "What it connects to",
          "icon": "Plug",
          "tritongpt": {
            "title": "Campus sources and assistants",
            "detail": "Websites, knowledge bases, and assistant tools."
          },
          "harness": {
            "title": "Campus tools, within your access",
            "detail": "Microsoft 365, Google Workspace, GitHub, Kuali Build, n8n."
          }
        },
        {
          "label": "Where you work",
          "icon": "Monitor",
          "tritongpt": {
            "title": "In the browser",
            "detail": "Campus-hosted web service."
          },
          "harness": {
            "title": "Installed workspace",
            "detail": "Mac or Windows; a paired phone can direct it."
          }
        },
        {
          "label": "Typical result",
          "icon": "FileCheck",
          "tritongpt": {
            "title": "A sourced answer or draft",
            "detail": "A comparison, summary, or draft text."
          },
          "harness": {
            "title": "A saved deliverable",
            "detail": "A workbook, deck, website change, or workflow."
          }
        },
        {
          "label": "Who stays in charge",
          "icon": "Eye",
          "tritongpt": {
            "title": "You review the response",
            "detail": "Check it before you use it."
          },
          "harness": {
            "title": "You set how much it does alone",
            "detail": "Supervised mode asks before commands and file changes."
          }
        }
      ],
      "title": "Choose the workspace for the task.",
      "lead": "TritonGPT helps you find, understand, and draft. The Harness can carry a task through files, tools, and checks to a result you review.",
      "taskRows": [
        {
          "label": "Best fit",
          "tritongpt": "Campus questions, document review, drafting, and purpose-built assistants.",
          "harness": "Multi-step work that changes files, analyzes data, builds artifacts, or updates an application."
        },
        {
          "label": "Where you work",
          "tritongpt": "Campus-hosted web service; open in a browser.",
          "harness": "Installed Mac/Windows workspace; a paired phone can direct the host."
        },
        {
          "label": "Typical result",
          "tritongpt": "A sourced answer, comparison, or draft to review.",
          "harness": "A saved workbook, briefing deck, checked website change, or workflow to review."
        }
      ],
      "dataRule": "P1–P3 only within approved services and setups; P4 prohibited. Check the service, model route, and use case.",
      "accessRule": "Access follows your account permissions and the abilities enabled for each tool.",
      "verifiedDate": "October 8, 2026",
      "kicker": "The engine",
      "singleView": true
    },
    "section": {
      "part": 3,
      "total": 4,
      "label": "The Harness"
    },
    "managerSummary": "How the Harness carries a task through files, tools, and checks to a result"
  },
  {
    "id": 5005,
    "slug": "techcom-harness-at-work",
    "type": "video",
    "layout": "cabinet-demo",
    "title": "The TritonAI Harness at work",
    "subtitle": "Give it a goal and the project files. It builds a survey, checks the results, and prepares a report.",
    "content": [],
    "audiences": [
      "tech-community"
    ],
    "managerSection": "Tech Community",
    "durationSeconds": 154,
    "section": {
      "part": 3,
      "total": 4,
      "label": "The Harness"
    },
    "videoSrc": "/media/cabinet/cabinet-harness-story-v7.mp4",
    "poster": "/media/cabinet/cabinet-harness-story-v6-poster.jpg",
    "videoLoop": false,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "demoOnly": true,
    "recording": {
      "label": "Settings tour (General → Plugins → Skills → Runtime → Usage cost) → new thread with $ucsd-branding → work → results.html in the side panel",
      "format": "Native screen recording of the Harness window, speed-ramped • silent for voice-over",
      "mediaStem": "cabinet-harness-in-action",
      "status": "captured and reviewed"
    },
    "releaseContext": {
      "channel": "nightly",
      "label": "TritonAI Harness Nightly",
      "captureNote": "Settings tour recorded Oct 10 • story recorded Oct 9–10 on fictional practice-kit data • shown in 154 seconds"
    },
    "speakerNotes": "About two and a half minutes; the clip is silent, so narrate. First a quick settings tour: the plugins on the person's own sign-in (GitHub, Google Workspace, Kuali Build, Lucid, Microsoft 365, n8n), shared skills, and the model routes, campus on-prem and cloud. Then one made-up project start to finish: a staff member's fall workshop pilot. It builds a campus-branded survey, analyzes the results and flags missing ratings, builds an Excel dashboard for leaders, and produces a nine-slide briefing deck on the campus template. Everything comes from the project's files. Point out that each output is a saved file the person reviews. Frame this as a task with a clear finish: a survey and checked reporting files. The person describes the result, then reviews what comes back. The recording shows file-based project work; the next slide explains how anyone can set up scheduled jobs and event-driven automations.",
    "managerSummary": "Tech Community copy of cabinet-harness-in-action"
  },
  {
    "id": 5009,
    "slug": "techcom-mobile-demo",
    "type": "video",
    "layout": "cabinet-demo",
    "content": [],
    "audiences": [
      "tech-community"
    ],
    "managerSection": "Tech Community",
    "section": {
      "part": 3,
      "total": 4,
      "label": "The Harness"
    },
    "videoLoop": false,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "demoOnly": true,
    "title": "The TritonAI Harness on your phone",
    "subtitle": "Direct work on your computer from your phone. The mobile app is in testing.",
    "durationSeconds": 32,
    "intro": {
      "kicker": "TritonAI Harness · mobile app · in testing",
      "title": "The TritonAI Harness on your phone",
      "setup": "I built most of my Cabinet presentation from my phone. The work runs on a connected computer. The mobile app is in testing; this clip shows one deck edit.",
      "watchFor": "A request from my phone becomes a checked deck edit on the computer, then a preview I can review.",
      "seconds": 6
    },
    "videoSrc": "/media/cabinet/cabinet-mobile-harness-8.mp4",
    "poster": "/media/cabinet/cabinet-mobile-harness-8-poster.jpg",
    "speakerNotes": "About 30 seconds. I built most of my Cabinet presentation from my phone using this app. The phone directs the Harness on a connected computer, where the task runs and the project files are stored. That computer must stay awake with the Harness running. In this clip, I ask for one deck edit. It finds the right slide among three similar ones, updates it, rebuilds, and brings back a preview. The mobile app is in testing. Do not promise an App Store date. The same setup can direct a longer task while you are away from your desk.",
    "managerSummary": "Tech Community copy of cabinet-mobile-briefing-demo"
  },
  {
    "id": 5011,
    "slug": "techcom-ai-tutor",
    "type": "video",
    "layout": "cabinet-demo",
    "title": "AI Tutor in Canvas",
    "subtitle": "Instructors set up a course tutor in minutes; students get a Socratic guide grounded in course materials.",
    "content": [],
    "audiences": [
      "tech-community"
    ],
    "managerSection": "Tech Community",
    "durationSeconds": 48,
    "section": {
      "part": 2,
      "total": 4,
      "label": "Vertical AI solutions"
    },
    "intro": {
      "sideVideo": true,
      "videoWide": true,
      "impact": [
        {
          "value": "81%",
          "label": "of pilot students said it helped them understand"
        },
        {
          "value": "5",
          "label": "instructors this fall; more courses in winter"
        }
      ],
      "kicker": "Canvas",
      "title": "AI Tutor in Canvas",
      "setup": "Instructors pick the course materials and teaching style; students get a tutor that guides them to answers instead of handing them out.",
      "watchFor": "Choosing the knowledge sources and Socratic style, then a student conversation.",
      "seconds": 6
    },
    "videoSrc": "/media/cabinet/cabinet-ai-tutor-canvas.mp4",
    "poster": "/media/cabinet/cabinet-ai-tutor-canvas-poster.jpg",
    "videoLoop": false,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "demoOnly": true,
    "speakerNotes": "About 45 seconds. For academic IT, a TritonGPT solution: an AI tutor inside Canvas. Instructors choose which course pages and files it draws on and set a Socratic style, so it guides students to answers instead of handing them out. It launched this fall with five instructors, with more courses in winter, and 81 percent of pilot students said it helped them understand.",
    "managerSummary": "Tech Community copy of cabinet-ai-tutor-demo"
  },
  {
    "id": 5013,
    "slug": "techcom-spa2",
    "type": "video",
    "layout": "cabinet-demo",
    "title": "Rebuilding staff appraisals with AI",
    "subtitle": "ITS rebuilt the Staff Performance Appraisal system with AI agents in months, instead of buying a third-party system.",
    "audiences": [
      "tech-community"
    ],
    "managerSection": "Tech Community",
    "durationSeconds": 60,
    "section": {
      "part": 4,
      "total": 4,
      "label": "What people build"
    },
    "intro": {
      "sideVideo": true,
      "videoWide": true,
      "kicker": "Agentic software development",
      "title": "Rebuilding staff appraisals with AI",
      "setup": "Working with AI agents in the TritonAI Harness, ITS rebuilt the Staff Performance Appraisal system in months, instead of paying hundreds of thousands of dollars for a third-party system. HireOnline and JDOnline are next.",
      "impact": [
        {
          "value": "Months",
          "label": "to build, not years"
        },
        {
          "value": "6 figures",
          "label": "saved by not buying a third-party system"
        }
      ],
      "timeline": [
        {
          "when": "Early–mid Nov",
          "what": "Testing"
        },
        {
          "when": "Dec–Jan",
          "what": "OMCP pilot"
        },
        {
          "when": "Next cycle",
          "what": "Full campus"
        }
      ],
      "watchFor": "An employee's appraisal progress and the supervisor review, then the admin side: cycle setup, workflow steps, form fields, and notification templates."
    },
    "videoSrc": "/media/cabinet/cabinet-spa2-walkthrough.mp4",
    "poster": "/media/cabinet/cabinet-spa2-walkthrough-poster.jpg",
    "videoLoop": true,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "demoOnly": true,
    "speakerNotes": "About a minute. Agentic software development at ITS scale: the team rebuilt the Staff Performance Appraisal system by directing agents in the Harness. People design and review; agents write and test the code. Months instead of a traditional rebuild or purchase, and HireOnline and JDOnline are next. For departments sitting on aging apps, this is the pattern: modernize with agents instead of patching in a crisis. Recorded with test accounts and fictional employees.",
    "managerSummary": "Tech Community copy of cabinet-spa2-demo"
  },
  {
    "id": 5014,
    "slug": "techcom-hosting",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "Host department apps with ITS",
    "subtitle": "A skill may be enough for a routine task. Bring shared apps to ITS for review.",
    "content": [],
    "figure": {
      "id": "campus-app-hosting",
      "alt": "Four hosting tiers. Tier 0: individual users, about 1,000 apps a year, self-serve on a desktop or sandbox. Tier 1: scattered users, about 200 a year, citizen app risk and scope review, citizen-curated deployment on apps.ucsd.edu, recurring review. Tier 2: many users, about 20 a year, TritonAI tools and rapid development on tritonai.ucsd.edu or ucsd.edu, recurring review. Tier 3: campus-wide, 1 to 5 a year, enterprise architecture and traditional enterprise deployment with iPaaS patterns. Apps escalate or migrate between tiers."
    },
    "audiences": [
      "tech-community"
    ],
    "durationSeconds": 30,
    "speakerNotes": "30 seconds. First ask whether the job needs a shared app. A personal report or recurring task may be a skill or automation inside the Harness. When colleagues need a shared service, there is a hosting path. Tier 0 is a desktop or sandbox, Tier 1 is citizen-curated deployment on apps.ucsd.edu after risk and scope review, Tier 2 is TritonAI and rapid ITS development, and Tier 3 is enterprise. Bring shared apps to intake so ownership, support, access, and hosting can be reviewed.",
    "managerSection": "Tech Community",
    "section": {
      "part": 4,
      "total": 4,
      "label": "What people build"
    },
    "managerSummary": "Tech Community copy of cabinet-harness-11d-campus-app-hosting-intake"
  },
  {
    "id": 5015,
    "slug": "techcom-gateway",
    "type": "content",
    "layout": "cabinet-sovereign-gateway",
    "title": "The TritonAI Gateway",
    "subtitle": "One campus-run AI gateway: open-weight models on campus GPUs plus approved commercial APIs, now reaching campuses beyond San Diego.",
    "content": [
      {
        "heading": "Campus control",
        "text": "Evaluate and serve open-weight models through UCSD-managed infrastructure and access controls."
      },
      {
        "heading": "Model choice",
        "text": "Keep campus-hosted inference and approved commercial APIs available for different needs."
      },
      {
        "heading": "UC-wide opportunity",
        "text": "Berkeley researchers already use the gateway; Merced is testing, and UCLA and Virginia Tech have been offered access."
      }
    ],
    "audiences": [
      "tech-community"
    ],
    "managerSection": "Tech Community",
    "durationSeconds": 45,
    "speakerNotes": "45 seconds. Inference as a service. One campus-run gateway: open-weight models on campus-managed GPUs at SDSC plus approved commercial APIs, behind one key. January through November 2026 it handled 751.5 billion tokens and 173.2 million requests, 88.6 percent on self-hosted and internal routes. It already serves UC Berkeley researchers, and Berkeley wants to expand its use. UC Merced's Scout runs on TritonAI, and Merced now has gateway keys for testing. UCLA and Virginia Tech have been offered access, with keys ready; neither has onboarded yet, so say 'offered,' not 'using.' This is what the Harness runs on, and your departments can call the same gateway from their own apps. Now, what runs on top of it, starting with the solutions IT Services builds for whole campus processes.",
    "section": {
      "part": 1,
      "total": 4,
      "label": "The foundation"
    },
    "gatewayMap": {
      "modelsLabel": "Models",
      "models": [
        {
          "tag": "Sovereign",
          "name": "Open-weight models",
          "text": "Served on UC San Diego-managed GPUs at SDSC. We control access, deployment, and model choice."
        },
        {
          "tag": "Choice",
          "name": "Approved commercial APIs",
          "text": "Frontier models when a task needs them, through the same front door and access controls."
        }
      ],
      "hub": {
        "name": "TritonAI Gateway",
        "value": "752B",
        "detail": "tokens · Jan–Nov 2026",
        "foot": "173M requests · 88.6% on self-hosted and internal routes (blue), cloud in gold"
      },
      "campusesLabel": "Who it serves",
      "campuses": [
        {
          "name": "UC San Diego",
          "text": "TritonGPT, the Harness, campus apps",
          "status": "Live",
          "tone": "live"
        },
        {
          "name": "UC Berkeley",
          "text": "Researchers on the gateway; expansion in talks",
          "status": "Live",
          "tone": "live"
        },
        {
          "name": "UC Merced",
          "text": "Scout runs on TritonAI; gateway keys issued",
          "status": "Testing",
          "tone": "onboarding"
        },
        {
          "name": "UCLA",
          "text": "Gateway access offered; keys ready",
          "status": "Invited",
          "tone": "next"
        },
        {
          "name": "Virginia Tech",
          "text": "Offered a pilot of inference with the Harness",
          "status": "Invited",
          "tone": "next"
        }
      ]
    },
    "managerSummary": "Tech Community copy of cabinet-sovereign-ai"
  },
  {
    "id": 5016,
    "slug": "techcom-parasol-transition",
    "audiences": [
      "tech-community"
    ],
    "managerSection": "Tech Community",
    "section": {
      "part": 5,
      "total": 5,
      "label": "PARASOL and next steps"
    },
    "durationSeconds": 45,
    "speakerNotes": "45 seconds. Behind every AI model is parallel computing power, and students have been short of it; some paid for cloud GPUs out of pocket to finish coursework. DSMLP is now PARASOL, the Platform for Applied Research, Analytics, Science and Open Learning. For your users nothing breaks: same sign-in at datahub.ucsd.edu, same files, and dsmlp-login and launch.sh still work. What's new: reservations, Open Learning workspaces from Winter 2027, and a single site at parasol.ucsd.edu. The Halıcıoğlu School of Data Science and Computing is funding four GPU servers with 32 NVIDIA RTX PRO 6000 Blackwell GPUs in Winter 2027, nearly tripling capacity. Figures match parasol.ucsd.edu; the press release is embargoed until Tuesday, November 3, so hold its demand projections and quotes until then.",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "DSMLP is now PARASOL",
    "subtitle": "Same platform and accounts. Nearly three times the GPUs in Winter 2027.",
    "content": [],
    "figure": {
      "id": "parasol-transition",
      "alt": "DSMLP becomes PARASOL with the same sign-in, files, and commands; adds reservations, Open Learning workspaces, and one site; GPU capacity goes from 1x today to nearly 3x in Winter 2027 with 4 servers and 32 NVIDIA RTX PRO 6000 Blackwell GPUs."
    }
  },
  {
    "id": 5018,
    "slug": "techcom-compute-and-models",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "Compute and models, side by side",
    "subtitle": "PARASOL for instruction; the TritonAI Gateway for administration and research.",
    "content": [],
    "figure": {
      "id": "compute-and-models",
      "alt": "Two services. Instructional use cases: PARASOL (Datahub and command line into shared CPU and GPU compute for courses and research) and, for administrative and research use cases, the TritonAI Gateway (TritonGPT, agents, and department apps calling campus-hosted open-weight and approved commercial models with one key). Related, not the same service."
    },
    "audiences": [
      "tech-community"
    ],
    "managerSection": "Tech Community",
    "section": {
      "part": 5,
      "total": 5,
      "label": "PARASOL and next steps"
    },
    "durationSeconds": 40,
    "speakerNotes": "40 seconds. To tie the two halves of this talk together: two services, two doors. On the left, instructional use cases: PARASOL runs the work itself, Datahub in a browser or the command line, containers on shared CPUs and GPUs, storage and datasets, for courses, student projects, and approved research. On the right, administrative and research use cases: the TritonAI Gateway is inference as a service: TritonGPT, the agents, and your department apps call campus-hosted open-weight models or approved commercial APIs with one key. They're related, not the same service: selected TritonAI workloads can run on PARASOL, but model requests go through the gateway."
  },
  {
    "id": 5020,
    "slug": "techcom-thank-you",
    "audiences": [
      "tech-community"
    ],
    "managerSection": "Tech Community",
    "durationSeconds": 15,
    "speakerNotes": "Open for questions. Likely ones from this room: calling the gateway from department apps, what the gateway logs (metadata, not content), and whether Claude Code or Codex can use campus models (yes, same key).",
    "type": "title",
    "content": [],
    "title": "Thank you",
    "subtitle": "Questions?",
    "layout": "title-hero",
    "presenters": [
      {
        "name": "Brett Pollak",
        "title": "Executive Director, IT Services",
        "image": "/media/headshot.jpg",
        "imageScale": 1.6,
        "imagePosition": "center 15%"
      }
    ],
    "linkUrl": "https://tritonai.ucsd.edu",
    "linkLabel": "tritonai.ucsd.edu"
  },
  {
    "id": 5021,
    "slug": "techcom-api-and-recharge",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "API access and recharge",
    "subtitle": "TritonGPT, partner instances, and your apps all run through the TritonAI Gateway.",
    "content": [],
    "figure": {
      "id": "api-and-recharge",
      "alt": "TritonGPT and partner instances, the TritonAI Harness, Claude Code, Codex, and other compatible apps run through the TritonAI LLM Gateway. Your API key controls which UC-hosted and enterprise cloud models you can use. Campus administrative work on UC-hosted models has no department charge, with monthly usage limits. Departments pay for cloud usage at Model Hub rates and provide a billing account (chartstring), budget owner, and spending limit. Grant-funded research usage is billed to the grant or approved project. Other UC campuses need a billing agreement with the TritonAI team. App owners remain responsible for data permissions, testing, and human review."
    },
    "audiences": [
      "tech-community"
    ],
    "managerSection": "Tech Community",
    "section": {
      "part": 1,
      "total": 4,
      "label": "The foundation"
    },
    "durationSeconds": 60,
    "speakerNotes": "One minute. TritonGPT and partner instances run through the TritonAI Gateway. The Harness, coding tools, workflows, and department apps connect to the same gateway. Your API key controls which models you can use: models hosted at UC San Diego, commercial models under UC contracts, or both. Then explain who pays. Campus administrative work on UC-hosted models has no department charge, with monthly usage limits. Your department pays for cloud usage at the rates listed in the Model Hub. Provide a chartstring, which is the campus billing account, along with a budget owner and a spending limit. Grant-funded research is billed to the grant or approved project, for both UC-hosted and cloud models. Other UC campuses need a billing agreement arranged with the TritonAI team. The Model Hub has the current model list and rates. App owners still manage data permissions, testing, accessibility, support, and human review. Start at tritonai.ucsd.edu/developer-apis."
  },
  {
    "id": 5022,
    "slug": "techcom-learn-and-connect",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "Learn and connect",
    "subtitle": "Start with one task you repeat. Try it, check the result, and save the steps as a skill.",
    "content": [],
    "figure": {
      "id": "learn-and-connect",
      "alt": "tritonai.ucsd.edu is the hub. Learn: the TritonAI Discovery Series (15 short videos, start here), five learning paths, the Certificate in AI for Higher Education (staff or leaders stream, 20 hours, no cost), and AI webinars including the November 12 tools webinar. Connect, available now: TritonAI Champions, the AI Use-Case Group every other Friday, and departmental groups such as the Jacobs School AI Show and Tell. Forming now: the TritonAI Tools Working Group (best fit for this room), the n8n Automation Working Group, and AI Consulting Hours. Everything on the Learn side and the newsletter, updates, and weekly news are available now. Stay in the loop with the TritonAI Newsletter, TritonAI Updates, and Weekly AI News; email tritonai@ucsd.edu to join a group."
    },
    "audiences": [
      "tech-community"
    ],
    "managerSection": "Tech Community",
    "section": {
      "part": 4,
      "total": 4,
      "label": "Next steps"
    },
    "durationSeconds": 60,
    "speakerNotes": "60 seconds. Start with one useful task you repeat. Describe the result you need, try it, inspect what comes back, and refine the steps into a skill. Use the learning and community resources at tritonai.ucsd.edu to get help. On the left is how you learn. Start with the Discovery Series, 15 short videos that work well one per team meeting. Then pick a learning path; there's one for builders. If you want depth, the Certificate in AI for Higher Education is 20 hours, staff or leaders stream, at no cost. And the November 12 webinar walks through every supported tool. On the right is how you connect. Solid green means it is running today; dashed gold means it is forming now, so this is a good time to join and shape it. For this room, the TritonAI Tools Working Group is the best fit: power users, monthly, and it is forming now, so early members shape it and the roadmap. If you connect systems, join the n8n Automation Working Group. Bring an idea to the AI Use-Case Group every other Friday, and AI Consulting Hours for live projects is starting up. If your department already runs its own group, like the Jacobs School's AI Show and Tell, we'll list it. To stay in the loop: the newsletter, TritonAI Updates for platform changes, and Weekly AI News. Email tritonai@ucsd.edu to join any of these. The October 30 AI Use Case Office Hours recording is a practical example: https://mediaspace.ucsd.edu/media/AI+Use+Case+Office+Hours/1_41rf5xlo. Bring your task and the result you need to the group."
  },
  {
    "id": 5025,
    "slug": "techcom-scale",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "TritonAI Gateway usage",
    "subtitle": "Gateway activity across UC San Diego, January–November 2026.",
    "content": [],
    "figure": {
      "id": "gateway-scale",
      "alt": "751.5 billion tokens, 173.2 million API request records, 88.6% of tokens on self-hosted and internal routes, 153.2 billion tokens in November. Monthly stacked columns, self-hosted and cloud: Jan 44.3B, Feb 49.0B, Mar 44.8B, Apr 50.1B, May 48.1B, Jun 73.2B, Jul 67.1B, Aug 78.9B, Sep 71.7B, Oct 71.3B, Nov 153.2B."
    },
    "sourceUrl": "https://tritonai.ucsd.edu/developer-apis/index.html#gateway-usage",
    "speakerNotes": gatewayUsageDashboard.speakerNotes,
    "audiences": [
      "tech-community"
    ],
    "managerSection": "Tech Community",
    "section": {
      "part": 1,
      "total": 4,
      "label": "The foundation"
    },
    "managerLabel": "TritonAI Gateway usage",
    "managerSummary": "Tech Community copy of cabinet-scale",
    "durationSeconds": 30
  },
  {
    "id": 5026,
    "slug": "techcom-verticals-impact",
    "type": "content",
    "content": [],
    "title": "AI for campus business needs",
    "subtitle": "Each uses AI to solve one specific campus business need, with its impact today or projected.",
    "layout": "cabinet-outline",
    "audiences": [
      "tech-community"
    ],
    "managerSection": "Tech Community",
    "managerLabel": "AI for campus business needs",
    "durationSeconds": 75,
    "section": {
      "part": 2,
      "total": 4,
      "label": "Vertical AI solutions"
    },
    "speakerNotes": "About 75 seconds. These are the vertical solutions IT Services builds for whole campus processes. Group them: delivering now, and in progress. Say the impact type with each number. Contract review 120 to 11 minutes is a timed internal pilot benchmark, not a guarantee (CLAIM-LEDGER contract-reviewer-consolidated). Transcript matching (Brett, Oct 10): cost avoidance of temporary labor; it avoids hiring dozens of temporary staff for transcript entry. Further validation work begins in 2027 after TSS go-live. Supporting figures if asked: ~60K transcripts a year, ~225/hour at 98%+ in pilot; earlier planning estimate up to $500K a year in capacity. Frame as avoided temporary hiring, not reductions to existing staff. Ticket routing: the hours figure is a scenario at an assumed 90% accuracy per 10,000 eligible tickets (backup slide cabinet-routing-savings), not measured performance. Website assistants: the retired vendor contract is $300K a year in cost avoided (scaling-engagement-the-tritongpt-widget); 16 websites live; College Selection Assistant is one of them. Cash application (Brett, Oct 11): the row shows the problem size: a person has to handle 61% of receipts (75,199 of 123,108, Jan 2025–Jan 2026, 81% of the $2.66B), per the BFS March 2026 business case. The headline now says '$70M+ backlog of unallocated cash' (Brett, Oct 12): the BFS business case puts the average monthly undistributed cash balance at about $79M over Jan 2025–Jan 2026, so 'more than $70M' is conservative; it is cash received but not yet applied, not a loss and not a monthly inflow. The $1.3–3.0M a year proposed benefit is off the slide; mention it only if asked, as an initial business-case estimate BFS is still reconciling, not measured or net ROI. TritonAI Harness (added Oct 10): the platform row and the bridge to Part 3; generally available from the TritonAI website, 400+ users (Brett, Oct 10; up from 100+ active at the Sep 21 rollout review); scheduled tasks and webhook automations are documented in Stable 0.4.1; each workflow needs its own setup and permissions. The Faculty Expertise Directory appears in Part 4 as a citizen developer project. Items drawn from the PK portfolio slides ai-portfolio-at-scale and ai-portfolio-pilots.",
    "impactTable": {
      "rows": [
        {
          "name": "Cash Application Modernization",
          "status": "In progress",
          "tone": "progress",
          "impact": "$70M+ backlog of unallocated cash",
          "basis": "60%+ of receipts need a person today"
        },
        {
          "name": "TritonAI Harness",
          "status": "Available",
          "tone": "live",
          "impact": "400+ users building their own tools",
          "basis": "Citizen development platform (Part 3)"
        },
        {
          "name": "Contract Review",
          "status": "In production",
          "tone": "live",
          "impact": "120 → 11 minutes per contract",
          "basis": "Timed pilot"
        },
        {
          "name": "Ticket Routing",
          "status": "In production",
          "tone": "live",
          "impact": "~85% fewer routing hours",
          "basis": "Scenario, not yet measured"
        },
        {
          "name": "AI Tutor in Canvas",
          "status": "Launched fall",
          "tone": "live",
          "impact": "5 instructors this fall; scaling in winter",
          "basis": "81% of pilot students said it helped them understand"
        },
        {
          "name": "Transcript Matching",
          "status": "In production",
          "tone": "live",
          "impact": "Avoids hiring dozens of temporary staff",
          "basis": "Validation continues in 2027 after TSS go-live"
        },
        {
          "name": "Website Assistants",
          "status": "In production",
          "tone": "live",
          "impact": "$300K a year saved",
          "basis": "Retired vendor contract"
        }
      ]
    },
    "compact": false,
    "managerSummary": "Tech Community copy of cabinet-verticals-impact"
  },
  {
    "id": 5028,
    "slug": "techcom-transcript-matching-demo",
    "type": "video",
    "layout": "cabinet-demo",
    "title": "Match transcripts to student records",
    "subtitle": "AI matches incoming transcripts to the right student record for Enrollment Management.",
    "audiences": [
      "tech-community"
    ],
    "managerSection": "Tech Community",
    "durationSeconds": 45,
    "section": {
      "part": 2,
      "total": 4,
      "label": "Vertical AI solutions"
    },
    "intro": {
      "sideVideo": true,
      "videoWide": true,
      "kicker": "Enrollment Management",
      "title": "Match transcripts to student records",
      "setup": "Incoming transcripts arrive in every format. AI reads each one, matches it to the right student record, and sends only the uncertain cases to staff for review.",
      "impact": [
        {
          "value": "60,000",
          "label": "transcripts a year"
        },
        {
          "value": "225/hr",
          "label": "at 98%+ accuracy in the pilot"
        }
      ],
      "watchFor": "Each transcript's candidate student matches, with a confidence score and the reasons behind it, for a person to confirm."
    },
    "videoSrc": "/media/tms-onbase-demo.mp4",
    "poster": "/media/posters/transcript-matching.jpg",
    "videoLoop": true,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "demoOnly": true,
    "managerSummary": "Tech Community copy of cabinet-transcript-matching-demo",
    "speakerNotes": "About 45 seconds; side by side, the recording loops on the right (Brett, Oct 12). Transcript matching for Enrollment Management: AI extracts data from transcripts in any format (scanned, stained, distorted), matches each to the right student record, and routes uncertain matches to staff, who confirm in OnBase. Impact is cost avoidance: it avoids hiring dozens of temporary staff for peak-season transcript entry; don't frame it as reductions to existing staff. Figures: about 60,000 transcripts a year; about 225 an hour at 98%+ accuracy in the pilot (Enrollment Management operating baseline and pilot benchmark, reviewed Jul 2026). Earlier planning estimate up to about $500K a year in capacity, if asked. The clip is the same recording used on the main deck's transcript matching slide; names shown are in the review queue, so don't linger on a single record."
  },
  {
    "id": 5029,
    "slug": "techcom-contract-review-demo",
    "type": "video",
    "layout": "cabinet-demo",
    "title": "Review contracts in Word",
    "subtitle": "Institutional rules produce tracked changes and explanations for a reviewer.",
    "content": [],
    "audiences": [
      "tech-community"
    ],
    "managerSection": "Tech Community",
    "durationSeconds": 55,
    "recording": {
      "label": "Select three rules → Start Review → tracked changes and comments appear → Talk to agent → answer",
      "format": "One native take of the Word window, speed-ramped • silent for voice-over",
      "mediaStem": "cabinet-contract-review-live",
      "status": "captured and reviewed"
    },
    "speakerNotes": "Side-by-side slide (Brett, Oct 12): overview and impact on the left while the recording loops on the right; no separate demo slide. Plant the ask while the recording plays: prioritize the next eligible contract groups and types, starting with OCGA (subject to Nicole's contract-type list). Advancement and real estate were reviewed and do not fit; do not list them. About 55 seconds: six-second intro card, then the 40-second recording (sped up further Oct 10: setup 2.2x, processing and Q&A wait 3.5x, results 1.4x). Voice-over: staff choose institutional rules, the review runs inside Word, and every proposed change arrives as a tracked change with a comment naming its rule. Then you can ask the agent questions about the result. Capture: native screen recording of the real Word window and installed UC San Diego Contract Reviewer add-in, October 9, 2026, about 12:44 PM PT, on a local copy of the public SolarWinds SaaS agreement (unreviewed demonstration copy). Three rules were selected on camera (Terms of Purchase, Term and Termination, Indemnity and Liability); business context said it was a demonstration with no purchase, customer data, UC Health, federal funding, order form, or DPA; Risk assessment and rule names in author labels were on. The add-in reported Review complete, 3 of 3 rules, 1m 31s. Question asked: \"Which of these changes matters most for UC San Diego, and what should a reviewer confirm before accepting it?\" Answer (actual): UC terms prevail; data-security appendix and AI/analytics approval; UC convenience termination, supplier indemnity, no conflicting liability cap; remove automatic renewal. Speed: real time for rule selection, completion, and reading the answer; processing sped up 8x and the question/answer 2–3x. Nothing was accepted, signed, sent, or saved over the source. Single run time is not a benchmark. The existing supervised Procurement inbox/portal workflow is in production; broad Word add-in deployment still requires Microsoft trusted-app setup; do not claim campus-wide availability. OCGA is the next candidate subject to Nicole's contract-type list. Edit script: ~/dev/cabinet-recapture-20261009/word/edit_contract.sh Guided edit Oct 9: yellow highlights and zooms on the three rules, Start Review, the tracked changes, Review complete, and the agent's answer (docs/recapture-20261009/spec_contract.json).",
    "videoLoop": false,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "managerSummary": "Tech Community copy of cabinet-contract-review-demo",
    "videoSrc": "/media/cabinet/cabinet-contract-review-fast.mp4",
    "poster": "/media/cabinet/cabinet-contract-review-fast-poster.jpg",
    "releaseContext": {
      "channel": "pilot",
      "label": "Production workflow · Word add-in availability unconfirmed",
      "captureNote": "Live run Oct 9 • public vendor agreement • 3 rules in 1m 31s • nothing accepted"
    },
    "demoOnly": true,
    "section": {
      "part": 2,
      "total": 4,
      "label": "Vertical AI solutions"
    },
    "intro": {
      "sideVideo": true,
      "videoWide": true,
      "impact": [
        {
          "value": "11 min",
          "label": "per contract, down from 120, in a timed pilot"
        },
        {
          "value": "~90%",
          "label": "less reviewer time; a person approves every edit"
        }
      ],
      "kicker": "Word add-in",
      "title": "Review contracts in Word",
      "label": "Contract review · Word add-in",
      "setup": "Institutional rules run inside Word and produce tracked changes, each with a comment naming the rule behind it.",
      "watchFor": "Three rules selected, tracked changes appearing, then the agent answering what a reviewer should confirm. A person approves every edit.",
      "seconds": 6
    }
  },
  {
    "id": 5030,
    "slug": "techcom-servicenow-routing-demo",
    "type": "video",
    "layout": "cabinet-demo",
    "title": "Suggest the assignment group for a case",
    "subtitle": "ServiceNow suggests the assignment group that should fulfill the case. Staff choose the final assignment.",
    "content": [],
    "audiences": [
      "tech-community"
    ],
    "managerSection": "Tech Community",
    "durationSeconds": 31,
    "section": {
      "part": 2,
      "total": 4,
      "label": "Vertical AI solutions"
    },
    "intro": {
      "sideVideo": true,
      "videoWide": true,
      "impact": [
        {
          "value": "~140 hours",
          "label": "of routing time saved per 10,000 tickets (scenario)"
        },
        {
          "value": "~85%",
          "label": "fewer routing hours at 90% accuracy"
        }
      ],
      "kicker": "ServiceNow",
      "title": "Suggest the assignment group for a case",
      "label": "ServiceNow · ticket routing",
      "setup": "For each case, the model suggests the assignment group that should fulfill it. Staff review the suggestion and choose the assignment.",
      "watchFor": "Suggested groups: Field Support for a broken desktop (80%); Hostmaster for a DNS request (97%).",
      "seconds": 5
    },
    "videoSrc": "/media/cabinet/cabinet-servicenow-routing-two-cases.mp4",
    "poster": "/media/cabinet/cabinet-servicenow-routing-two-cases-poster.jpg",
    "videoLoop": false,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "demoOnly": true,
    "releaseContext": {
      "channel": "pilot",
      "label": "Current ServiceNow interface",
      "captureNote": "Support requests · actual recommendations · staff selects · nothing saved"
    },
    "managerSummary": "Tech Community copy of cabinet-servicenow-routing-demo",
    "speakerNotes": "Side-by-side slide (Brett, Oct 12): the overview and impact figures sit on the left while the 25-second recording loops silently on the right; no click to start, and next goes straight to the following slide. Talk through the overview while it plays. Impact on the intro card (Oct 12): ~140 hours per 10,000 tickets is a scenario, not measured: manual routing at 60 seconds per ticket is 167 staff hours per 10,000; at 90% correct suggestions, 1,000 misroutes at 90 seconds each is 25 hours; savings about 142 hours (85%). Volume if asked: the classifier was trained on about 300,000 ServiceNow cases from six months (all queues, roughly 50,000 a month); a planning estimate puts the Service Desk alone at 50,000+ tickets a year. At 50,000 Service Desk tickets that is roughly 700 staff hours a year; the bigger gain is specialists starting sooner without a hand-off. Confirm actual Service Desk volume with Chuck's team before quoting an annual number. About 31 seconds (6s intro + 25s clip); voice over. Today most tickets land with the Service Desk first and get handed off. A staff member clicks Suggest Assignment Group. First case: a department desktop won't power on; the model recommends ITS-FieldSupport-Intake at 79.9% and the group fills in. Second case: a request for DNS records on a university server; it recommends ITS-Hostmaster at 96.9%. The value is skipping the hand-off so the specialist team starts sooner. Staff review the suggestion and choose the assignment group that should fulfill the case. Scores are model confidence for these examples, not measured accuracy. Recording: October 8, 2026 capture on unsaved new-case forms in production ServiceNow; nothing saved or submitted. Built from captured frames; the yellow highlights and zooms were added in editing on Oct 9 (docs/recapture-20261009/sn_edit.py). The VPN example that routed to the Service Desk was dropped. Clip sped up 1.6x on Oct 10 (about 25s)."
  },
  {
    "id": 5031,
    "slug": "techcom-college-assistant-demo",
    "type": "video",
    "layout": "cabinet-demo",
    "title": "College Exploration Assistant",
    "subtitle": "Prospective students describe what they want; TritonGPT suggests colleges worth a look, quoting each college's own pages.",
    "content": [],
    "audiences": [
      "tech-community"
    ],
    "managerSection": "Tech Community",
    "durationSeconds": 45,
    "section": {
      "part": 2,
      "total": 4,
      "label": "Vertical AI solutions"
    },
    "intro": {
      "sideVideo": true,
      "videoWide": true,
      "impact": [
        {
          "value": "$300K",
          "label": "a year saved by retiring a vendor contract"
        },
        {
          "value": "16",
          "label": "campus websites with assistants"
        }
      ],
      "kicker": "Admissions website",
      "title": "College Exploration Assistant",
      "setup": "A prospective first-year describes what matters to them: marine biology, sustainability, the outdoors, a flexible gen ed, a close-knit community, and service.",
      "watchFor": "It matches those interests to specific colleges, quoting each college's own pages with citations.",
      "seconds": 6
    },
    "videoSrc": "/media/cabinet/cabinet-college-assistant.mp4",
    "poster": "/media/cabinet/cabinet-college-assistant-poster.jpg",
    "videoLoop": false,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "demoOnly": true,
    "managerSummary": "Tech Community copy of cabinet-college-assistant-demo",
    "speakerNotes": "Side-by-side slide (Brett, Oct 12): the overview and impact sit on the left while the recording loops silently on the right; no click to start. Last slide of Part 1 (What's next moved to the backup view, Oct 11). After the clip, bridge: \"The AI team built these. The next ones, we expect departments to build themselves. Here's how.\" About 45 seconds (6s intro + 39s clip). The public College Exploration Assistant on the admissions Colleges page, powered by TritonGPT. Re-recorded Oct 10 with a richer prompt (Brett): a first-year planning to major in marine biology who cares about climate and sustainability, surfs and hikes, wants a flexible gen ed, prefers a smaller close-knit community, and volunteers. In one message it suggested Muir (individual choice and environmental awareness), Seventh (changing-planet focus, flexible exploration), Eighth (community engagement, interdisciplinary problem solving), and Marshall (scholar-citizen values, social responsibility), quoting each college's own pages with citations. It frames these as suggestions, not an assignment, and notes any major works from any college. Part of the Website Assistants line: about $300K in vendor cost avoided. The persona card and closing board are presentation overlays; the conversation is real, sped up while typing and while it thinks."
  },
  {
    "id": 5032,
    "slug": "techcom-governance",
    "type": "content",
    "layout": "harness-release-catalog",
    "title": "Key Harness features",
    "subtitle": "Work in your apps, automate tasks, and reuse what works.",
    "content": [],
    "releaseCatalog": harnessReleaseCatalog,
    "releaseHighlights": harnessReleaseHighlights,
    "audiences": [
      "tech-community"
    ],
    "managerSection": "Tech Community",
    "section": {
      "part": 3,
      "total": 4,
      "label": "The Harness"
    },
    "durationSeconds": 60,
    "speakerNotes": "About one minute. This is the capability map: features on the left, connected plugins in the middle, and reusable skill examples on the right. Memory recalls past work and decisions. Helper agents support parallel work. Automations start work on a schedule or when another service sends a trigger. Computer use works with files, apps, and browsers you allow it to access. A paired phone can start work on a connected computer. Ideas suggests ways to use the Harness. Record a task, review the steps, and save them as a skill. Hosting readiness checks deployment packaging and prepares a handoff for platform-team review and hosting. It appears under AI Team in the running Harness as Enabled and Managed. Its campus-skill badge distinguishes managed skill distribution from app release bundles. Lucid also provides diagram skills. The next slide shows these tools working through a complete project. Then we will look at how anyone can set up automations. A green check means Stable and Nightly. Gold means Nightly testing. Tableau and its reporting skill are Nightly only in this comparison. UCSD Assistant is available in Stable and Nightly. Its earlier omission from Nightly was a release mistake and is being corrected. The bottom highlights the guided tour, guest links, and separate Prod/Dev plugin connections being tested in Nightly. This compares Stable 0.4.1 with the October 30 Nightly release, updated November 2 with the product-owner correction to UCSD Assistant availability. Commons skills are optional and update separately. Nightly testing does not commit a Stable release date. Account permissions, approved data handling, and human review still apply. Supporting examples: October 30 AI Use Case Office Hours, https://mediaspace.ucsd.edu/media/AI+Use+Case+Office+Hours/1_41rf5xlo; local automations at 6:14 and scheduled work at 11:00. Release availability comes from the tagged guides.",
    "managerSummary": "One-page visual overview of key Harness features, plugins, and skill examples"
  },
  {
    "id": 5033,
    "slug": "techcom-personal-productivity-list",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "Automations in the Harness",
    "subtitle": "Set a task once. Run it on a schedule or when another system sends an event.",
    "audiences": [
      "tech-community"
    ],
    "managerSection": "Tech Community",
    "section": {
      "part": 3,
      "total": 4,
      "label": "The Harness"
    },
    "durationSeconds": 60,
    "impactTable": {
      "headers": [
        "Built-in capability",
        "How you use it",
        "What you can do"
      ],
      "rows": [
        {
          "name": "Scheduled work",
          "what": "Choose a time or repeat interval",
          "status": "Set a schedule",
          "tone": "live",
          "impact": "Daily briefs and recurring reports",
          "basis": "Summarize email, calendars, or project files"
        },
        {
          "name": "Project check-ins",
          "what": "Repeat saved instructions at an interval",
          "status": "Repeat a task",
          "tone": "live",
          "impact": "Progress updates and blockers",
          "basis": "Check ongoing work or summarize overnight results"
        },
        {
          "name": "Event triggers",
          "what": "Another service calls the task’s webhook",
          "status": "Connect a trigger",
          "tone": "live",
          "impact": "Respond to a new event",
          "basis": "Review a pull request or investigate a failed build"
        },
        {
          "name": "Tools and skills",
          "what": "Use enabled plugins and reusable steps",
          "status": "Choose tools",
          "tone": "live",
          "impact": "Work across files and connected apps",
          "basis": "With the access and approvals you configure"
        },
        {
          "name": "Results in a thread",
          "what": "Use an existing thread or start a new one",
          "status": "Choose a thread",
          "tone": "live",
          "impact": "Summaries and files ready to review",
          "basis": "Choose the project, model, and computer"
        },
        {
          "name": "Task controls",
          "what": "Edit, pause, resume, or run scheduled tasks now",
          "status": "Manage tasks",
          "tone": "live",
          "impact": "Adjust automations as work changes",
          "basis": "Open Settings → Scheduled tasks"
        }
      ]
    },
    "speakerNotes": "About one minute. These are the automation capabilities built into the Harness, with examples any user can configure. Open Settings → Scheduled tasks, write the task instructions, and choose the project, model, computer, and schedule. Fixed-time tasks use that computer’s time zone. Examples include morning email and calendar briefs, recurring reports, progress checks, or a summary of overnight work. For event-driven work, another system calls a webhook to start the saved task. A GitHub pull request or failed build are examples; the external system and webhook need to be connected. Public webhook URLs require a managed T3 Connect tunnel. Tasks use the tools, accounts, and skills you enable, with the permissions and approval settings you choose. They can post to an existing thread or start a new one each run. You can edit, pause, resume, delete, or run scheduled tasks immediately; webhook tasks start from their incoming event. The computer running a local task needs to stay awake with the Harness running. The scheduling and webhook capabilities are documented in both Stable 0.4.1 and the October 30 Nightly build. The examples illustrate tasks users can set up; they are not preconfigured workflows or guaranteed outcomes. Source: https://github.com/dbalders/TritonAI-Harness/blob/v0.4.2-nightly.20261030.115/docs/user/project-settings.md#scheduled-tasks-on-mobile. Examples also discussed in the October 30 AI Use Case Office Hours: https://mediaspace.ucsd.edu/media/AI+Use+Case+Office+Hours/1_41rf5xlo, from 11:00.",
    "managerSummary": "Built-in scheduling, event triggers, tools, results, and task controls anyone can configure"
  },
  {
    "id": 5034,
    "slug": "techcom-directory-demo",
    "type": "video",
    "title": "Faculty Expertise Directory",
    "subtitle": "A research-support team built a tool that turns a research need into faculty leads to review.",
    "content": [],
    "audiences": [
      "tech-community"
    ],
    "managerSection": "Tech Community",
    "section": {
      "part": 4,
      "total": 4,
      "label": "What people build"
    },
    "managerSummary": "Tech Community copy of cabinet-directory-demo",
    "durationSeconds": 38,
    "videoSrc": "/media/cabinet/cabinet-directory-live.mp4",
    "poster": "/media/cabinet/cabinet-directory-live-poster.jpg",
    "releaseContext": {
      "channel": "pilot",
      "label": "Faculty Expertise Directory · In development",
      "captureNote": "Live web app · Sample query · Profiles and matches need review"
    },
    "recording": {
      "label": "Enter Expertise → plain-language request → analysis → opportunity summary → ranked faculty",
      "format": "Continuous live recording (Oct 10), waits sped up, request zoomed, top match highlighted • silent",
      "mediaStem": "cabinet-directory-live",
      "status": "captured and reviewed"
    },
    "speakerNotes": "About 38 seconds (6s intro + 32s clip). Live recording of the Faculty Expertise Directory (directory.apps.ucsd.edu; the app still shows its earlier name, Faculty Finder), Oct 10. 0:00–0:08 a plain-language request typed into Enter Expertise (zoomed): researchers in coastal flooding, sea-level rise, climate adaptation, and data-driven methods for protecting coastal communities. 0:08–0:12 the analysis runs (sped up 3x). 0:12–0:17 an opportunity summary with themes. 0:17–0:32 ranked Aligned Faculty; the top match is highlighted with its score (92) and the breakdown: expertise, methods, track record, plus a one-paragraph rationale. Moved from vertical solutions to Part 3 as a citizen developer project (Brett, Oct 10). After the successful VCRI demonstration with Faith and Corey, Nicole's team continues development and is planning the rollout; arts and humanities coverage is the focus (public-source data has gaps). Scores need human review; don't describe ranking as an institutional faculty evaluation. Confirm the final name with Nicole.",
    "videoLoop": false,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "demoOnly": true,
    "layout": "cabinet-demo",
    "intro": {
      "sideVideo": true,
      "videoWide": true,
      "kicker": "Citizen developer project",
      "title": "Faculty Expertise Directory",
      "label": "Faculty Expertise Directory · research need to faculty leads",
      "setup": "A research-support team built this to match a research or funding need to UC San Diego faculty with the right expertise. It is planning its rollout after a successful VCRI demo.",
      "watchFor": "A plain-language expertise request becomes a summary and ranked faculty leads for a person to review.",
      "seconds": 6
    }
  },
  {
    "id": 5035,
    "slug": "techcom-passport-demo",
    "type": "video",
    "layout": "cabinet-demo",
    "title": "Passport Services check-in",
    "subtitle": "Department staff define the workflow; a supported app carries it through.",
    "content": [],
    "audiences": [
      "tech-community"
    ],
    "managerSection": "Tech Community",
    "section": {
      "part": 4,
      "total": 4,
      "label": "What people build"
    },
    "durationSeconds": 26,
    "recording": {
      "label": "Location → walk-in → contact details → readiness checks → check-in complete",
      "format": "One continuous take, sped up (2x through the form, 1.4x through the readiness checks) • silent for presenter voice-over",
      "mediaStem": "cabinet-passport-flow",
      "status": "captured and reviewed"
    },
    "speakerNotes": "About 25 seconds: five-second intro card, then a 20-second recording (sped up from 35 seconds, Oct 10). Voice-over: the people who run a service understand its bottlenecks. Passport turns that knowledge into check-in, readiness prompts, and a clear next step. Don't narrate every field. Capture: the real application source in a local copy (127.0.0.1) backed by a throwaway copy of the demo database, with a fictional walk-in visitor, Jordan Rivera, 858-555-0142. No production queue, real visitor records, or eligibility decision. The clip covers the visitor flow, not staff reporting. The official use-case source documents Passport Services/IPPS workflow design and AI-assisted development with specialists preparing production; do not claim our Harness built it. Nikki's October 8 email confirms the Citizen Developer program context. Recorded October 9, 2026 as one continuous take: a headless Chromium session scripted with Playwright, captured frame by frame through the DevTools screencast at 2560x1440 and sped up to 20 seconds on Oct 10; no cuts, held frames, crops, or digital zoom. The cursor is drawn over the real mouse events so the room can follow it. Recording scripts: ~/dev/cabinet-recapture-20261009.",
    "videoLoop": false,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "managerSummary": "Tech Community copy of cabinet-passport-demo",
    "videoSrc": "/media/cabinet/cabinet-passport-flow.mp4",
    "poster": "/media/cabinet/cabinet-passport-flow-poster.jpg",
    "releaseContext": {
      "channel": "stable",
      "label": "Passport · Production service",
      "captureNote": "Local copy of the app source • fictional visitor • no live queue"
    },
    "demoOnly": true,
    "intro": {
      "sideVideo": true,
      "videoWide": true,
      "kicker": "department-designed service",
      "title": "Passport Services check-in",
      "label": "Passport Services · visitor check-in",
      "setup": "Passport Services staff designed the visitor flow they needed: check in, answer readiness questions, and get a clear next step.",
      "watchFor": "The readiness questions that catch a missing photo, ID, or fee before the counter.",
      "seconds": 5
    }
  },
  {
    "id": 5036,
    "slug": "techcom-class-planner-demo",
    "type": "video",
    "title": "Class Planner: compare course schedules",
    "subtitle": "Class Planner helps students compare schedules and check the walk between classes.",
    "content": [],
    "audiences": [
      "tech-community"
    ],
    "managerSection": "Tech Community",
    "durationSeconds": 40,
    "videoSrc": "/media/cabinet/cabinet-class-planner-guided-fast.mp4",
    "poster": "/media/cabinet/cabinet-class-planner-guided-poster.jpg",
    "videoLoop": false,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "demoOnly": true,
    "managerSummary": "Tech Community copy of cabinet-class-planner-demo",
    "recording": {
      "label": "Guide → auto planning with later starts → three courses → compare schedules → details and walking map",
      "format": "One continuous take with guided highlights and zooms; zoom/highlight moments at real speed, course entry and transitions sped up 1.8–2.5x (Oct 10) • silent for presenter voice-over",
      "mediaStem": "cabinet-class-planner-flow",
      "status": "captured and reviewed"
    },
    "releaseContext": {
      "channel": "stable",
      "label": "Live Class Planner web app",
      "captureNote": "Public course data • fresh browser session • no sign-in or enrollment"
    },
    "speakerNotes": "Side-by-side slide (Brett, Oct 12): the overview sits on the left while the recording loops on the right; no separate demo slide. About 40 seconds: a six-second intro card, then a 34-second recording (sped up Oct 10, slower during the zoomed highlights). Voice-over: Class Planner turns a list of courses into schedule options students can compare, then brings section details and the walk between classes into one place. Connect it to the builder story: a focused campus app made a recurring student task easier. Use Kevin's framing: built quickly, robust usage, now extended by student developers. That is presenter-provided framing, not a verified personnel history; do not name builders or say the original development used TritonAI Harness. Capture: the live public app (FA26) in a fresh browser profile, light theme. Sequence: guide page, Open Class Planner, Auto planning, Later starts, then MATH-010A, CSE-008A and COGS-001, two alternative schedules in the condensed week, Details, and Map. No student identity, sign-in, TSS booking, enrollment, or shared schedule. Seat counts and walking estimates are live data at capture time; a generated option is not a guarantee, and booking is completed in TSS. Recorded October 9, 2026 as one continuous take: a headless Chromium session scripted with Playwright, captured frame by frame through the DevTools screencast at 2560x1440 and then sped up between the zoomed highlights (Oct 10). No cuts or held frames. The cursor is drawn over the real mouse events so the room can follow it. Recording scripts: ~/dev/cabinet-recapture-20261009. Source: https://classplanner.apps.ucsd.edu/ Guided edit Oct 9: highlights and zooms on Auto planning, Later starts, the schedule switcher, and the walk between classes (spec_cp.json).",
    "section": {
      "part": 4,
      "total": 4,
      "label": "What people build"
    },
    "intro": {
      "sideVideo": true,
      "videoWide": true,
      "kicker": "Live public app",
      "title": "Class Planner: compare course schedules",
      "label": "Class Planner · courses to schedule options",
      "setup": "Students list the courses they need. Class Planner builds schedule options to compare, with section details and the walk between classes.",
      "watchFor": "Three courses and a later-start preference become ranked schedules and a walking map.",
      "seconds": 6
    }
  },
  {
    "id": 5037,
    "slug": "techcom-class-planner-utilization",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "Class Planner daily use",
    "subtitle": "Daily users across the summer 2026 enrollment passes.",
    "content": [],
    "figure": {
      "id": "class-planner-usage",
      "alt": "Line chart of daily users, July 18 to September 20, 2026, on a square-root axis. TritonGPT Class Planner peaks at 3.96k on July 21; the standalone Class Planner peaks at 8.43k on September 1. Spikes line up with enrollment passes on Aug 3, Aug 10, Aug 17, Aug 31 and Sep 8."
    },
    "managerLabel": "Class Planner daily use",
    "managerSummary": "Tech Community copy of cabinet-class-planner-utilization",
    "audiences": [
      "tech-community"
    ],
    "managerSection": "Tech Community",
    "section": {
      "part": 4,
      "total": 4,
      "label": "What people build"
    },
    "durationSeconds": 30,
    "speakerNotes": "Thirty seconds. The same utilization chart used in the PK view: daily usage July 18–September 20, 2026. Explain that it demonstrates demand for the student service during enrollment passes. The two series use different measures: distinct authenticated TritonGPT accounts per day and estimated standalone visitors from Plausible. Peaks are 3.96k and 8.43k respectively; do not add them or call either a campus-wide count of unique students. This is a historical period, not October usage. Keep the original square-root-axis disclosure and source note. Transition: agents can build much bigger systems too; next, an HR system rebuilt in months."
  },
  // chancellor view (generated)
  {
    "id": 5101,
    "slug": "chancellor-title",
    "type": "title",
    "layout": "title-hero",
    "content": [],
    "title": "AI for Analyst Work",
    "subtitle": "Skunkworks phase · Testing AI for campus reports and questions",
    "conference": "Office of the Chancellor · Tuesday, November 3, 2026",
    "arc": [
      {
        "label": "Build the report",
        "note": "TritonAI Harness"
      },
      {
        "label": "Answer the question",
        "note": "TritonAI Insights"
      },
      {
        "label": "Check the work",
        "note": "Compare with source reports"
      }
    ],
    "durationSeconds": 15,
    "speakerNotes": "Fifteen seconds. On October 12 the cabinet saw the TritonAI roadmap. Today is the follow-up: can AI take on the work analysts do? Two showcases, then what is checked, what it means for analyst work, and the decision in front of us.",
    "audiences": [
      "chancellor"
    ],
    "managerSection": "Chancellor"
  },
  {
    "id": 5102,
    "slug": "chancellor-the-question",
    "type": "content",
    "layout": "cabinet-outline",
    "compact": true,
    "title": "How UC San Diego supports analytics",
    "subtitle": "Campus analysts build reports on shared, governed data from the Activity Hubs.",
    "content": [
      {
        "heading": "Shared data and support",
        "text": "The Activity Hubs curate student, employee, financial, research and facilities data. IT Services supports the hubs, Tableau and Cognos. Data stewards approve developer access by domain."
      },
      {
        "heading": "Analysts across campus build reports",
        "text": "Report developers use Tableau and Cognos to turn campus data into reports and dashboards for their teams and the university."
      },
      {
        "heading": "Institutional Research has a separate reporting setup",
        "text": "Institutional Research uses its own SQL Server environment for student reporting and can pull data from all Activity Hub views into it."
      },
      {
        "heading": "People find and use reports",
        "text": "The Business Analytics Hub helps people find published reports and request access. When a new question comes up, an analyst can adapt a report or run a new analysis."
      }
    ],
    "section": {
      "part": 1,
      "total": 3,
      "label": "Campus context"
    },
    "durationSeconds": 60,
    "speakerNotes": "IT Services provides the shared data and tools. Data stewards set access rules for their domains. Analysts across campus bring local knowledge and build the reports people rely on. The Activity Hubs are where developers get governed data. Institutional Research can use all Activity Hub views and pull their data into its own SQL Server reporting environment. The Tableau demo uses the Student Activity Hub. Institutional Research’s published cohort count gives us a benchmark. The Business Analytics Hub is where people go to find reports and request access. That is the model behind both demos: can AI help analysts build reports and help people find answers in the reports we already have? References: https://blink.ucsd.edu/technology/bi/activity-hubs/ and https://blink.ucsd.edu/technology/bi/services/index.html.",
    "audiences": [
      "chancellor"
    ],
    "managerSection": "Chancellor"
  },
  {
    "id": 5104,
    "slug": "chancellor-what-we-built",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "What we built in two weeks",
    "subtitle": "Two skunkworks experiments with campus data: build a report and answer a question.",
    "content": [],
    "columns": [
      {
        "label": "TritonAI Harness · reports",
        "items": [
          {
            "heading": "TritonAI Harness",
            "text": "Staff download the Harness to their computers. The app brings AI agents and the tools they use into one workspace."
          },
          {
            "heading": "Computer use",
            "text": "This Harness capability lets an agent read the screen and operate an application with the mouse and keyboard."
          },
          {
            "heading": "Builds the report in Tableau",
            "text": "From a prompt, the agent uses governed campus data to write calculations, build charts and assemble a Tableau dashboard."
          }
        ]
      },
      {
        "label": "TritonAI Insights · answers",
        "items": [
          {
            "heading": "Plain-English questions",
            "text": "Research, Finance, Workforce, Students, Rankings, and questions across them."
          },
          {
            "heading": "From governed campus data",
            "text": "Built from the reports the campus already runs in Tableau and Cognos."
          },
          {
            "heading": "Checked answers",
            "text": "Prepared answers are checked against their source reports and marked Ready."
          }
        ]
      }
    ],
    "section": {
      "part": 2,
      "total": 3,
      "label": "Skunkworks phase"
    },
    "durationSeconds": 60,
    "speakerNotes": "One minute. Insights started October 15 as a research indirect-cost explorer and grew domain by domain from existing Tableau and Cognos reports; the Ready count was 152 at the October 21 full regression. In the demo, computer use means the agent reads the Tableau screen, clicks menus, types formulas and uses the results on screen to decide what to do next. Next: the Harness builds a report on screen, then how an Insights answer is checked and the live demonstration.",
    "audiences": [
      "chancellor"
    ],
    "managerSection": "Chancellor"
  },
  {
    "id": 5107,
    "slug": "chancellor-harness-report",
    "audienceOverrides": {"evc-briefing-dec-2026":{"section":{"part":3,"total":4,"label":"While it builds"},"title":"What the Harness is doing right now","subtitle":"A recorded build of IR’s Undergraduate Degree Recipients report. About 20 minutes of work, shown in two and a half.","intro":{"kicker":"While the live build runs · a recorded build","title":"What the Harness is doing right now","setup":"Graduate Enrollment Trends is building live on the other screen. This recording shows the same kind of build start to finish: one request, then IR’s Undergraduate Degree Recipients report rebuilt as a Tableau dashboard.","watchFor":"The agent driving Tableau: the counting rules it writes, the charts taking shape, and the saved draft. The clock in the corner is real elapsed time.","seconds":7},"speakerNotes":"About two and three-quarter minutes: a 7-second intro card, then the 2:32 recording (silent; you narrate). Play it right after the live build starts, so she sees the whole arc without waiting 20 minutes; this time comes out of the setup that follows, so the block stays at 15 minutes. Middle of the frame: the Harness agent’s steps. Right: Tableau on the development server, operated by the agent through computer use. The clock at the bottom right is real elapsed time from the moment the request was sent. Say what it is doing in plain words: it opens the governed student degree data, writes the counting rules (each student once a year, in the school of the first degree), builds the campus and school charts, assembles the dashboard, and saves a draft. Recorded November 8; all five years landed within 2 percent of IR’s published totals. It also doubles as the fallback if the live build stalls. Then glance at the live build and move on."},"ir-demo":{"section":{"part":2,"total":3,"label":"While it builds"},"title":"What the Harness is doing right now","subtitle":"A recorded build of IR’s Undergraduate Degree Recipients report. About 20 minutes of work, shown in two and a half.","intro":{"kicker":"While the live build runs · a recorded build","title":"What the Harness is doing right now","setup":"The live build is running on the other screen. This recording shows the same kind of build from start to finish: one request, then IR’s Undergraduate Degree Recipients report rebuilt as a Tableau dashboard.","watchFor":"The agent in the middle driving Tableau on the right: the counting rules it writes, the charts taking shape, and the saved draft. The clock in the corner is real elapsed time.","seconds":7},"speakerNotes":"About two and three-quarter minutes: a 7-second intro card, then the 2:32 recording (silent; you narrate). Play this right after the live build starts, so the room sees the whole arc without waiting 20 minutes. Middle of the frame: the Harness agent’s steps. Right: Tableau on the development server, operated by the agent through computer use. The clock at the bottom right is real elapsed time from the moment the request was sent. Say what it is doing in plain words: it opens the governed student degree data, writes the counting rules (each student once a year, in the school of the first degree), builds the campus and school charts, assembles the dashboard, and saves a draft. Recorded November 8. All five years landed within 2 percent of IR’s published totals. Then glance at the live build and move to setup."}},
    "type": "video",
    "layout": "cabinet-demo",
    "videoSrc": "/media/chancellor/chancellor-harness-undergrad-degrees.mp4",
    "poster": "/media/chancellor/chancellor-harness-undergrad-degrees-poster.jpg",
    "videoLoop": false,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "demoOnly": true,
    "title": "The Harness builds the report",
    "subtitle": "The Harness starts with one request and rebuilds IR's Undergraduate Degree Recipients report as a dashboard in Tableau.",
    "content": [
      {
        "heading": "Uses the governed source",
        "text": "Opens SAH-Degree-View and builds the workbook as an analyst would."
      },
      {
        "heading": "Writes the formulas",
        "text": "Counts each student once a year, in the school of their first degree, on screen in Tableau."
      },
      {
        "heading": "Checks against IR",
        "text": "All five years within 2% of IR's published totals; 2024-25 is 9,775 against IR's 9,596."
      },
      {
        "heading": "Aggregates only",
        "text": "No student-level data on any chart; schools under 10 recipients not shown; nothing downloaded."
      }
    ],
    "recording": {
      "label": "Request → governed source and counting rules → campus and school charts → dashboard → finished draft",
      "format": "Highlights from one continuous screen recording, with a real elapsed-time clock and zooms on Tableau and the agent's pointer · 2 minutes 32 seconds · silent for presenter voice-over",
      "mediaStem": "chancellor-harness-undergrad-degrees",
      "status": "captured November 8, 2026 (fourth take, full-width panel); highlights cut reviewed"
    },
    "intro": {
      "kicker": "Skunkworks demo · TritonAI Harness",
      "title": "The Harness builds the report",
      "setup": "One request: rebuild IR's Undergraduate Degree Recipients report as a visual dashboard in Tableau, from the governed student data source, saved as a draft.",
      "watchFor": "The agent in the middle driving Tableau on the right: the counting rules it writes, the charts and dashboard taking shape, and the finished draft. The clock in the corner shows real elapsed time.",
      "seconds": 7
    },
    "section": {
      "part": 2,
      "total": 3,
      "label": "Skunkworks phase"
    },
    "durationSeconds": 159,
    "speakerNotes": "About two and three-quarter minutes: a 7-second intro card, then the 2:32 video (silent; you narrate). Middle: the TritonAI Harness agent's steps. Right: Tableau on the development server, operated by the agent. The clock at bottom right is real elapsed time from the moment the request was sent; it matches the Harness's own \"Working for\" timer. Timeline: 0:00 title; 0:05 the one-sentence request; 0:12 minute 0, it opens IR's published report to see what it shows; 0:20 minute 2, it connects to the governed degree source (SAH-Degree-View) and writes the counting rules; 0:32 minute 6, slowed down: the agent's small pointer finds each field and drops it on the chart (year, recipients, the 2024-25 highlight); 0:59 the five campus totals; 1:09 minute 12, the 2024-25 school chart, schools under 10 left off; 1:36 minute 14, it double-clicks each sheet onto the dashboard and sets the size; 2:05 minute 18, the draft is saved to a personal space and opened as readers see it; 2:20 the finished dashboard, done in 19 minutes 57 seconds; 2:27 end card. These are highlights of one real, uninterrupted run, played at one to four times speed between jumps; the minutes in between are cut, not staged. One request, no follow-up instructions. Two hand actions, neither in the build: the Tableau panel was widened before the request was sent, and in the first minute the panel was switched to the browser tab the agent had opened. Thread titles in the Harness sidebar are blurred. The AI model was GPT-6.1 Sol through the TritonAI Harness. Narration: this is the request an analyst gets; the agent reads IR's report, knows the governed data and Tableau, writes the counting rules and builds the charts. If asked: (1) every year is within 2% of IR; 2024-25 runs 179 degrees high (1.87%), plausibly degrees posted after IR's January 23, 2026 data date, not confirmed. (2) School counts were checked the same morning: all 45 school-year cells within tolerance; largest gap Social Sciences 2024-25, 3,898 vs 3,809. (3) Schools with fewer than 10 recipients are left off the chart. Transition: a report is one kind of analyst work; most requests are a question that needs an answer, which is where Insights comes in.",
    "audiences": [
      "chancellor"
    ],
    "managerSection": "Chancellor"
  },
  {
    "id": 5112,
    "slug": "chancellor-tableau-mechanics",
    "type": "video",
    "layout": "cabinet-demo",
    "videoSrc": "/media/chancellor/chancellor-tableau-mechanics-v6-director.mp4",
    "poster": "/media/chancellor/chancellor-tableau-mechanics-v6-director-poster.jpg",
    "captionsSrc": "/media/chancellor/chancellor-tableau-mechanics-v6-director.vtt",
    "captionsDefault": false,
    "videoLoop": false,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "demoOnly": true,
    "title": "Undergraduate success at UC San Diego",
    "subtitle": "How many first-year students started at UC San Diego, and how many graduated within four or six years?",
    "recording": {
      "label": "Prepared measures → charts → dashboard layout → college highlighting → saved report",
      "format": "Real screen recording with native cursor · edited to 1 minute 35 seconds · silent for presenter narration",
      "mediaStem": "chancellor-tableau-mechanics-v6-director",
      "status": "captured; revised edit ready for review"
    },
    "intro": {
      "kicker": "Skunkworks demo · Student success dashboard",
      "title": "Undergraduate success at UC San Diego",
      "setup": "See how many first-year students started each fall and how they were spread across UC San Diego’s colleges. Compare the share who graduated within four or six years.",
      "watchFor": "Select a college to see it highlighted across all four charts.",
      "seconds": 5
    },
    "section": {
      "part": 2,
      "total": 3,
      "label": "Skunkworks phase"
    },
    "durationSeconds": 100,
    "speakerNotes": "Second video; preserve the preceding Harness recording. The heading now names the dashboard and describes its purpose: entering-class trends, college composition and graduation outcomes. This dashboard was built by Codex operating Tableau through native computer use. It is not TritonAI Harness or a campus-hosted model. Re-recorded November 2, 2026 as a continuous 55-minute screen capture at 30 fps with the real cursor enabled. The 1:35 director cut incorporates two agent reviews for visual direction and audience readability. It opens on the completed dashboard, then shows genuine measure, College and worksheet drags before returning to the saved result. Selective crops enlarge the active controls; three larger phase captions replace fifteen technical micro-headings. The incomplete KPI band is outside the frame during assembly. A clean Sixth College highlight from the same saved viewer is inserted after the genuine recorded selection so the tooltip does not cover the result. The cut ends on the unobstructed full dashboard. Playback varies from about 0.8x to 4x; no cursor path or UI action is invented. The earlier 1:45 and 3:02 cuts are retained for comparison. Per Brett's review, the upper-right recording attribution and speed overlay were removed; the edit details remain here. No cursor path or Tableau interaction is reconstructed. The governed source and calculated measures were prepared beforehand; the charts, layout, source notes and highlight action were built through the Tableau UI. The edited runtime is not elapsed build time and does not establish a measured speed advantage over a human analyst. The video focuses on mechanics, not findings. It uses live SAH-RetentionCensus-View and distinct-student cohort counts. Comparison: Fall 2020 and Fall 2021 four-year graduation; six-year graduation: Fall 2019. Campus counts include unassigned college; named-college rate comparisons exclude it. Cohort counts: 6,022 / 6,445 / 7,543 / 6,545 for Fall 2019–2022. Graduation rates are provisional and may differ from Institutional Research. The new private workbook, Undergraduate success dashboard — cursor demonstration, is saved in Personal Space (7302); dashboard view 47321. The saved viewer and cross-chart Sixth College highlight were verified. No broader Tableau sharing was added.",
    "audiences": [
      "chancellor"
    ],
    "managerSection": "Chancellor"
  },
  {
    "id": 5113,
    "slug": "chancellor-insights-origin",
    "type": "content",
    "layout": "cabinet-outline",
    "content": [],
    "section": {
      "part": 2,
      "total": 3,
      "label": "Skunkworks phase"
    },
    "durationSeconds": 55,
    "audiences": [
      "chancellor"
    ],
    "managerSection": "Chancellor",
    "title": "Finding answers in the reports we already have",
    "actionLink": {
      "href": "https://idc-explorer.vercel.app/",
      "label": "Open TritonAI Insights"
    },
    "subtitle": "Reports answer questions and help us forecast. Finding the right report can be the hardest part.",
    "columns": [
      {
        "label": "What we learned",
        "items": [
          {
            "heading": "Which report answers my question?",
            "text": "The answer may already exist. People still have to know which report to open, which filters to use and how the measures are defined."
          },
          {
            "heading": "A follow-up can mean another search",
            "text": "A dashboard is built around a set of questions. A different time period, comparison or domain may send the reader looking for another report."
          }
        ]
      },
      {
        "label": "Skunkworks phase",
        "items": [
          {
            "heading": "A Cabinet-level proof of concept",
            "text": "TritonAI Insights is a skunkworks project that lets Cabinet members ask in plain language and follow up using reports and data the campus already has."
          },
          {
            "heading": "Two ways to ask",
            "text": "Prequalified questions have answers verified against source reports. Freeform questions are exploratory and their answers are unverified."
          }
        ]
      }
    ],
    "speakerNotes": "Studying analysts’ work surfaced a problem for the people who use reports. Reports answer questions and support forecasts, but readers first have to find the report that fits. Insights tests whether an AI layer can ease that search and give people more flexibility to ask follow-ups using existing sources. The Cabinet proof of concept helps us evaluate whether the approach could support a pilot."
  },
  {
    "id": 5114,
    "slug": "chancellor-insights-architecture",
    "type": "content",
    "layout": "cabinet-outline",
    "content": [],
    "section": {
      "part": 2,
      "total": 3,
      "label": "Skunkworks phase"
    },
    "durationSeconds": 55,
    "audiences": [
      "chancellor"
    ],
    "managerSection": "Chancellor",
    "title": "How Insights answers a question",
    "subtitle": "The skunkworks prototype connects questions to campus data and shows its sources.",
    "note": "Reports can define the same KPI differently. Freeform answers can sound convincing and are unverified. For official use, confirm the definition and figure with the data steward.",
    "columns": [
      {
        "label": "1 · Ask a question",
        "items": [
          {
            "heading": "Start with a question",
            "text": "Ask in plain language about one domain or across domains where the sources support it."
          },
          {
            "heading": "Cabinet-level access",
            "text": "Access is granted to the prototype as a whole. Approved participants have the same access within it."
          }
        ]
      },
      {
        "label": "2 · Query the data",
        "items": [
          {
            "heading": "Read live data where covered",
            "text": "Insights queries SAP HANA where live coverage is available. Report snapshots serve as a backstop for metrics calculated in the reports themselves and for gaps in live coverage."
          },
          {
            "heading": "Combine sources where supported",
            "text": "Restricted, read-only queries can bring together results from multiple domains."
          }
        ]
      },
      {
        "label": "3 · Show the evidence",
        "items": [
          {
            "heading": "Build the answer from query results",
            "text": "The answer identifies its sources and available dates. The same results drive the table and any suitable chart."
          },
          {
            "heading": "Make verification visible",
            "text": "Prequalified answers are verified. Freeform answers are exploratory and unverified."
          }
        ]
      }
    ],
    "speakerNotes": "This Cabinet-level skunkworks project is a proof of concept to evaluate for a pilot. Access is granted to the prototype as a whole, without granular permissions within it. The agent uses a field catalog and query limits to plan which sources to query. Live HANA reads are preferred where covered. Prepared report snapshots are the backstop when a metric is calculated inside the report itself or live data is unavailable. For a hypothetical question such as ‘Show salary and fringe charges by fiscal year,’ the answer, table and chart would use the same query results. Retrieval time and upstream refresh time are distinct Two reports can use the same KPI name and count different populations, apply different filters or use different reporting dates. For example, retention can vary with which students are included and when enrollment is measured. Some calculations live inside Tableau or Cognos reports, so a direct query may produce a different figure. Prepared answers are checked against their source reports. Freeform answers are exploratory and can sound convincing even when the figure is wrong. For official reporting or decisions, review the source, definition and data date. Ask the responsible data steward to confirm which figure to use when reports disagree.",
  },
  {
    "id": 5115,
    "slug": "chancellor-insights-walkthrough",
    "type": "video",
    "layout": "cabinet-demo",
    "videoSrc": "/media/chancellor/chancellor-insights-walkthrough.mp4",
    "poster": "/media/chancellor/chancellor-insights-walkthrough-poster.jpg",
    "captionsSrc": "/media/chancellor/chancellor-insights-walkthrough.vtt",
    "captionsDefault": false,
    "videoMuted": false,
    "videoLoop": false,
    "videoClearNav": false,
    "videoAutoPlay": true,
    "hideDemoBadge": true,
    "demoOnly": true,
    "title": "Using TritonAI Insights",
    "subtitle": "A narrated five-minute guide for the Chancellor and Cabinet.",
    "recording": {
      "label": "What's behind it → ask a question → read the answer → ask in your own words → follow up → across areas and rankings → using it well",
      "format": "Narrated walkthrough built from captures of the live site · 5 minutes 21 seconds · AI voice · captions available",
      "mediaStem": "chancellor-insights-walkthrough",
      "status": "final"
    },
    "intro": {
      "kicker": "Walkthrough · TritonAI Insights",
      "title": "Using TritonAI Insights",
      "setup": "A narrated five-minute guide for Cabinet members: what Insights is built on, how to ask a question and read the answer, and how to use it well.",
      "watchFor": "Ready answers, checked in advance, versus Exploratory answers generated live, and the source and data date shown with every answer.",
      "seconds": 5
    },
    "section": {
      "part": 2,
      "total": 3,
      "label": "Skunkworks phase"
    },
    "durationSeconds": 330,
    "speakerNotes": "Five minutes 21 seconds, narrated with an AI voice; captions are available from the player's CC button. The walkthrough uses captures of the live site at insights.tritonai.ucsd.edu with the signed-in email hidden. It covers what Insights is built on (reports the campus already relies on in Tableau and Cognos, with live campus data warehouse queries for research, finance and workforce where the connections cover the question), a Ready answer (indirect cost recovery), an Exploratory question typed in plain English and answered live, follow-ups, a question across areas and the rankings, and five rules for using it well. Figures shown were checked against the live site before recording. Use it here, or send it to Cabinet members to watch on their own.",
    "audiences": [
      "chancellor"
    ],
    "managerSection": "Chancellor"
  },
  {
    "id": 5111,
    "slug": "chancellor-thank-you",
    "type": "title",
    "layout": "title-hero",
    "content": [],
    "title": "Thank You",
    "subtitle": "Questions about the skunkworks findings?",
    "presenters": [
      {
        "name": "Brett Pollak",
        "title": "Executive Director, IT Services",
        "image": "/media/headshot.jpg",
        "imageScale": 1.6,
        "imagePosition": "center 15%"
      },
      {
        "name": "Kevin Chou",
        "title": "Interim Chief Information Officer",
        "image": "/media/chou.jpg"
      }
    ],
    "linkUrl": "https://tritonai.ucsd.edu",
    "linkLabel": "tritonai.ucsd.edu",
    "durationSeconds": 10,
    "speakerNotes": "Questions. Likely ones: Is this the official number? Where does the AI run? Can it be wrong? Who can see pay by name (signed-in cabinet users only; not on the shared screen)? How fresh is it (each answer shows its data date)?",
    "audiences": [
      "chancellor"
    ],
    "managerSection": "Chancellor"
  },
  /* chancellors-office view (generated) */
  {
    "id": 5301,
    "slug": "co-title",
    "type": "title",
    "layout": "title-hero",
    "content": [],
    "title": "Getting started with the TritonAI Harness",
    "subtitle": "What it is, how to get set up, and what you can do with it",
    "conference": "Office of the Chancellor · Tuesday, November 10, 2026",
    "arc": [
      {
        "label": "What it is",
        "note": "A model that does the work"
      },
      {
        "label": "Get set up",
        "note": "Install, key, first task"
      },
      {
        "label": "Put it to work",
        "note": "Everyday office tasks"
      }
    ],
    "durationSeconds": 15,
    "speakerNotes": "Fifteen seconds. Three parts: what the Harness is, how to get set up, and what you can do with it in an office like this one. Then a live demo.",
    "audiences": [
      "chancellors-office"
    ],
    "managerSection": "Chancellor's Office"
  },
  {
    "id": 5302,
    "slug": "co-chat-and-harness",
    "type": "content",
    "layout": "cabinet-harness-around",
    "harnessAround": {
      "kicker": "What a harness adds",
      "lead": "The Harness adds files, connected tools, memory, and checks around the model so it can carry a task through to a result.",
      "chat": {
        "product": "TritonGPT",
        "name": "Chat app",
        "tagline": "A model answers.",
        "facts": [
          [
            "Best for",
            "Questions, document review, drafting"
          ],
          [
            "Where",
            "In the browser"
          ],
          [
            "Connects to",
            "Campus sources and purpose-built assistants"
          ],
          [
            "You stay in charge",
            "Review the answer before you use it"
          ]
        ]
      },
      "harness": {
        "product": "TritonAI Harness",
        "name": "Harness",
        "tagline": "A model works.",
        "inputs": [
          "files",
          "rules",
          "memory"
        ],
        "actions": [
          "read",
          "edit",
          "verify"
        ],
        "outputs": [
          {
            "icon": "FileText",
            "label": "briefing.docx"
          },
          {
            "icon": "CheckCircle",
            "label": "checked"
          },
          {
            "icon": "ClipboardList",
            "label": "ready to review"
          }
        ],
        "facts": [
          [
            "Best for",
            "Multi-step work that ends in a saved result"
          ],
          [
            "Where",
            "Installed on Mac or Windows; a phone can direct it"
          ],
          [
            "Connects to",
            "Microsoft 365, Google, GitHub, Kuali Build, Lucid, n8n, within your access"
          ],
          [
            "You stay in charge",
            "You set how much it does on its own"
          ]
        ]
      },
      "tone": "dark"
    },
    "title": "TritonGPT and the TritonAI Harness",
    "subtitle": "Give it a task. It works through the steps and brings back a result.",
    "audiences": [
      "chancellors-office"
    ],
    "managerSection": "Chancellor's Office",
    "durationSeconds": 45,
    "content": [
      {
        "heading": "TritonGPT chat workflow",
        "text": "Campus questions, document review, drafting, and purpose-built assistants."
      },
      {
        "heading": "TritonAI Harness workflow",
        "text": "Give it a goal and the files it needs. It uses connected tools, checks the work, and returns a result to review."
      }
    ],
    "speakerNotes": "45 seconds. Most of you know TritonGPT. The difference is who does the middle of the task. In chat you carry things back and forth. In the Harness you describe the result you need, it reads the files, uses the connected tools, produces the document or draft, and checks its work. You still review the result before it goes anywhere.",
    "websiteVisual": "comparison",
    "workflowComparison": {
      "matrixTitle": "A chat answers. The Harness does the work.",
      "matrixLead": "TritonGPT and TritonAI Harness, side by side. You stay in charge of both.",
      "matrixRows": [
        {
          "label": "What it does",
          "icon": "FolderOpen",
          "tritongpt": {
            "title": "Find, understand, draft",
            "detail": "Answers and drafts from campus sources and your files."
          },
          "harness": {
            "title": "Carries a task to a saved result",
            "detail": "Works through project files and checks its work."
          }
        },
        {
          "label": "Best fit",
          "icon": "Target",
          "tritongpt": {
            "title": "Questions, review, drafting",
            "detail": "Campus questions, document review, assistants."
          },
          "harness": {
            "title": "Multi-step work",
            "detail": "Changes files, analyzes data, builds artifacts."
          }
        },
        {
          "label": "What it connects to",
          "icon": "Plug",
          "tritongpt": {
            "title": "Campus sources and assistants",
            "detail": "Websites, knowledge bases, and assistant tools."
          },
          "harness": {
            "title": "Campus tools, within your access",
            "detail": "Microsoft 365, Google Workspace, GitHub, Kuali Build, n8n."
          }
        },
        {
          "label": "Where you work",
          "icon": "Monitor",
          "tritongpt": {
            "title": "In the browser",
            "detail": "Campus-hosted web service."
          },
          "harness": {
            "title": "Installed workspace",
            "detail": "Mac or Windows; a paired phone can direct it."
          }
        },
        {
          "label": "Typical result",
          "icon": "FileCheck",
          "tritongpt": {
            "title": "A sourced answer or draft",
            "detail": "A comparison, summary, or draft text."
          },
          "harness": {
            "title": "A saved deliverable",
            "detail": "A workbook, deck, website change, or workflow."
          }
        },
        {
          "label": "Who stays in charge",
          "icon": "Eye",
          "tritongpt": {
            "title": "You review the response",
            "detail": "Check it before you use it."
          },
          "harness": {
            "title": "You set how much it does alone",
            "detail": "Supervised mode asks before commands and file changes."
          }
        }
      ],
      "title": "Choose the workspace for the task.",
      "lead": "TritonGPT helps you find, understand, and draft. The Harness can carry a task through files, tools, and checks to a result you review.",
      "taskRows": [
        {
          "label": "Best fit",
          "tritongpt": "Campus questions, document review, drafting, and purpose-built assistants.",
          "harness": "Multi-step work that changes files, analyzes data, builds artifacts, or updates an application."
        },
        {
          "label": "Where you work",
          "tritongpt": "Campus-hosted web service; open in a browser.",
          "harness": "Installed Mac/Windows workspace; a paired phone can direct the host."
        },
        {
          "label": "Typical result",
          "tritongpt": "A sourced answer, comparison, or draft to review.",
          "harness": "A saved workbook, briefing deck, checked website change, or workflow to review."
        }
      ],
      "dataRule": "P1–P3 only within approved services and setups; P4 prohibited. Check the service, model route, and use case.",
      "accessRule": "Access follows your account permissions and the abilities enabled for each tool.",
      "verifiedDate": "October 8, 2026",
      "kicker": "The engine",
      "singleView": true
    },
    "section": {
      "part": 1,
      "total": 3,
      "label": "What it is"
    }
  },
  {
    "id": 5308,
    "slug": "co-key-features",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "Key Harness features",
    "subtitle": "What the Harness adds around the model.",
    "content": [],
    "columns": [
      {
        "label": "How it works for you",
        "items": [
          {
            "heading": "Memory",
            "text": "Recalls past work and decisions."
          },
          {
            "heading": "Helper agents",
            "text": "Keep several tasks moving at once."
          },
          {
            "heading": "Automations",
            "text": "Run on a schedule or a trigger."
          },
          {
            "heading": "Computer use",
            "text": "Uses your files, apps, and browser. Off until you turn it on."
          }
        ]
      },
      {
        "label": "Staying on top of work",
        "items": [
          {
            "heading": "Phone access",
            "text": "Start work on a connected computer from your phone."
          },
          {
            "heading": "Ideas",
            "text": "Ready-to-use suggestions drawn from your recent work."
          },
          {
            "heading": "Project overviews",
            "text": "Work in progress, recent updates, and suggested next steps in one place."
          },
          {
            "heading": "Skill recording",
            "text": "Demonstrate a task once, then reuse it."
          }
        ]
      }
    ],
    "section": {
      "part": 1,
      "total": 3,
      "label": "What it is"
    },
    "durationSeconds": 60,
    "speakerNotes": "60 seconds. This is the feature list from the Harness page on tritonai.ucsd.edu, stable release 0.4.1. Two to land for this room: memory, so you do not start over each time, and skill recording, so a task you worked out once becomes repeatable for you or a colleague. Computer use is off by default; you turn it on in Settings › General. Bigger tasks can be split across helper agents that plan, build, and check.",
    "audiences": [
      "chancellors-office"
    ],
    "managerSection": "Chancellor's Office"
  },
  {
    "id": 5309,
    "slug": "co-plugins",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "Included plugins",
    "subtitle": "Turn them on in Settings › Plugins. Each one works within your own account permissions.",
    "content": [],
    "columns": [
      {
        "label": "Everyday work",
        "items": [
          {
            "heading": "Microsoft 365",
            "text": "Reads Outlook mail and calendars. Drafts, calendar changes, and Teams chat are opt-in."
          },
          {
            "heading": "Google Workspace",
            "text": "Reads UC San Diego Drive files: Docs, Sheets, and Slides."
          },
          {
            "heading": "UCSD Assistant",
            "text": "Finds campus information from public UC San Diego sources, with citations."
          },
          {
            "heading": "Lucid",
            "text": "Searches and reads Lucidchart and Lucidspark documents."
          }
        ]
      },
      {
        "label": "Forms, workflows, and projects",
        "items": [
          {
            "heading": "Kuali Build",
            "text": "Inspects apps, forms, documents, and workflows."
          },
          {
            "heading": "n8n",
            "text": "Inspects and designs workflows in UC San Diego’s n8n service."
          },
          {
            "heading": "Jira",
            "text": "Searches and reads issues, comments, and worklogs."
          },
          {
            "heading": "GitHub",
            "text": "Reads repositories and drafts pull requests."
          }
        ]
      }
    ],
    "section": {
      "part": 1,
      "total": 3,
      "label": "What it is"
    },
    "durationSeconds": 45,
    "speakerNotes": "45 seconds. Eight plugins ship with the stable release. For this office the first three matter most: Microsoft 365 for mail and calendar, Google Workspace for Drive files, and UCSD Assistant for policy and campus questions. Microsoft 365 has no send tool. Turning a plugin off removes its access immediately.",
    "audiences": [
      "chancellors-office"
    ],
    "managerSection": "Chancellor's Office"
  },
  {
    "id": 5310,
    "slug": "co-skills",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "Skills",
    "subtitle": "Saved instructions for work you repeat. Browse them in Settings › Skills or the UCSD Skills Library.",
    "content": [],
    "columns": [
      {
        "label": "Built in",
        "items": [
          {
            "heading": "Email and calendars",
            "text": "Meeting briefs, inbox review, and reply drafts."
          },
          {
            "heading": "Documents and spreadsheets",
            "text": "Word, Excel, and PowerPoint files from your material."
          },
          {
            "heading": "Data classification",
            "text": "Checks data against UC Protection Levels P1 through P4."
          },
          {
            "heading": "Record your own",
            "text": "Demonstrate a task, then reuse it or share it with UC San Diego."
          }
        ]
      },
      {
        "label": "From the Skills Library",
        "items": [
          {
            "heading": "Websites and accessibility",
            "text": "Audits pages and documents against WCAG 2.1 AA."
          },
          {
            "heading": "Campus branding",
            "text": "Builds web pages that match UC San Diego standards."
          },
          {
            "heading": "Hosting readiness",
            "text": "Prepares an app for campus hosting review."
          },
          {
            "heading": "Automated code review",
            "text": "Reviews code for defects before it is merged."
          }
        ]
      }
    ],
    "section": {
      "part": 1,
      "total": 3,
      "label": "What it is"
    },
    "durationSeconds": 45,
    "speakerNotes": "45 seconds. The left column is what this room will use. The right column is for people building websites and apps; mention it and move on. Anyone can submit a skill to the library with Share with UCSD.",
    "audiences": [
      "chancellors-office"
    ],
    "managerSection": "Chancellor's Office"
  },
  {
    "id": 5303,
    "slug": "co-get-set-up",
    "audienceOverrides": {"evc-briefing-dec-2026":{"section":{"part":3,"total":4,"label":"While it builds"},"title":"Your own Harness, while it builds","subtitle":"About 10 minutes on your computer. Mac (Apple Silicon) or Windows.","content":[{"heading":"Download the installer","text":"Open TritonAI Installer from tritonai.ucsd.edu › Get Started."},{"heading":"Use your access key","text":"Your approval email has a one-time link to it. Save the key; never email it."},{"heading":"Install and open","text":"Paste the key into the installer and choose Check access & install. Then open TritonAI Harness."},{"heading":"Connect your tools","text":"In Settings › Plugins, turn on Microsoft 365 and sign in with your campus account."},{"heading":"A first task","text":"Ask for a brief on a real meeting this week. It prepares; you review."}],"speakerNotes":"About 10 minutes, hands on, while the report builds (the recorded build and the examples slide take the rest of the 15-minute block). Have her access key approved before the meeting so the key email does not eat the time. On her computer: download the installer, paste the key, choose Check access and install, open the Harness, then turn on Microsoft 365 in Settings › Plugins and sign in with her campus account. Keep the first session in Supervised mode. Lesson from the December 7 setup in the Chancellor’s Office: if the Microsoft 365 sign-in fails, stop and fix the plugin sign-in; do not let the Harness fall back to computer use inside her Outlook, which changed mail settings that time. If a typed prompt does not submit on Windows, restart the Harness once. First task: a meeting brief for a real meeting on her calendar this week. Glance at the live build every few minutes and say one line about where it is. When it finishes, switch to the shared screen: open the saved dashboard, read two or three numbers next to IR’s from the comparison table, and say plainly that IR’s figures remain the official ones and this is a labeled draft in a personal space."},"ir-demo":{"section":{"part":2,"total":3,"label":"While it builds"},"content":[{"heading":"Download the installer","text":"Open TritonAI Installer from the Get Started page."},{"heading":"Have your access key ready","text":"The approval email has a one-time link to your key."},{"heading":"Install and open","text":"Paste the key into the installer and choose Check access & install. Then open TritonAI Harness."},{"heading":"Connect your tools","text":"In Settings › Plugins, turn on Microsoft 365 and sign in with your campus account."}],"speakerNotes":"About 10 minutes, hands on, while the report builds. Have the access key approved and ready before the session so the wait for the key email does not eat the time. On the Executive Vice Chancellor’s computer: download the installer, paste the key, choose Check access and install, open the Harness, then turn on Microsoft 365 in Settings › Plugins and sign in with the campus account. Windows and Mac both work; if a typed prompt does not submit on Windows, restart the Harness once before trying anything else. Glance at the live build every few minutes and say one line about where it is. This is the last slide. After setup, run two first tasks live on the Executive Vice Chancellor’s own mail and calendar in Supervised mode (a meeting brief for a real meeting this week, then a calendar review for next week), then switch back to the finished report: read two or three numbers next to IR’s from the comparison table, and say plainly that IR’s figures remain the official ones and this is a labeled draft."}},
    "type": "content",
    "layout": "cabinet-outline",
    "title": "Get set up in four steps",
    "subtitle": "Start at tritonai.ucsd.edu › Developer APIs › Get Started. Mac (Apple Silicon) or Windows.",
    "content": [
      {
        "heading": "Download the installer",
        "text": "Open TritonAI Installer. You can download it before you have a key."
      },
      {
        "heading": "Request your access key",
        "text": "Submit the access form and say what you plan to use it for. Some requests need approval. The email has a one-time link to your key."
      },
      {
        "heading": "Install and open",
        "text": "Paste the key into the installer and choose Check access & install. Then open TritonAI Harness."
      },
      {
        "heading": "Connect your tools",
        "text": "In Settings › Plugins, turn on Microsoft 365 and sign in with your campus account."
      }
    ],
    "section": {
      "part": 2,
      "total": 3,
      "label": "Get set up"
    },
    "durationSeconds": 60,
    "speakerNotes": "60 seconds. The key is the step that can take time, so request it today. Campus-hosted models carry no recharge for administrative work; cloud models need a chartstring. Save the key when the one-time link opens, and never email it. Microsoft 365 reads Outlook mail and calendars by default; drafts and calendar changes are opt-in. Help: tritonai@ucsd.edu.",
    "audiences": [
      "chancellors-office"
    ],
    "managerSection": "Chancellor's Office"
  },
  {
    "id": 5304,
    "slug": "co-first-task",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "Your first task",
    "subtitle": "The same four moves every time.",
    "content": [
      {
        "heading": "Choose Supervised",
        "text": "It reads freely, then pauses for your approval before it changes a file or uses a write tool."
      },
      {
        "heading": "Describe the result",
        "text": "Say what you want back and which sources to use. Start with nothing sensitive: “Help me outline a meeting agenda.”"
      },
      {
        "heading": "Check what it made",
        "text": "Open the result. Review the sources and confirm owners and dates before you share it."
      },
      {
        "heading": "Save what works",
        "text": "Record the task as a skill so you, or a colleague, can run it again."
      }
    ],
    "section": {
      "part": 2,
      "total": 3,
      "label": "Get set up"
    },
    "durationSeconds": 60,
    "speakerNotes": "60 seconds. Supervised is recommended while you learn; you choose the mode for each chat. The managed default model is hosted on campus. After the first prompt, the Essentials course is about eight minutes and comes with a fictional practice kit. Then switch to the live demo: one request from start to finish in Supervised mode.",
    "audiences": [
      "chancellors-office"
    ],
    "managerSection": "Chancellor's Office"
  },
  {
    "id": 5305,
    "slug": "co-what-you-can-do",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "What you can do with it",
    "subtitle": "It prepares the work. You review it and decide.",
    "content": [],
    "impactTable": {
      "headers": [
        "Task",
        "Uses",
        "What you get back"
      ],
      "rows": [
        {
          "name": "Meeting brief",
          "what": "A meeting and the related email from the past two weeks",
          "status": "Outlook",
          "tone": "live",
          "impact": "Agenda, open questions, follow-ups",
          "basis": "You confirm owners and dates before sharing"
        },
        {
          "name": "Calendar review",
          "what": "Next week’s conflicts, overlaps, and missing travel time",
          "status": "Outlook",
          "tone": "live",
          "impact": "A list of what needs a decision",
          "basis": "Calendar changes are opt-in and need your approval"
        },
        {
          "name": "Reply drafts",
          "what": "Email that still needs an answer",
          "status": "Outlook",
          "tone": "live",
          "impact": "Drafts waiting in your Drafts folder",
          "basis": "There is no send tool; you send it"
        },
        {
          "name": "Find information",
          "what": "Search by topic, person, or rough date",
          "status": "Outlook · Drive",
          "tone": "live",
          "impact": "An answer with its sources",
          "basis": "It compares versions and flags conflicts"
        },
        {
          "name": "Documents",
          "what": "A summary, briefing, or one-page report from your files",
          "status": "Word · Excel · PowerPoint",
          "tone": "live",
          "impact": "A saved file to review",
          "basis": "Ask how it got a number before you trust it"
        },
        {
          "name": "Campus questions",
          "what": "Policies, procedures, and campus services",
          "status": "UCSD Assistant",
          "tone": "live",
          "impact": "An answer with citations",
          "basis": "Public campus sources, no sign-in"
        }
      ]
    },
    "section": {
      "part": 3,
      "total": 3,
      "label": "Put it to work"
    },
    "durationSeconds": 90,
    "speakerNotes": "90 seconds. Don’t read the table. Pick the two rows closest to the room: the meeting brief and the calendar review for anyone who supports a leader’s day, and find information for guidance that is buried in email. I run a version of the first three every day on my own setup: a brief for every meeting each morning, inbox priorities, and reply drafts I review and send myself. Ask which row would save each person the most time.",
    "audiences": [
      "chancellors-office"
    ],
    "managerSection": "Chancellor's Office"
  },
  {
    "id": 5311,
    "slug": "co-hosting",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "When a task becomes a shared app",
    "subtitle": "A skill is often enough for your own work. When colleagues need it too, bring it to ITS for review and hosting.",
    "content": [],
    "figure": {
      "id": "campus-app-hosting",
      "alt": "Four hosting tiers. Tier 0: individual users, about 1,000 apps a year, self-serve on a desktop or sandbox. Tier 1: scattered users, about 200 a year, citizen app risk and scope review, citizen-curated deployment on apps.ucsd.edu, recurring review. Tier 2: many users, about 20 a year, TritonAI tools and rapid development on tritonai.ucsd.edu or ucsd.edu, recurring review. Tier 3: campus-wide, 1 to 5 a year, enterprise architecture and traditional enterprise deployment with iPaaS patterns. Apps escalate or migrate between tiers."
    },
    "audiences": [
      "chancellors-office"
    ],
    "durationSeconds": 30,
    "speakerNotes": "30 seconds. Most of what this office does first will stay at Tier 0: a skill or an automation on your own computer. If something you build becomes a tool colleagues rely on, there is a path: risk and scope review, then hosting on apps.ucsd.edu, with ITS taking on the larger ones. Bring shared apps to intake so ownership, support, access, and hosting are reviewed.",
    "managerSection": "Chancellor's Office",
    "section": {
      "part": 3,
      "total": 3,
      "label": "Put it to work"
    }
  },
  {
    "id": 5306,
    "slug": "co-in-your-control",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "It stays in your control",
    "subtitle": "Limits you set, and limits the campus sets.",
    "content": [
      {
        "heading": "You choose how much it does alone",
        "text": "Supervised pauses for approval before file changes and write actions. Full access is for work you trust."
      },
      {
        "heading": "Connected tools use your own access",
        "text": "Microsoft 365 reads by default. Drafts and calendar changes are opt-in. It cannot send email."
      },
      {
        "heading": "Data rules still apply",
        "text": "Approved for P1 to P3 data, never P4. Files and task history stay on your computer."
      }
    ],
    "section": {
      "part": 3,
      "total": 3,
      "label": "Put it to work"
    },
    "durationSeconds": 45,
    "speakerNotes": "45 seconds. Three separate controls: what your account can reach, what each plugin is allowed to do, and how much the Harness does without asking in a given chat. For first trials in this office, keep individual pay, student records, health data, and privileged legal material out of it.",
    "audiences": [
      "chancellors-office"
    ],
    "managerSection": "Chancellor's Office"
  },
  {
    "id": 5307,
    "slug": "co-thank-you",
    "type": "title",
    "layout": "title-hero",
    "content": [],
    "title": "What would you hand over first?",
    "subtitle": "Start with the 8-minute Essentials course. Help: tritonai@ucsd.edu",
    "presenters": [
      {
        "name": "Brett Pollak",
        "title": "Executive Director, IT Services",
        "image": "/media/headshot.jpg",
        "imageScale": 1.6,
        "imagePosition": "center 15%"
      }
    ],
    "linkUrl": "https://tritonai.ucsd.edu/training/harness/",
    "linkLabel": "tritonai.ucsd.edu/training/harness",
    "durationSeconds": 300,
    "speakerNotes": "Discussion. Go around the room: one recurring task, the sources it may use, and who reviews the result. Request a key today; the Essentials course and practice kit take under half an hour.",
    "audiences": [
      "chancellors-office"
    ],
    "managerSection": "Chancellor's Office"
  },
  /* senate view (generated) */
  {
    "id": 5401,
    "slug": "senate-title",
    "type": "title",
    "layout": "title-hero",
    "content": [],
    "title": "TritonAI Operating Review",
    "subtitle": "How campus AI gets built, proven, and put to work",
    "conference": "Senate-Administration Council · Monday, November 16, 2026",
    "arc": [
      {
        "label": "Teaching and research",
        "note": "AI Tutor and the Faculty Expertise Directory"
      },
      {
        "label": "The Harness",
        "note": "A workspace faculty and staff can use"
      },
      {
        "label": "Foundation",
        "note": "A campus-run gateway, not one vendor"
      }
    ],
    "durationSeconds": 20,
    "speakerNotes": "Twenty seconds. This is a shorter version of what the Chancellor’s Cabinet saw on October 12, with one addition at the Senate chair’s request: the difference between buying a frontier lab’s product and running a campus AI gateway. About 9 minutes of slides, then questions.",
    "audiences": [
      "senate"
    ],
    "managerSection": "Senate-Administration Council"
  },
  {
    "id": 5404,
    "slug": "senate-harness-features",
    "audienceOverrides": {"evc-briefing-dec-2026":{"section":{"part":1,"total":4,"label":"The Harness"},"columns":[{"label":"Features","compact":true,"items":[{"icon":"Brain","heading":"Memory","text":"Recalls past work and decisions"},{"icon":"Bot","heading":"Helper agents","text":"Keep several tasks moving at once"},{"icon":"CalendarClock","heading":"Automations","text":"Run on a schedule or a trigger"},{"icon":"MousePointerClick","heading":"Computer use","text":"Works in your files, apps, and browser"},{"icon":"Smartphone","heading":"Phone access","text":"Start work on a connected computer"},{"icon":"Lightbulb","heading":"Ideas","text":"Suggestions from your recent work"}]},{"label":"Plugins","chips":[{"icon":"Mail","label":"Microsoft 365"},{"icon":"FolderOpen","label":"Google Workspace"},{"icon":"GraduationCap","label":"UCSD Assistant"},{"icon":"ClipboardList","label":"Kuali Build"},{"icon":"ListChecks","label":"Jira"},{"icon":"Github","label":"GitHub"},{"icon":"Network","label":"n8n"},{"icon":"Shapes","label":"Lucid"}],"chipColumns":1,"dense":true},{"label":"Skills","chips":[{"icon":"Mail","label":"Email and calendars"},{"icon":"FileSpreadsheet","label":"Documents and spreadsheets"},{"icon":"BarChart3","label":"Tableau reports"},{"icon":"Tags","label":"Data classification"},{"icon":"Globe","label":"Websites and accessibility"}],"chipColumns":1,"chipExtra":{"icon":"CircleDot","label":"Record your own"},"footnoteIcon":"ShieldCheck","footnote":"Supervised mode pauses for your approval. Files stay on your computer."}],"speakerNotes":"About a minute; this is the stage-setter. Do not read the list. The Harness is UC San Diego’s desktop AI workspace: you hand it real work, and it uses your files and campus tools while you stay in charge. Three columns. Features: what it can do on its own, including memory, helper agents, scheduled automations, and computer use, which is how it will drive Tableau in a few minutes. Plugins: the campus systems it can reach, each within your own account permissions; eight ship with it, and Microsoft 365 is the one you will turn on today. Skills: saved know-how for work that repeats. Some come built in; the Tableau report skill is one our team built and shared; and anyone can record their own and share it with campus. That last point is the thread for the hour: the Tableau skill is one example of people capturing how work is done so the Harness can repeat it. Supervised mode asks before it acts, and files stay on your computer."}},
    "type": "content",
    "layout": "cabinet-outline",
    "title": "Key Harness features",
    "subtitle": "Work in your apps, automate tasks, and reuse what works.",
    "content": [],
    "columns": [
      {
        "label": "Features",
        "compact": true,
        "items": [
          {
            "icon": "Brain",
            "heading": "Memory",
            "text": "Recalls past work and decisions"
          },
          {
            "icon": "Bot",
            "heading": "Helper agents",
            "text": "Keep several tasks moving at once"
          },
          {
            "icon": "CalendarClock",
            "heading": "Automations",
            "text": "Run on a schedule or a trigger"
          },
          {
            "icon": "MousePointerClick",
            "heading": "Computer use",
            "text": "Works in your files, apps, and browser"
          },
          {
            "icon": "Smartphone",
            "heading": "Phone access",
            "text": "Start work on a connected computer"
          },
          {
            "icon": "Lightbulb",
            "heading": "Ideas",
            "text": "Suggestions from your recent work"
          }
        ]
      },
      {
        "label": "Plugins",
        "chips": [
          {
            "icon": "Mail",
            "label": "Microsoft 365"
          },
          {
            "icon": "FolderOpen",
            "label": "Google Workspace"
          },
          {
            "icon": "GraduationCap",
            "label": "UCSD Assistant"
          },
          {
            "icon": "ClipboardList",
            "label": "Kuali Build"
          },
          {
            "icon": "ListChecks",
            "label": "Jira"
          },
          {
            "icon": "Github",
            "label": "GitHub"
          },
          {
            "icon": "Network",
            "label": "n8n"
          },
          {
            "icon": "Shapes",
            "label": "Lucid"
          }
        ],
        "chipColumns": 1,
        "dense": true
      },
      {
        "label": "Skills",
        "chips": [
          {
            "icon": "Mail",
            "label": "Email and calendars"
          },
          {
            "icon": "FileSpreadsheet",
            "label": "Documents and spreadsheets"
          },
          {
            "icon": "Globe",
            "label": "Websites and accessibility"
          },
          {
            "icon": "Tags",
            "label": "Data classification"
          },
          {
            "icon": "Server",
            "label": "Hosting readiness"
          }
        ],
        "chipColumns": 1,
        "chipExtra": {
          "icon": "CircleDot",
          "label": "Record your own"
        },
        "footnoteIcon": "ShieldCheck",
        "footnote": "Supervised mode pauses for your approval. Files stay on your computer."
      }
    ],
    "section": {
      "part": 2,
      "label": "Citizen development"
    },
    "durationSeconds": 60,
    "speakerNotes": "About 60 seconds. This is the Key Harness features list from tritonai.ucsd.edu. Do not read it. For faculty, land three: memory, so a project picks up where it left off; skills, including recording your own so a task you worked out once is repeatable by you or a student; and the plugins, which reach Microsoft 365, Google Workspace, and campus information with your own account access. Then the bottom line, which replaces the earlier controls slide: in Supervised mode it pauses before changing a file or using a write tool; files and task history stay on your computer; and the UC-hosted models do not retain what you send them. Computer use is off until you turn it on. Approved for P1 through P3 data, never P4.",
    "audiences": [
      "senate"
    ],
    "managerSection": "Senate-Administration Council"
  },
  {
    "id": 5402,
    "slug": "senate-product-or-gateway",
    "type": "content",
    "layout": "cabinet-product-gateway",
    "title": "A frontier lab’s product or a campus AI gateway",
    "subtitle": "The difference: what has to move when something changes, and where your data goes.",
    "content": [],
    "productGateway": {
      "product": {
        "name": "A frontier lab’s product",
        "boxLabel": "OpenAI · Anthropic · Google",
        "layers": [
          {
            "icon": "Users",
            "label": "Their app"
          },
          {
            "icon": "MessagesSquare",
            "label": "Your work and data"
          },
          {
            "icon": "Cpu",
            "label": "Their models"
          }
        ],
        "verdict": "Change labs and all three move."
      },
      "gateway": {
        "name": "The TritonAI Gateway",
        "toolsLabel": "Campus tools · your work stays here",
        "tools": [
          "TritonGPT",
          "Harness",
          "Department apps"
        ],
        "hub": "TritonAI Gateway",
        "modelsLabel": "Models · swappable",
        "moreLabel": "+ more",
        "modelGroups": [
          {
            "label": "Hosted at SDSC",
            "models": [
              "GLM",
              "Glimmer"
            ],
            "note": "Data stays at UC San Diego",
            "sovereign": true
          },
          {
            "label": "Frontier labs",
            "models": [
              "Claude",
              "GPT",
              "Gemini"
            ],
            "note": "UC contracts"
          }
        ],
        "verdict": "Change a model and only this layer moves."
      }
    },
    "section": {
      "part": 4,
      "label": "Foundation"
    },
    "durationSeconds": 75,
    "speakerNotes": "About 75 seconds. Added at the Senate chair’s request. Left: a product bought from a frontier lab, such as OpenAI, Anthropic, or Google, is one sealed stack. The app, the work people do in it, and the models all sit with that lab, so chat history, custom assistants, course materials, and habits build up inside it. If the price, the tier, or the model changes, the whole stack has to move. Right: the campus approach separates the layers, and the default models are open models hosted at the San Diego Supercomputer Center on GPUs UC San Diego manages. A prompt, a draft, or a dataset sent to those models is not sent to a third party. That is the sovereign part, and it matters for unpublished research, grant drafts, and anything a faculty member would not hand to an outside company. People work in campus tools; those tools reach models through the TritonAI Gateway with one key; and the models underneath can be swapped. The default campus model changed this fall and people kept using the same tools. This is not an argument against the frontier labs: their models, Claude, GPT, and Gemini, are available through the same front door under UC contracts, as one choice among several. Bottom row, all from the public TritonAI site: 88.6 percent of gateway tokens used self-hosted and internal routes from January through November; UC-hosted models carry no recharge for campus administrative work, with monthly caps; and the service is approved for P1 through P3 data, never P4. Faculty stakes: what happens to a course built around one product when its terms change, and whether a model a study relied on can be retired by a vendor. Speak to any specific systemwide agreement in the room, not on the slide.",
    "audiences": [
      "senate",
      "cabinet"
    ],
    "audienceOverrides": {"cabinet":{"speakerNotes":"About 75 seconds. Left: a product bought from a frontier lab, such as OpenAI, Anthropic, or Google, is one sealed stack. The app, the work people do in it, and the models all sit with that lab, so chat history, custom assistants, and habits build up inside it. If the price, the tier, or the model changes, the whole stack has to move. Right: the campus approach separates the layers. People work in campus tools; those tools reach models through the TritonAI Gateway; and the models underneath can be swapped. The default models are open models hosted at the San Diego Supercomputer Center on GPUs UC San Diego manages, so a prompt, a draft, or a dataset sent to them is not sent to a third party. The default campus model changed this fall and people kept using the same tools. This is not an argument against the frontier labs: Claude, GPT, and Gemini are available through the same front door under UC contracts, as one choice among several. Speak to any specific systemwide agreement in the room, not on the slide."}},
    "managerSection": "Senate-Administration Council"
  },
  /* ir-demo view (generated) */
  {
    "id": 5501,
    "slug": "irdemo-title",
    "type": "title",
    "layout": "title-hero",
    "content": [],
    "title": "AI for Institutional Research Reports",
    "subtitle": "A live TritonAI Harness demonstration",
    "conference": "Executive Vice Chancellor briefing · November 2026",
    "arc": [
      {
        "label": "Pick a report",
        "note": "From ir.ucsd.edu"
      },
      {
        "label": "The Harness builds it",
        "note": "In Tableau, about 20 minutes"
      },
      {
        "label": "Your own Harness",
        "note": "Set up while it builds"
      }
    ],
    "durationSeconds": 15,
    "speakerNotes": "Fifteen seconds. This view has two uses. On Monday, November 16, walk the Chancellor through slide 2, the plan for the session, and confirm he is comfortable with it. In the session with the Executive Vice Chancellor, slides 2 through 6 are the overview, slide 7 plays once the live build is running, and slide 8 is the hands-on setup. The first tasks and the finished report are done live in the Harness, without slides.",
    "audiences": [
      "ir-demo"
    ],
    "managerSection": "IR report demonstration"
  },
  {
    "id": 5502,
    "slug": "irdemo-run-of-show",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "The plan for the session",
    "subtitle": "About 30 minutes. The report builds on one screen while you set up your own Harness.",
    "content": [],
    "impactTable": {
      "headers": [
        "Step",
        "Time",
        "What happens"
      ],
      "rows": [
        {
          "name": "Overview",
          "what": "Five slides",
          "status": "5 min",
          "tone": "pilot",
          "impact": "What the Harness is",
          "basis": "And how it turns one request into a report"
        },
        {
          "name": "Pick a report",
          "what": "Your choice, from ir.ucsd.edu",
          "status": "2 min",
          "tone": "progress",
          "impact": "One sentence starts the build",
          "basis": "On the shared screen, in Tableau"
        },
        {
          "name": "Set up your Harness",
          "what": "On your own computer",
          "status": "10 min · build running",
          "tone": "live",
          "impact": "Install, key, Microsoft 365",
          "basis": "Ready to use when the session ends"
        },
        {
          "name": "Your first tasks",
          "what": "On your own mail and calendar",
          "status": "8 min · build running",
          "tone": "live",
          "impact": "A meeting brief and a calendar review",
          "basis": "It prepares the work; you review it"
        },
        {
          "name": "Back to the report",
          "what": "About 20 minutes after it started",
          "status": "5 min",
          "tone": "progress",
          "impact": "The finished Tableau dashboard",
          "basis": "Its numbers next to IR’s published figures"
        }
      ]
    },
    "section": {
      "part": 1,
      "total": 3,
      "label": "Overview"
    },
    "durationSeconds": 60,
    "speakerNotes": "One minute. This is the slide to walk the Chancellor through on Monday. The point of the design: a report takes about 20 minutes to build, and nobody should sit and watch it. So the build starts early and runs in the background on the shared screen while the Executive Vice Chancellor gets a working Harness of their own, then the session ends on the finished report. Before the session: the IR report skill installed in your Harness; the Tableau plugin turned on in Settings › Plugins; signed in to the Tableau development server inside the Harness browser pane; the Sol 6.1 model selected (the skill was tuned on it); and one full practice build over the weekend from a plain one-sentence request. Confirm your Tableau account can open the student data sources; if a practice build shows no rows, that is an access question for the Tableau administrators, not a skill problem. Have the Executive Vice Chancellor’s access key approved ahead of time. If the live build stalls, the recorded build on slide 7 and a finished practice dashboard in your Tableau personal space are the fallback.",
    "audiences": [
      "ir-demo"
    ],
    "managerSection": "IR report demonstration"
  },
  {
    "id": 5503,
    "slug": "irdemo-how-it-works",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "From one sentence to a Tableau report",
    "subtitle": "A skill taught the Harness how Institutional Research builds its core reports.",
    "content": [],
    "columns": [
      {
        "label": "The request",
        "items": [
          {
            "icon": "MessageSquare",
            "heading": "One plain sentence",
            "text": "“Rebuild IR’s Graduate Enrollment Trends report in Tableau.”"
          },
          {
            "icon": "BookOpen",
            "heading": "A skill for IR reports",
            "text": "The counting rules and check figures for IR’s core reports, learned over practice builds."
          }
        ]
      },
      {
        "label": "The build",
        "items": [
          {
            "icon": "Database",
            "heading": "Governed campus data",
            "text": "The Activity Hubs, the same source campus analysts build on."
          },
          {
            "icon": "MousePointerClick",
            "heading": "Computer use",
            "text": "The agent works Tableau on screen: formulas, charts, dashboard."
          },
          {
            "icon": "Clock",
            "heading": "About 20 minutes",
            "text": "One request, no steering along the way."
          }
        ]
      },
      {
        "label": "The result",
        "items": [
          {
            "icon": "BarChart3",
            "heading": "A saved Tableau dashboard",
            "text": "People with access can reopen it and refresh it. No AI needed."
          },
          {
            "icon": "Scale",
            "heading": "Checked against IR",
            "text": "A table shows its numbers next to IR’s published figures."
          },
          {
            "icon": "ShieldCheck",
            "heading": "A labeled draft",
            "text": "Totals only, small counts hidden, kept in a personal space."
          }
        ]
      }
    ],
    "section": {
      "part": 1,
      "total": 3,
      "label": "Overview"
    },
    "durationSeconds": 60,
    "speakerNotes": "One minute. A skill is a set of written instructions the Harness reads when a request matches it. This one was built over about a week of practice builds: for each core IR report it holds the governed data source, the counting rules, known traps, and IR’s published numbers to check against. Other IR reports are variations on those core ones. Computer use means the agent reads the Tableau screen and uses the mouse and keyboard as an analyst would; nothing is generated outside Tableau. The result is an ordinary Tableau workbook, so it does not depend on AI after it is built. It is saved as a draft on the development server and is not an official IR report.",
    "audiences": [
      "ir-demo"
    ],
    "managerSection": "IR report demonstration"
  },
  {
    "id": 5507,
    "slug": "irdemo-how-it-learned",
    "audienceOverrides": {"evc-briefing-dec-2026":{"section":{"part":2,"total":4,"label":"A Tableau report, built live"}}},
    "type": "content",
    "layout": "cabinet-outline",
    "title": "How the Harness learned IR’s reports",
    "subtitle": "AI practice-built IR’s core workbooks, and each build taught the next.",
    "content": [],
    "columns": [
      {
        "label": "Practice on the core",
        "items": [
          {
            "icon": "Database",
            "heading": "Start with the foundation",
            "text": "Enrollment, degrees, graduation and retention. IR’s other reports build on these."
          },
          {
            "icon": "BarChart3",
            "heading": "Rebuild each in Tableau",
            "text": "AI built each workbook from governed campus data, start to finish."
          }
        ]
      },
      {
        "label": "Learn from each build",
        "items": [
          {
            "icon": "Scale",
            "heading": "Check against IR",
            "text": "Every build was compared with IR’s published numbers."
          },
          {
            "icon": "ClipboardList",
            "heading": "Write down the lessons",
            "text": "Counting rules, traps, and what to do differently next time."
          },
          {
            "icon": "Clock",
            "heading": "Faster each time",
            "text": "First builds ran an hour or more. Rehearsed builds take about 20 minutes."
          }
        ]
      },
      {
        "label": "Build on it",
        "items": [
          {
            "icon": "Brain",
            "heading": "A reusable skill",
            "text": "The lessons are saved as a skill the Harness reads on every request."
          },
          {
            "icon": "Network",
            "heading": "Derivative reports",
            "text": "A new report starts from what the core ones taught."
          },
          {
            "icon": "Lightbulb",
            "heading": "Refined over time",
            "text": "Each build adds to it, and IR’s own rules can sharpen it."
          }
        ]
      }
    ],
    "section": {
      "part": 1,
      "total": 3,
      "label": "Overview"
    },
    "durationSeconds": 60,
    "speakerNotes": "One minute. This is how the skill came to exist. Nobody wrote a program for each report. Over about a week in early November, AI practice-built the workbooks that are foundational to IR’s reporting: enrollment, degrees awarded, graduation and retention, and teaching modality. Most of IR’s other reports are variations on those. Each practice build followed the same loop: build the workbook in Tableau from the governed Activity Hub data, compare the numbers with what IR publishes, work out why any number was off, and write the lesson down. The lessons are plain written instructions: which source to use, how to count each student once, known traps, and IR’s figures to check against. The effect showed quickly. First builds of a report ran an hour or more; by the third practice run of the same report the build took minutes, and a rehearsed build now takes about 20 minutes. Two points for this audience. First, the knowledge is cumulative: a report that derives from a core one starts from what is already learned. Second, it is a starting point. Differences from IR’s numbers are recorded with their likely cause, and working through IR’s own rules with Institutional Research would sharpen it further.",
    "audiences": [
      "ir-demo"
    ],
    "managerSection": "IR report demonstration"
  },
  {
    "id": 5504,
    "slug": "irdemo-pick-a-report",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "Pick a report",
    "subtitle": "Any report on ir.ucsd.edu. Here is what to expect from each kind.",
    "content": [],
    "columns": [
      {
        "label": "Ready in about 20 minutes",
        "chips": [
          {
            "icon": "GraduationCap",
            "label": "Graduate Enrollment Trends"
          },
          {
            "icon": "GraduationCap",
            "label": "Graduate Degrees and Time to Degree"
          },
          {
            "icon": "GraduationCap",
            "label": "Undergraduate Degree Recipients"
          },
          {
            "icon": "CalendarClock",
            "label": "Teaching Modality"
          },
          {
            "icon": "Users",
            "label": "Staff and faculty by VC area (new)"
          }
        ],
        "chipColumns": 1,
        "dense": true
      },
      {
        "label": "A shorter version today",
        "items": [
          {
            "icon": "Clock",
            "heading": "Graduation and Retention · Third Week Enrollment",
            "text": "A faithful rebuild takes about an hour. Today: a one-table version."
          },
          {
            "icon": "Scale",
            "heading": "Graduate Admissions",
            "text": "New students only. Applications are not in the governed data."
          }
        ]
      },
      {
        "label": "Not from governed data",
        "items": [
          {
            "icon": "Ban",
            "heading": "Completion rates, surveys, initial placement",
            "text": "Built from IR’s own files. The Harness says so in about a minute and offers the closest report."
          }
        ]
      }
    ],
    "section": {
      "part": 1,
      "total": 3,
      "label": "Overview"
    },
    "durationSeconds": 45,
    "speakerNotes": "Forty-five seconds, then start the live build. Let the Executive Vice Chancellor choose; this slide sets expectations for each kind of pick. Left column: rehearsed in 17 to 21 minutes each. Graduate Enrollment Trends is the strongest (Fall 2025 matched IR exactly in rehearsal). Staff and faculty by vice chancellor area is a report IR does not publish, which shows the same data answering a new question. Middle column: these can be picked, and the Harness will say the honest time and build a one-table version. Right column: these reports come from IR’s own warehouse, survey files, or systemwide data, so the Harness declines and offers the closest report it can build; that is the intended behavior, not a failure. To start the build, type one sentence in the Harness: Rebuild IR’s (report name) report in Tableau and show me how it compares to IR’s numbers. If the browser pane shows a sign-in page, sign in there once and it carries on. Then go to the next slide while it works.",
    "audiences": [
      "ir-demo"
    ],
    "managerSection": "IR report demonstration"
  },
  {
    "id": 5801,
    "slug": "brief-stewards-title",
    "type": "title",
    "layout": "title-hero",
    "content": [],
    "title": "TritonAI Insights and the Data Platform",
    "subtitle": "What Insights does today, where our data platform is headed, and where data stewards come in",
    "conference": "Council of Data Stewards · December 1, 2026",
    "arc": [
      {
        "label": "Insights today",
        "note": "Most answers are prepared in advance from exported report data"
      },
      {
        "label": "The data platform",
        "note": "What we run now and what we are evaluating"
      },
      {
        "label": "Governance",
        "note": "Stewards guide how data may be used"
      }
    ],
    "durationSeconds": 15,
    "speakerNotes": "Fifteen seconds. Two topics today: a short look at how TritonAI Insights works, and then where our data technology is headed and how governance fits.",
    "audiences": [
      "data-stewards-brief"
    ],
    "managerSection": "Council of Data Stewards (compact)"
  },
  {
    "id": 5802,
    "slug": "brief-stewards-why-and-what",
    "audienceOverrides": {"evc-briefing-dec-2026":{"section":{"part":4,"total":4,"label":"TritonAI Insights"},"speakerNotes":"About a minute. Leadership asked whether AI could make campus data more approachable, answering questions the way dashboards and reports set out to, especially at the leadership level. The answers are often already in our reports; the hard part is knowing which report holds the answer and where to find it. Insights is one way to discover that data: a fixed list of prepared questions across research, finance, workforce, students, rankings and across domains, because leaders did not always know which question to ask. Be precise about the data: it is data exported from reports on a known date, plus extracts from governed Activity Hub data sources. Who has it: the Chancellor’s Office. It runs on campus behind single sign-on, and both the application and the AI model run at UC San Diego. Where it stands: on December 1 we briefed the Council of Data Stewards and asked them to verify the answers in their own areas, and we are keeping it contained in scope and audience while that happens. Then switch to the live site."}},
    "type": "content",
    "layout": "cabinet-outline",
    "title": "Why we built it, and what it is",
    "subtitle": "Leadership asked whether AI could make campus data more approachable. The answers are already in our reports; discoverability is the challenge.",
    "content": [],
    "columns": [
      {
        "label": "Why we built it",
        "compact": true,
        "items": [
          {
            "icon": "Users",
            "heading": "Leadership asked",
            "text": "Could AI make campus data more approachable, and answer questions the way dashboards and reports set out to?"
          },
          {
            "icon": "FolderOpen",
            "heading": "The answers are already there",
            "text": "So many reports are linked from the Business Analytics Hub, and they already answer the questions people have."
          },
          {
            "icon": "Lightbulb",
            "heading": "Discoverability is the challenge",
            "text": "Knowing which report holds the answer, and where to find it, is the hard part."
          }
        ]
      },
      {
        "label": "What it is",
        "compact": true,
        "items": [
          {
            "icon": "MessageSquare",
            "heading": "One way to discover that data",
            "text": "It brings forward data from the reports already there, as answers to the questions people ask."
          },
          {
            "icon": "ListChecks",
            "heading": "A fixed list of questions",
            "text": "Research, Finance, Workforce, Students, Rankings and Across domains."
          }
        ]
      },
      {
        "label": "Who and where",
        "compact": true,
        "items": [
          {
            "icon": "ShieldCheck",
            "heading": "The Chancellor’s Office",
            "text": "It has access and has been reviewing and using it. These are people who should have access to all campus data."
          },
          {
            "icon": "Server",
            "heading": "On campus, behind single sign-on",
            "text": "The application and the AI model both run at UC San Diego."
          }
        ]
      }
    ],
    "section": {
      "part": 1,
      "total": 2,
      "label": "TritonAI Insights"
    },
    "durationSeconds": 90,
    "speakerNotes": "About a minute and a half, in your own words. Leadership asked us to look at making campus data more approachable, and whether AI could do what dashboards and reports are meant to do, which is answer questions, especially at a leadership level. Then go straight to the reports. We have so many reports linked off the Business Analytics Hub, and the answers to the questions people have are already in them. The challenge is discoverability: knowing which report holds the answer and where to find it. Insights is one way to discover the data that is on the reports already there. One thing we learned early is that leaders did not always know which question to ask, so a list of prepared questions gave them somewhere to start. What it is today: a fixed list of questions across six areas, built on data exported from those reports. Who has it: the Chancellor's Office has access and has been reviewing and using it. These are people who should have access to all of the data on the campus. It sits behind campus single sign-on, and both the application and the AI model run on campus.",
    "audiences": [
      "data-stewards-brief"
    ],
    "managerSection": "Council of Data Stewards (compact)"
  },
  {
    "id": 5803,
    "slug": "brief-stewards-path-of-a-question",
    "audienceOverrides": {"evc-briefing-dec-2026":{"section":{"part":4,"total":4,"label":"TritonAI Insights"},"speakerNotes":"About a minute, then the live site. Walk it left to right. For most listed questions a stored answer opens, prepared ahead of time from the exported data; no AI runs, and everyone sees the same answer. For a question with no stored answer, the AI writes a read-only query against the data warehouse or the dated copies, explains the result, and the text is shown only if every number matches the query results; if one does not, only the table is shown. The AI writes queries and explanations; it does not define measures and cannot change data. Testing: an AI agent tests the site end to end, signed in as a user would be, asks every listed question, traces each figure, and flags any mismatch for a person to review. In the live site, ask one prepared question in her area, then one typed question, and point out the source and data date on the answer. The honest limits, if asked: the data is a dated export that is refreshed by hand, and where two reports define a measure differently, Insights can only say which one it used; settling that is a job for data governance, not for the tool."}},
    "type": "content",
    "layout": "cabinet-outline",
    "title": "What happens when a question is asked",
    "subtitle": "For most listed questions a stored answer opens and no AI runs. Otherwise the AI writes a read-only query, and every figure is traced.",
    "content": [],
    "figure": {
      "id": "insights-answer-pipeline",
      "alt": "Flow of a question. First check: is there a stored answer for this exact question. Yes, 84 percent of listed questions: the stored answer opens and no AI runs. No, 12 percent: the AI writes a read-only query, the query runs on the data warehouse or the dated copies, the AI explains the result, and every figure is traced before text is shown. Other, 4 percent."
    },
    "section": {
      "part": 1,
      "total": 2,
      "label": "TritonAI Insights"
    },
    "durationSeconds": 75,
    "speakerNotes": "About 75 seconds. Walk it left to right. A question is asked, and the first thing the site does is check for a stored answer to that exact question. For 84 percent of the listed questions there is one: it opens, no AI runs, and everyone sees the same answer. Those stored answers were prepared ahead of time from exported data, and be precise about that with this group: Insights does not connect to the reports. It holds data exported from them on a known date: the output of Cognos reports and Tableau workbooks, extracts taken directly from governed Activity Hub data sources, and public publications. The lower path is the 12 percent with no stored answer. The AI writes a read-only query, or uses one fixed in advance; the query runs against the data warehouse or the dated copies; the AI explains the result; and the text is shown only if every number matches the query results. If one does not, the written answer is withheld and only the table is shown. The gold AI markers are the point for this group: the AI writes queries and explanations. It does not define measures and it cannot change data. The last 4 percent are other cases where the site does not have what it needs to answer. On testing, describe the process, not a date: an AI agent tests the site end to end, signed in the way a user is. It asks every listed question, traces each figure in the answer to its query results, checks the tables and charts against the rows behind them, recomputes the stored answers live to see that they still come out the same, and flags any mismatch for a person to review.",
    "audiences": [
      "data-stewards-brief"
    ],
    "managerSection": "Council of Data Stewards (compact)"
  },
  {
    "id": 5808,
    "slug": "brief-stewards-gaps-and-invitation",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "Known gaps, and an invitation to verify",
    "subtitle": "This works for a fixed list of questions. It has gaps, so we are keeping it contained while it is verified.",
    "content": [],
    "compact": true,
    "columns": [
      {
        "label": "Known issues and gaps",
        "compact": true,
        "items": [
          {
            "icon": "Clock",
            "heading": "The data is a dated export",
            "text": "Refreshing it means exporting again by hand and rechecking the answers."
          },
          {
            "icon": "Scale",
            "heading": "Some measure logic is rebuilt",
            "text": "The export carries the report’s output. Anything computed beyond it follows Insights’ own rules."
          },
          {
            "icon": "Database",
            "heading": "Live answers are not yet confirmed",
            "text": "Warehouse queries are not yet matched line by line to the Cognos reports."
          },
          {
            "icon": "Users",
            "heading": "One level of access",
            "text": "Everyone granted an area sees the same data. Per-person report filters are not applied."
          }
        ]
      },
      {
        "label": "Why it is hard to scale",
        "compact": true,
        "items": [
          {
            "icon": "ListChecks",
            "heading": "Every answer is built by hand",
            "text": "Each question is written, sourced, checked and stored one at a time."
          },
          {
            "icon": "BookOpen",
            "heading": "The rules are written by hand",
            "text": "Each area has a long rule book that someone has to keep current."
          },
          {
            "icon": "CircleDot",
            "heading": "Typed questions are not reviewed",
            "text": "Figures are traced, but an AI-written query can still read the data wrong."
          },
          {
            "icon": "Tags",
            "heading": "No shared definitions to draw on",
            "text": "No single place gives a field’s meaning, owner or refresh date."
          }
        ]
      },
      {
        "label": "What we are asking of you",
        "compact": true,
        "items": [
          {
            "icon": "MousePointerClick",
            "heading": "Verify what is in it today",
            "text": "Check the answers in your area against what you know to be right."
          },
          {
            "icon": "Lightbulb",
            "heading": "Flag anomalies and issues",
            "text": "Tell us where a number, a label or a definition looks wrong in this version."
          },
          {
            "icon": "ShieldCheck",
            "heading": "We are keeping it contained",
            "text": "It stays limited in scope and audience while it is verified."
          }
        ]
      }
    ],
    "note": "Stewards who verify it are given access to their own area only.",
    "section": {
      "part": 1,
      "total": 2,
      "label": "TritonAI Insights"
    },
    "durationSeconds": 90,
    "speakerNotes": "About a minute and a half. Be direct about the gaps; this group will find them anyway. First, the data is a dated export: refreshing it means exporting again by hand and rechecking every answer. Second, the export carries the report's output, and anything computed beyond that follows rules written for Insights, so a measure can drift from the report's own definition. Third, the answers that query the warehouse live are not yet matched line by line to the Cognos reports. Fourth, everyone granted an area sees the same data; the per-person filters of a Cognos report are not applied. Then why it is hard to scale: every answer is built by hand, one question at a time; each area has a long written rule book that has to be kept current; a question someone types is traced figure by figure but has not been reviewed, and an AI-written query can still read the data wrong, which happened once in our November 30 test; and there is no single place to get a field's meaning, owner or refresh date. Then the ask, and keep it narrow. We are not asking the stewards what should go into it. We are asking them to verify what is in it today: check the answers in their own areas against what they know to be right, and flag any anomalies or issues they see in this version. Say plainly that we are keeping it contained for now, limited in scope and in audience, while it is verified. Stewards who verify it get access to their own area only.",
    "audiences": [
      "data-stewards-brief"
    ],
    "managerSection": "Council of Data Stewards (compact)"
  },
  {
    "id": 5804,
    "slug": "brief-stewards-data-platform",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "Our data platform: today and what we are evaluating",
    "subtitle": "Seven data products, each with a different job. All are on the table as we look at our architecture in 2027.",
    "content": [],
    "compact": true,
    "impactTable": {
      "headers": [
        "Data product",
        "Status",
        "Where it is headed"
      ],
      "rows": [
        {
          "name": "Data warehouse: SAP HANA",
          "what": "SAP’s in-memory database in AWS. Home of the Activity Hubs.",
          "status": "In use",
          "tone": "live",
          "impact": "Evaluating HANA RISE",
          "basis": "SAP’s cloud-hosted version. Licensing changes arrive in 2028."
        },
        {
          "name": "Databricks",
          "what": "A data and AI platform on open formats in our own cloud.",
          "status": "Evaluating",
          "tone": "pilot",
          "impact": "A measured move over time",
          "basis": "Proof of technology running. Aims: efficiency, a data mesh, scaling AI."
        },
        {
          "name": "Operational data store: Materialize",
          "what": "Streaming database for live operational data, including TSS.",
          "status": "In use",
          "tone": "live",
          "impact": "Its future is under review",
          "basis": "What it should hold, and how it fits with the warehouse."
        },
        {
          "name": "Integration: Kafka, NiFi, Airflow",
          "what": "Moves data between source systems and the warehouse.",
          "status": "In use",
          "tone": "live",
          "impact": "Reviewed with the data store and warehouse",
          "basis": "Part of the 2027 architecture review."
        },
        {
          "name": "API platform: WSO2",
          "what": "The gateway applications use to request data.",
          "status": "In use",
          "tone": "live",
          "impact": "Renewed for three years",
          "basis": "Part of the 2027 architecture review."
        },
        {
          "name": "Reporting: Cognos",
          "what": "Campus reporting on the Activity Hubs.",
          "status": "In use",
          "tone": "live",
          "impact": "Renewing on-premises for a year",
          "basis": "A cloud move is considered after that."
        },
        {
          "name": "Reporting: Tableau",
          "what": "Dashboards and visual reporting on the Activity Hubs.",
          "status": "In use",
          "tone": "live",
          "impact": "Capacity under review",
          "basis": "A high-availability setup is being priced."
        }
      ]
    },
    "section": {
      "part": 2,
      "total": 2,
      "label": "Data platform and governance"
    },
    "durationSeconds": 120,
    "speakerNotes": "About two minutes. Give each product one sentence on what it is, then where it is headed. HANA is our data warehouse today: SAP's in-memory database, hosted in AWS, and the home of the Activity Hubs that Cognos and Tableau report from. Licensing changes are coming in 2028, so we are evaluating HANA RISE, the cloud-hosted version that SAP runs as a subscription. It is the same database, so the Activity Hub views and the reports built on them would carry over. We are getting quotes and will run a proof of technology. Databricks is a data and AI platform. It keeps data in open formats in our own cloud storage and has a governance catalog built in. We have been running a proof of technology on it, and what we are considering is a measured move over time, not all at once: to build things more efficiently, to support more of a data mesh, where each domain owns and publishes its own data, and to scale AI inside that environment. Materialize is our operational data store. It is a streaming database that keeps current operational data up to date as the source systems change; it has been used heavily for integrations with the student system, TSS, and we are looking at what its future is. Kafka, NiFi and Airflow are the integration layer: they move data between the source systems, the operational data store and the warehouse, and they are reviewed alongside those. WSO2 is our API platform, the gateway applications go through to request data, and it checks who is asking before anything is returned. It is renewed for another three years. On the reporting side, Cognos is renewing on-premises for another year, with a cloud move considered after that, and Tableau is running at capacity, so a high-availability setup is being priced. Confirm those two statuses before the meeting; they come from notes dated November 20 to 24. Nothing here is final. Keep prices and vendor terms out of this room. If asked for scale, these are planning estimates only: about 20 source systems feed the warehouse, with roughly 4,000 report users and about 4,500 reports.",
    "audiences": [
      "data-stewards-brief"
    ],
    "managerSection": "Council of Data Stewards (compact)"
  },
  {
    "id": 5805,
    "slug": "brief-stewards-governance",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "Governance: where data stewards come in",
    "subtitle": "Each data product does a different job. The guidance on how data may be used should come from its stewards.",
    "content": [],
    "columns": [
      {
        "label": "The question",
        "items": [
          {
            "icon": "Shapes",
            "heading": "Different products, different jobs",
            "text": "A warehouse, an operational data store, an API layer and AI tools each need rules that fit what they are for."
          },
          {
            "icon": "Network",
            "heading": "One approach across all of them",
            "text": "Governance that carries across the products, not a separate answer for each."
          }
        ]
      },
      {
        "label": "The role of stewards",
        "items": [
          {
            "icon": "ShieldCheck",
            "heading": "Guidance on use cases for data access",
            "text": "What a data set may be used for, and by whom."
          },
          {
            "icon": "Scale",
            "heading": "One definition per measure",
            "text": "Where two reports disagree, a single agreed definition."
          }
        ]
      },
      {
        "label": "The role of ITS",
        "items": [
          {
            "icon": "Database",
            "heading": "Build the guidance into the platforms",
            "text": "Apply it consistently in each product. ITS does not decide it."
          },
          {
            "icon": "Clock",
            "heading": "Part of the data strategy",
            "text": "Governance is built into the 2027 architecture work, not added afterward."
          }
        ]
      }
    ],
    "section": {
      "part": 2,
      "total": 2,
      "label": "Data platform and governance"
    },
    "durationSeconds": 90,
    "speakerNotes": "About a minute and a half, then discussion. The question we are working on: how do we provide overarching data governance across each of these products, based on what each is designed to do? A warehouse, an operational data store, an API layer and AI tools are not governed the same way. Our view is that the guidance on use cases for data access should come from the data stewards, and that ITS should build that guidance into the platforms as part of the overall data strategy, not decide it. Insights is a small example of why this matters: where two campus reports define a measure differently, it can only name the one it used, and it has nowhere authoritative to get a single definition. Close by asking what the council would want from ITS as this architecture work takes shape in 2027.",
    "audiences": [
      "data-stewards-brief"
    ],
    "managerSection": "Council of Data Stewards (compact)"
  },
  /* evc-briefing view (generated) */
  {
    "id": 5901,
    "slug": "evc-title",
    "type": "title",
    "layout": "title-hero",
    "content": [],
    "title": "AI That Does the Work",
    "subtitle": "The TritonAI Harness, a Tableau report built live, and TritonAI Insights",
    "conference": "Executive Vice Chancellor briefing · December 10, 2026",
    "arc": [
      {
        "label": "The Harness",
        "note": "Skills and plugins for real work"
      },
      {
        "label": "A Tableau report",
        "note": "Built live while we talk"
      },
      {
        "label": "Your own Harness",
        "note": "Set up while it builds"
      },
      {
        "label": "TritonAI Insights",
        "note": "Answers from campus data"
      }
    ],
    "durationSeconds": 15,
    "speakerNotes": "Fifteen seconds. Thursday, December 10, 11 AM to noon, organized by Kevin. The Executive Vice Chancellor has already seen the Cabinet presentation, so skip the background on TritonAI and go straight to the work. About half the hour is live: a Tableau report builds on the shared screen while she gets her own Harness running, then the finished report, then TritonAI Insights, then open questions on AI and the roadmap. Before the meeting: the Harness open on the presenting computer with a fresh thread, the IR report skill installed and the Tableau plugin on, signed in to Tableau Dev in the Harness browser pane, Sol selected for the build, her access key approved and ready, and TritonAI Insights open in a browser tab with her access granted.",
    "audiences": [
      "evc-briefing-dec-2026"
    ],
    "managerSection": "Executive Vice Chancellor briefing"
  },
  {
    "id": 5902,
    "slug": "evc-run-of-show",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "The plan for the hour",
    "subtitle": "About half of it is live. The report builds on one screen while we keep going.",
    "content": [],
    "compact": true,
    "impactTable": {
      "headers": [
        "Step",
        "Time",
        "What happens"
      ],
      "rows": [
        {
          "name": "The Harness",
          "what": "What it can reach and do",
          "status": "5 min",
          "tone": "pilot",
          "impact": "Skills and plugins",
          "basis": "The pieces the rest of the hour uses"
        },
        {
          "name": "The Tableau skill",
          "what": "Why we built it, how it learned",
          "status": "7 min",
          "tone": "pilot",
          "impact": "One sentence starts a build",
          "basis": "IR’s Graduate Enrollment Trends, in Tableau"
        },
        {
          "name": "While it builds",
          "what": "A recorded build, then your own Harness",
          "status": "15 min",
          "tone": "live",
          "impact": "Installed and connected",
          "basis": "Plus what others on campus are automating"
        },
        {
          "name": "The finished report",
          "what": "Back to the shared screen",
          "status": "5 min",
          "tone": "progress",
          "impact": "Its numbers next to IR’s",
          "basis": "A labeled draft, not an official report"
        },
        {
          "name": "TritonAI Insights",
          "what": "Two slides, then the live site",
          "status": "15 min",
          "tone": "live",
          "impact": "Ask a question, read the answer",
          "basis": "And what each answer rests on"
        },
        {
          "name": "Your questions",
          "what": "AI at UC San Diego and the roadmap",
          "status": "10 min",
          "tone": "pilot",
          "impact": "Open discussion",
          "basis": ""
        }
      ]
    },
    "section": {
      "part": 1,
      "total": 4,
      "label": "The Harness"
    },
    "durationSeconds": 45,
    "speakerNotes": "Forty-five seconds. The shape of the hour: a short look at the Harness, then the Tableau skill and the live build. We have chosen the report in advance, Graduate Enrollment Trends. A build takes 15 to 20 minutes and nobody should sit and watch it, so it starts early and runs on the shared screen. While it runs: a two-and-a-half-minute recording of a full build, a quick look at what others are automating, and the Executive Vice Chancellor’s own Harness set up. Then the finished report, then TritonAI Insights, and the last ten minutes are hers for questions on AI and the roadmap. If time runs short, shorten Insights to the live site and skip its second slide.",
    "audiences": [
      "evc-briefing-dec-2026"
    ],
    "managerSection": "Executive Vice Chancellor briefing"
  },
  {
    "id": 5903,
    "slug": "evc-why-a-tableau-skill",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "Why we built a skill for Tableau reports",
    "subtitle": "Leadership asked whether AI could build the reports campus relies on. The approach reaches well beyond Tableau.",
    "content": [],
    "compact": true,
    "columns": [
      {
        "label": "Why IR reports",
        "compact": true,
        "items": [
          {
            "icon": "Users",
            "heading": "Leadership asked",
            "text": "Could AI build the standard reports leaders rely on, and answer the next question sooner?"
          },
          {
            "icon": "Scale",
            "heading": "A fair test",
            "text": "IR publishes its figures, so every number the AI produces can be checked."
          },
          {
            "icon": "Database",
            "heading": "Governed campus data",
            "text": "Built from the Activity Hubs, the same sources campus analysts use."
          }
        ]
      },
      {
        "label": "What a skill is",
        "compact": true,
        "items": [
          {
            "icon": "BookOpen",
            "heading": "Know-how, written down",
            "text": "Sources, counting rules, known traps and check figures, in plain instructions."
          },
          {
            "icon": "MessageSquare",
            "heading": "Used on request",
            "text": "The Harness reads the skill whenever a request matches it."
          },
          {
            "icon": "BarChart3",
            "heading": "An ordinary result",
            "text": "A saved Tableau workbook people can reopen and refresh. No AI needed."
          }
        ]
      },
      {
        "label": "The bigger pattern",
        "compact": true,
        "items": [
          {
            "icon": "ClipboardList",
            "heading": "Capture how the work is done",
            "text": "Practice, check the result, and write down what was learned."
          },
          {
            "icon": "Lightbulb",
            "heading": "Built by the people who do it",
            "text": "Staff are building and sharing skills for their own work, without code."
          },
          {
            "icon": "Network",
            "heading": "Reused across campus",
            "text": "A skill one person builds can be shared through the Skills Library."
          }
        ]
      }
    ],
    "section": {
      "part": 2,
      "total": 4,
      "label": "A Tableau report, built live"
    },
    "durationSeconds": 75,
    "speakerNotes": "About 75 seconds. The question came from the Chancellor’s skunkworks meeting in early November: could AI produce the standard reports that Institutional Research publishes, and answer a follow-up question without waiting for a new report cycle? IR reports were a good first test for a simple reason: IR publishes its numbers, so we can check every figure the AI produces against them. A skill is a set of plain written instructions the Harness reads when a request matches it: for each report, which governed source to use, how to count, the traps, and IR’s figures to check against. The output is an ordinary Tableau workbook. Then make the bigger point, which is why this matters beyond Tableau: this is the same pattern we are seeing across campus. Someone captures how a piece of work is done, practices it with the Harness, checks the result, and writes down what it learned. People are finding real value in it, and most of them are not programmers. Keep the framing on turnaround and on analysts’ time going to analysis; do not get into staffing numbers.",
    "audiences": [
      "evc-briefing-dec-2026"
    ],
    "managerSection": "Executive Vice Chancellor briefing"
  },
  {
    "id": 5905,
    "slug": "evc-the-build",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "The report we will build",
    "subtitle": "IR’s Graduate Enrollment Trends for Fall 2025, rebuilt in Tableau from one sentence.",
    "content": [],
    "compact": true,
    "columns": [
      {
        "label": "The request",
        "compact": true,
        "items": [
          {
            "icon": "MessageSquare",
            "heading": "One plain sentence",
            "text": "“Rebuild IR’s Graduate Enrollment Trends report for Fall 2025 in Tableau and show me how it compares to IR’s numbers.”"
          },
          {
            "icon": "Clock",
            "heading": "No steering",
            "text": "About 15 to 20 minutes on the shared screen while we keep going."
          }
        ]
      },
      {
        "label": "What it will do",
        "compact": true,
        "items": [
          {
            "icon": "Database",
            "heading": "Use governed data",
            "text": "The Student Activity Hub’s fall census, the source campus analysts use."
          },
          {
            "icon": "Users",
            "heading": "Count each student once",
            "text": "Registered graduate students by school, support type, and new or continuing."
          },
          {
            "icon": "MousePointerClick",
            "heading": "Work Tableau on screen",
            "text": "Formulas, charts and a dashboard, the way an analyst would."
          }
        ]
      },
      {
        "label": "How we will know it is right",
        "compact": true,
        "items": [
          {
            "icon": "Scale",
            "heading": "Checked against IR",
            "text": "Five published totals, from the campus headcount down to support type."
          },
          {
            "icon": "ShieldCheck",
            "heading": "A labeled draft",
            "text": "Small counts hidden, saved in a personal space, not an official IR report."
          },
          {
            "icon": "BarChart3",
            "heading": "Rehearsed",
            "text": "On December 6 all five totals matched IR’s published figures."
          }
        ]
      }
    ],
    "sourceNote": "Setup: a new Harness chat with Sol selected, already signed in to Tableau Dev. IR’s Fall 2025 totals to match: 8,795 campus · 3,294 new · 5,501 continuing and returning · 7,326 state supported · 1,469 self-supporting.",
    "section": {
      "part": 2,
      "total": 4,
      "label": "A Tableau report, built live"
    },
    "durationSeconds": 45,
    "speakerNotes": "Forty-five seconds, then start the build. We chose the report in advance: Graduate Enrollment Trends, Fall 2025, from ir.ucsd.edu. It was the most reliable build in the December 6 rehearsal: the first check sheet was saved in about nine minutes, the finished dashboard in about twenty, and all five headline totals matched IR. Type the sentence on the slide into the Harness, with Sol selected and the IR report skill installed. If the browser pane shows a Tableau sign-in page, sign in there once and it carries on. What it does: it opens the Student Activity Hub enrollment census on Tableau Dev, filters to registered graduate students at fall census (no visitors, the same scope as IR), counts each student once, splits by school, state-supported or self-supporting, and new or continuing, builds the dashboard, and saves a draft in a personal space. IR’s published Fall 2025 totals it checks against: campus 8,795; new 3,294; continuing and returning 5,501; state supported 7,326; self-supporting 1,469. If the live build stalls, the recorded build on the next slide and the December 6 practice dashboard in Tableau Dev are the fallback. Then move to the next slide while it works.",
    "audiences": [
      "evc-briefing-dec-2026"
    ],
    "managerSection": "Executive Vice Chancellor briefing"
  },
  {
    "id": 5904,
    "slug": "evc-others-automating",
    "type": "content",
    "layout": "cabinet-outline",
    "title": "Others are automating their own work",
    "subtitle": "The same pattern, other jobs. Most of these were built by people who do not write code.",
    "content": [],
    "compact": true,
    "impactTable": {
      "headers": [
        "Who",
        "Status",
        "What it does"
      ],
      "rows": [
        {
          "name": "Adam DiProfio",
          "what": "Budget and Finance, Academic Affairs",
          "status": "Daily use",
          "tone": "live",
          "impact": "A daily planner agent",
          "basis": "Reads his inbox and calendar and plans focus time between meetings. Built in plain language in about two hours."
        },
        {
          "name": "Business and Financial Services",
          "what": "Accounts receivable",
          "status": "Pilot",
          "tone": "pilot",
          "impact": "Cash receipts entry",
          "basis": "The Harness works the receipts on screen; the team reviews. Proof of concept through December."
        },
        {
          "name": "Chancellor’s Office",
          "what": "Executive support staff",
          "status": "In use",
          "tone": "live",
          "impact": "Daily briefs and email triage",
          "basis": "What needs attention today, with the context to act on it."
        },
        {
          "name": "ITS Service Desk",
          "what": "Support analysts",
          "status": "Building",
          "tone": "progress",
          "impact": "Ticket analysis",
          "basis": "Sorts and summarizes service tickets to find recurring problems."
        },
        {
          "name": "An ITS manager",
          "what": "Team leadership",
          "status": "In use",
          "tone": "live",
          "impact": "Performance notes",
          "basis": "Pulls wins and follow-ups from meeting notes for staff evaluations."
        }
      ]
    },
    "section": {
      "part": 3,
      "total": 4,
      "label": "While it builds"
    },
    "durationSeconds": 90,
    "speakerNotes": "About a minute and a half, after the recorded build. Lead with Adam DiProfio, Director of Budget and Finance in Academic Affairs, who showed this to the AI Champions group on December 9. He calls himself a non-technical citizen developer. One plain-language request on November 19 gave him a working agent in about six minutes; it reads his inbox and calendar (read-only) and a project list, and plans 25 to 90 minute work blocks between his meetings, with lunch protected. When scrolling back through the chat got old, he asked the Harness for a drag-and-drop dashboard, and it built one; he wrote no code. In total, about two hours of his own time. He says it saves him a ton of time, and he is now packaging it as a skill others can use. The rest, briefly: the accounts receivable team in Business and Financial Services is piloting cash receipts entry, about 60 receipts a day, run by a non-technical user; Chancellor’s Office staff use it for daily briefs and email triage; the Service Desk is analyzing and classifying tickets; and an ITS manager pulls performance wins from meeting notes. The point is the pattern, not the tool: people who know the work are automating it themselves. Transcript matching and contract review are separate production AI workflows built by the ITS AI team, not Harness examples; keep them apart if they come up.",
    "audiences": [
      "evc-briefing-dec-2026"
    ],
    "managerSection": "Executive Vice Chancellor briefing"
  }
];
