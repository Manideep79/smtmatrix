function ContentPage({ eyebrow, title, intro, sections }) {
  return (
    <section className="border-b border-slate-800/70 bg-[#050a14] py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00e5ff]">{eyebrow}</p>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">{title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-slate-300">{intro}</p>
        <div className="mt-10 space-y-8">
          {sections.map((section) => (
            <section key={section.title} className="glow-card rounded-2xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-white">{section.title}</h2>
              <div className="mt-3 space-y-3 text-sm leading-7 text-slate-300 sm:text-base">
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PageIntro({ title, description }) {
  return (
    <section className="border-b border-slate-800/70 bg-[#050b18] bg-matrix-grid py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00ff88]">SMTMATRIX · Algo Developers</p>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">{description}</p>
      </div>
    </section>
  );
}

export function PageCallout() {
  return (
    <section className="border-b border-slate-800/70 bg-[#04070f] py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
        <p className="text-slate-300">Have a trading workflow in mind? Discuss the technical requirements with our team.</p>
        <a href="/demo" className="glow-btn-primary inline-flex min-h-11 items-center justify-center rounded-xl px-5 py-3 text-sm font-bold">Request a software demo</a>
      </div>
    </section>
  );
}

export function AboutPage() {
  return (
    <ContentPage
      eyebrow="About SMTMATRIX"
      title="Trading technology, built around your rules."
      intro="SMTMATRIX Algo Developers focuses on designing software that helps clients connect clearly defined trading rules with compatible market data and broker or exchange APIs."
      sections={[
        {
          title: 'What we do',
          paragraphs: [
            'We build software workflows for strategy configuration, signal handling, broker integrations, notifications, and operational visibility. Each project depends on the client’s requirements and the technical capabilities of supported providers.',
            'Our work is technology-focused. SMTMATRIX does not promise returns, provide personalized investment advice, or make trading decisions on a client’s behalf.',
          ],
        },
        {
          title: 'How we work',
          paragraphs: [
            'Projects begin with documented rules and integration requirements. We review technical feasibility, define an implementation scope, and validate the resulting workflow in an appropriate test environment before any deployment.',
            'Clients remain responsible for their broker accounts, credentials, trading choices, regulatory obligations, and the risks of using automated trading software.',
          ],
        },
      ]}
    />
  );
}

export function PrivacyPolicyPage() {
  return (
    <ContentPage
      eyebrow="Privacy"
      title="Privacy Policy"
      intro="This notice explains how information submitted through SMTMATRIX website enquiry forms is handled."
      sections={[
        {
          title: 'Information collected',
          paragraphs: [
            'When you submit an enquiry, the form collects your name, email address, messaging handle (WhatsApp number, Telegram username, or email), trading experience, market preference, preferred contact method, and any optional strategy description you provide.',
            'Do not submit broker passwords, API secrets, account credentials, one-time codes, or other authentication information through this website.',
          ],
        },
        {
          title: 'How information is used',
          paragraphs: [
            'Enquiry details are used to review and respond to your request, provide requested product information, and maintain operational records. The website transmits the submitted information to the SMTMATRIX backend for storage and email notification.',
            'Information may be processed by hosting, database, and email service providers involved in operating the service, or disclosed when required by law. Service providers should only receive information needed to perform their functions.',
          ],
        },
        {
          title: 'Retention, security, and your choices',
          paragraphs: [
            'Information is retained only as needed for the enquiry, business recordkeeping, and applicable legal obligations. No internet transmission or storage method can be guaranteed completely secure.',
            'To request access, correction, or deletion of enquiry information, contact SMTMATRIX using the contact form. Requests may be limited by legal or operational recordkeeping requirements.',
          ],
        },
      ]}
    />
  );
}

export function TermsOfServicePage() {
  return (
    <ContentPage
      eyebrow="Terms"
      title="Terms of Service"
      intro="These terms describe the general use of this website. A separately signed project agreement, where applicable, governs the scope and delivery of paid services."
      sections={[
        {
          title: 'Website and software information',
          paragraphs: [
            'Website content is provided for general product and technology information. Features, markets, and integrations depend on technical compatibility, provider access, applicable requirements, and an agreed project scope.',
            'You must provide accurate enquiry details and must not submit credentials, API secrets, or other authentication data through public website forms.',
          ],
        },
        {
          title: 'No investment advice or promised outcomes',
          paragraphs: [
            'SMTMATRIX provides technology and software services, not investment advice, brokerage services, or a recommendation to buy or sell any financial instrument.',
            'Trading involves risk. Software may experience errors, latency, outages, market-data issues, or broker/exchange interruptions. No profit, performance, or uninterrupted operation is guaranteed.',
          ],
        },
        {
          title: 'Third-party services and updates',
          paragraphs: [
            'Broker, exchange, cloud, and data services are operated by third parties and remain subject to their own terms, availability, and limitations. SMTMATRIX is not responsible for changes or interruptions outside its control.',
            'Website information may be updated to reflect changes to services or integrations. Any additional project terms should be agreed in writing before implementation or deployment.',
          ],
        },
      ]}
    />
  );
}

export function RiskDisclaimerPage() {
  return (
    <ContentPage
      eyebrow="Important Risk Notice"
      title="Risk Disclaimer"
      intro="Automated trading software does not eliminate market risk. Read this notice before requesting or using any trading-related technology."
      sections={[
        {
          title: 'Trading can result in significant losses',
          paragraphs: [
            'Trading equities, derivatives, options, foreign exchange, cryptoassets, and other financial instruments involves substantial risk. You may lose some or all of your invested capital, and losses may occur rapidly.',
            'Automation can submit or manage orders according to configured rules, but it cannot ensure favorable execution, prevent every error, or protect against gaps, volatility, connectivity failures, incorrect settings, or third-party outages.',
          ],
        },
        {
          title: 'No guaranteed profits or investment advice',
          paragraphs: [
            'SMTMATRIX is a software and technology provider. We do not guarantee profits, returns, accuracy, or future performance, and we do not provide individualized investment, legal, or tax advice.',
            'Any dashboard, chart, signal, price, or workflow shown on this site is illustrative unless explicitly identified otherwise. Simulated or historical outcomes are not indicative of future results.',
          ],
        },
        {
          title: 'Your responsibility',
          paragraphs: [
            'You are responsible for independently assessing any strategy, testing software, selecting risk limits, complying with broker/exchange terms and applicable laws, and monitoring your account. Seek advice from appropriately qualified professionals when needed.',
            'Use of broker APIs and automated orders may be restricted or subject to specific permissions. Confirm eligibility and requirements directly with your broker or exchange before use.',
          ],
        },
      ]}
    />
  );
}

export function ThankYouPage() {
  const referenceId = new URLSearchParams(window.location.search).get('reference');
  return (
    <section className="grid min-h-[65vh] place-items-center bg-[#050b18] px-4 py-16">
      <div className="glow-card w-full max-w-2xl rounded-3xl p-8 text-center sm:p-12">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-[#00ff88]/40 bg-[#00ff88]/10 text-2xl text-[#00ff88]" aria-hidden="true">✓</span>
        <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-[#00ff88]">Request received</p>
        <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">Thank you for contacting SMTMATRIX.</h1>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-slate-300">Your enquiry has been saved and sent to our team. We’ll review your requirements and respond using your preferred contact method.</p>
        {referenceId && <p className="mt-5 font-mono text-sm text-[#00e5ff]">Reference #{referenceId}</p>}
        <a className="glow-btn-primary mt-8 inline-flex min-h-11 items-center justify-center rounded-xl px-5 py-3 text-sm font-bold" href="/">Return home</a>
      </div>
    </section>
  );
}

export function NotFoundPage() {
  return (
    <section className="grid min-h-[65vh] place-items-center bg-[#050b18] px-4 py-16 text-center">
      <div>
        <p className="font-mono text-sm text-[#00e5ff]">404 · PAGE NOT FOUND</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-white">This page isn’t available.</h1>
        <a className="glow-btn-primary mt-7 inline-flex min-h-11 items-center justify-center rounded-xl px-5 py-3 text-sm font-bold" href="/">Go to homepage</a>
      </div>
    </section>
  );
}
