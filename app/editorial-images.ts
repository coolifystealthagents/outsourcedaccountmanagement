export const serviceImages: Record<string, string> = {
  'client-onboarding-coordination': '/service-photography/client-onboarding-coordination.webp',
  'account-health-monitoring': '/service-photography/account-health-monitoring.webp',
  'renewal-administration': '/service-photography/renewal-administration.webp',
  'customer-qbr-preparation': '/service-photography/customer-qbr-preparation.webp',
  'crm-account-maintenance': '/service-photography/crm-account-maintenance.webp',
  'client-request-routing': '/service-photography/client-request-routing.webp',
  'upsell-opportunity-tracking': '/service-photography/upsell-opportunity-tracking.webp',
  'account-reporting': '/service-photography/account-reporting.webp',
  'contract-milestone-tracking': '/service-photography/contract-milestone-tracking.webp',
  'customer-feedback-administration': '/service-photography/customer-feedback-administration.webp',
  'implementation-handoff-support': '/service-photography/implementation-handoff-support.webp',
  'escalation-coordination': '/service-photography/escalation-coordination.webp',
  'client-account-access-management-virtual-assistant': '/service-photography/client-account-access-management-virtual-assistant.webp',
  'client-account-data-migration-support': '/service-photography/client-account-data-migration-support.webp',
  'channel-partner-onboarding-services': '/service-photography/channel-partner-onboarding-services.webp',
};

export const researchFallbackImages: Record<string, string> = {
  'Hiring Controls': '/research-heroes/2026-09-24-evidence-lineage.png',
  'Scope Benchmarks': '/research-heroes/2026-09-24-sampling-bias.png',
  'Workflow Design': '/research-heroes/2026-09-24-owner-continuity.png',
};

export function researchImage(post: { hero?: string; cluster: string }) {
  return post.hero || researchFallbackImages[post.cluster] || '/research-heroes/2026-09-24-evidence-lineage.png';
}
