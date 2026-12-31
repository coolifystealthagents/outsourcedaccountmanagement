export const site = {
  domain: 'OutsourcedAccountManagement.com',
  slug: 'outsourcedaccountmanagement',
  brand: 'Outsourced Account Management',
  primary: 'outsourced account management',
  audience: 'agencies and B2B teams needing client follow-up and account support',
  angle: 'client check-ins, renewals, reports, CRM notes, and escalation rules',
  style: 'Account portfolio dashboard',
  dark: '#102033',
  color: '#0f766e',
  accent: '#6366f1',
  heroImage: '/account-team.jpg',
  serviceImage: '/account-team.jpg',
  alt: 'Coworkers discussing work around a shared office desk',
  badge: 'Client desk',
} as const;

export const services = [
  { slug: "client-onboarding-coordination", title: "Client Onboarding Coordination", desc: "Filipino account management specialists can handle client onboarding coordination with documented workflows, approval limits, and owner review." },
  { slug: "account-health-monitoring", title: "Account Health Monitoring", desc: "Filipino account management specialists can handle account health monitoring with documented workflows, approval limits, and owner review." },
  { slug: "renewal-administration", title: "Renewal Administration", desc: "Filipino account management specialists can handle renewal administration with documented workflows, approval limits, and owner review." },
  { slug: "customer-qbr-preparation", title: "Customer QBR Preparation", desc: "Filipino account management specialists can handle customer qbr preparation with documented workflows, approval limits, and owner review." },
  { slug: "crm-account-maintenance", title: "CRM Account Maintenance", desc: "Filipino account management specialists can handle crm account maintenance with documented workflows, approval limits, and owner review." },
  { slug: "client-request-routing", title: "Client Request Routing", desc: "Filipino account management specialists can handle client request routing with documented workflows, approval limits, and owner review." },
  { slug: "upsell-opportunity-tracking", title: "Upsell Opportunity Tracking", desc: "Filipino account management specialists can handle upsell opportunity tracking with documented workflows, approval limits, and owner review." },
  { slug: "account-reporting", title: "Account Reporting", desc: "Filipino account management specialists can handle account reporting with documented workflows, approval limits, and owner review." },
  { slug: "contract-milestone-tracking", title: "Contract Milestone Tracking", desc: "Filipino account management specialists can handle contract milestone tracking with documented workflows, approval limits, and owner review." },
  { slug: "customer-feedback-administration", title: "Customer Feedback Administration", desc: "Filipino account management specialists can handle customer feedback administration with documented workflows, approval limits, and owner review." },
  { slug: "implementation-handoff-support", title: "Implementation Handoff Support", desc: "Filipino account management specialists can handle implementation handoff support with documented workflows, approval limits, and owner review." },
  { slug: "escalation-coordination", title: "Escalation Coordination", desc: "Filipino account management specialists can handle escalation coordination with documented workflows, approval limits, and owner review." },
  { slug: "client-account-access-management-virtual-assistant", title: "Client Account Access Support", desc: "Track access requests, approval evidence, provisioning status, and handoff to the authorized system owner." },
  { slug: "client-account-data-migration-support", title: "CRM Account Data Migration Support", desc: "Prepare and validate account records for an approved CRM migration, with field maps and reconciliations the cutover owner can review." },
  { slug: "channel-partner-onboarding-services", title: "Channel Partner Onboarding Support", desc: "Coordinate approved outreach, applications, paperwork, portal requests, and enablement milestones for new partners." },
] as const;

export const blogPosts = [
  {
    "title": "Customer Onboarding Specialist",
    "excerpt": "Explore customer onboarding specialist with practical steps, examples, and checks for deciding how to apply it to your workflow.",
    "minutes": 5,
    "publishedAt": "2026-12-31",
    "slug": "customer-onboarding-specialist"
  },
  {
    "title": "Customer Success Coordinator",
    "excerpt": "A career-focused blog post exploring the role of customer success coordinators, highlighting job markets, remote work trends, and guidance for aspiring professionals.",
    "minutes": 5,
    "publishedAt": "2026-12-30",
    "slug": "customer-success-coordinator"
  },
  {
    "title": "Account Planning in Salesforce",
    "excerpt": "Explore account planning in salesforce with practical steps, examples, and checks for deciding how to apply it to your workflow.",
    "minutes": 5,
    "publishedAt": "2026-12-29",
    "slug": "account-planning-in-salesforce"
  },
  {
    "title": "Software CRM Customer Relationship Management",
    "excerpt": "An informative blog post covering the fundamentals of CRM software, profiling leading companies, and guiding businesses on selecting the best CRM solutions.",
    "minutes": 7,
    "publishedAt": "2026-12-17",
    "slug": "software-crm-customer-relationship-management"
  },
  {
    "title": "Customer Onboarding",
    "excerpt": "A practical blog post explaining the importance of customer onboarding, sharing professional experiences, and offering guidance on selecting onboarding software.",
    "minutes": 12,
    "publishedAt": "2026-12-16",
    "slug": "customer-onboarding"
  },
  {
    "title": "Customer Success Management",
    "excerpt": "Explore the role, essential skills, and impact of Customer Success Managers in driving client satisfaction and business growth.",
    "minutes": 8,
    "publishedAt": "2026-12-15",
    "slug": "customer-success-management"
  },
  {
    "title": "Map client onboarding handoffs before the first call",
    "excerpt": "A practical account-operations guide for US client account teams, focused on client onboarding with dated evidence and clear decision rights.",
    "minutes": 9,
    "publishedAt": "2026-11-02",
    "slug": "outsourcedaccountmanagement-client-onboarding-2026-11-02"
  }
];
export const allDailyBlogPosts = blogPosts;
export const blogDetails = {
  "outsourced-account-management-provider-questions": {
    "summary": "Ask about the exact account list, the work the provider owns, and the moments that still need your approval. Good account support is less about a nice bio and more about clean handoffs.",
    "takeaways": [
      "Ask for a sample weekly account report before you buy.",
      "Separate follow-up tasks from renewal, price, refund, and contract decisions.",
      "Use a 14-day pilot with 5 to 10 live accounts before adding the full book."
    ],
    "sections": [
      {
        "heading": "Start with the account map",
        "body": "Ask the provider to show how they would split your accounts by size, risk, next renewal, open ticket, and last touch. If they cannot explain the first view they would work from, the account manager will probably live inside your CRM without a plan."
      },
      {
        "heading": "Check the handoff rules",
        "body": "Outsourced account support can update CRM notes, chase missing replies, book review calls, prepare renewal packets, and send approved follow-up. It should not change terms, promise credits, approve refunds, or rewrite contract terms unless an owner signs off."
      },
      {
        "heading": "Ask how quality gets reviewed",
        "body": "A weekly scorecard should show accounts touched, late follow-ups, open risks, blocked items, and owner approvals needed. Ask who reviews the work and what happens when a client complains or the support person misses a handoff."
      }
    ],
    "comparisonRows": [
      {
        "weak": "\"We have experienced account managers.\"",
        "useful": "\"Show me the weekly account report, the escalation list, and one anonymized client handoff.\""
      },
      {
        "weak": "\"They can manage the whole book.\"",
        "useful": "\"Which account decisions stay with my team during the first 30 days?\""
      },
      {
        "weak": "\"We work in your CRM.\"",
        "useful": "\"What fields will you update every day, and which fields are read only?\""
      }
    ],
    "script": [
      "We have a client book with follow-ups, renewals, and reporting tasks. Before we talk terms, I want to see how you would run the first two weeks.",
      "Please show the account list view you would use, the weekly report you would send, and the escalation rules for price, contract, refund, and unhappy-client issues.",
      "If the pilot works, we can add more accounts after the first scorecard review."
    ],
    "sources": [
      {
        "name": "U.S. Small Business Administration business management guide",
        "url": "https://www.sba.gov/business-guide/manage-your-business",
        "note": "Supports the need for written standards, records, and regular customer follow-up."
      },
      {
        "name": "NIST SP 800-53 Rev. 5 security and privacy controls",
        "url": "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
        "note": "Useful when setting CRM and client-data permission rules for Filipino support staff."
      },
      {
        "name": "IBM guide to data quality",
        "url": "https://www.ibm.com/think/topics/data-quality",
        "note": "Explains why clean CRM fields matter before reporting and account follow-up work."
      }
    ],
    "faqs": [
      {
        "q": "What should an outsourced account manager do first?",
        "a": "Start with account cleanup, last-touch checks, simple follow-up, meeting booking, and weekly risk notes. Keep commercial decisions with your owner until trust is proven."
      },
      {
        "q": "How long should the first test run?",
        "a": "Use a 14-day pilot. Give the provider 5 to 10 accounts, review the report twice, then decide whether the work is safe to expand."
      },
      {
        "q": "What should stay off limits?",
        "a": "Commercial changes, contract edits, refund approval, legal promises, and angry-client resolution should stay with your team unless you create written approval rules."
      }
    ]
  }
};

export const staffingOffer = {
  partner: 'a Philippines-based staffing partner',
  promise: 'Get an account support plan built around Filipino talent based in the Philippines.',
  fit: [
    'business owners who need Filipino talent but do not want to screen alone',
    'teams that want Philippines-based support, backup coverage, and a clear manager path',
    'companies that need help with admin, operations, customer support, calls, bookkeeping, development, or marketing work',
  ],
  included: [
    'a role planning call that turns your task list into a clear staffing scope',
    'matching with Filipino candidates based on skills, schedule, tools, and communication needs',
    'onboarding guidance for SOPs, scorecards, reporting, and safe tool access',
    'a clear contact for quality, attendance, and replacement questions',
  ],
  proof: [
    'clear task scope before hiring',
    'weekly reporting rhythm',
    'named accountability and escalation path',
    'simple handoff plan for tools, SOPs, and quality checks',
  ],
} as const;

export const leadQuestions = [
  'What work do you want off your plate first?',
  'Which tools, inboxes, phones, CRMs, or systems will the staff member use?',
  'What hours, time zone, and response time do you need?',
  'Who checks quality during the first two weeks?',
  'What should the staff member never decide without approval?',
] as const;

export const staffingProcess = [
  { step: '1', title: 'Map the role', body: 'Turn the task list into one clear role with outcomes, tools, limits, and a first-week checklist.' },
  { step: '2', title: 'Match the person', body: 'A Philippines-based staffing partner can match Filipino talent to the work, schedule, communication style, and skill level you need.' },
  { step: '3', title: 'Launch with control', body: 'Start with SOPs, sample work, limited access, daily review, and a simple scorecard so quality is easy to see.' },
  { step: '4', title: 'Scale what works', body: 'Once the first tasks are stable, add more work, better reporting, and stronger delegation without guessing.' },
] as const;

export const staffingFitNote = 'Every plan depends on the role scope, schedule, skills, tools, and management needs. Requests are limited to Filipino talent based in the Philippines and may be routed to a suitable staffing partner.';


export { researchPosts } from './research-data';
