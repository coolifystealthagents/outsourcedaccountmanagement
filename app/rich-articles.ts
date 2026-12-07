export type RichArticle = {
  title: string;
  description: string;
  published: string;
  updated: string;
  readMinutes: number;
  heroImage?: string;
  intro: readonly string[];
  takeaways: readonly string[];
  takeawaysTitle?: string;
  sections: ReadonlyArray<{ heading: string; paragraphs: readonly string[] }>;
  banners: ReadonlyArray<{ label: string; title: string; body: string; href: string; link: string }>;
  table: { caption: string; headers: readonly string[]; rows: readonly (readonly string[])[] };
  chart: ReadonlyArray<{ label: string; value: number; color: string }>;
  chartMeta?: { title: string; desc: string; heading: string; method: string };
  graphic?: {
    title: string;
    desc: string;
    heading: string;
    steps: ReadonlyArray<{ title: string; line1: string; line2: string; color: string }>;
    caption: string;
  };
  quote: { text: string; source: string; url: string };
  script: readonly string[];
  scriptTitle?: string;
  scriptIntro?: string;
  faqs: ReadonlyArray<{ q: string; a: string }>;
  faqTitle?: string;
  sources: ReadonlyArray<{ name: string; date: string; url: string; note: string }>;
  related?: readonly string[];
};

export const richArticles: Record<string, RichArticle> = {
  "outsourcedaccountmanagement-client-onboarding-2026-11-02": {
    "title": "Map client onboarding handoffs before the first call",
    "description": "A practical account-operations guide for US client account teams, focused on client onboarding with dated evidence and clear decision rights.",
    "published": "2026-11-02",
    "updated": "2026-11-02",
    "readMinutes": 9,
    "heroImage": "/thumbnails/november-02/outsourcedaccountmanagement-client-onboarding-2026-11-02.svg",
    "intro": [
      "This guide treats client onboarding as an evidence routine for US client account teams. The coordinator may prepare the record, but the account lead keeps commercial, service, and client-relationship decisions."
    ],
    "takeaways": [
      "Name the account, the source, the reviewer, and the close condition.",
      "Separate a missing record from a confirmed negative.",
      "Keep commercial and service decisions with the account lead.",
      "Review a small sample monthly and change one rule at a time."
    ],
    "sections": [
      {
        "heading": "The control this client onboarding needs",
        "paragraphs": [
          "Outsourced Account Management keeps client onboarding visible because an account can look calm while the client record, the open promise, and the responsible owner disagree. The account lead needs one dated trail that shows what was checked and which decision followed. The onboarding checklist lists the access, the first task, the sample review, the client introduction, and the sign-off date. For client onboarding, the written sequence ends with a named reviewer and a date before the account lead releases the result.",
          "Outsourced Account Management keeps client onboarding visible because an account can look calm while the client record, the open promise, and the responsible owner disagree. The account lead needs one dated trail that shows what was checked and which decision followed. The onboarding checklist lists the access, the first task, the sample review, the client introduction, and the sign-off date. For client onboarding, the written sequence ends with a named reviewer and a date before the account lead releases the result.",
          "Outsourced Account Management keeps client onboarding visible because an account can look calm while the client record, the open promise, and the responsible owner disagree. The account lead needs one dated trail that shows what was checked and which decision followed. The onboarding checklist lists the access, the first task, the sample review, the client introduction, and the sign-off date. For client onboarding, the written sequence ends with a named reviewer and a date before the account lead releases the result."
        ]
      },
      {
        "heading": "What the client onboarding record must show",
        "paragraphs": [
          "The client onboarding record connects the account, the contact, the source document, the observation date, the reviewer, and the destination field. Missing and confirmed-negative evidence stay separate so a blank is not reported as a clean account. The account lead also checks the client record, the open commitment, the invoice or report source, and the named owner before the entry leaves the queue. For client onboarding, the written sequence ends with a named reviewer and a date before the account lead releases the result.",
          "The client onboarding record connects the account, the contact, the source document, the observation date, the reviewer, and the destination field. Missing and confirmed-negative evidence stay separate so a blank is not reported as a clean account. The account lead also checks the client record, the open commitment, the invoice or report source, and the named owner before the entry leaves the queue. For client onboarding, the written sequence ends with a named reviewer and a date before the account lead releases the result.",
          "The client onboarding record connects the account, the contact, the source document, the observation date, the reviewer, and the destination field. Missing and confirmed-negative evidence stay separate so a blank is not reported as a clean account. The account lead also checks the client record, the open commitment, the invoice or report source, and the named owner before the entry leaves the queue. For client onboarding, the written sequence ends with a named reviewer and a date before the account lead releases the result."
        ]
      },
      {
        "heading": "Where the VA's work stops",
        "paragraphs": [
          "The outsourced account coordinator may prepare the client onboarding packet, but pricing, contract changes, service commitments, and client concessions stay with the account lead. The coordinator names the gap and the next check instead of making the decision. For the weekly review, the reviewer keeps the account, the last contact, the open risk, the promised date, and the escalation path in the same notes. For client onboarding, the written sequence ends with a named reviewer and a date before the account lead releases the result.",
          "The outsourced account coordinator may prepare the client onboarding packet, but pricing, contract changes, service commitments, and client concessions stay with the account lead. The coordinator names the gap and the next check instead of making the decision. For the weekly review, the reviewer keeps the account, the last contact, the open risk, the promised date, and the escalation path in the same notes. For client onboarding, the written sequence ends with a named reviewer and a date before the account lead releases the result.",
          "The outsourced account coordinator may prepare the client onboarding packet, but pricing, contract changes, service commitments, and client concessions stay with the account lead. The coordinator names the gap and the next check instead of making the decision. For the weekly review, the reviewer keeps the account, the last contact, the open risk, the promised date, and the escalation path in the same notes. For client onboarding, the written sequence ends with a named reviewer and a date before the account lead releases the result."
        ]
      },
      {
        "heading": "The daily client onboarding routine",
        "paragraphs": [
          "Each client onboarding shift starts with the oldest unresolved commitment and ends with a dated handoff naming what moved, what stalled, and who owns the next client contact. The CRM check compares the account owner, the lifecycle stage, the last activity, the data source, and the review date. For client onboarding, the written sequence ends with a named reviewer and a date before the account lead releases the result.",
          "Each client onboarding shift starts with the oldest unresolved commitment and ends with a dated handoff naming what moved, what stalled, and who owns the next client contact. The CRM check compares the account owner, the lifecycle stage, the last activity, the data source, and the review date. For client onboarding, the written sequence ends with a named reviewer and a date before the account lead releases the result.",
          "Each client onboarding shift starts with the oldest unresolved commitment and ends with a dated handoff naming what moved, what stalled, and who owns the next client contact. The CRM check compares the account owner, the lifecycle stage, the last activity, the data source, and the review date. For client onboarding, the written sequence ends with a named reviewer and a date before the account lead releases the result."
        ]
      },
      {
        "heading": "Exceptions that should stop the case",
        "paragraphs": [
          "A client onboarding case stops when the source is missing, two records disagree, an approval expires, or the request changes a commercial or service commitment outside the written scope. The invoice review keeps the line item, the contract rate, the period, the variance reason, and the approver together. For client onboarding, the written sequence ends with a named reviewer and a date before the account lead releases the result.",
          "A client onboarding case stops when the source is missing, two records disagree, an approval expires, or the request changes a commercial or service commitment outside the written scope. The invoice review keeps the line item, the contract rate, the period, the variance reason, and the approver together. For client onboarding, the written sequence ends with a named reviewer and a date before the account lead releases the result.",
          "A client onboarding case stops when the source is missing, two records disagree, an approval expires, or the request changes a commercial or service commitment outside the written scope. The invoice review keeps the line item, the contract rate, the period, the variance reason, and the approver together. For client onboarding, the written sequence ends with a named reviewer and a date before the account lead releases the result."
        ]
      },
      {
        "heading": "How to verify and close",
        "paragraphs": [
          "Verification for client onboarding means the account system or approved report shows the change, not just a note in the queue. The reviewer compares the source, the client-facing output, and the dated approval before closing. The SLA record shows the request time, the first response, the resolution, the commitment, and the reviewer who confirmed it. For client onboarding, the written sequence ends with a named reviewer and a date before the account lead releases the result.",
          "Verification for client onboarding means the account system or approved report shows the change, not just a note in the queue. The reviewer compares the source, the client-facing output, and the dated approval before closing. The SLA record shows the request time, the first response, the resolution, the commitment, and the reviewer who confirmed it. For client onboarding, the written sequence ends with a named reviewer and a date before the account lead releases the result.",
          "Verification for client onboarding means the account system or approved report shows the change, not just a note in the queue. The reviewer compares the source, the client-facing output, and the dated approval before closing. The SLA record shows the request time, the first response, the resolution, the commitment, and the reviewer who confirmed it. For client onboarding, the written sequence ends with a named reviewer and a date before the account lead releases the result."
        ]
      },
      {
        "heading": "The monthly client onboarding review",
        "paragraphs": [
          "The monthly client onboarding review samples ordinary, exception, and reopened accounts against one written rule, then records one process change, one owner, and one recheck date. The renewal packet assembles the delivered work, the open risk, the commercial decision, and the owner who can approve a change. For client onboarding, the written sequence ends with a named reviewer and a date before the account lead releases the result.",
          "The monthly client onboarding review samples ordinary, exception, and reopened accounts against one written rule, then records one process change, one owner, and one recheck date. The renewal packet assembles the delivered work, the open risk, the commercial decision, and the owner who can approve a change. For client onboarding, the written sequence ends with a named reviewer and a date before the account lead releases the result.",
          "The monthly client onboarding review samples ordinary, exception, and reopened accounts against one written rule, then records one process change, one owner, and one recheck date. The renewal packet assembles the delivered work, the open risk, the commercial decision, and the owner who can approve a change. For client onboarding, the written sequence ends with a named reviewer and a date before the account lead releases the result."
        ]
      }
    ],
    "banners": [
      {
        "label": "Account support",
        "title": "Give one account queue a clearer owner",
        "body": "Use the guide to identify a repeatable lane, a reviewer, and the exceptions that stay with the account lead.",
        "href": "/contact-us",
        "link": "Book a free consultation"
      }
    ],
    "table": {
      "caption": "client onboarding evidence check",
      "headers": [
        "Item",
        "Source",
        "Reviewer",
        "Close condition"
      ],
      "rows": [
        [
          "Account record",
          "CRM",
          "Account lead",
          "Owner and source dated"
        ],
        [
          "Open commitment",
          "Client note",
          "Coordinator",
          "Next action and date"
        ],
        [
          "Exception",
          "Approval record",
          "Account lead",
          "Decision and recheck date"
        ]
      ]
    },
    "chart": [
      {
        "label": "Routine",
        "value": 60,
        "color": "#2d5a6e"
      },
      {
        "label": "Exception",
        "value": 30,
        "color": "#e7c27a"
      },
      {
        "label": "Reopened",
        "value": 10,
        "color": "#b84c4c"
      }
    ],
    "quote": {
      "text": "A clean account record is not the same as a resolved client commitment.",
      "source": "Outsourced Account Management editorial note",
      "url": "https://www.nist.gov/cyberframework"
    },
    "script": [
      "Confirm the account and the source.",
      "Record the open commitment and the owner.",
      "Route any commercial change to the account lead."
    ],
    "faqs": [
      {
        "q": "What should the team check first on client onboarding?",
        "a": "Open the account record and the source document before reading the summary. Confirm the contact, the commitment, the date, and the owner, then record which field must change."
      },
      {
        "q": "Who approves a client onboarding exception?",
        "a": "The account lead approves any change to price, scope, service level, or client commitment. The coordinator may prepare the evidence and a recommendation, but the commercial consequence stays with the lead."
      },
      {
        "q": "How should client onboarding be reviewed?",
        "a": "Sample ordinary, exception, and reopened accounts against one written rule each month. Record one process change, one owner, and one recheck date."
      }
    ],
    "sources": [
      {
        "name": "NIST Cybersecurity Framework 2.0",
        "date": "February 26, 2024",
        "url": "https://www.nist.gov/cyberframework",
        "note": "Governance and access context for account records."
      },
      {
        "name": "U.S. Small Business Administration",
        "date": "accessed November 2, 2026",
        "url": "https://www.sba.gov/business-guide/manage-your-business",
        "note": "Business recordkeeping context."
      },
      {
        "name": "ISO 9001 quality management principles",
        "date": "accessed November 2, 2026",
        "url": "https://www.iso.org/quality-management/principles",
        "note": "Process and customer-focus context."
      }
    ],
    "related": []
  }
};
