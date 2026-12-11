export const accountWorkflows: Record<string, {
  description: string;
  heading: string;
  example: string;
  handoff: string;
  deliverable: string;
  cta: string;
  faq: { question: string; answer: string };
}> = {
  'client-account-access-management-virtual-assistant': {
    description: 'Track access requests, approval evidence, provisioning status, and handoff to the authorized system owner.',
    heading: 'Catch an access request aimed at the wrong account',
    example: 'A partner asks for a user role under an account name shared by two subsidiaries. Compare the request against the approved account reference and stop before provisioning. The system owner confirms the entity and approved role, and the ticket shows exactly what changed.',
    handoff: 'The client access owner authorizes identity, scope, privilege, and exceptions. Send unclear requests with the original facts and the missing decision.',
    deliverable: 'A dated request, valid approval, provisioning ticket, verification record, and expiry or review date where required.',
    cta: 'Plan your account access queue',
    faq: { question: 'Can you log temporary access?', answer: 'Yes. Record its effective and expiry dates, the authorizing owner, and who confirms removal. Surface overdue expiry checks in the exception queue.' },
  },
  'client-account-data-migration-support': {
    description: 'Prepare and validate account records for an approved CRM migration, with field maps and reconciliations the cutover owner can review.',
    heading: 'Spot a renewal date lost during the trial import',
    example: 'A test import converts an account’s renewal date to an empty value because the destination field expects a different format. Flag the rule, check other dates using the same pattern, and rerun only the approved sample after the CRM owner confirms the mapping.',
    handoff: 'The CRM owner approves mapping and cutover. The assistant prepares evidence, migrates only under the released procedure, and documents any bad records or failed relationships.',
    deliverable: 'A crosswalk, test sample, error report, dated reconcile totals, and a link from each material exception to an owner.',
    cta: 'Review your CRM migration plan',
    faq: { question: 'How do we tell whether the import lost a record?', answer: 'Compare source and destination totals by record type and disposition, then sample identity and relationships using source IDs. Review rejects and excluded records separately.' },
  },
  'channel-partner-onboarding-services': {
    description: 'Coordinate approved outreach, applications, paperwork, portal requests, and enablement milestones for new partners.',
    heading: 'Keep enablement moving while a portal request is open',
    example: 'A partner has signed the agreement and booked training, but a technical contact still needs portal access. Document the outstanding request and owner in the partner record. Confirm the training plan with the partner manager while leaving launch status pending.',
    handoff: 'Your channel manager approves partners and launch. Legal owns agreements and the designated administrator controls access.',
    deliverable: 'One partner record with application, agreement version, enablement schedule, access status, and the next decision.',
    cta: 'Scope a channel partner onboarding queue',
    faq: { question: 'Can we follow up with prospective partners?', answer: 'Use the authorized audience and outreach templates. Keep applications and commercial proposals under the partner manager’s approval.' },
  },
  'customer-feedback-administration': {
    description: 'Turn client inbox messages into an evidence-linked feedback log, named follow-ups, and account records the next owner can use.',
    heading: 'Follow one issue from the inbox to the right owner',
    example: 'A client reports missing notifications just before a scheduled account meeting. The assistant records the client’s wording, confirms the account and contact in the CRM, and links the thread. An existing product issue is already open, so the assistant links the two records while keeping the client’s specific impact visible. The request is routed to the product support owner with the deadline for the next client update.',
    handoff: 'The specialist can tag and route messages, keep the account record current, and follow up using approved language. The account manager approves the response if it includes a delivery date, a credit, or a commitment. Unresolved complaints stay on the review list with a named owner and next check.',
    deliverable: 'The weekly log shows the account, channel, time received, first response time, routing category, CRM record changed, and open action. Keep feedback text linked to its source so your lead can review patterns without treating every mention as a separate issue.',
    cta: 'Review your customer feedback workflow',
    faq: { question: 'How do you handle feedback that comes through several channels?', answer: 'Keep each message attached to its source and link messages that concern the same issue. Show which channel the client expects you to use for the next response and keep one named owner for that response.' },
  },
  'crm-account-maintenance': {
    description: 'Maintain CRM account facts, standardize approved fields, and document duplicate decisions with a reviewable change log.',
    heading: 'Clean up duplicate records without losing account history',
    example: 'Two entries share a company domain, but one represents a subsidiary and the other links to an open renewal. The assistant compares the account identifiers, billing relationships, and current owners. They prepare a proposed change showing which relationships would move and which fields should survive. The CRM owner checks that evidence before approving a merge.',
    handoff: 'Routine updates follow your field dictionary and accepted source rules. The specialist records conflicting information, suspected duplicate records, and material lifecycle changes in a review queue. Your CRM administrator approves merges that affect ownership, renewal history, or access.',
    deliverable: 'A CRM update log can include the record ID, field, previous and new value where appropriate, source, reviewer, and result. For duplicate decisions, record both IDs and the retained record. Unresolved conflicts carry a due date and a named owner.',
    cta: 'Request a sample CRM update log',
    faq: { question: 'What if two teams disagree on the account owner?', answer: 'Keep the existing owner until the appropriate CRM lead confirms a change. The reviewer gets both source records and a note showing which workflows or activity history would be affected.' },
  },
  'customer-qbr-preparation': {
    description: 'Prepare an evidence-linked QBR deck, meeting agenda, and action register from approved CRM and usage records.',
    heading: 'Prepare a review deck that answers the renewal question',
    example: 'Usage appears to dip just before renewal, but the reporting window includes a rollout pause recorded in the CRM. The specialist checks the date range, adds the source and unit to the usage slide, and flags the rollout note for the account manager. The account manager supplies the interpretation and approves the message before the agenda or deck is circulated.',
    handoff: 'Agree the audience, reporting window, and deck template at intake. The specialist assembles the agenda, collects approved exports, routes gaps to their owners, and records post-meeting actions. The account manager owns recommendations, performance claims, and renewal discussions.',
    deliverable: 'A QBR packet can include an agenda, a draft deck with metric definitions and source dates, a renewal-status slide, and a list of decisions pending approval. After the review, keep an action log with each owner, due date, and expected client update.',
    cta: 'Book a QBR preparation consultation',
    faq: { question: 'Can you finish a QBR deck when a metric is missing?', answer: 'The draft can move forward with the gap clearly marked. The source owner gets a request for the relevant period and definition, and the account manager decides whether to omit the metric or move the review date.' },
  },
};
