import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import './App.css'

const CATEGORIES = [
  { id: 'all', label: 'All', icon: 'fa-border-all' },
  { id: 'development', label: 'Development', icon: 'fa-code' },
  { id: 'content', label: 'Content Creation', icon: 'fa-pen-fancy' },
  { id: 'data', label: 'Data & Analytics', icon: 'fa-chart-bar' },
  { id: 'devops', label: 'DevOps', icon: 'fa-server' },
  { id: 'design', label: 'Design & Frontend', icon: 'fa-palette' },
  { id: 'productivity', label: 'Productivity', icon: 'fa-rocket' },
  { id: 'ai-ml', label: 'AI/ML', icon: 'fa-brain' },
  { id: 'business', label: 'Business & Legal', icon: 'fa-briefcase' },
  { id: 'seo', label: 'SEO & Marketing', icon: 'fa-bullhorn' },
  { id: 'automation', label: 'Automation', icon: 'fa-robot' },
  { id: 'multi-agent', label: 'Multi-Agent', icon: 'fa-network-wired' },
]

const SKILLS = [
  // Development & Coding
  { id: 1, name: 'TDD (Matt Pocock)', category: 'development', stars: 1054, desc: 'Red-green-refactor in vertical slices. Writes ONE failing test → minimal code to pass → refactor. Prevents horizontal test slicing.', url: 'https://github.com/mattpocock/skills' },
  { id: 2, name: 'Superpowers (obra)', category: 'development', stars: 81530, desc: '20+ composable dev skills: brainstorming, git worktrees, writing plans (2-5 min tasks), subagent-driven development, TDD, systematic debugging.', url: 'https://github.com/obra/superpowers' },
  { id: 3, name: 'Full-Stack Dev Skills', category: 'development', stars: 6536, desc: '66 skills across 12 categories: Python, TypeScript, Go, Rust, React, Next.js, Django, FastAPI + infra/security/testing.', url: 'https://github.com/Jeffallan/claude-skills' },
  { id: 4, name: 'Delivery Workflow', category: 'development', stars: 199, desc: 'Full SDLC pipeline: bootstrap → docs → scope decomposition → task execution → quality gates. Enforces separation of concerns.', url: 'https://github.com/levnikolaevich/claude-code-skills' },
  { id: 5, name: 'Refactoring', category: 'development', stars: 555, desc: 'Structured refactoring assessment after GREEN phase. Never mixes refactoring commits with feature commits.', url: 'https://github.com/citypaul/.dotfiles' },
  { id: 6, name: 'Production Commands', category: 'development', stars: 2103, desc: '57 commands: feature-development, smart-fix, api-scaffold, security-scan. Multi-agent orchestration.', url: 'https://github.com/wshobson/commands' },
  { id: 7, name: 'Deep Trilogy', category: 'development', stars: 42, desc: '3 plugins: /deep-project (idea → components), /deep-plan (components → plan with multi-LLM review), /deep-implement (plan → code with TDD).', url: 'https://github.com/piercelamb/deep-plan' },

  // Content Creation
  { id: 8, name: 'Claude Blog', category: 'content', stars: 222, desc: 'Full blog ecosystem: strategy, briefs, calendars, writing, SEO optimization, schema markup, repurposing. Dual-optimized for Google + AI citations.', url: 'https://github.com/AgriciDaniel/claude-blog' },
  { id: 9, name: 'SEO Machine', category: 'content', stars: 2679, desc: 'Long-form SEO content workspace. Research, write, analyze, optimize for any business. Competitive analysis + content gaps.', url: 'https://github.com/TheCraigHewitt/seomachine' },
  { id: 10, name: 'LinkedIn Post Writer', category: 'content', stars: 52, desc: 'Converts topic ideas into polished LinkedIn posts. Part of a 5-skill PM package.', url: 'https://github.com/aakashg/pm-claude-skills' },
  { id: 11, name: 'Podcast Studio', category: 'content', stars: 54, desc: 'AI-powered podcast content creation and management.', url: 'https://github.com/OneWave-AI/claude-skills' },
  { id: 12, name: 'Email HTML/MJML', category: 'content', stars: 43711, desc: 'Generates responsive HTML email templates using MJML 4.x. Cross-client compatible.', url: 'https://github.com/ComposioHQ/awesome-claude-skills' },

  // Data & Analytics
  { id: 13, name: 'Data Visualizations', category: 'data', stars: 0, desc: 'Analyzes data structure, selects chart types, generates visualizations with best practices.', url: 'https://tessl.io/registry/skills/github/jeremylongshore/' },
  { id: 14, name: 'Scientific Skills (K-Dense)', category: 'data', stars: 14738, desc: '170+ skills for biology, chemistry, medicine, physics, finance. BioPython, RDKit, PyTorch Lightning integrations.', url: 'https://github.com/K-Dense-AI/claude-scientific-skills' },
  { id: 15, name: 'Data Analysis Agent', category: 'data', stars: 340, desc: 'Turns Claude into a data analysis platform with sub-agents and slash commands. Conversational data exploration.', url: 'https://github.com/liangdabiao/claude-data-analysis' },
  { id: 16, name: 'CSV Excel Merger', category: 'data', stars: 54, desc: 'Intelligently merges multiple CSV/Excel files with auto column matching and deduplication.', url: 'https://github.com/OneWave-AI/claude-skills' },
  { id: 17, name: 'Claude Code Analyst', category: 'data', stars: 6, desc: 'Privacy-first business intelligence with agents, custom tools, desktop apps via Amazon Bedrock.', url: 'https://github.com/manavsehgal/claude-code-analyst' },

  // DevOps & Infrastructure
  { id: 18, name: 'DevOps Skills', category: 'devops', stars: 94, desc: 'Terraform IaC, K8s troubleshooting, AWS cost optimization, CI/CD pipeline management, GitOps workflows.', url: 'https://github.com/ahmedasmar/devops-claude-skills' },
  { id: 19, name: 'cc-deploy', category: 'devops', stars: 0, desc: 'One-command deployment. Auto-detects project type (Next.js, React, Python), configures deployment, reminds about .env vars.', url: 'https://github.com/saadnvd1/cc-deploy' },
  { id: 20, name: 'Docker Skill', category: 'devops', stars: 6, desc: 'Container-based dev. All package installations and code execution happen inside Docker containers.', url: 'https://github.com/wrsmith108/docker-claude-skill' },
  { id: 21, name: 'Claudebox', category: 'devops', stars: 954, desc: 'Ultimate Claude Code Docker environment. Fully containerized, reproducible, pre-configured dev profiles.', url: 'https://github.com/RchGrav/claudebox' },
  { id: 22, name: 'ClaudeKit Skills', category: 'devops', stars: 1841, desc: 'Deploy/manage Cloudflare, Docker, GCP infra. Set up CI/CD pipelines.', url: 'https://github.com/mrgoonie/claudekit-skills' },

  // Design & Frontend
  { id: 23, name: 'UI/UX Pro Max', category: 'design', stars: 40912, desc: 'Design systems, responsive layouts, accessible components, theme customization, dark mode.', url: 'https://github.com/nextlevelbuilder/ui-ux-pro-max-skill' },
  { id: 24, name: 'Screenshot-to-Code', category: 'design', stars: 54, desc: 'Converts screenshots/mockups into working code. Visual design → implementation.', url: 'https://github.com/OneWave-AI/claude-skills' },
  { id: 25, name: 'Frontend Slides', category: 'design', stars: 9267, desc: 'Creates beautiful web-based presentation slides with data visualizations and structured storytelling.', url: 'https://github.com/zarazhangrui/frontend-slides' },
  { id: 26, name: 'UI Agent Prompts', category: 'design', stars: 414, desc: 'React Component Architect, CSS Specialist, Mobile-First Expert, Micro-Interactions Expert.', url: 'https://github.com/mustafakendiguzel/claude-code-ui-agents' },
  { id: 27, name: 'Elite Frontend UX', category: 'design', stars: 0, desc: 'High-quality frontend UX patterns and implementation.', url: 'https://gist.github.com/majidmanzarpour/8b95e5e0e78d7eeacd3ee54606c7acc6' },

  // Productivity & Research
  { id: 28, name: 'Obsidian + Claude PKM', category: 'productivity', stars: 1167, desc: 'Daily summaries, weekly reviews, monthly rollups. Auto-commit on file edits. Full knowledge management system.', url: 'https://github.com/ballred/obsidian-claude-pkm' },
  { id: 29, name: 'Deep Research', category: 'productivity', stars: 1299, desc: 'Multi-agent research: decomposes goals into parallel sub-objectives, spawns sub-processes, aggregates into polished reports.', url: 'https://github.com/feiskyer/claude-code-settings' },
  { id: 30, name: 'YouTube Transcribe', category: 'productivity', stars: 1299, desc: 'Extracts subtitles/transcripts from YouTube. Dual extraction (CLI fast + browser fallback). Auto language selection.', url: 'https://github.com/feiskyer/claude-code-settings' },
  { id: 31, name: 'Autonomous Sessions', category: 'productivity', stars: 1299, desc: 'Long-running tasks across multiple sessions. Dual-agent pattern (Initializer + Executor) with auto session continuation.', url: 'https://github.com/feiskyer/claude-code-settings' },
  { id: 32, name: 'Status Update Writer', category: 'productivity', stars: 52, desc: 'Converts messy notes into precise stakeholder updates.', url: 'https://github.com/aakashg/pm-claude-skills' },
  { id: 33, name: 'Ralph Loop', category: 'productivity', stars: 77529, desc: 'Multi-hour autonomous coding. Stop-hook pattern that resets context between tasks. Already bundled with Claude Code.', url: 'https://github.com/anthropics/claude-code/blob/main/plugins/ralph-wiggum/' },

  // AI & ML
  { id: 34, name: 'Prompt Architect', category: 'ai-ml', stars: 29, desc: 'Transforms vague prompts into expert-level prompts using 7 frameworks: CO-STAR, RISEN, RISE, TIDD-EC, RTF, CoT, CoD.', url: 'https://github.com/ckelsoe/claude-skill-prompt-architect' },
  { id: 35, name: 'AI Research Skills (Orchestra)', category: 'ai-ml', stars: 4914, desc: 'Evaluation benchmarking (lm-evaluation-harness, NeMo, Inspect AI), model training workflows, research agents.', url: 'https://github.com/Orchestra-Research/AI-Research-SKILLs' },
  { id: 36, name: 'HuggingFace Skills (8)', category: 'ai-ml', stars: 8938, desc: 'Hub operations, dataset creation, model training, evaluation benchmarking, paper publication. Official from HF.', url: 'https://github.com/huggingface/skills' },
  { id: 37, name: 'Upskill (HuggingFace)', category: 'ai-ml', stars: 422, desc: 'Generate AND evaluate agent skills. Meta-tool for benchmarking skill quality and effectiveness.', url: 'https://github.com/huggingface/upskill' },

  // Business & Legal
  { id: 38, name: 'Contract Management', category: 'business', stars: 5, desc: 'Query/manage contracts via REST API. All agreement types: NDA, CSA, DPA, PSA, Partnership, BAA, LOI.', url: 'https://github.com/CommonPaper/claude-skill' },
  { id: 39, name: 'Legal Contract Review', category: 'business', stars: 87, desc: 'AI contract review with CUAD risk detection, market benchmarks, lawyer-ready redlines.', url: 'https://github.com/evolsb/claude-legal-skill' },
  { id: 40, name: 'Invoice Organizer', category: 'business', stars: 43711, desc: 'Auto-organizes invoices for tax prep. Reads files, extracts info, renames, sorts into folders.', url: 'https://github.com/ComposioHQ/awesome-claude-skills' },
  { id: 41, name: 'Product Management (Huryn)', category: 'business', stars: 6850, desc: '100+ PM skills: Teresa Torres, Marty Cagan, Alberto Savoia methods. Discovery, strategy, execution, launch, growth.', url: 'https://github.com/phuryn/pm-skills' },
  { id: 42, name: 'Problem Clarity Engine', category: 'business', stars: 15, desc: 'Exposes hidden risks by ranking assumptions. Jobs-to-Be-Done translator. Prioritization framework.', url: 'https://github.com/pratikshadake/claude-product-management-skills' },
  { id: 43, name: 'Territory Planning', category: 'business', stars: 54, desc: 'Sales ops territory planning and optimization.', url: 'https://github.com/OneWave-AI/claude-skills' },

  // SEO & Marketing
  { id: 44, name: 'Claude-SEO (13 sub-skills)', category: 'seo', stars: 2239, desc: 'Technical SEO, E-E-A-T, schema markup, GEO/AEO optimization. DataForSEO MCP integration. 6 subagents.', url: 'https://github.com/AgriciDaniel/claude-seo' },
  { id: 45, name: 'Marketing Skills Library (160+)', category: 'seo', stars: 181, desc: 'SEO, content, 40+ page types, paid ads, channels, strategies. Add project context → tailored output.', url: 'https://github.com/kostja94/marketing-skills' },
  { id: 46, name: 'SEO + GEO Skills (20)', category: 'seo', stars: 377, desc: 'Keyword research, content writing, technical audits, rank tracking. CORE-EEAT and CITE frameworks.', url: 'https://github.com/aaron-he-zhu/seo-geo-claude-skills' },
  { id: 47, name: 'OpenClaudia Marketing (34)', category: 'seo', stars: 177, desc: 'SEO, content, email marketing, ads, analytics, growth. Open source.', url: 'https://github.com/OpenClaudia/openclaudia-skills' },
  { id: 48, name: 'CRO + Copywriting', category: 'seo', stars: 13196, desc: 'Conversion rate optimization, copywriting, analytics, growth engineering.', url: 'https://github.com/coreyhaines31/marketingskills' },

  // Automation & Scraping
  { id: 49, name: 'Intelligent Web Scraper', category: 'automation', stars: 21, desc: 'Auto-selects scraping strategy. Monitors network traffic, discovers API endpoints, assesses protections, generates intel reports.', url: 'https://github.com/yfe404/web-scraper' },
  { id: 50, name: 'Firecrawl Plugin', category: 'automation', stars: 26, desc: 'Scrape, search, crawl, map the web. Markdown extraction, screenshots, structured data.', url: 'https://github.com/firecrawl/firecrawl-claude-plugin' },
  { id: 51, name: 'Skill Seekers', category: 'automation', stars: 10779, desc: 'Converts documentation sites, GitHub repos, PDFs into Claude skills automatically. Meta-automation.', url: 'https://github.com/yusufkaraaslan/Skill_Seekers' },
  { id: 52, name: 'Claude-to-IM', category: 'automation', stars: 985, desc: 'Run Claude Code from your phone via Telegram, Discord, Feishu/Lark, or QQ. Local daemon bridges your IM to a live session with streaming responses, inline permission buttons for tool approvals, session persistence across restarts, and dual-runtime support (Claude + Codex). Interactive setup wizard, built-in diagnostics, auto-rotating logs with secret redaction. 987 stars, MIT licensed.', url: 'https://github.com/op7418/Claude-to-IM-skill', buyUrl: 'https://buy.stripe.com/test_6oU9AMcjrfiYbIY7pl6oo03', price: 25 },
  { id: 53, name: 'Parry', category: 'automation', stars: 27893, desc: 'Prompt injection scanner for Claude Code hooks. Scans for injection attacks, secrets, data exfiltration.', url: 'https://github.com/hesreallyhim/awesome-claude-code' },
  { id: 54, name: 'Dippy', category: 'automation', stars: 27893, desc: 'Auto-approves safe bash commands via AST parsing. Prompts for destructive ops. Speeds up workflow.', url: 'https://github.com/hesreallyhim/awesome-claude-code' },

  // Multi-Agent & Orchestration
  { id: 55, name: 'Claude Flow / Ruflo', category: 'multi-agent', stars: 20855, desc: '60+ agents in swarms, 170+ MCP tools, self-learning, vector DB. 84.8% SWE-Bench.', url: 'https://github.com/ruvnet/claude-flow' },
  { id: 56, name: 'oh-my-claudecode', category: 'multi-agent', stars: 9606, desc: '32 agents, 40+ skills, 5 concurrent workers. 3-5x faster than sequential. Smart model routing.', url: 'https://github.com/yeachan-heo/oh-my-claudecode' },
  { id: 57, name: 'everything-claude-code', category: 'multi-agent', stars: 74523, desc: '16 agents, 65+ skills, 40 commands. Memory optimization, continuous learning, security scanning. Anthropic hackathon winner.', url: 'https://github.com/affaan-m/everything-claude-code' },
]

const MEGA_COLLECTIONS = [
  { name: 'antigravity-awesome-skills', skills: '1,250+', stars: 23979, focus: 'Universal, cross-platform', url: 'https://github.com/sickn33/antigravity-awesome-skills' },
  { name: 'awesome-agent-skills', skills: '500+', stars: 11135, focus: 'Cross-compatible', url: 'https://github.com/VoltAgent/awesome-agent-skills' },
  { name: 'alirezarezvani/claude-skills', skills: '180+', stars: 4850, focus: 'Business, engineering, marketing', url: 'https://github.com/alirezarezvani/claude-skills' },
  { name: 'claude-scientific-skills', skills: '170+', stars: 14738, focus: 'Science, research, finance', url: 'https://github.com/K-Dense-AI/claude-scientific-skills' },
  { name: 'marketing-skills', skills: '160+', stars: 181, focus: 'SEO, content, paid ads', url: 'https://github.com/kostja94/marketing-skills' },
  { name: 'OneWave-AI/claude-skills', skills: '100', stars: 54, focus: 'Sales, business automation', url: 'https://github.com/OneWave-AI/claude-skills' },
  { name: 'pm-skills', skills: '100+', stars: 6850, focus: 'Product management', url: 'https://github.com/phuryn/pm-skills' },
  { name: 'Jeffallan/claude-skills', skills: '66', stars: 6536, focus: 'Full-stack development', url: 'https://github.com/Jeffallan/claude-skills' },
]

const MARKETPLACES = [
  { name: 'SkillsMP', size: '400,000+ indexed', url: 'https://skillsmp.com' },
  { name: 'SkillHub', size: '7,000+ rated', url: 'https://www.skillhub.club' },
  { name: 'Claude Skills Market', size: 'Community', url: 'https://www.claudeskillsmarket.com' },
  { name: 'Build with Claude', size: 'Plugins', url: 'https://buildwithclaude.com' },
  { name: 'skills.sh', size: 'Per-author browsing', url: 'https://skills.sh' },
]

function formatStars(n) {
  if (!n) return null
  if (n >= 1000) return `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k`
  return String(n)
}

function getCategoryIcon(catId) {
  const cat = CATEGORIES.find(c => c.id === catId)
  return cat ? cat.icon : 'fa-circle'
}

function getCategoryLabel(catId) {
  const cat = CATEGORIES.find(c => c.id === catId)
  return cat ? cat.label : catId
}

function SkillCard({ skill, index }) {
  return (
    <div
      className="skill-card group relative bg-[var(--color-void-card)] border border-[var(--color-border)] rounded-xl p-5 flex flex-col hover:border-[var(--color-signal-border)] hover:bg-[var(--color-void-hover)] transition-all duration-300"
    >
      {/* Number + Stars badge */}
      <div className="absolute top-4 right-4 flex items-center gap-2">
        {skill.stars > 0 && (
          <span className="inline-flex items-center gap-1 font-mono text-xs text-yellow-400/80">
            <i className="fa-solid fa-star text-[9px]"></i>
            {formatStars(skill.stars)}
          </span>
        )}
        <span className="font-mono text-xs text-[var(--color-text)] opacity-40">
          #{String(skill.id).padStart(2, '0')}
        </span>
      </div>

      {/* Category tag */}
      <div className="mb-3">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[var(--color-signal-dim)] text-[var(--color-signal)] text-[11px] font-mono font-bold uppercase tracking-wider">
          <i className={`fa-solid ${getCategoryIcon(skill.category)} text-[10px]`}></i>
          {getCategoryLabel(skill.category)}
        </span>
      </div>

      {/* Name */}
      <h3 className="font-[var(--font-grotesk)] text-[var(--color-text-head)] text-base font-semibold mb-2 pr-8 leading-tight" style={{ fontFamily: 'var(--font-grotesk)' }}>
        {skill.name}
      </h3>

      {/* Description */}
      <p className="text-[var(--color-text)] text-sm leading-relaxed flex-1 mb-4">
        {skill.desc}
      </p>

      {/* Actions */}
      <div className="flex items-center gap-3 mt-auto">
        <a
          href={skill.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[var(--color-signal)] text-xs font-mono font-bold uppercase tracking-wider hover:gap-3 transition-all duration-200"
        >
          View Source <span className="text-sm">&rarr;</span>
        </a>
        {skill.buyUrl && (
          <a
            href={skill.buyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 bg-[var(--color-signal)] text-white text-[11px] font-mono font-bold uppercase tracking-wider rounded-lg hover:brightness-110 transition-all duration-200"
          >
            <i className="fa-solid fa-bolt text-[10px]"></i>
            Buy — ${skill.price}
          </a>
        )}
      </div>
    </div>
  )
}

function App() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')
  const gridRef = useRef(null)
  const headerRef = useRef(null)
  const hasAnimated = useRef(false)

  const filtered = SKILLS.filter(s => {
    const matchesCat = activeCategory === 'all' || s.category === activeCategory
    const matchesSearch = search === '' ||
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.desc.toLowerCase().includes(search.toLowerCase())
    return matchesCat && matchesSearch
  })

  // Header entrance animation
  useEffect(() => {
    if (!headerRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('.header-anim', {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
      })
    }, headerRef)
    return () => ctx.revert()
  }, [])

  // Card entrance animation
  useEffect(() => {
    if (!gridRef.current) return
    const cards = gridRef.current.querySelectorAll('.skill-card')
    if (cards.length === 0) return

    gsap.fromTo(cards,
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.03,
        ease: 'power2.out',
      }
    )
  }, [activeCategory, search])

  const categoryCount = (catId) => {
    if (catId === 'all') return SKILLS.length
    return SKILLS.filter(s => s.category === catId).length
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header ref={headerRef} className="border-b border-[var(--color-border)] px-6 py-16 md:py-24 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="header-anim font-mono text-[var(--color-signal)] text-xs uppercase tracking-[0.25em] mb-4">
            <i className="fa-solid fa-terminal mr-2"></i>Research Catalog
          </p>
          <h1 className="header-anim text-4xl md:text-6xl font-bold text-[var(--color-text-head)] leading-tight mb-4" style={{ fontFamily: 'var(--font-grotesk)' }}>
            Claude/OpenClaw<br />Skills Catalog
          </h1>
          <p className="header-anim text-[var(--color-text)] text-lg md:text-xl max-w-2xl mx-auto">
            <span className="text-[var(--color-text-bright)] font-semibold">57 skills</span> researched across{' '}
            <span className="text-[var(--color-text-bright)] font-semibold">11 categories</span> — from TDD to multi-agent swarms.
          </p>

          {/* Stats row */}
          <div className="header-anim flex flex-wrap justify-center gap-6 mt-8">
            {[
              { label: 'Skills Indexed', value: '400K+' },
              { label: 'Marketplaces', value: '5+' },
              { label: 'Largest Repo', value: '1,250+' },
              { label: 'Cross-Platform', value: 'Yes' },
            ].map(stat => (
              <div key={stat.label} className="text-center">
                <div className="text-[var(--color-signal)] font-bold text-xl md:text-2xl font-mono">{stat.value}</div>
                <div className="text-[var(--color-text)] text-xs uppercase tracking-wider mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Search + Filter Bar */}
      <div className="sticky top-0 z-50 bg-[var(--color-void)]/95 backdrop-blur-md border-b border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-4 py-4">
          {/* Search */}
          <div className="relative max-w-md mx-auto mb-4">
            <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text)] text-sm"></i>
            <input
              type="text"
              placeholder="Search skills..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-[var(--color-void-card)] border border-[var(--color-border)] rounded-lg text-[var(--color-text-bright)] placeholder:text-[var(--color-text)]/50 font-mono text-sm focus:outline-none focus:border-[var(--color-signal-border)] transition-colors"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text)] hover:text-[var(--color-text-bright)] text-xs"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            )}
          </div>

          {/* Category pills */}
          <div className="flex flex-wrap justify-center gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer border ${
                  activeCategory === cat.id
                    ? 'bg-[var(--color-signal)] text-white border-[var(--color-signal)]'
                    : 'bg-transparent text-[var(--color-text)] border-[var(--color-border)] hover:border-[var(--color-signal-border)] hover:text-[var(--color-signal)]'
                }`}
              >
                <i className={`fa-solid ${cat.icon} text-[10px]`}></i>
                {cat.label}
                <span className={`ml-1 text-[10px] ${activeCategory === cat.id ? 'opacity-80' : 'opacity-50'}`}>
                  {categoryCount(cat.id)}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="max-w-7xl mx-auto px-4 pt-6 pb-2">
        <p className="font-mono text-xs text-[var(--color-text)] uppercase tracking-wider">
          {filtered.length} skill{filtered.length !== 1 ? 's' : ''} found
          {activeCategory !== 'all' && ` in ${getCategoryLabel(activeCategory)}`}
          {search && ` matching "${search}"`}
        </p>
      </div>

      {/* Skills Grid */}
      <main className="max-w-7xl mx-auto px-4 pb-12">
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((skill, i) => (
            <SkillCard key={skill.id} skill={skill} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <i className="fa-solid fa-ghost text-4xl text-[var(--color-border)] mb-4"></i>
            <p className="text-[var(--color-text)] font-mono text-sm">No skills match your search.</p>
          </div>
        )}
      </main>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="border-t border-[var(--color-border)]"></div>
      </div>

      {/* Mega Collections */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <p className="font-mono text-[var(--color-signal)] text-xs uppercase tracking-[0.25em] mb-2">
            <i className="fa-solid fa-layer-group mr-2"></i>Browse More
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-text-head)]" style={{ fontFamily: 'var(--font-grotesk)' }}>
            Mega Collections
          </h2>
          <p className="text-[var(--color-text)] mt-2">Large repositories with hundreds of curated skills</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {MEGA_COLLECTIONS.map(col => (
            <a
              key={col.name}
              href={col.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-[var(--color-void-card)] border border-[var(--color-border)] rounded-xl p-5 hover:border-[var(--color-signal-border)] hover:bg-[var(--color-void-hover)] transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[var(--color-signal)] font-mono font-bold text-2xl">{col.skills}</span>
                <div className="flex items-center gap-2">
                  {col.stars > 0 && (
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-yellow-400/80">
                      <i className="fa-solid fa-star text-[9px]"></i>
                      {formatStars(col.stars)}
                    </span>
                  )}
                  <i className="fa-solid fa-arrow-up-right-from-square text-[var(--color-text)] opacity-30 group-hover:opacity-100 group-hover:text-[var(--color-signal)] transition-all"></i>
                </div>
              </div>
              <h3 className="text-[var(--color-text-head)] font-semibold text-sm mb-1" style={{ fontFamily: 'var(--font-grotesk)' }}>
                {col.name}
              </h3>
              <p className="text-[var(--color-text)] text-xs">{col.focus}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Marketplaces */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="text-center mb-10">
          <p className="font-mono text-[var(--color-signal)] text-xs uppercase tracking-[0.25em] mb-2">
            <i className="fa-solid fa-store mr-2"></i>Discover
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-text-head)]" style={{ fontFamily: 'var(--font-grotesk)' }}>
            Marketplaces
          </h2>
          <p className="text-[var(--color-text)] mt-2">Where the community shares and sells skills</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {MARKETPLACES.map(mp => (
            <a
              key={mp.name}
              href={mp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-[var(--color-void-card)] border border-[var(--color-border)] rounded-xl p-5 text-center hover:border-[var(--color-signal-border)] hover:bg-[var(--color-void-hover)] transition-all duration-300"
            >
              <i className="fa-solid fa-globe text-[var(--color-signal)] text-xl mb-3"></i>
              <h3 className="text-[var(--color-text-head)] font-semibold text-sm mb-1" style={{ fontFamily: 'var(--font-grotesk)' }}>
                {mp.name}
              </h3>
              <p className="text-[var(--color-text)] text-xs font-mono">{mp.size}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--color-border)] px-6 py-8 text-center">
        <p className="font-mono text-xs text-[var(--color-text)] opacity-50">
          Researched by <span className="text-[var(--color-signal)]">tedca.org</span> &middot; 2026
        </p>
      </footer>
    </div>
  )
}

export default App
