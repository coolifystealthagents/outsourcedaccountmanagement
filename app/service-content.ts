export type ServiceDetail = {
  slug: string;
  title: string;
  summary: string;
  heroImage: string;
  outcomes: string[];
  deliverables: string[];
  workflow: Array<{ title: string; body: string }>;
  boundaries: { supports: string[]; ownerKeeps: string[] };
  faqs: Array<{ question: string; answer: string }>;
  related: string[];
};

import { serviceImages } from './editorial-images';
const image = '/illustrations/getillustrations/communication-illustrations-pack-svg/client-account-support.webp';

export const serviceDetails: ServiceDetail[] = [
  {
    slug: 'client-onboarding-coordination', title: 'Client Onboarding Coordination', heroImage: image,
    summary: 'Coordinate the records, meetings, access requests, and approved follow-up that move a new client from signed agreement to an accountable working rhythm.',
    outcomes: ['A visible onboarding plan with owners and dates', 'Consistent kickoff preparation and follow-up', 'Early blockers routed to the accountable owner'],
    deliverables: ['Client intake checklist', 'Kickoff agenda and notes', 'Access and dependency register', 'Open-action tracker', 'First-month status summary'],
    workflow: [{title:'Collect the approved brief',body:'Gather the signed scope, contacts, milestones, communication preferences, and owner-approved source records.'},{title:'Build the launch record',body:'Translate the brief into dated tasks, owners, dependencies, meetings, and required access without changing the commercial scope.'},{title:'Coordinate and report',body:'Send approved reminders, maintain status, capture decisions, and route blocked or out-of-scope work.'}],
    boundaries: { supports:['Scheduling and approved reminders','Task and dependency tracking','Meeting records and status summaries'], ownerKeeps:['Contract interpretation','Scope or timeline changes','Security approval and commercial promises'] },
    faqs: [{question:'Can the specialist lead a kickoff call?',answer:'They can prepare, schedule, document, and facilitate an approved agenda. Your designated owner should handle scope, pricing, legal, and policy decisions.'},{question:'What must be ready before onboarding starts?',answer:'Provide the signed scope, client contacts, milestone dates, approved messaging, access process, and a named decision owner.'}], related:['implementation-handoff-support','crm-account-maintenance','client-request-routing']
  },
  {
    slug:'account-health-monitoring',title:'Account Health Monitoring',heroImage:image,
    summary:'Maintain a source-backed view of account activity, commitments, service concerns, and relationship signals so owners can review risk without relying on guesswork.',
    outcomes:['Current account signals with source dates','A consistent exception queue for owner review','Clear separation between evidence and judgment'],
    deliverables:['Health-signal register','Stale-data and missing-data queue','Open-commitment review','Weekly exception summary','Owner decision log'],
    workflow:[{title:'Define the signals',body:'Document each signal, source, update cadence, and the conditions that require owner review.'},{title:'Refresh the evidence',body:'Check approved systems for dated activity, open commitments, unresolved issues, and missing records.'},{title:'Escalate exceptions',body:'Present the source facts and affected account to the owner without inventing a score or diagnosis.'}],
    boundaries:{supports:['Source checks and data refreshes','Exception lists and review packets','Approved status reporting'],ownerKeeps:['Risk rating policy','Relationship judgment','Retention, credit, and contract decisions']},
    faqs:[{question:'Does monitoring replace an account owner?',answer:'No. It organizes evidence and exceptions. The account owner interprets context and decides what to do.'},{question:'Can you use our existing health score?',answer:'Yes, when its field definitions, sources, and review rules are documented and approved.'}],related:['account-reporting','crm-account-maintenance','escalation-coordination']
  },
  {
    slug:'renewal-administration',title:'Renewal Administration',heroImage:image,
    summary:'Keep renewal dates, notice windows, supporting records, stakeholders, and preparation tasks visible while commercial decisions remain with your authorized team.',
    outcomes:['Fewer hidden renewal deadlines','A complete preparation packet for each owner','Open issues surfaced before the decision window'],
    deliverables:['Renewal calendar', 'Notice-date checklist', 'Stakeholder and document register', 'Preparation packet', 'Decision and follow-up log'],
    workflow:[{title:'Verify dates and sources',body:'Record renewal and notice dates only from approved contracts or owner-verified records.'},{title:'Prepare the packet',body:'Assemble usage context, open commitments, contacts, issues, and missing decisions for review.'},{title:'Track approved follow-up',body:'Maintain owner decisions and send only approved scheduling or administrative messages.'}],
    boundaries:{supports:['Calendar and document administration','Evidence assembly','Approved reminders and status tracking'],ownerKeeps:['Pricing and negotiation','Legal interpretation','Renewal commitment or cancellation']},
    faqs:[{question:'Will the specialist negotiate renewals?',answer:'No. The service prepares records and coordinates approved follow-up. Authorized owners negotiate and commit.'},{question:'How are contract dates verified?',answer:'Dates should be linked to an approved contract record or confirmed by the designated contract owner.'}],related:['contract-milestone-tracking','account-reporting','customer-qbr-preparation']
  },
  {
    slug:'customer-qbr-preparation',title:'Customer QBR Preparation',heroImage:image,
    summary:'Prepare quarterly business review materials from approved sources, unresolved decisions, client context, and a clear meeting follow-up plan.',
    outcomes:['A consistent review packet','Claims tied to identified sources','Decisions and actions captured after the meeting'],
    deliverables:['QBR agenda','Source and metric checklist','Draft review deck outline','Question and decision register','Meeting action summary'],
    workflow:[{title:'Confirm the review question',body:'Agree on the period, audience, approved metrics, and decisions the review should support.'},{title:'Assemble checked material',body:'Collect source links, metric definitions, open commitments, milestones, and context supplied by owners.'},{title:'Close the loop',body:'Capture approved decisions, action owners, due dates, and the next client update.'}],
    boundaries:{supports:['Agenda and evidence preparation','Deck assembly from approved content','Notes and action tracking'],ownerKeeps:['Performance claims','Strategic recommendations','Commercial commitments and executive messaging']},
    faqs:[{ question: 'Can the service coordinate a customer advisory board?', answer: 'Coordinate approved invitations, attendance, pre-reads, and feedback capture in a dedicated board worklist. Record agreed follow-up actions separately and keep governance, member selection, and public commitments with the program owner.' },{question:'Can the specialist create the QBR deck?',answer:'They can assemble it from approved templates and source material. An accountable owner should approve claims and recommendations.'},{question:'What prevents stale metrics?',answer:'Each metric should carry a source, definition, reporting period, and refresh date.'}],related:['account-reporting','account-health-monitoring','customer-feedback-administration']
  },
  {
    slug:'crm-account-maintenance',title:'CRM Account Maintenance',heroImage:image,
    summary:'Keep assigned account records current through documented field definitions, source checks, permission limits, and a review queue for uncertain changes.',
    outcomes:['More usable account records','Visible provenance for important updates','Uncertain or conflicting data held for review'],
    deliverables:['Field-definition guide','Record refresh queue','Duplicate and conflict list','Change log','Weekly data-quality summary'],
    workflow:[{title:'Set field rules',body:'Identify editable fields, accepted sources, required formats, and fields that need owner approval.'},{title:'Process the queue',body:'Update supported facts, attach source context, and hold ambiguous records rather than guessing.'},{title:'Review exceptions',body:'Route duplicates, conflicting evidence, permission issues, and material account changes.'}],
    boundaries:{supports:['Contact and activity upkeep','Approved field updates','Duplicate and stale-record queues'],ownerKeeps:['System administration','Sensitive-data policy','Lifecycle, forecast, and commercial judgments']},
    faqs:[{ question: 'Can the team support onboarding or renewal automation?', answer: 'Map the trigger, record states, permissions and expected result using current CRM procedures. Run approved test cases and record misfires or duplicate tasks. Your administrator approves integrations, production rules and deployment.' },{question:'Can the specialist merge duplicate records?',answer:'Only under a documented merge rule and with the required approval for records that contain conflicting or sensitive information.'},{question:'How is update quality checked?',answer:'Use sampled records, source links, change logs, and a recurring exception review with the CRM owner.'}],related:['account-health-monitoring','client-onboarding-coordination','account-reporting']
  },
  {
    slug:'client-request-routing',title:'Client Request Routing',heroImage:image,
    summary:'Capture incoming client requests, classify them under approved rules, assign the right owner, and keep the client update visible through closure.',
    outcomes:['Requests reach accountable owners faster','Clear status without unsupported promises','Exceptions follow a documented escalation path'],
    deliverables:['Request intake record','Routing and severity matrix','Ownership queue','Approved response templates','Closure and evidence log'],
    workflow:[{title:'Capture the request',body:'Record the client wording, channel, time, affected service, and available evidence.'},{title:'Apply routing rules',body:'Use the approved category, consequence, urgency, and authority matrix to select an owner.'},{title:'Track to closure',body:'Maintain next-update times, owner status, approvals, and evidence that the response loop closed.'}],
    boundaries:{supports:['Intake and categorization','Owner assignment and reminders','Approved acknowledgments'],ownerKeeps:['Legal or security response','Refunds, credits, and concessions','Technical diagnosis and final resolution']},
    faqs:[{ question: 'Can the team cover our US-hour client request queue?', answer: 'Agree the specific time zone, days and overlap required, the work that must be done live, and the handoff to your next owner. Confirm staffing and exceptions when setting the coverage calendar.' }, { question: 'How is a billing dispute tracked until closure?', answer: 'Record the invoice, disputed line, supporting records, requested outcome and response date. Finance verifies the charge and approves the decision. The support team maintains the case timeline and records the approved closure.' },{question:'Does routing include resolving every request?',answer:'No. The specialist coordinates the record and handoff. Qualified owners resolve issues within their authority.'},{question:'Can priority be automated?',answer:'A documented rule can support triage, but high-impact or ambiguous requests should be reviewed by an accountable person.'}],related:['escalation-coordination','customer-feedback-administration','crm-account-maintenance']
  },
  {
    slug:'upsell-opportunity-tracking',title:'Upsell Opportunity Tracking',heroImage:image,
    summary:'Record client-raised needs and approved expansion signals with their source, context, qualification status, and commercial owner.',
    outcomes:['Potential needs are not lost in notes','Signals remain distinct from qualified opportunities','Commercial outreach stays owner approved'],
    deliverables:['Expansion-signal register','Source and context notes','Qualification question list','Owner follow-up queue','Disposition report'],
    workflow:[{title:'Capture a sourced signal',body:'Record what the client said or did without converting it into an unsupported sales claim.'},{title:'Prepare qualification context',body:'Collect approved questions, account context, dependencies, and unresolved service concerns.'},{title:'Hand off to the owner',body:'Route the record to the commercial owner and track the approved next action and disposition.'}],
    boundaries:{supports:['Signal capture and source notes','Qualification preparation','Owner reminders and status'],ownerKeeps:['Opportunity qualification','Pricing and proposal design','Sales commitments and forecasting']},
    faqs:[{ question: 'How do you manage customer reference requests?', answer: 'Maintain an approved candidate list with permission, topics, expiration dates and usage limits. Coordinate approved requests and track the intended audience and follow-up. The account and marketing owners approve new uses, quotes, and public references.' },{question:'Is every signal an upsell opportunity?',answer:'No. A signal is a prompt for owner review. Qualification depends on client need, fit, timing, authority, and commercial judgment.'},{question:'Will support staff pitch clients?',answer:'Only approved administrative follow-up is in scope. Sales conversations and promises stay with authorized owners.'}],related:['account-health-monitoring','customer-feedback-administration','renewal-administration']
  },
  {
    slug:'account-reporting',title:'Account Reporting',heroImage:image,
    summary:'Produce repeatable portfolio and account summaries from approved systems, with metric definitions, source dates, exceptions, and decisions clearly separated.',
    outcomes:['Comparable reporting across accounts','Metrics that can be traced to a source','Open decisions visible to accountable owners'],
    deliverables:['Weekly account summary','Portfolio exception report','Metric dictionary','Open-decision register','Reporting quality checklist'],
    workflow:[{title:'Define the report',body:'Agree on audience, cadence, source systems, metric definitions, and material exceptions.'},{title:'Compile and validate',body:'Refresh records, check required fields, identify stale inputs, and present missing data openly.'},{title:'Publish after review',body:'Route claims and judgments for approval, then distribute the approved report and action list.'}],
    boundaries:{supports:['Data compilation and formatting','Source and freshness checks','Exception and action reporting'],ownerKeeps:['Forecasts and strategic interpretation','Performance claims','Executive and client-facing approval']},
    faqs:[{ question: 'How do you refresh a client account dashboard?', answer: 'Document the source, cutoff and expected fields for each indicator. Report stale or missing inputs explicitly and record approved updates with the source date. The account owner controls score definitions and any visible status change.' }, { question: 'What can be assembled for an account audit?', answer: 'Gather dated CRM and agreement records against the authorized checklist. Keep a source index, incomplete items, and owners for exceptions. The qualified reviewer determines audit scope, interpretation, and conclusions.' },{question:'Can reports combine several systems?',answer:'Yes, when source precedence, field definitions, access, and reconciliation rules are documented.'},{question:'What happens when data is missing?',answer:'The report should label the gap and route it for correction rather than silently estimating a value.'}],related:['account-health-monitoring','customer-qbr-preparation','crm-account-maintenance']
  },
  {
    slug:'contract-milestone-tracking',title:'Contract Milestone Tracking',heroImage:image,
    summary:'Track owner-confirmed contract milestones, dependencies, evidence, and notice points without interpreting terms or making legal commitments.',
    outcomes:['Milestones and dependencies stay visible','Evidence is ready for owner review','Potential delays surface before key dates'],
    deliverables:['Milestone register','Dependency and evidence checklist','Notice-date calendar','Exception queue','Completion record'],
    workflow:[{title:'Create the approved register',body:'Record milestones from owner-confirmed contract or statement-of-work sources.'},{title:'Check evidence and dependencies',body:'Request approved artifacts, track prerequisites, and identify records that remain incomplete.'},{title:'Route exceptions',body:'Alert the contract owner to delay, ambiguity, missing acceptance, or a notice deadline.'}],
    boundaries:{supports:['Date and dependency tracking','Evidence organization','Administrative reminders'],ownerKeeps:['Contract interpretation','Acceptance decisions','Change orders, notices, and remedies']},
    faqs:[{question:'Can the specialist decide that a milestone is accepted?',answer:'No. They can collect the required evidence and record the authorized owner’s decision.'},{question:'Does this replace legal review?',answer:'No. Legal meaning, obligations, remedies, and formal notices remain with qualified and authorized reviewers.'}],related:['renewal-administration','implementation-handoff-support','account-reporting']
  },
  {
    slug:'customer-feedback-administration',title:'Customer Feedback Administration',heroImage:image,
    summary:'Capture customer feedback in its original context, organize themes under approved definitions, and track owner-approved responses and actions.',
    outcomes:['Source wording remains available','Themes are consistently categorized','Response and action loops stay visible'],
    deliverables:['Feedback intake register','Source and consent notes','Theme summary','Owner response queue','Action and closure log'],
    workflow:[{title:'Preserve the source',body:'Record the client wording, channel, date, account, and relevant consent or handling restrictions.'},{title:'Apply approved themes',body:'Categorize feedback without overstating sentiment or removing important context.'},{title:'Track the response',body:'Route material feedback, record approved action, and maintain evidence of follow-up.'}],
    boundaries:{supports:['Feedback logging and categorization','Theme preparation','Approved follow-up tracking'],ownerKeeps:['Product commitments','Sensitive complaint response','Public claims and strategic prioritization']},
    faqs:[{ question: 'Can customer satisfaction surveys be managed in the account queue?', answer: 'Use the approved audience and question version, track distribution and responses, and distinguish declined or unreachable contacts from completed responses. Send results with their denominators and hand customer-specific issues to the account owner.' },{question:'Can feedback be summarized for leadership?',answer:'Yes, with source context, transparent definitions, and clear separation between observed comments and interpretation.'},{question:'How are sensitive complaints handled?',answer:'Use a restricted route to the designated legal, HR, security, or executive owner under your policy.'}],related:['client-request-routing','account-health-monitoring','customer-qbr-preparation']
  },
  {
    slug:'implementation-handoff-support',title:'Implementation Handoff Support',heroImage:image,
    summary:'Move approved implementation records into an operating account file with owners, access, open risks, accepted deliverables, and first-review checkpoints.',
    outcomes:['Operating teams receive usable context','Open implementation work keeps an owner','The first client update reflects reviewed facts'],
    deliverables:['Handoff acceptance checklist','Account source-of-truth map','Open-work and risk register','Access transition list','First-review packet'],
    workflow:[{title:'Assemble the handoff',body:'Collect approved scope, contacts, decisions, deliverables, open work, access, and client communication history.'},{title:'Run an acceptance check',body:'Ask the receiving owner to confirm completeness, exceptions, and authority boundaries.'},{title:'Support the transition',body:'Track shadowing, first updates, missing records, and accepted ownership through the review window.'}],
    boundaries:{supports:['Record assembly and checklists','Meeting coordination and notes','Open-item tracking'],ownerKeeps:['Delivery acceptance','Technical and scope decisions','Client commitments and access approval']},
    faqs:[{question:'When is a handoff complete?',answer:'When the receiving owner accepts the required records, access, open items, boundaries, and next client action.'},{question:'Should implementation disappear after handoff?',answer:'Not immediately. Keep named implementation owners on unresolved work until accountability is explicitly accepted.'}],related:['client-onboarding-coordination','contract-milestone-tracking','crm-account-maintenance']
  },
  {
    slug:'escalation-coordination',title:'Escalation Coordination',heroImage:image,
    summary:'Maintain a controlled escalation record that brings verified facts, severity rules, decision owners, communication approvals, and closure evidence together.',
    outcomes:['Material issues reach the right owner','Client updates follow approved authority','Closure is documented rather than assumed'],
    deliverables:['Escalation intake record','Severity and owner matrix','Decision timeline','Approved update log','Recovery and closure checklist'],
    workflow:[{title:'Open the record',body:'Capture the report, affected account, available evidence, known impact, and immediate routing conditions.'},{title:'Coordinate decisions',body:'Notify the approved owners, maintain the timeline, and distinguish confirmed facts from open questions.'},{title:'Document recovery',body:'Track approved client updates, corrective actions, acceptance, and the evidence required to close.'}],
    boundaries:{supports:['Record keeping and owner notification','Timeline and communication coordination','Closure evidence collection'],ownerKeeps:['Incident command and diagnosis','Legal, security, and financial decisions','Credits, liability, and client commitments']},
    faqs:[{question:'Can the coordinator declare an incident resolved?',answer:'Only the designated owner can approve resolution. The coordinator records that decision and its supporting evidence.'},{question:'What should an escalation matrix include?',answer:'Define severity, consequence, owner, backup owner, response window, communication authority, and closure requirements.'}],related:['client-request-routing','account-health-monitoring','customer-feedback-administration']
  },
  {
    slug: 'client-account-access-management-virtual-assistant',
    title: 'Client Account Access Support',
    summary: 'Track access requests, approval evidence, provisioning status, and handoff to the authorized system owner.',
    outcomes: ['One visible queue for new, changed, and expiring access', 'Each request tied to a named approver and a system record', 'An overdue or incomplete access change has an accountable owner'],
    deliverables: ['Access request and approval register', 'Provisioning ticket with identity, approved role, and effective date', 'Reconciliation log for evidence, exceptions, and expiry dates'],
    workflow: [{ title: 'Validate the intake record', body: 'Confirm the requester, client account, exact system, approved role, and requested start or expiry date. Ask for a missing sponsor before the request moves forward.' }, { title: 'Track authorization', body: 'Send the request to the approved access owner and keep their decision with the ticket. Use the client’s permitted provisioning process and role boundaries.' }, { title: 'Reconcile the outcome', body: 'Verify the assigned role and date against the approval or confirm that the authorized administrator completed the task. Escalate a mismatch and retain the old and corrected references.' }],
    boundaries: { supports: ['Request intake and approval follow-up', 'Status checks against the approved provisioning queue', 'Documentation of exceptions and expiry'], ownerKeeps: ['Role design, approvals, and emergency access', 'Identity exceptions and credential handling', 'Security review and final access verification'] },
    faqs: [{ question: 'Who authorizes access to a client account?', answer: 'The named client access owner or system administrator approves the scope. The support role records the approval and follows the documented process.' }, { question: 'What happens when the request changes after approval?', answer: 'Apply the client’s change rule and return a broader or altered request to the approver. Keep the original request, the proposed change, and the revised decision together.' }],
    related: ['client-onboarding-coordination', 'implementation-handoff-support', 'client-request-routing'],
    heroImage: '/service-photography/client-account-access-management-virtual-assistant.webp',
  },
  {
    slug: 'client-account-data-migration-support',
    title: 'CRM Account Data Migration Support',
    summary: 'Prepare and validate account records for an approved CRM migration, with field maps and reconciliations the cutover owner can review.',
    outcomes: ['Mapped account and contact fields with approved source rules', 'Trial import evidence before the cutover', 'Missing or unmatched records surfaced for correction'],
    deliverables: ['Versioned field and relationship map', 'Pre-migration duplicate and exception list', 'Trial-import reconciliation and post-cutover verification log'],
    workflow: [{ title: 'Inventory the export', body: 'Agree the entities, owners, retention rules, and field scope. Capture current record counts and relationship links under the client’s access controls.' }, { title: 'Prepare a representative sample', body: 'Apply approved rules for contacts, account notes, owners, IDs and renewal dates. Flag fields with no destination and validate converted dates and statuses.' }, { title: 'Reconcile the import', body: 'Compare exported, accepted, rejected, and held records and sample cross-record relationships. Route material gaps to the migration owner before cutover sign-off.' }],
    boundaries: { supports: ['Field mapping and exception preparation', 'Approved sample migration and source-to-target validation', 'Post-cutover issue logging and owner follow-up'], ownerKeeps: ['Final data retention and permission decisions', 'Merge rules and cutover approval', 'Rollback and source decommissioning'] },
    faqs: [{ question: 'How do you preserve parent and subsidiary relationships?', answer: 'Keep persistent source IDs in the crosswalk, map parent IDs separately, and test that known parent-child relationships still resolve in the destination.' }, { question: 'What if a field has no equivalent in the new CRM?', answer: 'Document the field, representative values, and affected records. The system or data owner decides whether to add a field, archive the content, or leave it behind.' }],
    related: ['crm-account-maintenance', 'account-reporting', 'implementation-handoff-support'],
    heroImage: '/service-photography/client-account-data-migration-support.webp',
  },
  {
    slug: 'channel-partner-onboarding-services',
    title: 'Channel Partner Onboarding Support',
    summary: 'Coordinate approved outreach, applications, paperwork, portal requests, and enablement milestones for new partners.',
    outcomes: ['A partner application queue with a valid next owner', 'Reviewable agreements and portal access requests', 'An enablement schedule and launch handoff for accepted partners'],
    deliverables: ['Partner intake and status register', 'Document checklist and agreement review route', 'Portal access tracker and enablement agenda with readiness evidence'],
    workflow: [{ title: 'Open the approved partner record', body: 'Use the channel team’s released outreach list and application questions. Track the contact, entity, program, application stage, and missing evidence.' }, { title: 'Coordinate the approval handoffs', body: 'Send documents to the policy or legal owner and access requests to the authorized administrator. Keep signed, pending, and expired records distinct.' }, { title: 'Prepare the enablement handoff', body: 'Schedule approved training, record what access is active, and flag open questions for the partner manager before confirming onboarding completion.' }],
    boundaries: { supports: ['Approved outreach and application intake', 'Document collection, access tickets, and training coordination', 'Status summaries and open actions'], ownerKeeps: ['Partner acceptance, eligibility and agreements', 'Access approval and commitments on pricing or territories', 'Partner program policy and launch sign-off'] },
    faqs: [{ question: 'Can you collect agreements and confirm when they are signed?', answer: 'Yes. Record the version and signature status from the authorized repository. Legal and the program owner handle changes, approvals, and interpretation.' }, { question: 'What does the partner manager receive before launch?', answer: 'The intake and ownership record, agreement and access status, training completion, questions still open, and any prerequisites that prevent launch.' }],
    related: ['client-onboarding-coordination', 'contract-milestone-tracking', 'implementation-handoff-support'],
    heroImage: '/service-photography/channel-partner-onboarding-services.webp',
  },
];

export function getServiceDetail(slug: string) {
  const service = serviceDetails.find((item) => item.slug === slug);
  return service ? { ...service, heroImage: serviceImages[slug] || service.heroImage } : undefined;
}
