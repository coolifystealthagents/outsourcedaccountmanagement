type Responsibility = { title: string; detail: string };
type Editorial = {
  heading: string;
  overview: [string, string];
  tasks: Responsibility[];
  challenges: Responsibility[];
  tools: string[];
  audiences: string[];
  preparation: string;
  checks: string[];
  faq: { question: string; answer: string };
  photoAlt: string;
};

export const accountEditorial: Record<string, Editorial> = {
  'client-onboarding-coordination': {
    heading: 'Turn the signed agreement into an organized client launch.',
    overview: [
      'Client onboarding can involve sales, delivery, billing and several client contacts. A coordinator turns the signed scope into a shared launch plan, gathers prerequisites and keeps the people responsible for each task informed before the first delivery date.',
      'Outsourced onboarding support helps your account manager make the transition from sales orderly while reserving contract interpretation and client commitments for the designated owner. The coordinator can maintain the record from kickoff preparation through the first recurring account review.',
    ],
    tasks: [
      { title: 'Build the client intake record', detail: 'Collect the approved scope, stakeholder directory, billing contact, communication preferences and implementation dependencies. Record each missing item with the person who can supply it.' },
      { title: 'Prepare the kickoff', detail: 'Coordinate calendars, gather agenda topics and circulate approved pre-reads. Record the decisions taken and separate unresolved questions from accepted actions.' },
      { title: 'Track launch prerequisites', detail: 'Maintain a checklist for access requests, files, training and delivery requirements. Confirm dates with the assigned department before changing the expected launch status.' },
      { title: 'Close the onboarding handoff', detail: 'Prepare a first-month status brief with open tasks, recurring contacts, scheduled reviews and the owner of each outstanding issue.' },
    ],
    challenges: [
      {title:'Incomplete sales handoffs',detail:'Keep the signed scope and launch checklist together so delivery can identify an omitted dependency before agreeing to proceed.'},
      {title:'Kickoff actions without ownership',detail:'Attach a named person and a date to each agreed action so subsequent reminders reach the appropriate team.'},
      {title:'The client receives conflicting updates',detail:'Use an approved communication plan and current action register to support consistent progress updates.'},
    ],
    tools:['Salesforce, HubSpot or your existing CRM account record','Asana, Monday.com or ClickUp launch task board','Microsoft 365 or Google Workspace calendar and shared files'],
    audiences:['Software and subscription businesses bringing new clients onto a platform','Professional services firms coordinating engagement kickoff','Agencies and managed-service providers with multiple handoff teams'],
    preparation:'Provide a recent accepted onboarding packet, the approval path for client messages, the internal project template and the expected owner for delivery readiness.',
    checks:['Compare each launch task to the agreed scope before marking it required.','Confirm the account, contact and meeting date against the CRM and calendar.','Keep open access or dependency items visible until their owners verify completion.'],
    faq:{question:'Can this support continue after the initial kickoff?',answer:'Yes, when the agreed scope includes first-month actions, dependency follow-up and the transfer to routine account management. Agree the handoff condition and responsible owner at intake.'},
    photoAlt:'Colleagues working at computers in a shared office',
  },
  'account-health-monitoring': {
    heading:'Give account owners a current view of risks and follow-through.',
    overview:[
      'Account health monitoring is the ongoing work of checking observable account activity, commitments and service concerns. It brings scattered relationship information into a consistent review record so an account lead can see what warrants attention.',
      'The value of this service is especially clear when different systems tell different stories. A missing activity record may be a reporting gap rather than a disengaged client. The specialist keeps sources, dates and uncertainty visible so the account manager can interpret the evidence.',
    ],
    tasks:[
      {title:'Refresh the account signals',detail:'Check the last approved client contact, active commitments, open tickets and relevant usage records against the defined reporting period.'},
      {title:'Identify missing or stale data',detail:'Flag accounts whose activity or status has exceeded the agreed freshness window. Request clarification from the appropriate source owner.'},
      {title:'Maintain the exception queue',detail:'Group open concerns by account, effect, source and next check. Distinguish a pending response from a confirmed issue.'},
      {title:'Prepare the weekly review',detail:'Summarize changes, recurring concerns and questions needing interpretation so the account owner can make an informed follow-up decision.'},
    ],
    challenges:[
      {title:'Account information is spread across systems',detail:'An evidence register allows the lead to trace each signal back to its originating record.'},
      {title:'An outdated score creates a false sense of certainty',detail:'Recording the date and missing inputs makes an incomplete health assessment visible.'},
      {title:'Small issues disappear between reviews',detail:'A recurring exception queue keeps unresolved commitments in view until the designated owner closes them.'},
    ],
    tools:['CRM account history and lifecycle fields','Client ticketing systems such as Zendesk or Freshdesk','Approved health dashboards, spreadsheets and customer success tools'],
    audiences:['SaaS customer success teams overseeing active subscriptions','B2B service firms monitoring delivery relationships','Account portfolios that use recurring operational or relationship reviews'],
    preparation:'Agree which account signals are meaningful, their source and refresh frequency, how exceptions are categorized and who approves any change in risk status.',
    checks:['Check that each signal has a dated source rather than an unsupported interpretation.','Identify missing fields and distinguish them from a negative finding.','Reconcile resolved exceptions with the assigned owner before removing them.'],
    faq:{question:'How can a health signal be shared with a client?',answer:'The account manager should review the source context and authorize the message. The specialist can assemble the supporting evidence and prepare an approved update.'},
    photoAlt:'Account specialist taking notes at a desk in a shared workplace',
  },
  'renewal-administration': {
    heading:'Start renewal preparation before the notice deadline arrives.',
    overview:[
      'Renewal administration helps a business organize contract dates, review materials and the follow-up tasks that precede a renewal conversation. It gives commercial owners the practical context they need without taking over negotiations or the decision to continue an agreement.',
      'A well-maintained renewal record links the active agreement to its notice requirements, client stakeholders, open obligations and current account concerns. The assistant keeps the preparation stage visible so unresolved issues are assigned early enough for the responsible team to act.',
    ],
    tasks:[
      {title:'Maintain the renewal calendar',detail:'Extract owner-verified agreement dates, note applicable notice windows and schedule the approved preparation checkpoints.'},
      {title:'Collect the review packet',detail:'Gather approved usage records, delivery milestones, service concerns and current contacts. Flag expired data or missing contract versions.'},
      {title:'Coordinate decision preparation',detail:'Schedule internal reviews and track questions assigned to commercial, legal, delivery or finance owners.'},
      {title:'Record the authorized outcome',detail:'Update approved renewal status, document the decision reference and maintain follow-up actions or notice tasks for their assigned owners.'},
    ],
    challenges:[
      {title:'Renewals come into view too late',detail:'A contract-linked calendar supports earlier preparation and visibility into outstanding actions.'},
      {title:'Sales and delivery records disagree',detail:'Collect both sources and route inconsistencies to the person responsible for confirming the commercial record.'},
      {title:'Outstanding issues complicate conversations',detail:'A dated preparation packet gives the account owner a practical list of concerns to address before speaking with the client.'},
    ],
    tools:['CRM renewal and opportunity records','Approved contract repository and calendar reminders','Shared document folders, meeting notes and customer success worklists'],
    audiences:['Recurring-revenue software and service companies','Managed-service providers with notice windows and review dates','Client-facing teams coordinating contracts across portfolios'],
    preparation:'Share an approved contract sample, the notice-date rules confirmed by your contract owner, the renewal preparation template and the commercial decision path.',
    checks:['Verify dates with the current agreement version or documented owner confirmation.','Keep proposed terms separate from approved terms.','Link the recorded renewal disposition to the authorized decision.'],
    faq:{question:'Can the assistant prepare renewal reminders for different contract types?',answer:'Yes, once the contract owner documents which dates and preparation rules apply to each type. Ambiguous wording and formal notices are routed for review.'},
    photoAlt:'Professional reviewing account records beside computer monitors',
  },
  'customer-qbr-preparation': {
    heading:'Prepare a quarterly review that supports a useful client conversation.',
    overview:[
      'A quarterly business review brings together the account story, recent activity, open commitments and the decisions that need client involvement. Outsourced preparation helps assemble the materials, coordinate the meeting and organize the follow-up so the account manager can focus on the relationship.',
      'The specialist works with approved metric definitions and examples. A presentation may contain a result, a service concern and a proposed next step; each requires the source, relevant time period and the person responsible for validating the message before it is shared.',
    ],
    tasks:[
      {title:'Prepare the review brief',detail:'Confirm the meeting audience, reporting period, business questions and the approved deck or document structure.'},
      {title:'Collect and reconcile evidence',detail:'Gather authorized account and usage reports, verify the cutoff dates, flag missing definitions and link important claims to sources.'},
      {title:'Draft the agenda and materials',detail:'Assemble the owner-approved metrics, key milestones and outstanding questions. Keep notes and proposed interpretations available for reviewer feedback.'},
      {title:'Capture post-review actions',detail:'Record accepted decisions, each follow-up owner, due dates and the expected channel for confirming progress to the client.'},
    ],
    challenges:[
      {title:'Review preparation pulls senior staff into administrative work',detail:'A stable agenda, report checklist and review template provide a repeatable route from intake to approval.'},
      {title:'Deck claims become separated from their evidence',detail:'A source reference and reporting date attached to each metric helps the account owner reproduce the context.'},
      {title:'Meeting actions do not carry over',detail:'A follow-up register gives the subsequent account review an accurate record of prior commitments.'},
    ],
    tools:['Microsoft PowerPoint or Google Slides approved deck templates','CRM activity history and usage-report exports','Shared calendars, meeting notes and action-tracking tools'],
    audiences:['Customer success teams running quarterly account reviews','Consultancies and agencies presenting engagement progress','B2B businesses with formal client performance conversations'],
    preparation:'Provide an accepted prior QBR, the presentation audience, current metric definitions, the reporting cutoff and the person authorized to approve client-facing claims.',
    checks:['Match the date range and unit on charts to the approved export.','Escalate unsupported claims for account-owner clarification.','Transfer open meeting actions into the shared account tracker.'],
    faq:{question:'Can the review packet include a proposed client roadmap?',answer:'The assistant may organize roadmap input and questions supplied by the authorized owner. Strategy, dates and commitments require approval before appearing in a client-facing version.'},
    photoAlt:'Professional assembling printed material and charts at a shared desk',
  },
  'crm-account-maintenance': {
    heading:'Make account records a reliable starting point for the next owner.',
    overview:[
      'CRM account maintenance addresses the everyday records that customer success, sales and delivery teams depend on. Contacts, lifecycle details, account associations and recent activity should remain accurate enough for authorized colleagues to recognize the right account and its current status.',
      'The support role follows field definitions and accepted source rules, documenting material changes and holding uncertain records for an owner. This makes routine account administration manageable while preserving history, confidential information and commercial reporting decisions.',
    ],
    tasks:[
      {title:'Review stale contact and account fields',detail:'Identify supported fields due for refresh, confirm the source and check whether a change affects another team or account relationship.'},
      {title:'Organize duplicates and conflicting records',detail:'Compare account identifiers, ownership, contact associations and activity history. Prepare evidence for authorized merge decisions.'},
      {title:'Maintain activity and relationship records',detail:'Link approved notes, tasks and contacts to the correct account and distinguish completed activities from scheduled work.'},
      {title:'Document updates for review',detail:'Maintain a record of accepted changes, source links and outstanding conflicts so the CRM owner can sample and validate the work.'},
    ],
    challenges:[
      {title:'Multiple records represent the same company',detail:'Duplicate review based on identifiers and relationships helps avoid splitting or accidentally overwriting important history.'},
      {title:'Lifecycle changes affect forecasts',detail:'A review queue separates routine factual corrections from owner-approved status and commercial changes.'},
      {title:'Teams use different field formats',detail:'A shared field dictionary and accepted record rules promote consistent data entry across assigned accounts.'},
    ],
    tools:['Salesforce or HubSpot account and contact records','Approved imports, exports and spreadsheet validation checks','CRM tasks, field history and duplicate-management queues'],
    audiences:['Sales operations teams that maintain account portfolios','Customer success teams with recurring record-refresh responsibilities','Service firms whose CRM is shared by billing and delivery'],
    preparation:'Provide your CRM field dictionary, example accepted updates, duplicate rules, approved permission level and the authority path for lifecycle changes.',
    checks:['Validate that each edited field belongs to the correct account and accepted source.','Review candidate merges for open tasks, opportunities and contact associations.','Sample update logs and retain a clear disposition for rejected changes.'],
    faq:{question:'Can a specialist change a CRM automation rule?',answer:'They may document requirements, collect test evidence and report incorrect outputs. A designated administrator must approve and deploy production automation changes.'},
    photoAlt:'Two colleagues reviewing a computer monitor at an office desk',
  },
  'client-request-routing': {
    heading:'Give each client request a clear path to the person who can resolve it.',
    overview:[
      'Client request routing captures incoming questions, concerns and administrative requests, classifies them using agreed rules and assigns the appropriate owner. It is the coordination layer between a client-facing inbox and the teams responsible for delivery, billing or technical resolution.',
      'The assistant updates the request history as it moves between owners, preserving the customer’s original wording and the expected next action. A named accountable specialist can then make decisions or resolve the issue with the original context intact.',
    ],
    tasks:[
      {title:'Read and classify intake',detail:'Record the account, request channel, time, relevant service and supporting details. Ask approved follow-up questions when necessary.'},
      {title:'Apply the priority and owner rules',detail:'Compare the documented impact and urgency to the routing matrix. Direct ambiguous or sensitive requests to the designated reviewer.'},
      {title:'Track status and client updates',detail:'Keep ownership, next-review times and pending responses visible. Send acknowledgments or progress updates from approved templates.'},
      {title:'Confirm the closure record',detail:'Record the authorized outcome, evidence of response and any further commitments before the request is marked complete.'},
    ],
    challenges:[
      {title:'Requests enter through several channels',detail:'A central worklist keeps the account history and source of each message available for review.'},
      {title:'Issues are forwarded repeatedly',detail:'An agreed routing matrix identifies the appropriate owner and the expected exception path.'},
      {title:'Clients are unsure when they will hear back',detail:'A next-update checkpoint helps the support team organize approved communication while resolution remains with the appropriate owner.'},
    ],
    tools:['Shared inboxes in Outlook or Gmail','Zendesk, Freshdesk or your ticketing platform','CRM activity history and routing or escalation matrices'],
    audiences:['B2B service desks coordinating requests across departments','Agencies receiving client changes through a shared inbox','Client support teams managing account-specific requests'],
    preparation:'Share the current intake form or mailbox, an example request, the priority criteria and the person responsible for approving communications or unusual handoffs.',
    checks:['Confirm each request has an account and an appropriately assigned owner.','Preserve original message context while grouping duplicate requests.','Make unresolved cases and missed confirmation dates visible at review.'],
    faq:{question:'Can the same request be routed to several departments?',answer:'Yes, when the lead owner and supporting departments are clear. Keep one primary request history and link separate actions to their named owners.'},
    photoAlt:'Support coordinator reviewing documents beside a computer',
  },
  'upsell-opportunity-tracking': {
    heading:'Keep genuine client needs visible for commercial review.',
    overview:[
      'Upsell opportunity tracking helps account teams capture additional needs expressed by existing clients and organize the context for commercial qualification. It creates a reviewable record rather than treating every product question or usage change as a sales opportunity.',
      'A specialist can maintain expansion signals, prepare supporting notes and route them to the appropriate account owner. This is valuable when service teams observe emerging needs but commercial staff must decide whether and when a conversation is appropriate.',
    ],
    tasks:[
      {title:'Capture the customer signal',detail:'Record the client wording, discussion date, affected workflow and source of the observation in the approved opportunity worklist.'},
      {title:'Gather qualification context',detail:'Collect current services, relevant contract constraints, known client needs and any open delivery concerns for reviewer attention.'},
      {title:'Coordinate internal follow-up',detail:'Assign the commercial owner and track open questions without changing opportunity stage or forecasting value.'},
      {title:'Maintain disposition and next action',detail:'Record the owner-approved next step, status and follow-up date. Keep deferred or declined signals separate from active opportunities.'},
    ],
    challenges:[
      {title:'Client needs remain buried in meeting notes',detail:'A dedicated expansion register preserves the original context and gives the account lead an actionable review list.'},
      {title:'Interest is mistaken for purchase intent',detail:'Documenting qualification status keeps observed signals separate from approved commercial opportunities.'},
      {title:'Expansion clashes with unresolved service issues',detail:'Link open support concerns to the record so the account owner can assess the appropriateness and timing of outreach.'},
    ],
    tools:['CRM activity, expansion-signal and opportunity fields','Approved qualification worksheets and account notes','Shared task lists and internal account review meetings'],
    audiences:['SaaS customer success teams supporting account expansion','B2B agencies with additional service offerings','Account-based sales teams coordinating with delivery'],
    preparation:'Provide accepted expansion-signal definitions, a qualification template, the commercial owner and a written rule for follow-up that may be sent to clients.',
    checks:['Retain the customer’s words and source rather than estimating potential purchase value.','Confirm the reviewer approved any commercial next step.','Keep service issues linked to the account record until resolved.'],
    faq:{question:'Can the assistant create a draft opportunity record?',answer:'Yes, following your approved qualification and record-creation rules. The commercial owner decides whether to promote the draft and approve a value, stage or proposal.'},
    photoAlt:'Two coworkers discussing account notes at a shared workstation',
  },
  'account-reporting': {
    heading:'Make account reports clear, consistent and ready for review.',
    overview:[
      'Account reporting turns approved operational and CRM sources into a recurring summary of activity, open commitments and decisions. It gives account managers and leadership a consistent record for discussions about their portfolio without recreating the information for each meeting.',
      'A specialist can compile and format reports, reconcile expected inputs and explicitly label data gaps. Important business interpretations, client-facing claims and forecasts remain the responsibility of the people authorized to make them.',
    ],
    tasks:[
      {title:'Set reporting definitions',detail:'Use the approved metric dictionary, audience, cadence and cutoff dates. Establish which source takes precedence if records conflict.'},
      {title:'Assemble the report inputs',detail:'Collect approved CRM, service and activity exports and organize them by account, reporting period and required fields.'},
      {title:'Check completeness and comparability',detail:'Review record counts, missing values, date formats and metric units. Route unexplained discrepancies to the appropriate source owner.'},
      {title:'Prepare distribution and follow-up',detail:'Draft a concise portfolio brief, exception list and open-decision register. Publish the approved version and maintain the next review tasks.'},
    ],
    challenges:[
      {title:'Every account uses a different reporting format',detail:'A common template and field dictionary provide a consistent basis for review while retaining relevant account differences.'},
      {title:'Metrics are copied without reporting dates',detail:'Showing source and cutoff beside material measures helps reviewers understand their scope and freshness.'},
      {title:'Reports overlook open decisions',detail:'An explicit decision register makes unresolved items accessible to the staff who need to act.'},
    ],
    tools:['CRM reporting and exports','Excel or Google Sheets for approved reconciliation and summaries','Approved BI dashboard exports and internal review templates'],
    audiences:['Account leaders managing multiple B2B clients','Customer success managers preparing recurring portfolio reports','Operations teams compiling account-level delivery information'],
    preparation:'Share an accepted report example, metric definitions, source access, the reporting period and the approver for distribution.',
    checks:['Cross-check reporting windows and metric units with the approved definitions.','Make missing accounts or source gaps visible in the report.','Preserve the version reviewed by the authorized report owner.'],
    faq:{question:'Can reports be adjusted for different audiences?',answer:'Yes, where the account owner approves the template and selected fields. Keep the underlying definitions and source references consistent between versions.'},
    photoAlt:'Colleagues comparing notes and computer records around a desk',
  },
  'contract-milestone-tracking': {
    heading:'Keep contract milestones and acceptance evidence in view.',
    overview:[
      'Contract milestone tracking is the administrative work of maintaining dates, dependencies and accepted evidence for commitments defined by an agreement. A specialist helps delivery and account owners know which milestones are due, incomplete or awaiting formal review.',
      'This role is particularly useful when several departments contribute to a milestone. The support record connects the approved contract reference to the required evidence and responsible reviewer instead of assuming a task is accepted when work is simply marked complete.',
    ],
    tasks:[
      {title:'Prepare the milestone register',detail:'Record dates, owner-verified deliverables, dependencies and acceptance requirements from the approved agreement or plan.'},
      {title:'Collect delivery evidence',detail:'Link submitted files, service records, test results or owner confirmations to the corresponding milestone.'},
      {title:'Track review and exceptions',detail:'Identify overdue evidence or missing approvals, send authorized reminders and record the assigned next action.'},
      {title:'Maintain the change history',detail:'Record approved changes, their authorizing reference and impact on dates. Hold conflicting instructions for the designated reviewer.'},
    ],
    challenges:[
      {title:'Milestones exist in several trackers',detail:'Use a contract-linked register to bring due dates, dependencies and responsible reviewers together.'},
      {title:'Delivery completion is confused with acceptance',detail:'Record evidence and the actual approval decision separately so the milestone status reflects the agreed process.'},
      {title:'Changes are communicated informally',detail:'Retain the approved change reference and effective date before updating the milestone record.'},
    ],
    tools:['Approved agreement repository and contract schedules','Asana, Jira, Monday.com or project milestone boards','Shared evidence folders and change-control registers'],
    audiences:['Professional services firms delivering contracted work','Agencies coordinating client deliverables','Managed-service and implementation businesses with review gates'],
    preparation:'Provide the owner-approved milestone schedule, acceptance checklist, evidence location and the process for approving changes to dates or scope.',
    checks:['Use the current approved agreement and change reference for each date.','Link acceptance evidence before requesting review.','Record the authorized decision without independently interpreting contractual obligations.'],
    faq:{question:'Can a specialist track milestones across different agreements?',answer:'Yes, if each agreement has an approved milestone definition, review owner and change procedure. Keep related documents attached to the correct client and agreement.'},
    photoAlt:'Professionals reviewing paperwork together at a desk',
  },
  'customer-feedback-administration': {
    heading:'Preserve the customer’s perspective and assign meaningful follow-up.',
    overview:[
      'Customer feedback administration helps account teams collect, categorize and follow up on opinions, concerns and requests shared by clients. The goal is an organized record that preserves the original situation and makes review and response ownership clear.',
      'Feedback may arrive through surveys, email, review meetings or product conversations. The assistant connects those messages to the correct account, applies agreed categories and helps the account owner see repeated themes without treating a small or incomplete sample as a general conclusion.',
    ],
    tasks:[
      {title:'Collect and link feedback',detail:'Record the original wording, channel, date, account and relevant handling restrictions. Link related messages to the same underlying issue.'},
      {title:'Apply the approved theme definitions',detail:'Categorize feedback using the team’s established taxonomy. Flag unclear or mixed themes for review rather than choosing a convenient category.'},
      {title:'Coordinate the owner response',detail:'Route product, service or commercial concerns to the appropriate team. Record approved response language and next-update expectations.'},
      {title:'Summarize themes and open actions',detail:'Prepare a review brief showing source-linked examples, unresolved items and actual response status instead of unsupported conclusions.'},
    ],
    challenges:[
      {title:'Feedback is scattered across conversations',detail:'A connected account feedback register preserves each source and keeps related entries together.'},
      {title:'Clients repeat a complaint without seeing progress',detail:'A named action owner and review date help the team maintain the next approved response.'},
      {title:'Theme counts lose context',detail:'Source-linked feedback and clear categorization rules give reviewers a way to understand the original examples.'},
    ],
    tools:['Survey exports and approved feedback forms','CRM notes, email and customer support platforms','Shared theme taxonomy and product or service issue trackers'],
    audiences:['Customer success teams collecting account-specific feedback','B2B service providers reviewing service concerns','Product teams coordinating feedback with account leads'],
    preparation:'Provide the approved feedback channels, categorization definitions, handling rules and review owners for product, service and commercial issues.',
    checks:['Preserve wording and context before editing a summary.','Link repeat mentions to the relevant issue and confirm the intended response owner.','Keep direct customer quotes within the approved access and use policy.'],
    faq:{question:'Can the assistant share customer comments outside the account team?',answer:'Only within the scope and permission rules your organization has approved. Public quotes, marketing use and restricted information require the relevant owner’s review.'},
    photoAlt:'Office worker reviewing account information on computer monitors',
  },
  'implementation-handoff-support': {
    heading:'Transfer implementation records into ongoing account support without losing context.',
    overview:[
      'Implementation handoff support organizes the information needed when a client moves from setup or project delivery into routine service operations. It helps the incoming account and support owners understand accepted work, current dependencies and the issues that still need attention.',
      'An implementation project can appear complete in a delivery tracker while training, documents or credential requests remain unresolved. The specialist assembles an accurate transition record and coordinates owner review before the team confirms operational readiness.',
    ],
    tasks:[
      {title:'Collect the implementation record',detail:'Gather approved scope, completed work references, operating documentation, accepted decisions and the current owner map.'},
      {title:'Validate the readiness checklist',detail:'Track training and knowledge transfer, outstanding setup requests, contact paths and dependencies that may prevent the new team from taking ownership.'},
      {title:'Coordinate the handoff review',detail:'Schedule the transition meeting, circulate approved materials and record exceptions with the team responsible for addressing them.'},
      {title:'Track post-handoff actions',detail:'Maintain the transferred account record, outstanding questions and first review date so newly assigned owners have a clear starting point.'},
    ],
    challenges:[
      {title:'Project context lives with the implementation team',detail:'A consolidated transition packet gives support staff a consistent place to find procedures and prior decisions.'},
      {title:'Unresolved work is mistaken for accepted work',detail:'Separate transferred responsibilities, open exceptions and formally accepted milestones in the handoff.'},
      {title:'The next owner receives incomplete access',detail:'Track access and documentation prerequisites through the authorized readiness review.'},
    ],
    tools:['Project boards such as Jira, Asana or ClickUp','CRM account records, approved operating procedures and support ticket queues','Shared documents and handoff meeting templates'],
    audiences:['Software implementation and customer success teams','Managed-service providers moving clients into ongoing support','Professional services teams transferring work between delivery groups'],
    preparation:'Provide the approved implementation scope, acceptance checklist, documentation set, incoming owner and readiness decision process.',
    checks:['Verify that the handoff includes current operating procedures and contact paths.','Distinguish open implementation issues from tasks accepted by ongoing account support.','Capture the readiness decision and outstanding prerequisites with dates.'],
    faq:{question:'Can handoff preparation start before implementation is complete?',answer:'Yes. Gather approved materials and identify outstanding requirements while delivery is active. The designated owner confirms when the transition is ready.'},
    photoAlt:'Coworkers reviewing an operational document beside a laptop',
  },
  'escalation-coordination': {
    heading:'Move serious account concerns to the right decision maker.',
    overview:[
      'Escalation coordination helps account teams maintain an organized record when a client issue requires attention beyond routine request handling. The specialist collects the affected account, original evidence, impact details and current commitments so an authorized owner can decide how to respond.',
      'The role is particularly important when a concern crosses support, delivery, commercial or leadership boundaries. It keeps the escalation record current while preserving each team’s authority for diagnosis, remedies and client-facing commitments.',
    ],
    tasks:[
      {title:'Capture the escalation context',detail:'Record the account, symptoms or concern, client wording, known impact and supporting ticket or communication history.'},
      {title:'Assign the escalation owner',detail:'Use the approved severity criteria and escalation path, noting any uncertainty and requesting owner confirmation where necessary.'},
      {title:'Coordinate updates and follow-through',detail:'Track the next-update time, assigned action and approved communication so stakeholders can see what is pending.'},
      {title:'Document the authorized resolution',detail:'Record the final decision, supporting evidence, client update and any post-resolution actions accepted by the account owner.'},
    ],
    challenges:[
      {title:'Issues move between departments without a lead',detail:'One escalation record with a primary owner gives supporting teams a shared context.'},
      {title:'Pressure creates premature commitments',detail:'An approval checkpoint protects the communication process when delivery dates, concessions or technical details require review.'},
      {title:'A resolved issue lacks a closure record',detail:'Documenting the authorized outcome, source and remaining tasks gives the next account review a clear history.'},
    ],
    tools:['Approved support ticketing or incident-management system','CRM account history, severity matrices and escalation worklists','Internal collaboration channels and approved client-update templates'],
    audiences:['B2B support operations managing sensitive client concerns','Account teams coordinating delivery incidents','Managed-service teams with cross-functional issue ownership'],
    preparation:'Share the escalation criteria, owner matrix, approved communication procedure and a representative incident record with sensitive information removed.',
    checks:['Check that the account, issue source and actual consequence are documented.','Confirm the primary escalation owner and next-update checkpoint.','Keep proposed remedies and approved decisions distinct in the record.'],
    faq:{question:'Does the specialist independently solve critical incidents?',answer:'They coordinate records, ownership and follow-up under an approved process. Technical resolution, risk judgment and customer remedies belong to qualified and authorized owners.'},
    photoAlt:'Colleagues discussing a service issue at a computer workstation',
  },
  'client-account-access-management-virtual-assistant': {
    heading:'Maintain a traceable queue for client account access.',
    overview:[
      'Client account access support helps manage the administrative side of access requests, approvals and outstanding provisioning tasks. The assistant keeps the requester, correct account, requested privilege, approval and system record connected so authorized administrators can review the request.',
      'Account access can change during onboarding, role moves or offboarding. A carefully maintained queue helps identify approvals that are missing, access changes that remain incomplete and temporary grants due for review while keeping credentials and security decisions with the designated administrator.',
    ],
    tasks:[
      {title:'Create an access intake record',detail:'Collect the requester, account identity, approved system, role requested and applicable start or expiry date. Flag requests with missing sponsorship.'},
      {title:'Route the authorization request',detail:'Use the client’s approved owner and workflow, recording the decision with the relevant request rather than relying on informal permission.'},
      {title:'Track provisioning status',detail:'Follow authorized tickets and record the account and role confirmed by the responsible administrator or permitted documented verification process.'},
      {title:'Maintain expiry and exception worklists',detail:'Track pending or expiring grants, mismatches and changes awaiting approval. Keep each exception associated with a named administrator.'},
    ],
    challenges:[
      {title:'Requests lack enough identifying information',detail:'A defined intake checklist keeps unclear account or role requests out of routine provisioning until they are resolved.'},
      {title:'Temporary access remains open past review',detail:'An expiry register gives the responsible system owner a recurring list of grants that need confirmation.'},
      {title:'Account owners cannot reconstruct approvals',detail:'Linking the original request and authorization to the provisioning ticket preserves a clear review record.'},
    ],
    tools:['Approved identity and account-access request systems','ServiceNow, Jira Service Management or existing ticketing workflow','Account ownership directory and access approval registers'],
    audiences:['B2B technology businesses coordinating client-user access','Managed-service organizations with recurring permission requests','Client account teams supporting onboarding and offboarding'],
    preparation:'Provide an approved request example, account identifiers, the access owner matrix, allowed actions and the method administrators use to verify provisioning.',
    checks:['Match the request to the correct client account and approved role.','Keep authorizations and any subsequent changes linked to their system record.','Escalate an unknown identity or privilege mismatch before marking the request complete.'],
    faq:{question:'Can the assistant use shared administrator credentials?',answer:'Access should follow the client’s approved named-account and permissions policy. Requests that require privileged administration must go to the authorized system owner.'},
    photoAlt:'Employee reviewing information at a multi-monitor workstation',
  },
  'client-account-data-migration-support': {
    heading:'Prepare account records for a migration the CRM owner can reconcile.',
    overview:[
      'CRM account data migration support organizes account, contact and relationship data before an approved system transition. A specialist helps build field maps, prepare samples, track exceptions and compare source-to-target records under the process defined by your migration owner.',
      'The service is valuable when linked records, account ownership or historical activity must survive a platform change. Its scope is evidence preparation, authorized execution support and reconciliation; cutover, retention and rollback decisions remain with the designated data owner.',
    ],
    tasks:[
      {title:'Map source fields and relationships',detail:'Inventory the approved entities, identifiers, fields, parent relationships and destination equivalents under the data owner’s documented rules.'},
      {title:'Prepare a trial sample',detail:'Format representative records, preserve identifiers and flag duplicate, incomplete or incompatible data before an authorized test import.'},
      {title:'Reconcile trial or approved import results',detail:'Compare source totals, accepted records, rejects, held rows and representative parent-child relationships. Track discrepancies for the migration owner.'},
      {title:'Maintain the cutover review record',detail:'Prepare a dated field map, unresolved issues, approvals and post-cutover validation results so the responsible owner can make an informed sign-off.'},
    ],
    challenges:[
      {title:'CRM data formats do not match',detail:'A versioned mapping record makes conversion rules and fields lacking destinations visible for owner approval.'},
      {title:'Relationships become disconnected',detail:'Persistent source identifiers and linked test cases enable the team to review contacts, account hierarchies and ownership after trial import.'},
      {title:'Migration counts hide excluded records',detail:'Reconciliation by accepted, rejected and held disposition helps the reviewer investigate differences before sign-off.'},
    ],
    tools:['Salesforce, HubSpot or the approved source and target CRM systems','Authorized CSV exports and spreadsheet crosswalks','Approved migration utilities, issue log and test-import environment'],
    audiences:['Businesses changing CRM platforms','Customer operations teams consolidating account records','B2B organizations cleaning acquired or merged portfolios'],
    preparation:'Provide the entity inventory, representative redacted export, approved mapping rules, migration owner and the test environment or reconciliation procedure.',
    checks:['Review mapping versions and identify any record without an approved disposition.','Compare import totals by entity and status rather than just overall count.','Test representative relationships and route discrepancies to the data owner.'],
    faq:{question:'Can the assistant remove old CRM records after migration?',answer:'The data owner determines retention and decommissioning. The assistant can assemble the reconciliation evidence and record authorized decisions within the released procedure.'},
    photoAlt:'Office colleagues examining account data on a computer and paperwork',
  },
  'channel-partner-onboarding-services': {
    heading:'Prepare approved partners for a clear enablement handoff.',
    overview:[
      'Channel partner onboarding support organizes partner applications, agreement tracking, portal requests, training and administrative readiness tasks. It helps a channel manager maintain an accurate view of which partners have reached each approved stage and which require additional information.',
      'Partner enablement involves program, legal, sales and system owners. A shared onboarding record makes their individual decisions visible while preserving responsibility for accepting partners, commercial terms and final authorization to enter the program.',
    ],
    tasks:[
      {title:'Maintain the partner intake queue',detail:'Capture the approved program, partner entity, contact information, application status and missing evidence using the authorized intake process.'},
      {title:'Coordinate document review',detail:'Track accepted agreement versions, outstanding signatures and questions assigned to legal or program owners.'},
      {title:'Organize portal and enablement prerequisites',detail:'Track authorized access requests, arrange approved training sessions and record preparedness tasks for the partner manager.'},
      {title:'Assemble the launch-readiness packet',detail:'Maintain the current application, agreement, access and training status together with any open prerequisites or decisions.'},
    ],
    challenges:[
      {title:'Partner applications remain in unrelated inboxes',detail:'A single status register gives the channel team a consistent list of applications and missing information.'},
      {title:'Agreement and portal approvals occur independently',detail:'The onboarding checklist preserves each status and the owner who can verify it.'},
      {title:'Training completion is mistaken for program acceptance',detail:'Separate enablement progress from the authorized partner launch decision.'},
    ],
    tools:['CRM partner records or partner relationship management portals','Approved document and e-signature workflows','Calendar, learning or enablement task tracker'],
    audiences:['Software companies with reseller and referral programs','B2B firms coordinating distribution and integration partners','Managed-service and professional service channel teams'],
    preparation:'Share the approved program stages, application template, agreement procedure, training checklist and the owner responsible for acceptance and launch.',
    checks:['Confirm the legal entity and program on the intake record.','Track the approved agreement version separately from access and training.','Keep launch status pending until the designated program owner approves it.'],
    faq:{question:'Can the support team design partner pricing or commission terms?',answer:'The specialist can collect approved program information and route questions. Pricing, commissions, territories and partner eligibility stay with authorized commercial and program owners.'},
    photoAlt:'Professional at a workstation coordinating account information',
  },
};
