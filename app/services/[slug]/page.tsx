import serviceReviews from "../service-reviews.json";
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header, Footer, JsonLd } from '../../components';
import Image from 'next/image';
import { accountEditorial } from '../account-editorial';
import { services, site } from '../../data';
import { getServiceDetail, serviceDetails } from '../../service-content';
import { accountWorkflows } from '../account-workflows';
import './service-editorial.css';
import '../directory.css';
import { seoTitle } from '../../lib/content-contracts';

const base = `https://${String(site.domain).toLowerCase()}`;

export function generateStaticParams() {
  return serviceDetails.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceDetail(slug);
  if (!service) return { title: 'Service not found' };
  const description = accountWorkflows[slug]?.description ?? service.summary;
  return {
    title: seoTitle(`${service.title} | Account support`),
    description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { title: service.title, description, url: `${base}/services/${service.slug}`, images: [{ url: `${base}${service.heroImage}`, alt: `${service.title} workflow photograph` }] },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceDetail(slug);
  if (!service) notFound();
  const review = serviceReviews[slug as keyof typeof serviceReviews];
  const brief = accountWorkflows[slug];
  const description = brief?.description ?? service.summary;
  const editorial = accountEditorial[slug];
  const faqs = [...service.faqs, ...(brief ? [brief.faq] : []), editorial.faq, { question: review.question, answer: review.answer }];
  const url = `${base}/services/${service.slug}`;
  const related = service.related.map((item) => services.find((candidate) => candidate.slug === item)).filter(Boolean);
  const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) };

  return <>
    <Header />
    <main id="main-content" className="account-service-page" tabIndex={-1}>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: service.title, description, url, areaServed: 'Philippines', provider: { '@type': 'Organization', name: site.brand, url: base } }} />
      <JsonLd data={faqSchema} />

      <section className="account-editorial-hero account-service-contrast">
        <div className="container account-hero-grid">
          <div className="account-hero-copy">
            <a className="account-back" href="/services">← All account management services</a>
            <h1>{service.title}</h1>
            <p className="account-lead">{description}</p>
            <div className="account-actions">
              <a className="btn primary" href="/contact-us">{brief?.cta ?? 'Discuss this service'}</a>
              <a className="account-secondary" href="#scope">Explore the scope <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <Image className="account-hero-photo" src={service.heroImage} width={900} height={600} alt={editorial.photoAlt} priority sizes="(max-width: 820px) 92vw, 48vw" />
        </div>
      </section>

      <nav className="account-section-nav" aria-label="On this page">
        <div className="container">
          <a href="#overview">Overview</a><a href="#scope">Scope</a><a href="#outcomes">Outcomes</a>
          <a href="#workflow">Workflow</a><a href="#tools">Tools &amp; fit</a><a href="#example">Example</a><a href="#faq">FAQ</a>
        </div>
      </nav>

      <section className="account-section" id="overview">
        <div className="container account-overview">
          <h2>{editorial.heading}</h2>
          <div className="account-prose">{editorial.overview.map(p => <p key={p}>{p}</p>)}</div>
        </div>
      </section>

      <section className="account-section account-scope" id="scope">
        <div className="container account-feature">
          <figure className="account-feature-figure">
            <Image src={`/service-photography/workflows/${slug}.webp`} width={1200} height={800} alt={workflowPhotoAlts[slug]} sizes="(max-width: 820px) 92vw, 48vw" />
            <figcaption>Illustrative workplace scene</figcaption>
          </figure>
          <div className="account-feature-copy">
            <h2>What your team can delegate</h2>
            <ul className="account-responsibilities">
              {editorial.tasks.map(task => <li key={task.title}>
                <CheckIcon /><div><h3>{task.title}</h3><p>{task.detail}</p></div>
              </li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="account-section" id="outcomes">
        <div className="container">
          <div className="account-section-heading"><h2>Common challenges and how support helps</h2></div>
          <div className="account-challenges">
            {editorial.challenges.map(challenge => <article key={challenge.title}><h3>{challenge.title}</h3><p>{challenge.detail}</p></article>)}
          </div>
          <div className="account-output-grid">
            <div><h3>Benefits for account teams</h3><ul className="account-checklist">{service.outcomes.map(item => <li key={item}><CheckIcon />{item}</li>)}</ul></div>
            <div><h3>Outputs your team can review</h3><ul className="account-checklist">{service.deliverables.map(item => <li key={item}><CheckIcon />{item}</li>)}</ul></div>
          </div>
        </div>
      </section>

      <section className="account-section account-process" id="workflow">
        <div className="container">
          <div className="account-section-heading"><h2>How the outsourced workflow works</h2></div>
          <div className="account-process-grid">
            {service.workflow.map(step => <article key={step.title}><FlowIcon /><h3>{step.title}</h3><p>{step.body}</p></article>)}
          </div>
          <div className="account-preparation"><h3>What we need to begin</h3><p>{editorial.preparation}</p></div>
        </div>
      </section>

      <section className="account-section" id="tools">
        <div className="container account-fit-grid">
          <div>
            <h2>Tools and working environment</h2>
            <p>These are examples of systems and workflows to discuss during intake. Confirm access, configuration and experience when scoping the role.</p>
            <ul className="account-checklist">{editorial.tools.map(item => <li key={item}><CheckIcon />{item}</li>)}</ul>
          </div>
          <div>
            <h2>Who this service can help</h2>
            <ul className="account-checklist">{editorial.audiences.map(item => <li key={item}><CheckIcon />{item}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="account-section account-boundaries">
        <div className="container">
          <h2>Human decision boundaries</h2>
          <div className="account-output-grid">
            <div><h3>The specialist can support</h3><ul className="account-checklist">{service.boundaries.supports.map(item => <li key={item}><CheckIcon />{item}</li>)}</ul></div>
            <div><h3>Your accountable owner keeps</h3><ul className="account-checklist">{service.boundaries.ownerKeeps.map(item => <li key={item}><CheckIcon />{item}</li>)}</ul></div>
          </div>
          <div className="account-quality">
            <h3>Quality checks</h3>
            <ul className="account-checklist">{editorial.checks.map(item => <li key={item}><CheckIcon />{item}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="account-section" id="example">
        <div className="container account-example-layout">
          <div>
            <p className="account-label">Illustrative example</p>
            {brief ? <><h2>{brief.heading}</h2><p>{brief.example}</p><h3>Who owns the next decision?</h3><p>{brief.handoff}</p></> : <><h2 data-service-review="">{review.heading}</h2><p>{review.example}</p></>}
          </div>
          <aside className="account-example-note">
            {brief ? <><h3>What reaches your reviewer?</h3><p>{brief.deliverable}</p><h3 data-service-review="">{review.heading}</h3><p>{review.example}</p></> : <><h3>A record your team can inspect</h3>{service.slug === 'account-health-monitoring' ? <dl className="account-sample-fields"><div><dt>Last client contact</dt><dd>Date and source</dd></div><div><dt>Open commitments</dt><dd>Owner and due date</dd></div><div><dt>Service concerns</dt><dd>Evidence and status</dd></div><div><dt>Decision needed</dt><dd>Named account owner</dd></div></dl> : <ul className="account-checklist">{service.deliverables.slice(0, 3).map(item => <li key={item}><CheckIcon />{item}</li>)}</ul>}</>}
          </aside>
        </div>
      </section>

      <section className="account-section account-faq" id="faq">
        <div className="container account-faq-inner">
          <h2>Frequently asked questions</h2>
          {faqs.map(faq => <details key={faq.question} data-service-review-faq={faq.question === review.question ? '' : undefined}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}
        </div>
      </section>

      <section className="account-section" id="related">
        <div className="container">
          <h2>Related account support services</h2>
          <div className="account-related">
            {related.map(item => item ? <a href={`/services/${item.slug}`} key={item.slug}><div><h3>{item.title}</h3><p>{item.desc}</p></div><span aria-hidden="true">↗</span></a> : null)}
          </div>
        </div>
      </section>

      <section className="account-section account-final account-service-contrast">
        <div className="container account-final-inner">
          <div><h2>Plan your {service.title.toLowerCase()} workflow.</h2><p>Share your current workload and priorities during a free discovery call to define the scope and review process.</p></div>
          <a className="btn primary" href="/contact-us">Book a free discovery call</a>
        </div>
      </section>
    </main>
    <Footer />
  </>;
}

function CheckIcon() {
  return <svg className="account-check-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10"/><path d="m7.5 12 3 3 6-6"/></svg>;
}

function FlowIcon() {
  return <svg className="account-flow-icon" aria-hidden="true" viewBox="0 0 32 32" fill="none"><path d="M6 8h13m-13 8h20M6 24h13m4-12 4 4-4 4"/><circle cx="6" cy="8" r="2"/><circle cx="6" cy="24" r="2"/></svg>;
}

const workflowPhotoAlts: Record<string, string> = {
  'client-onboarding-coordination': 'Colleagues reviewing a client intake checklist at a meeting desk',
  'account-health-monitoring': 'Account support colleagues examining a status record at a laptop',
  'renewal-administration': 'Professional comparing renewal paperwork and calendar dates at a desk',
  'customer-qbr-preparation': 'Business support colleagues arranging printed charts and presentation notes',
  'crm-account-maintenance': 'Professional checking account records on two computer screens',
  'client-request-routing': 'Support coordinator wearing a headset at an office workstation',
  'upsell-opportunity-tracking': 'Account coordinators reviewing client meeting notes together',
  'account-reporting': 'Reporting specialist comparing spreadsheet information and a printed report',
  'contract-milestone-tracking': 'Administrative colleagues comparing a document and schedule',
  'customer-feedback-administration': 'Customer support specialist making notes beside a screen',
  'implementation-handoff-support': 'Project coordinator sharing transition notes with an operations colleague',
  'escalation-coordination': 'Support colleagues reviewing an issue at a shared workstation',
  'client-account-access-management-virtual-assistant': 'Administrators reviewing an account access request',
  'client-account-data-migration-support': 'Technical operations colleagues comparing spreadsheet records',
  'channel-partner-onboarding-services': 'Account coordinator at a workstation with onboarding notes',
};
