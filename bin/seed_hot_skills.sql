-- ================================================================
-- Hot Skills Seed Data
-- Source: skills.sh (top 20 by installs) + clawhub.ai (top 20 by downloads)
-- Generated: 2026-03-18
-- ================================================================

-- Prevent duplicate inserts
DELETE FROM hot_skills WHERE source IN ('skills.sh', 'clawhub.ai');

INSERT INTO hot_skills (name, description, install_url, source, icon_url, sort_order, status, created_time, updated_time) VALUES

-- ----------------------------------------------------------------
-- skills.sh — Top 20 by total installs
-- ----------------------------------------------------------------
(
  'find-skills',
  'Helps agents discover and install skills from the open agent skills ecosystem. Use when a user asks "how do I do X" or "find a skill for X".',
  'npx skills add https://github.com/vercel-labs/skills --skill find-skills',
  'skills.sh',
  'https://avatars.githubusercontent.com/u/76997992?v=4',
  100,
  1,
  1773802101,
  1773802101
),
(
  'vercel-react-best-practices',
  'React and Next.js performance optimization guidelines from Vercel Engineering. Use when writing, reviewing, or refactoring React/Next.js code.',
  'npx skills add https://github.com/vercel-labs/agent-skills --skill vercel-react-best-practices',
  'skills.sh',
  'https://avatars.githubusercontent.com/u/76997992?v=4',
  99,
  1,
  1773802101,
  1773802101
),
(
  'web-design-guidelines',
  'Review UI code for Web Interface Guidelines compliance — accessibility, UX best practices, and design consistency audits.',
  'npx skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines',
  'skills.sh',
  'https://avatars.githubusercontent.com/u/76997992?v=4',
  98,
  1,
  1773802101,
  1773802101
),
(
  'frontend-design',
  'Create distinctive, production-grade frontend interfaces with high design quality. Use for web components, landing pages, dashboards, and React UIs.',
  'npx skills add https://github.com/anthropics/skills --skill frontend-design',
  'skills.sh',
  'https://avatars.githubusercontent.com/u/76964886?v=4',
  97,
  1,
  1773802101,
  1773802101
),
(
  'remotion-best-practices',
  'Best practices for Remotion — video creation in React. Use when building programmatic video compositions or animations.',
  'npx skills add https://github.com/remotion-dev/skills --skill remotion-best-practices',
  'skills.sh',
  'https://avatars.githubusercontent.com/u/64987502?v=4',
  96,
  1,
  1773802101,
  1773802101
),
(
  'azure-ai',
  'Build AI-powered apps with Azure AI services (OpenAI, Azure ML, Cognitive Services). Covers model deployment, prompt engineering, and integration patterns.',
  'npx skills add https://github.com/microsoft/github-copilot-for-azure --skill azure-ai',
  'skills.sh',
  'https://avatars.githubusercontent.com/u/6154722?v=4',
  95,
  1,
  1773802101,
  1773802101
),
(
  'agent-browser',
  'Browser automation CLI for AI agents. Navigate pages, fill forms, click buttons, take screenshots, extract data, and test web apps.',
  'npx skills add https://github.com/vercel-labs/agent-browser --skill agent-browser',
  'skills.sh',
  'https://avatars.githubusercontent.com/u/76997992?v=4',
  94,
  1,
  1773802101,
  1773802101
),
(
  'azure-hosted-copilot-sdk',
  'Build AI-powered apps using the Azure-hosted GitHub Copilot SDK. Covers model calls, context management, and extension points.',
  'npx skills add https://github.com/microsoft/github-copilot-for-azure --skill azure-hosted-copilot-sdk',
  'skills.sh',
  'https://avatars.githubusercontent.com/u/6154722?v=4',
  93,
  1,
  1773802101,
  1773802101
),
(
  'vercel-composition-patterns',
  'Component composition patterns and architecture best practices for Vercel-deployed frontend applications.',
  'npx skills add https://github.com/vercel-labs/agent-skills --skill vercel-composition-patterns',
  'skills.sh',
  'https://avatars.githubusercontent.com/u/76997992?v=4',
  92,
  1,
  1773802101,
  1773802101
),
(
  'skill-creator',
  'Guide for creating effective agent skills. Use when building new skills or updating existing ones with specialized knowledge, workflows, or tool integrations.',
  'npx skills add https://github.com/anthropics/skills --skill skill-creator',
  'skills.sh',
  'https://avatars.githubusercontent.com/u/76964886?v=4',
  91,
  1,
  1773802101,
  1773802101
),
(
  'azure-compute',
  'Deploy and manage Azure compute resources (VMs, containers, App Service, Functions). Covers scaling, cost optimization, and best practices.',
  'npx skills add https://github.com/microsoft/github-copilot-for-azure --skill azure-compute',
  'skills.sh',
  'https://avatars.githubusercontent.com/u/6154722?v=4',
  90,
  1,
  1773802101,
  1773802101
),
(
  'ui-ux-pro-max',
  'Pro-level UI/UX design practices. Elevate interface design quality and user experience with industry-proven patterns and principles.',
  'npx skills add https://github.com/nextlevelbuilder/ui-ux-pro-max-skill --skill ui-ux-pro-max',
  'skills.sh',
  '',
  89,
  1,
  1773802101,
  1773802101
),
(
  'ai-image-generation',
  'Generate images using AI models. Supports text-to-image with multiple providers and styles.',
  'npx skills add https://github.com/inferen-sh/skills --skill ai-image-generation',
  'skills.sh',
  '',
  88,
  1,
  1773802101,
  1773802101
),
(
  'vercel-react-native-skills',
  'React Native mobile development best practices and skill set, curated by Vercel. Covers performance, navigation, and cross-platform patterns.',
  'npx skills add https://github.com/vercel-labs/agent-skills --skill vercel-react-native-skills',
  'skills.sh',
  'https://avatars.githubusercontent.com/u/76997992?v=4',
  87,
  1,
  1773802101,
  1773802101
),
(
  'ai-video-generation',
  'Generate video content using AI models. Supports text-to-video creation with multiple generation modes.',
  'npx skills add https://github.com/inferen-sh/skills --skill ai-video-generation',
  'skills.sh',
  '',
  86,
  1,
  1773802101,
  1773802101
),
(
  'brainstorming',
  'Structured brainstorming and creative ideation using proven frameworks. Boost creative output and idea generation for any domain.',
  'npx skills add https://github.com/obra/superpowers --skill brainstorming',
  'skills.sh',
  '',
  85,
  1,
  1773802101,
  1773802101
),
(
  'azure-cloud-migrate',
  'Assess and migrate on-premises workloads to Azure. Covers discovery, assessment, migration planning, and post-migration optimization.',
  'npx skills add https://github.com/microsoft/github-copilot-for-azure --skill azure-cloud-migrate',
  'skills.sh',
  'https://avatars.githubusercontent.com/u/6154722?v=4',
  84,
  1,
  1773802101,
  1773802101
),
(
  'microsoft-foundry',
  'Build and deploy AI applications on Microsoft Azure AI Foundry. Covers model catalog, prompt flow, and enterprise AI pipelines.',
  'npx skills add https://github.com/microsoft/azure-skills --skill microsoft-foundry',
  'skills.sh',
  'https://avatars.githubusercontent.com/u/6154722?v=4',
  83,
  1,
  1773802101,
  1773802101
),
(
  'browser-use',
  'AI-driven browser interaction and information extraction using browser-use automation. Enables agents to interact with any website.',
  'npx skills add https://github.com/browser-use/browser-use --skill browser-use',
  'skills.sh',
  '',
  82,
  1,
  1773802101,
  1773802101
),
(
  'seo-audit',
  'Comprehensive SEO audit skill. Analyze and improve search engine rankings, on-page SEO, technical SEO, and content optimization.',
  'npx skills add https://github.com/coreyhaines31/marketingskills --skill seo-audit',
  'skills.sh',
  '',
  81,
  1,
  1773802101,
  1773802101
),

-- ----------------------------------------------------------------
-- clawhub.ai — Top 20 by downloads
-- ----------------------------------------------------------------
(
  'self-improving-agent',
  'Captures learnings, errors, and corrections to enable continuous improvement. Use when a command fails unexpectedly or the user corrects the agent.',
  'npx clawhub@latest install self-improving-agent',
  'clawhub.ai',
  'https://clawhub.ai/favicon.ico',
  100,
  1,
  1773802101,
  1773802101
),
(
  'find-skills (clawhub)',
  'Helps users discover and install agent skills when they ask "how do I do X", "find a skill for X", or express interest in extending capabilities.',
  'npx clawhub@latest install find-skills',
  'clawhub.ai',
  'https://clawhub.ai/favicon.ico',
  99,
  1,
  1773802101,
  1773802101
),
(
  'summarize',
  'Summarize URLs or files with the summarize CLI (web, PDFs, images, audio, YouTube). No API key required for most sources.',
  'npx clawhub@latest install summarize',
  'clawhub.ai',
  'https://clawhub.ai/favicon.ico',
  98,
  1,
  1773802101,
  1773802101
),
(
  'agent-browser (clawhub)',
  'A fast Rust-based headless browser automation CLI with Node.js fallback that enables AI agents to navigate, click, type, and snapshot pages.',
  'npx clawhub@latest install agent-browser',
  'clawhub.ai',
  'https://clawhub.ai/favicon.ico',
  97,
  1,
  1773802101,
  1773802101
),
(
  'gog',
  'Google Workspace CLI for Gmail, Calendar, Drive, Contacts, Sheets, and Docs. Full CRUD operations via natural language commands.',
  'npx clawhub@latest install gog',
  'clawhub.ai',
  'https://clawhub.ai/favicon.ico',
  96,
  1,
  1773802101,
  1773802101
),
(
  'github',
  'Interact with GitHub using the gh CLI. Use gh issue, gh pr, gh run, and gh api for issues, PRs, CI runs, and advanced queries.',
  'npx clawhub@latest install github',
  'clawhub.ai',
  'https://clawhub.ai/favicon.ico',
  95,
  1,
  1773802101,
  1773802101
),
(
  'skill-vetter',
  'Security-first skill vetting for AI agents. Use before installing any skill from ClawHub or GitHub. Checks for red flags, permission scope, and suspicious patterns.',
  'npx clawhub@latest install skill-vetter',
  'clawhub.ai',
  'https://clawhub.ai/favicon.ico',
  94,
  1,
  1773802101,
  1773802101
),
(
  'ontology',
  'Typed knowledge graph for structured agent memory and composable skills. Use when creating/querying entities like Person, Project, Task, Event, Document.',
  'npx clawhub@latest install ontology',
  'clawhub.ai',
  'https://clawhub.ai/favicon.ico',
  93,
  1,
  1773802101,
  1773802101
),
(
  'proactive-agent',
  'Transform AI agents from task-followers into proactive partners. Implements WAL Protocol, Working Buffer, Autonomous Crons, and continuous improvement patterns.',
  'npx clawhub@latest install proactive-agent',
  'clawhub.ai',
  'https://clawhub.ai/favicon.ico',
  92,
  1,
  1773802101,
  1773802101
),
(
  'weather',
  'Get current weather conditions and forecasts for any location. No API key required — uses public weather data sources.',
  'npx clawhub@latest install weather',
  'clawhub.ai',
  'https://clawhub.ai/favicon.ico',
  91,
  1,
  1773802101,
  1773802101
),
(
  'self-improving',
  'Self-reflection + Self-criticism + Self-learning + Self-organizing memory. Agent evaluates its own work, catches mistakes, and improves permanently.',
  'npx clawhub@latest install self-improving',
  'clawhub.ai',
  'https://clawhub.ai/favicon.ico',
  90,
  1,
  1773802101,
  1773802101
),
(
  'multi-search-engine',
  'Multi search engine integration with 17 engines (8 CN + 9 Global). Supports advanced operators, time filters, site search, and WolframAlpha queries. No API keys required.',
  'npx clawhub@latest install multi-search-engine',
  'clawhub.ai',
  'https://clawhub.ai/favicon.ico',
  89,
  1,
  1773802101,
  1773802101
),
(
  'nano-pdf',
  'Edit PDFs with natural-language instructions using the nano-pdf CLI. Merge, split, annotate, and transform PDF files via simple commands.',
  'npx clawhub@latest install nano-pdf',
  'clawhub.ai',
  'https://clawhub.ai/favicon.ico',
  88,
  1,
  1773802101,
  1773802101
),
(
  'admapix',
  'Ad intelligence & app analytics assistant. Search ad creatives, analyze apps, view rankings, track downloads/revenue, and get market insights.',
  'npx clawhub@latest install admapix',
  'clawhub.ai',
  'https://clawhub.ai/favicon.ico',
  87,
  1,
  1773802101,
  1773802101
),
(
  'sonoscli',
  'Control Sonos speakers via CLI — discover, check status, play/pause, adjust volume, and manage speaker groups.',
  'npx clawhub@latest install sonoscli',
  'clawhub.ai',
  'https://clawhub.ai/favicon.ico',
  86,
  1,
  1773802101,
  1773802101
),
(
  'humanizer',
  'Remove signs of AI-generated writing from text. Detects and fixes patterns like inflated symbolism, em dash overuse, AI vocabulary, and excessive conjunctive phrases.',
  'npx clawhub@latest install humanizer',
  'clawhub.ai',
  'https://clawhub.ai/favicon.ico',
  85,
  1,
  1773802101,
  1773802101
),
(
  'notion',
  'Notion API for creating and managing pages, databases, and blocks. Full read/write access to your Notion workspace via natural language.',
  'npx clawhub@latest install notion',
  'clawhub.ai',
  'https://clawhub.ai/favicon.ico',
  84,
  1,
  1773802101,
  1773802101
),
(
  'obsidian',
  'Work with Obsidian vaults (plain Markdown notes) and automate via obsidian-cli. Create, search, link, and organize your knowledge base.',
  'npx clawhub@latest install obsidian',
  'clawhub.ai',
  'https://clawhub.ai/favicon.ico',
  83,
  1,
  1773802101,
  1773802101
),
(
  'nano-banana-pro',
  'Generate and edit images with Nano Banana Pro (Gemini 3 Pro Image). Supports text-to-image and image-to-image; 1K/2K/4K resolution options.',
  'npx clawhub@latest install nano-banana-pro',
  'clawhub.ai',
  'https://clawhub.ai/favicon.ico',
  82,
  1,
  1773802101,
  1773802101
),
(
  'openai-whisper',
  'Local speech-to-text transcription with the Whisper CLI. No API key required — runs fully offline using local Whisper models.',
  'npx clawhub@latest install openai-whisper',
  'clawhub.ai',
  'https://clawhub.ai/favicon.ico',
  81,
  1,
  1773802101,
  1773802101
);
