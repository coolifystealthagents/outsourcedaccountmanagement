import type { ReactNode } from 'react';
import { Header, Footer, CTA, JsonLd } from './components';
import { site } from './data';
import type { OwnerSheetArticle, OwnerSheetBanner } from './owner-sheet-articles';
import { normalizeInternalHref } from './lib/content-contracts';
import { OwnerMobileToc } from './owner-mobile-toc';

const base = `https://${String(site.domain).toLowerCase()}`;

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g).filter(Boolean);
  return parts.map((part, index) => {
    const match = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (!match) return part;
    const [, label, href] = match;
    return <a key={`${keyPrefix}-link-${index}`} className="owner-inline-link" href={normalizeInternalHref(href)}>{label}</a>;
  });
}

function ArticleBanner({ banner }: { banner: OwnerSheetBanner }) {
  return <aside className="owner-sheet-banner" data-owner-banner={banner.label} data-article-banner={banner.label}>
    <div className="owner-banner-copy">
      <p className="owner-banner-eyebrow">{banner.label}</p>
      <h3>{banner.title}</h3>
      <p className="owner-banner-text">{banner.body}</p>
    </div>
    <a className="owner-sheet-banner-button" data-banner-cta href={normalizeInternalHref(banner.href)}>{banner.link}</a>
  </aside>;
}

export function OwnerSheetArticleView({ article, slug }: { article: OwnerSheetArticle; slug: string }) {
  const url = `${base}/blog/${slug}`;
  const displayDate = new Date(`${article.published}T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  const toc = [
    ...article.sections.map((section, index) => ({ id: `section-${index + 1}`, label: section.heading })),
    { id: 'frequently-asked-questions', label: article.faqTitle || 'Frequently Asked Questions' },
  ];
  const [topBanner, midBanner, bottomBanner] = article.banners;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.description,
    url,
    datePublished: article.published,
    dateModified: article.updated,
    image: article.heroImage ? `${base}${article.heroImage}` : undefined,
    author: { '@type': 'Organization', name: site.brand },
    publisher: { '@type': 'Organization', name: site.brand, url: base },
    citation: article.sources.map((source) => source.url),
    mainEntityOfPage: url,
  };
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: article.faqs.map((faq) => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a.join(' ') } })),
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: base },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${base}/blog` },
      { '@type': 'ListItem', position: 3, name: article.title, item: url },
    ],
  };

  const tocLinks = (className: string) => <ol className={className}>{toc.map((item) => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}</ol>;

  return <>
    <Header hideScope />
    <JsonLd data={articleSchema} />
    <JsonLd data={faqSchema} />
    <JsonLd data={breadcrumbSchema} />
    <main className="article-page owner-sheet-page" id="main-content">
      <article className="owner-article" data-article-slug={slug}>
        <div className="owner-article-shell">
          <header className="owner-split-hero">
            <div className="owner-hero-copy">
              <p className="eyebrow">Philippines account support</p>
              <h1>{article.title}</h1>
              <p className="article-deck">{article.description}</p>
              <p className="article-meta">Published <time dateTime={article.published}>{displayDate}</time> · {article.readMinutes} minute read</p>
            </div>
            {article.heroImage && <div className="owner-hero-media">
              <img className="owner-hero-image" src={article.heroImage} alt={`${article.title} thumbnail`} width={1200} height={630} />
            </div>}
          </header>

          <div className="owner-article-grid">
            <aside className="owner-sidebar-rail" aria-label="Article navigation">
              <div className="owner-toc-card">
                <nav className="owner-sheet-toc" aria-label="Table of contents">
                  <strong>Table of contents</strong>
                  {tocLinks('owner-toc-list')}
                </nav>
              </div>
              <div className="owner-consult-card">
                <p className="eyebrow">Client desk planning</p>
                <h2>Plan the next client check-in</h2>
                <p>Map the goal, risk, and owner before adding support.</p>
                <a className="owner-sidebar-cta" href="/contact-us">Plan a consultation</a>
              </div>
            </aside>

            <div className="owner-main-column">
              <OwnerMobileToc toc={toc} />

              <div className="owner-article-body" data-article-body>
                {topBanner && <ArticleBanner banner={topBanner} />}

                {article.intro.map((paragraph, index) => <p key={`intro-${index}`}>{renderInline(paragraph, `intro-${index}`)}</p>)}

                {article.sections.map((section, index) => <section key={section.heading}>
                  <h2 id={`section-${index + 1}`}>{section.heading}</h2>
                  {section.paragraphs.map((paragraph, pIndex) => <p key={`${index}-${pIndex}`}>{renderInline(paragraph, `${index}-${pIndex}`)}</p>)}
                  {section.table && <div className="table-wrap owner-table-wrap">
                    <table>
                      <caption>{section.table.caption}</caption>
                      <thead><tr>{section.table.headers.map((header, hIndex) => <th key={`${hIndex}-${header}`} scope="col">{header}</th>)}</tr></thead>
                      <tbody>{section.table.rows.map((row, rIndex) => <tr key={`${rIndex}-${row[0]}`}>{row.map((cell, cIndex) => cIndex === 0 ? <th key={`${cIndex}-${cell}`} scope="row">{cell}</th> : <td key={`${cIndex}-${cell}`}>{cell}</td>)}</tr>)}</tbody>
                    </table>
                  </div>}
                  {index === 2 && midBanner && <ArticleBanner banner={midBanner} />}
                </section>)}

                <section className="article-faq">
                  <h2 id="frequently-asked-questions">{article.faqTitle || 'Frequently Asked Questions'}</h2>
                  {article.faqs.map((faq) => <div key={faq.q}>
                    <h3>{faq.q}</h3>
                    {faq.a.map((answer, index) => <p key={`${faq.q}-${index}`}>{renderInline(answer, `${faq.q}-${index}`)}</p>)}
                  </div>)}
                </section>

                <section className="article-sources owner-references">
                  <h2 id="references">References</h2>
                  <ol>{article.sources.map((source) => <li key={source.url}>
                    {source.name}. <a className="owner-inline-link" href={source.url} target="_blank" rel="noopener noreferrer">{source.title || source.url}</a>. {source.date}
                  </li>)}</ol>
                </section>

                {bottomBanner && <ArticleBanner banner={bottomBanner} />}
              </div>
            </div>
          </div>
        </div>
        <div className="container"><CTA /></div>
      </article>
    </main>
    <Footer hideScope />
  </>;
}
