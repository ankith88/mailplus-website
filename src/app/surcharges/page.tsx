import type { Metadata } from 'next';
import Link from 'next/link';
import './styles.css';

export const metadata: Metadata = {
  title: 'Fuel and Logistics Surcharge',
  description:
    'To account for variations in fuel prices and logistics industry costs, MailPlus applies a Fuel and Logistics Surcharge to Services and Extra Services. View current and historical monthly surcharge rates.',
  alternates: { canonical: 'https://mailplus.com.au/surcharges' },
};

export default function Page() {
  return (
    <div className="surcharge-page-layout">
      <section className="legal-hero">
        <div className="wrap">
          <div className="surcharge-wrap">
            <nav className="crumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link> <span aria-hidden="true">/</span>{' '}
              <span aria-current="page">Fuel and Logistics Surcharge</span>
            </nav>
            <div className="hero-eyebrow">
              <span className="dot" aria-hidden="true"></span> Pricing reference
            </div>
            <h1>Fuel and Logistics Surcharge</h1>

            <p className="legal-lead">
              To account for variations in fuel prices and logistics industry costs, MailPlus applies a Fuel and Logistics Surcharge to Services and Extra Services, as defined in our{' '}
              <Link href="/terms" className="inline-link">
                Terms and Conditions
              </Link>
              . The surcharge is calculated as a percentage of all fees and charges for those services, excluding GST. GST is added where applicable.
            </p>

            <div className="policy-overview-card">
              <p>
                MailPlus reviews the surcharge monthly using the calculation method below and the linked AIP Pump Prices data. The surcharge may increase, decrease or remain unchanged, subject to a minimum rate of <strong>22.8%</strong>.
              </p>
              <p>
                MailPlus may limit the surcharge charged to customers to a rate below the rate calculated under that calculation method. The table below shows the surcharge actually charged, which may therefore be lower than the calculated rate.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section surcharge-section">
        <div className="wrap">
          <div className="surcharge-wrap">
            <div className="surcharge-card">
              <div className="surcharge-table-scroll">
                <table className="surcharge-table">
                  <thead>
                    <tr>
                      <th scope="col">Effective Period</th>
                      <th scope="col" className="num-col">Surcharge charged</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="current">
                      <td>
                        <span className="period-cell">
                          <span>December 2026</span>
                          <span className="current-badge">Current</span>
                        </span>
                      </td>
                      <td className="pct num-col">22.80%</td>
                    </tr>
                    <tr>
                      <td>November 2026</td>
                      <td className="pct num-col">32.80%</td>
                    </tr>
                    <tr>
                      <td>October 2026</td>
                      <td className="pct num-col">32.80%</td>
                    </tr>
                    <tr>
                      <td>September 2026</td>
                      <td className="pct num-col">28.60%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="surcharge-callout surcharge-callout-limit" role="note" aria-label="Current surcharge limitation">
              <div className="callout-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="16" x2="12" y2="12" />
                  <line x1="12" y1="8" x2="12.01" y2="8" />
                </svg>
              </div>
              <p className="callout-body">
                <strong>Current limitation:</strong> Since 1 October 2026, MailPlus has been limiting the surcharge charged to 32.80%, although the calculation method below produces a higher rate. The 32.80% limit is temporary. If the calculated rate falls below that limit, the lower rate applies, subject to the 22.8% minimum.
              </p>
            </div>

            <div className="surcharge-callout surcharge-callout-limit">
              <div className="callout-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="2" width="16" height="20" rx="2" />
                  <line x1="8" y1="6" x2="16" y2="6" />
                  <line x1="8" y1="10" x2="16" y2="10" />
                  <line x1="8" y1="14" x2="12" y2="14" />
                </svg>
              </div>
              <p className="callout-body">
                <strong>Calculation method:</strong> Each month MailPlus averages the weekly national average unleaded petrol prices published by AIP for that month. The calculated rate is the percentage by which that average exceeds the base price of 165.0 cents per litre: (average price − 165.0) ÷ 165.0 × 100, rounded to one decimal place. If the calculated rate is below 22.8%, the minimum rate of 22.8% applies. The minimum is reviewed annually.
              </p>
            </div>

            <div className="surcharge-callout surcharge-callout-limit">
              <div className="callout-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </div>
              <p className="callout-body">
                <strong>Applicable rate:</strong> The rate for a calendar month applies to Services and Extra Services provided in that month.
              </p>
            </div>

            <div className="surcharge-callout surcharge-callout-ref">
              <div className="callout-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                </svg>
              </div>
              <p className="callout-body">
                <strong>Fuel-price reference:</strong>{' '}
                <a
                  href="https://www.aip.com.au/pricing/pump-prices"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ref-link"
                >
                  AIP Pump Prices
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 17L17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </a>
                . This is the fuel-price data used in the calculation method above, not the MailPlus surcharge rate.
              </p>
            </div>

            <p className="table-note">
              The applicable rate is determined under the customer&rsquo;s contract and the calculation rules on this page. Any increase applies prospectively, after the required written notice period, and not retrospectively.
            </p>

            <div className="xlink-card">
              <div>
                <div className="xl-title">Looking for shipping surcharges?</div>
                <div className="xl-sub">
                  Premium (StarTrack) &amp; Express (TGE) shipping surcharges, plus carrier additional-charges links.
                </div>
              </div>
              <Link className="xl-btn" href="/shipping-surcharge">
                Shipping Surcharge
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
