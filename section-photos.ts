const photos = [
  {"src": "/section-images/D-I43-002.webp", "alt": "Sales representative taking a call"},
  {"src": "/section-images/D-OFFICE-008.webp", "alt": "Assistant reviewing paperwork"},
  {"src": "/section-images/D-OFFICE-009.webp", "alt": "Assistant in a team discussion"},
  {"src": "/section-images/D-OFFICE-010.webp", "alt": "Assistant at a computer"},
  {"src": "/section-images/D-OFFICE-007.webp", "alt": "Assistant in a team discussion"},
];

const sections: Record<string, number[]> = {
  "client-request-routing": [0, 1],
  "customer-feedback-administration": [0, 1],
  "escalation-coordination": [2, 1],
  "crm-account-maintenance": [1, 3],
  "account-health-monitoring": [4, 1],
  "account-reporting": [4, 1],
  "contract-milestone-tracking": [1, 3],
  "client-onboarding-coordination": [4, 1],
  "implementation-handoff-support": [1, 3],
  "customer-qbr-preparation": [3, 1],
  "renewal-administration": [2, 1],
  "upsell-opportunity-tracking": [2, 1],
  "client-account-access-management-virtual-assistant": [4, 1],
  "client-account-data-migration-support": [2, 1],
  "channel-partner-onboarding-services": [1, 3],
};

export function sectionPhoto(slug: string, slot: number) {
  const route = slug.split("/").filter(Boolean).pop() || "";
  const index = sections[route]?.[slot] ?? (slot % photos.length);
  return photos[index] ?? photos[0];
}
