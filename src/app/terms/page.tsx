import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { DarkFooter } from "@/components/DarkFooter";
import { NewDesignScripts } from "@/components/NewDesignScripts";
import { siteUrl, socialCard } from "@/lib/site";

function LogoSvg() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false" style={{ width: 40, height: 40 }}>
      <rect x="12" y="23" width="18" height="65" rx="9" fill="#4563ef" />
      <rect x="64" y="23" width="18" height="65" rx="9" fill="#4563ef" />
      <path d="M21 32 73 79" fill="none" stroke="#23c8df" strokeWidth="18" strokeLinecap="round" />
      <circle cx="73" cy="12" r="5.562" fill="#ff8058" />
    </svg>
  );
}

export const metadata: Metadata = {
  title: "Terms of Service · NPImark",
  description: "Healthcare contact data for recruiting and sales. Find providers by specialty, location, or organization, then compare plans for work email access and exports.",
  alternates: { canonical: "/terms" },
  openGraph: socialCard("/terms", "Terms of Service · NPImark", "The agreement between NPI Mark and every organization that uses it."),
};

export default function TermsPage() {
  return (
    <>
      <main className="nd-terms nd-home">
        <div className="hero2 tm-top">
          <header className="site-nav-new">
            <div className="wrap">
              <Link className="nd-brand" href="/" aria-label="NPImark Provider Data home">
                <LogoSvg /><span>NPImark<small>Provider Data</small></span>
              </Link>
              <nav className="top-menu" aria-label="Primary">
                <Link href="/search">Search</Link>
                <Link href="/directory">Directory</Link>
                <Link href="/tour">Tour</Link>
                <Link href="/pricing">Pricing</Link>
                <Link href="/docs/api">API</Link>
              </nav>
              <div className="nav-actions">
                <Link className="icon-btn" href="/search" aria-label="Search"><i className="ph ph-magnifying-glass" /></Link>
                <Link className="btn-solid" href="/#cta">Get Started <i className="ph ph-arrow-right" /></Link>
              </div>
            </div>
          </header>
          <section className="tm-hero">
            <div className="wrap">
              <div className="tm-banner">
                <span className="tm-lines" aria-hidden="true" />
                <div className="tm-copy">
                  <div className="sp-kicker">Legal</div>
                  <h1>Terms of Service</h1>
                  <p className="tm-sub">The agreement between NPI Mark and every organization that uses it: what you may do with the data, what you may not, and what each of us is responsible for.</p>
                  <div className="tm-meta">
                    <span className="tm-ver"><i className="ph-fill ph-seal-check" />Version 2026-10-26.1</span>
                    <span className="tm-meta-i"><i className="ph ph-list-numbers" />22 sections</span>
                  </div>
                </div>
                <div className="tm-art" aria-hidden="true">
                  <div className="tm-doc back" />
                  <div className="tm-doc mid" />
                  <div className="tm-doc front">
                    <div className="tm-doc-h"><LogoSvg /><span><b>Terms of Service</b><em>Lorann LLC &middot; NPI Mark</em></span></div>
                    <span className="tm-l w90" /><span className="tm-l w100" /><span className="tm-l w70" />
                    <span className="tm-sec-l">&sect; 5 &middot; What you may use the Data for</span>
                    <span className="tm-l w100" /><span className="tm-l w80" />
                    <span className="tm-sec-l">&sect; 6 &middot; What you must not do</span>
                    <span className="tm-l w95" /><span className="tm-l w60" />
                    <div className="tm-sign"><span className="tm-check"><i className="ph-bold ph-check" /></span><span>I accept these terms for my organization</span></div>
                    <span className="tm-stamp"><i className="ph-fill ph-seal-check" /><b>2026-10-26.1</b></span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
        <div className="tm-progress" aria-hidden="true"><i id="tmProg" /></div>
        <section className="tm-body">
          <div className="wrap tm-layout">
            <aside className="tm-toc">
              <button type="button" className="tm-toc-toggle" aria-expanded="false" aria-controls="tmTocList"><i className="ph ph-list" /><span>Contents</span><b id="tmCur">1. Who we are and what these terms cover</b><i className="ph ph-caret-down tm-caret" /></button>
              <nav id="tmTocList" aria-label="Contents">
                <a href="#s1"><em>1</em><span>Who we are and what these terms cover</span></a>
                <a href="#s2"><em>2</em><span>Words with a particular meaning</span></a>
                <a href="#s3"><em>3</em><span>Your account</span></a>
                <a href="#s4"><em>4</em><span>Plans and limits</span></a>
                <a href="#s5"><em>5</em><span>What you may use the Data for</span></a>
                <a href="#s6"><em>6</em><span>What you must not do</span></a>
                <a href="#s7" className="key"><em>7</em><span>Phone numbers, Do Not Call and the TCPA</span></a>
                <a href="#s8" className="key"><em>8</em><span>Email</span></a>
                <a href="#s9"><em>9</em><span>Premium Residence Data (home address and cell phone)</span></a>
                <a href="#s10" className="key"><em>10</em><span>Monitoring, audit and tracing</span></a>
                <a href="#s11"><em>11</em><span>Suspension and termination</span></a>
                <a href="#s12"><em>12</em><span>Fees and invoices</span></a>
                <a href="#s13"><em>13</em><span>Card billing, automatic renewal and cancellation</span></a>
                <a href="#s14"><em>14</em><span>The Data and its accuracy</span></a>
                <a href="#s15"><em>15</em><span>Files you upload</span></a>
                <a href="#s16"><em>16</em><span>The API</span></a>
                <a href="#s17"><em>17</em><span>Disclaimers</span></a>
                <a href="#s18"><em>18</em><span>Limitation of liability</span></a>
                <a href="#s19" className="key"><em>19</em><span>Your indemnity</span></a>
                <a href="#s20"><em>20</em><span>Changes to these terms</span></a>
                <a href="#s21"><em>21</em><span>Governing law and disputes</span></a>
                <a href="#s22"><em>22</em><span>General</span></a>
              </nav>
              <p className="tm-key-note"><i />Sections most often asked about</p>
            </aside>
            <article className="tm-doc-body">
              <section className="tm-s" id="s1"><div className="tm-s-h"><span className="tm-num">01</span><h2>Who we are and what these terms cover</h2><a className="tm-anchor" href="#s1" aria-label="Link to section 1"><i className="ph ph-link-simple" /></a></div><div className="tm-s-b"><p>NPI Mark is a service operated by Lorann LLC, a New York limited liability company, trading as NPI Mark (&ldquo;NPI Mark&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;). Our published address is 382 NE 191st St, Ste 463398, Miami, Florida 33179-3899.</p><p>These terms govern your organization&rsquo;s use of the NPI Mark website, the signed-in application, exports, the Append tool, standing alerts and the API (together, the &ldquo;Service&rdquo;). &ldquo;You&rdquo; means the organization that opens the account and every person it lets use it. The person who creates the account confirms they are authorized to accept these terms for that organization.</p><p>You accept these terms by ticking the box on the sign-up form, or by signing an order form that refers to them. We record which version you accepted and when. This is version 2026-10-26.1.</p><p>If you have a signed order form or master agreement with us, it takes precedence over these terms where the two conflict.</p></div></section>
              <section className="tm-s" id="s2"><div className="tm-s-h"><span className="tm-num">02</span><h2>Words with a particular meaning</h2><a className="tm-anchor" href="#s2" aria-label="Link to section 2"><i className="ph ph-link-simple" /></a></div><div className="tm-s-b"><ul><li>&ldquo;Data&rdquo; means everything the Service returns about healthcare providers, healthcare organizations and the people who lead them, in any form, including on screen, in exports, through Append and through the API.</li><li>&ldquo;Contact Data&rdquo; means work email addresses, phone numbers, and the Premium Residence Data described in section 9.</li><li>&ldquo;Reveal&rdquo; means opening the Contact Data for one record. Reveals are counted per record per billing period.</li><li>&ldquo;Plan&rdquo; means the allowance your organization is on: reveals, export rows, API calls, seats and alerts per month, and which products are switched on.</li><li>&ldquo;Authorized User&rdquo; means a person your organization has given a login.</li></ul></div></section>
              <section className="tm-s" id="s3"><div className="tm-s-h"><span className="tm-num">03</span><h2>Your account</h2><a className="tm-anchor" href="#s3" aria-label="Link to section 3"><i className="ph ph-link-simple" /></a></div><div className="tm-s-b"><p>Accounts are opened with a work email address. You must give accurate information and keep it current.</p><p>Each login is for one named person. Do not share logins or API keys between people or organizations; add a seat instead. You are responsible for everything done under your organization&rsquo;s logins and keys, and for making sure each Authorized User follows these terms.</p><p>Keep passwords and API keys secret. Two-step sign-in is available and we recommend it for every user. Tell us at once at <a href="mailto:support@npimark.com">support@npimark.com</a> if you believe a login or key has been used without your permission.</p></div></section>
              <section className="tm-s" id="s4"><div className="tm-s-h"><span className="tm-num">04</span><h2>Plans and limits</h2><a className="tm-anchor" href="#s4" aria-label="Link to section 4"><i className="ph ph-link-simple" /></a></div><div className="tm-s-b"><p>Every organization is on a Plan. The free plan currently includes, each month: 25 reveals, 250 export rows, 500 API calls, 3 seats and 3 standing alerts. Paid plans are arranged with us and set out in an order form or on your invoice.</p><p>Limits are enforced by the Service. Opening several accounts, or using several organizations, to get around a limit is a breach of these terms. Unused allowance does not carry over to the next month.</p><p>Some products - the Premium Residence Data in section 9, and higher export and API volumes - are available only under a signed agreement.</p></div></section>
              <section className="tm-s" id="s5"><div className="tm-s-h"><span className="tm-num">05</span><h2>What you may use the Data for</h2><a className="tm-anchor" href="#s5" aria-label="Link to section 5"><i className="ph ph-link-simple" /></a></div><div className="tm-s-b"><p>While your account is in good standing we grant your organization a limited, non-exclusive, non-transferable, revocable license to use the Data for its own internal business purposes, which means:</p><ul><li>contacting healthcare providers, healthcare organizations and their leaders about products, services, research or opportunities relevant to their professional role;</li><li>recruiting and credentialing research;</li><li>market sizing, territory planning and analysis;</li><li>keeping your own records of healthcare providers accurate (including through Append).</li></ul><p>The license covers Data you obtained while your account was active and within your Plan. It does not transfer any ownership of the Data or of the Service.</p></div></section>
              <section className="tm-s" id="s6"><div className="tm-s-h"><span className="tm-num">06</span><h2>What you must not do</h2><a className="tm-anchor" href="#s6" aria-label="Link to section 6"><i className="ph ph-link-simple" /></a></div><div className="tm-s-b"><p>You must not, and must not help anyone else to:</p><ul><li>scrape, crawl, or harvest the website or application, or collect Data by any automated means other than the API within your Plan;</li><li>resell, sublicense, publish, share or otherwise redistribute the Data, or give access to it to anyone outside your organization, in whole or in part, including as part of another product or dataset;</li><li>use the Data to build, improve or validate a database or service that competes with NPI Mark;</li><li>get around a limit, a rate limit, a lock or any other control on the Service, including by opening extra accounts;</li><li>use the Data to decide anyone&rsquo;s eligibility for employment, credit, insurance, housing or any other purpose covered by the Fair Credit Reporting Act or similar laws - the Service is not a consumer reporting agency and the Data is not a consumer report;</li><li>use the Data to harass, threaten, stalk or discriminate against anyone, or contact anyone at home except as your Premium Residence agreement permits;</li><li>contact anyone who has asked you not to contact them;</li><li>probe, scan or test the security of the Service, or reverse engineer it, without our written permission.</li></ul></div></section>
              <section className="tm-s key" id="s7"><div className="tm-s-h"><span className="tm-num">07</span><h2>Phone numbers, Do Not Call and the TCPA</h2><a className="tm-anchor" href="#s7" aria-label="Link to section 7"><i className="ph ph-link-simple" /></a></div><div className="tm-s-b"><p>Where a phone number we hold is listed on a Do Not Call registry, we show that flag when you reveal the number. The flag is information to help you. It reflects our records at the time you reveal the number and may be incomplete or out of date.</p><p>You decide whether to call or text any number, flagged or not. You may reveal and call a flagged number, and if you do, that decision and every consequence of it are yours.</p><p>You are solely responsible for complying with the Telephone Consumer Protection Act, the Telemarketing Sales Rule, and every federal and state telemarketing, Do Not Call, calling-time and text-messaging law that applies to your calls and messages. That includes, without limitation: scrubbing numbers against the national and state Do Not Call registries and your own internal do-not-call list before you call; obtaining any consent the law requires (including prior express written consent before autodialed or prerecorded calls or texts to a mobile number); keeping to permitted calling hours in the recipient&rsquo;s time zone; transmitting accurate caller identification; and honouring every request to stop.</p><p>You will indemnify, defend and hold harmless NPI Mark and Lorann LLC, and their officers, employees and suppliers, from and against every claim, fine, penalty, damages award, settlement and cost (including reasonable legal fees) arising from calls or messages you or anyone acting for you make to numbers obtained through the Service, whether or not the number carried a Do Not Call flag.</p></div></section>
              <section className="tm-s key" id="s8"><div className="tm-s-h"><span className="tm-num">08</span><h2>Email</h2><a className="tm-anchor" href="#s8" aria-label="Link to section 8"><i className="ph ph-link-simple" /></a></div><div className="tm-s-b"><p>Email addresses carry a verification status and a trust tier. A verified address can still bounce, change or belong to someone who has moved on. When you email anyone using the Data you are the sender and are solely responsible for complying with the CAN-SPAM Act and any other law that applies, including identifying yourself accurately, using honest subject lines, including a working unsubscribe mechanism and honouring opt-outs promptly.</p></div></section>
              <section className="tm-s" id="s9"><div className="tm-s-h"><span className="tm-num">09</span><h2>Premium Residence Data (home address and cell phone)</h2><a className="tm-anchor" href="#s9" aria-label="Link to section 9"><i className="ph ph-link-simple" /></a></div><div className="tm-s-b"><p>Premium Residence Data is a provider-matched home address and cell phone number. It is licensed data that InfoDepots is entitled to resell, and we make it available only to organizations that have signed a separate agreement stating the permissible use it may be put to.</p><ul><li>It is revealed one provider at a time, and never included in exports, lists or Append results.</li><li>Each match carries a confidence score. A match is our best judgment that the address or number belongs to the provider; it is matched, not guaranteed, and you must allow for it being wrong.</li><li>You may use it only for the permissible use in your agreement, and every other restriction in these terms applies to it, including section 7 for cell phone numbers.</li></ul></div></section>
              <section className="tm-s key" id="s10"><div className="tm-s-h"><span className="tm-num">10</span><h2>Monitoring, audit and tracing</h2><a className="tm-anchor" href="#s10" aria-label="Link to section 10"><i className="ph ph-link-simple" /></a></div><div className="tm-s-b"><p>We record every reveal, export, Append run and API call made under your account, with the user or key that made it, the time and the connection it came from. We use those records to meter your Plan, to keep the Service secure, and to detect breaches of these terms.</p><p>The Service limits how quickly contacts can be revealed. Activity that looks automated or far outside normal use may pause your organization&rsquo;s reveals until a person at NPI Mark has reviewed it.</p><p>Exports and other deliveries contain seeded records that identify the account they were delivered to, so that a copy found outside your organization can be traced back. Seeded records are not errors in the Data, and removing or altering them is a breach of these terms.</p><p>On reasonable request you will confirm in writing that your use of the Data complies with these terms. On reasonable notice we may also review documents relevant to that compliance. We will not ordinarily do either more than once in twelve months, unless there is credible evidence of scraping, resale, prohibited use or a security incident. A review is limited to what is needed to establish compliance, and we will protect your confidential information.</p></div></section>
              <section className="tm-s" id="s11"><div className="tm-s-h"><span className="tm-num">11</span><h2>Suspension and termination</h2><a className="tm-anchor" href="#s11" aria-label="Link to section 11"><i className="ph ph-link-simple" /></a></div><div className="tm-s-b"><p>We may suspend or close an account, immediately and without refund, if we reasonably believe it has been used to scrape, resell or redistribute the Data, to get around a limit or control, in breach of section 6 or section 7, or in a way that exposes us or the people in our database to legal risk. In other cases we will tell you what is wrong and give you a reasonable chance to put it right first.</p><p>You may close your account at any time by writing to <a href="mailto:support@npimark.com">support@npimark.com</a>.</p><p>When an account closes, the license in section 5 ends.</p></div></section>
              <section className="tm-s" id="s12"><div className="tm-s-h"><span className="tm-num">12</span><h2>Fees and invoices</h2><a className="tm-anchor" href="#s12" aria-label="Link to section 12"><i className="ph ph-link-simple" /></a></div><div className="tm-s-b"><p>The free plan needs no payment details. A paid plan bought through the Service is prepaid: the plan is paid for before the period it covers, so there are no payment terms to fall due and no late-payment interest. Where we have agreed an invoiced order instead, the fees, billing period and payment terms are those in that order form. Applicable taxes may be added where we are required to collect them.</p><p>Fees are not refundable, except where the law requires otherwise or where we end the Service without any breach by you - in which case we refund the unused part of what you have prepaid, pro rata.</p></div></section>
              <section className="tm-s" id="s13"><div className="tm-s-h"><span className="tm-num">13</span><h2>Card billing, automatic renewal and cancellation</h2><a className="tm-anchor" href="#s13" aria-label="Link to section 13"><i className="ph ph-link-simple" /></a></div><div className="tm-s-b"><p>This section applies from the day card billing launches on the Service. Until then no plan is charged to a card and the free plan needs no payment details.</p><p>When offered at checkout, an eligible organization may start one seven-day trial of its selected plan with a card required. The trial begins after card setup is confirmed. Unless you cancel before the exact end time shown in Billing, your card is charged the renewal price you accepted for that plan. The subscription then renews monthly until canceled. You may explicitly choose to end the trial and pay earlier; using up the trial allowance alone does not authorize an early charge. The plan includes its stated number of separate user accounts at the plan price, not a per-seat charge. Existing Free accounts retain their current access.</p><p>You can cancel, or turn off automatic renewal, at any time from the billing settings in the application or by emailing <a href="mailto:support@npimark.com">support@npimark.com</a>. Cancellation takes effect at the end of the current billing period: you keep access until then and are not charged again. Canceling during the trial means your card is not charged.</p></div></section>
              <section className="tm-s" id="s14"><div className="tm-s-h"><span className="tm-num">14</span><h2>The Data and its accuracy</h2><a className="tm-anchor" href="#s14" aria-label="Link to section 14"><i className="ph ph-link-simple" /></a></div><div className="tm-s-b"><p>The Data is compiled from public records, licensed sources and our own verification, and every field carries the date we last confirmed it. People change jobs, numbers and addresses, and sources contain errors. We work to keep the Data accurate but we do not guarantee that any record is complete, current or correct, and residence matches in particular are matched, not guaranteed.</p><p>People may ask us to remove their information. When we honor such a request, the affected Data stops appearing in the Service. Suppressed records are not credited back to your Plan.</p></div></section>
              <section className="tm-s" id="s15"><div className="tm-s-h"><span className="tm-num">15</span><h2>Files you upload</h2><a className="tm-anchor" href="#s15" aria-label="Link to section 15"><i className="ph ph-link-simple" /></a></div><div className="tm-s-b"><p>Lists you upload to Append, and the results, are yours. You grant us the right to process them to provide the Service, and you confirm you have the right to give them to us. We do not sell or share your uploaded lists with other customers.</p><p>We may also use what we learn from your uploads to improve the NPI Mark database - for example, confirming that an email address we already hold is still current. We use the signal, not your list: your uploaded lists stay confidential, are never sold or shared with other customers, and are never offered as a list of ours.</p></div></section>
              <section className="tm-s" id="s16"><div className="tm-s-h"><span className="tm-num">16</span><h2>The API</h2><a className="tm-anchor" href="#s16" aria-label="Link to section 16"><i className="ph ph-link-simple" /></a></div><div className="tm-s-b"><p>API keys are issued per organization, are subject to the same limits and restrictions as the application, and may be revoked if misused. The API may change; we will give reasonable notice of changes that remove or break a published field or endpoint.</p></div></section>
              <section className="tm-s" id="s17"><div className="tm-s-h"><span className="tm-num">17</span><h2>Disclaimers</h2><a className="tm-anchor" href="#s17" aria-label="Link to section 17"><i className="ph ph-link-simple" /></a></div><div className="tm-s-b"><p>Except as expressly stated in these terms, the Service and the Data are provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, without warranties of any kind, express or implied, including warranties of merchantability, fitness for a particular purpose, accuracy and non-infringement. We do not promise the Service will be uninterrupted or error-free.</p></div></section>
              <section className="tm-s" id="s18"><div className="tm-s-h"><span className="tm-num">18</span><h2>Limitation of liability</h2><a className="tm-anchor" href="#s18" aria-label="Link to section 18"><i className="ph ph-link-simple" /></a></div><div className="tm-s-b"><p>To the fullest extent the law allows, neither party is liable to the other for any indirect, incidental, special, consequential or punitive damages, or for lost profits, revenue or data, arising from these terms or the Service.</p><p>To the fullest extent the law allows, our total liability for all claims arising from these terms or the Service is limited to the fees your organization paid us in the 12 months before the claim arose, or US$100 if you are on the free plan.</p><p>These limits do not apply to your obligations under sections 6, 7 and 19, or to your payment obligations.</p></div></section>
              <section className="tm-s key" id="s19"><div className="tm-s-h"><span className="tm-num">19</span><h2>Your indemnity</h2><a className="tm-anchor" href="#s19" aria-label="Link to section 19"><i className="ph ph-link-simple" /></a></div><div className="tm-s-b"><p>In addition to section 7, you will indemnify, defend and hold harmless NPI Mark and Lorann LLC from claims by third parties, and regulatory fines, arising from your use of the Data or the Service in breach of these terms or of the law, including your emails, calls, texts and mailings.</p></div></section>
              <section className="tm-s" id="s20"><div className="tm-s-h"><span className="tm-num">20</span><h2>Changes to these terms</h2><a className="tm-anchor" href="#s20" aria-label="Link to section 20"><i className="ph ph-link-simple" /></a></div><div className="tm-s-b"><p>We may update these terms. When we make a material change we will tell account admins by email or in the application at least 30 days before it takes effect, and we may ask users to accept the new version before carrying on. A change may take effect immediately where the law requires it, or to address an urgent security problem or abuse. A change to prices applies from your next renewal unless you have agreed otherwise. Each version is dated.</p></div></section>
              <section className="tm-s" id="s21"><div className="tm-s-h"><span className="tm-num">21</span><h2>Governing law and disputes</h2><a className="tm-anchor" href="#s21" aria-label="Link to section 21"><i className="ph ph-link-simple" /></a></div><div className="tm-s-b" /></section>
              <section className="tm-s" id="s22"><div className="tm-s-h"><span className="tm-num">22</span><h2>General</h2><a className="tm-anchor" href="#s22" aria-label="Link to section 22"><i className="ph ph-link-simple" /></a></div><div className="tm-s-b"><p>These terms, with any order form, are the whole agreement between us about the Service. If a court finds any part unenforceable, the rest stays in force. Neither party may assign these terms without the other&rsquo;s consent, except to a successor to its business. Neither party is liable for delay caused by events beyond its reasonable control. Notices to us go to <a href="mailto:support@npimark.com">support@npimark.com</a>.</p></div></section>
              <div className="tm-end">
                <span className="tm-end-ic"><i className="ph-duotone ph-question" /></span>
                <p>Questions about these terms? Write to <a href="mailto:support@npimark.com">support@npimark.com</a>.</p>
                <a className="tm-top-link" href="#s1"><i className="ph ph-arrow-up" />Back to top</a>
              </div>
            </article>
          </div>
        </section>
      </main>

      <section className="nd-home next-step" id="cta" aria-labelledby="next-title">
        <div className="wrap">
          <div className="cta-band">
            <div className="cta-copy">
              <span className="cta-rule" aria-hidden="true" />
              <span className="cta-eyebrow">Your next step</span>
              <h2 id="next-title">Start with the providers you need to reach.</h2>
              <p>Explore the public records, check your target segment, then choose the account or API access that fits your workflow.</p>
              <div className="cta-actions">
                <Link className="btn-solid btn-green" href="/search">Find providers <i className="ph ph-arrow-up-right" /></Link>
                <Link className="cta-outline" href="/contact">Discuss your use case</Link>
              </div>
              <Link className="cta-ghost" href="/docs/api">Building an integration? Explore the API &rarr;</Link>
            </div>
            <svg className="cta-art" viewBox="0 0 320 220" aria-hidden="true">
              <defs>
                <linearGradient id="crossG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5b8cff" stopOpacity=".55" /><stop offset="1" stopColor="#23c8df" stopOpacity=".18" /></linearGradient>
                <filter id="glow"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
              </defs>
              <path d="M120 20h80a8 8 0 0 1 8 8v52h52a8 8 0 0 1 8 8v44a8 8 0 0 1-8 8h-52v52a8 8 0 0 1-8 8h-80a8 8 0 0 1-8-8v-52H60a8 8 0 0 1-8-8V88a8 8 0 0 1 8-8h52V28a8 8 0 0 1 8-8z" fill="url(#crossG)" stroke="#8fe6f3" strokeOpacity=".5" />
              <path className="ecg" d="M10 112h110l12-26 16 58 16-90 16 74 10-16h120" fill="none" stroke="#5be08a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" filter="url(#glow)" />
            </svg>
          </div>
        </div>
      </section>

      <DarkFooter />

      <NewDesignScripts />
      <Script src="https://unpkg.com/@phosphor-icons/web@2.1.1" strategy="beforeInteractive" />
      <script dangerouslySetInnerHTML={{ __html: `
(function(){
  var links=[].slice.call(document.querySelectorAll('.tm-toc nav a'));
  var prog=document.getElementById('tmProg');
  var cur=document.getElementById('tmCur');
  var toggle=document.querySelector('.tm-toc-toggle');
  var tocList=document.getElementById('tmTocList');
  if(toggle&&tocList){
    document.addEventListener('click',function(e){
      if(e.target.closest('.tm-toc-toggle')){var o=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!o));}
      else if(!e.target.closest('.tm-toc')){toggle.setAttribute('aria-expanded','false');}
    });
    tocList.addEventListener('click',function(e){if(e.target.closest('a'))toggle.setAttribute('aria-expanded','false');});
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest('.tm-toc a,.tm-anchor,.tm-top-link');if(!a)return;
    var t=document.getElementById(a.getAttribute('href').slice(1));if(!t)return;
    e.preventDefault();window.scrollTo({top:t.getBoundingClientRect().top+window.scrollY-60,behavior:'smooth'});
    history.replaceState(null,'',a.getAttribute('href'));
  });
  function onScroll(){
    if(prog){var body=document.querySelector('.tm-body');if(body){var top=body.getBoundingClientRect().top+window.scrollY;var pct=Math.min(100,Math.max(0,(window.scrollY-top)/(body.scrollHeight-window.innerHeight)*100));prog.style.width=pct+'%';}}
  }
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  if(!('IntersectionObserver' in window))return;
  var map={};links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a;});
  var io=new IntersectionObserver(function(ents){ents.forEach(function(en){if(!en.isIntersecting)return;var a=map[en.target.id];if(!a)return;links.forEach(function(x){x.classList.toggle('on',x===a);});if(cur)cur.textContent=a.querySelector('em').textContent+'. '+a.querySelector('span').textContent;});},{rootMargin:'-20% 0px -75% 0px'});
  Object.keys(map).forEach(function(id){var s=document.getElementById(id);if(s)io.observe(s);});
})();
` }} />
    </>
  );
}
