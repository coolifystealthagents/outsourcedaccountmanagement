import type { Metadata } from 'next';
import { Header, Footer, CTA, JsonLd } from '../components';
import { services, site } from '../data';
import './directory.css';
import { serviceImages } from '../editorial-images';

const base = `https://${String(site.domain).toLowerCase()}`;
const url = `${base}/services`;
const description = 'Compare Philippines-based account management services, task scope, approval limits, and review steps.';

export const metadata: Metadata = {
  title: 'Philippines account management services',
  description,
  alternates: { canonical: '/services' },
  openGraph: {
    title: `Philippines account management services | ${site.brand}`,
    description,
    url,
    type: 'website',
  },
};

const itemListId = `${url}/#service-list`;

const serviceCollectionSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${url}/#page`,
      name: 'Philippines account management services',
      description,
      url,
      about: { '@type': 'Country', name: 'Philippines' },
      mainEntity: { '@id': itemListId },
    },
    {
      '@type': 'ItemList',
      '@id': itemListId,
      name: 'Account management services staffed from the Philippines',
      numberOfItems: services.length,
      itemListElement: services.map((service, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: service.title,
        url: `${base}/services/${service.slug}`,
      })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}/#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: base },
        { '@type': 'ListItem', position: 2, name: 'Services', item: url },
      ],
    },
  ],
};

const accountGroups = [
  { id: 'client-requests', title: 'Client requests and feedback', slugs: ['client-request-routing', 'customer-feedback-administration', 'escalation-coordination'] },
  { id: 'account-records', title: 'Account records and milestones', slugs: ['crm-account-maintenance', 'account-health-monitoring', 'account-reporting', 'contract-milestone-tracking'] },
  { id: 'account-transitions', title: 'Onboarding, reviews, and renewals', slugs: ['client-onboarding-coordination', 'implementation-handoff-support', 'customer-qbr-preparation', 'renewal-administration', 'upsell-opportunity-tracking'] },
  { id: 'partner-and-system-transitions', title: 'Partner and system transitions', slugs: ['client-account-access-management-virtual-assistant', 'client-account-data-migration-support', 'channel-partner-onboarding-services'] },
];

export default function Services() {
  return <>
    <Header />
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={serviceCollectionSchema} />
      <section className="architecture-hero service-index-hero account-service-contrast">
        <div className="container service-index-hero-grid"><div>
          <p className="eyebrow">Philippines service directory</p>
          <h1>Specialized support for a defined workload.</h1>
          <p className="lead">Choose a Filipino support lane built around repeatable tasks and written controls. Each service page explains the role before the staffing intake begins.</p>
          <a className="btn primary" href="/contact-us">Discuss your account workflow</a>
        </div><figure><img src="/service-photography/directory-hero.webp" width="900" height="600" alt="Account team working on records in a shared office"/><figcaption>Choose a service around the records, handoffs, and decisions your team already uses.</figcaption></figure></div>
      </section>
      <section className="section service-index-section">
        <div className="container grouped-account-directory">
          <nav aria-label="Service categories">
            {accountGroups.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
          </nav>
          {accountGroups.map(({ id, title, slugs }) => (
            <section id={id} key={id} aria-labelledby={`${id}-heading`}>
              <h2 id={`${id}-heading`}>{title}</h2>
              <div className="service-directory">
                {slugs.map((slug) => {
                  const service = services.find((item) => item.slug === slug);
                  return service ? (
                    <a className="card" href={`/services/${slug}`} key={slug}>
                      <img className="service-card-image" src={serviceImages[slug]} width="600" height="400" alt="" loading="lazy" />
                      <h3>{service.title}</h3>
                      <p>{service.desc}</p>
                      <span>Explore service →</span>
                    </a>
                  ) : null;
                })}
              </div>
            </section>
          ))}
        </div>
      </section>
      <section className="container service-index-process"><p className="eyebrow">How to choose</p><h2>Start with one repeatable lane.</h2><div><article><strong>Define the work</strong><p>List the recurring tasks, source records, and deadlines that need dependable coverage.</p></article><article><strong>Set the boundary</strong><p>Name who approves messages, resolves exceptions, and makes commercial decisions.</p></article><article><strong>Review the result</strong><p>Agree on a short weekly view so the account owner can see what moved and what needs attention.</p></article></div></section>
      <CTA />
    </main>
    <Footer />
  </>;
}
