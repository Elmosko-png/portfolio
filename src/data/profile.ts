/**
 * All of the words and links on the site come from this file.
 * Components read `profile` and render it. They do not hard-code your bio.
 *
 * Leave a string empty ("") when you do not have that link yet.
 * The contact section hides empty optional links.
 *
 * linkedInUrl: "https://www.linkedin.com/in/your-handle"
 * resumeUrl:   put the PDF in `public/` (for example `public/resume.pdf`),
 *              then set this to "/resume.pdf"
 *
 * A project `href` of "" hides its link. A project `repository` of ""
 * skips the GitHub commits list. `repository` looks like "owner/name".
 * Leave `repository` empty for a private project so the page does not
 * call the GitHub API. `details` of [] hides the extra facts.
 * `note` of "" hides the note.
 */

export type SkillGroup = {
  id: string;
  title: string;
  skills: readonly string[];
};

export type Project = {
  id: string;
  name: string;
  summary: string;
  /** Small badge next to the name. "" hides it. */
  status: string;
  tags: readonly string[];
  /** Full URL. "" hides the link. */
  href: string;
  /** GitHub "owner/name" whose public commits are listed. "" skips that list. */
  repository: string;
  /** Extra facts under the summary. [] hides the list. */
  details: readonly string[];
  /** Short note under the facts. "" hides it. Not a link. */
  note: string;
};

export type ExperienceRole = {
  organization: string;
  /** Short context such as "Startup, Remote". */
  context: string;
  title: string;
  summary: string;
  highlights: readonly string[];
};

export type Lesson = {
  source: string;
  text: string;
};

export type Principle = {
  title: string;
  text: string;
};

export type Profile = {
  name: string;
  role: string;
  focus: string;
  citizenship: string;
  workStyle: string;
  summary: string;
  email: string;
  githubUrl: string;
  githubHandle: string;
  linkedInUrl: string;
  resumeUrl: string;
  contactIntro: string;
  githubBlurb: string;
  contactPrompts: readonly string[];
  experience: readonly ExperienceRole[];
  projects: readonly Project[];
  skillGroups: readonly SkillGroup[];
  about: {
    intro: readonly string[];
    lessons: readonly Lesson[];
  };
  howIWork: readonly Principle[];
};

export const profile: Profile = {
  name: 'Drew Morales',
  role: 'Backend & Cloud Developer',
  focus: '.NET, Azure, & AI Systems',
  citizenship: 'US Citizen',
  workStyle: 'Remote (UTC-4)',
  summary:
    'I build APIs, databases, payments and cloud setups, and I run projects from plan to launch.',
  email: 'drew.p.morales@gmail.com',
  githubUrl: 'https://github.com/Elmosko-png',
  githubHandle: 'Elmosko-png',
  // Leave these empty until you have them. See the comment at the top of this file.
  linkedInUrl: '',
  resumeUrl: '',
  contactIntro:
    "Tell me what you're trying to build or fix, and I'll reply in plain English with how I'd approach it.",
  githubBlurb:
    'Public repositories include the full history of every change. Some projects stay private.',
  contactPrompts: [
    'What your business does',
    'What you need built or fixed',
    "Any deadline you're working to",
  ],
  experience: [
    {
      organization: 'SwimTech',
      context: 'Startup, Remote',
      title: 'Backend & Cloud Engineering Contractor / Intern',
      summary: 'Mentored cloud observability internship and paid backend contract.',
      highlights: [
        'Azure Application Insights workbooks, KQL queries, production alerts, and flaw detection',
        '.NET 10 ASP.NET Core REST API and Blazor subscriber portal contributions, shipped through reviewed pull requests',
        'Azure Cosmos DB RU/cost analysis and autoscale tuning',
        'Stripe billing and webhooks',
        'Azure App Service, Static Web Apps, and Azure DevOps Pipelines',
      ],
    },
  ],
  projects: [
    {
      id: 'coqui',
      name: 'COQUI',
      summary:
        'Local AI agent written in stdlib-only Python. It runs Qwen3.6-35B-A3B (mixture-of-experts) locally through Ollama on an RTX 3090 Ubuntu box.',
      status: '',
      tags: ['Python', 'Ollama', 'systemd', 'Tailscale'],
      href: '',
      repository: '',
      details: [
        'Reusable skills, and resumable runs that pause and resume across human-approval gates.',
        'Loop guard, and an approval-gated edit_file tool with layered fuzzy matching.',
        'Context budgeting against the context Ollama actually serves, and importance-aware memory retention.',
        'Sandboxed coding benchmark: 26 tasks isolated with bubblewrap. The local model scored 23/26 on the first try and 26/26 with one retry.',
        '1,114 automated tests passing.',
        'Deployed as a systemd service reached over Tailscale with TLS, with a one-command rollback.',
      ],
      note: 'Private repo, live demo available on request.',
    },
    {
      id: 'tenantforge',
      name: 'TenantForge',
      summary:
        'Standalone multi-tenant SaaS learning platform built from scratch: one system many businesses can share, with each tenant’s data kept separate.',
      status: 'In progress',
      tags: ['C#', 'ASP.NET Core', 'Azure Cosmos DB', 'Blazor', 'Stripe'],
      href: 'https://github.com/Elmosko-png/tenantforge',
      repository: 'Elmosko-png/tenantforge',
      details: [],
      note: '',
    },
    {
      id: 'upbuildr',
      name: 'UpBuildr',
      summary:
        'Automated website security-signal auditing and structured technical outreach tool.',
      status: '',
      tags: ['Python'],
      href: '',
      repository: '',
      details: [],
      note: '',
    },
  ],
  skillGroups: [
    {
      id: 'backend',
      title: 'Backend & Languages',
      skills: [
        'C#',
        '.NET 10',
        'ASP.NET Core',
        'Blazor',
        'Python',
        'TypeScript',
        'React',
        'KQL',
        'Bash',
      ],
    },
    {
      id: 'cloud',
      title: 'Cloud & Observability',
      skills: [
        'Azure Application Insights',
        'Log Analytics',
        'Monitor Workbooks & Alerts',
        'App Service',
        'Cosmos DB',
        'Static Web Apps',
        'Azure DevOps Pipelines',
        'GitHub Actions',
        'Linux',
      ],
    },
    {
      id: 'ai',
      title: 'AI & Integrations',
      skills: ['Ollama', 'PyTorch', 'LoRA Fine-Tuning', 'Stripe Webhooks', 'REST APIs'],
    },
  ],
  about: {
    intro: [
      "I'm a backend and cloud developer from Jasper, Georgia. Before I wrote code, I worked as an EMT and in construction, and both still shape how I work.",
      'Coding always interested me, and I wanted the flexibility of remote work.',
    ],
    lessons: [
      {
        source: 'From EMS',
        text: "Stay calm when something breaks, and explain what's going on in plain English.",
      },
      {
        source: 'From construction',
        text: 'Build to the plan, measure twice, and finish the job properly.',
      },
      {
        source: 'From both',
        text: "Show up, and do what you said you'd do.",
      },
    ],
  },
  howIWork: [
    {
      title: 'Plan first',
      text: 'Work is split into phases, each with a clear goal and a check at the end.',
    },
    {
      title: 'Every change reviewed',
      text: 'Nothing goes in without a pull request.',
    },
    {
      title: 'Staging before production',
      text: "Changes land on a test environment first, and only reach the live one once they've been checked.",
    },
    {
      title: 'Written down',
      text: 'A learning log and project notes, so decisions are documented, not just remembered.',
    },
  ],
};
