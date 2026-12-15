import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { draftRobots } from "@/lib/draft";
import { connection } from "next/server";
import { DarkFooter } from "@/components/DarkFooter";
import { NewDesignHeader } from "@/components/NewDesignHeader";
import { NewDesignCta } from "@/components/NewDesignCta";
import { NewDesignScripts } from "@/components/NewDesignScripts";
import { socialCard } from "@/lib/site";

export const metadata: Metadata = {
  ...draftRobots("/privacy"),
  title: "Privacy Policy",
  description:
    "What NPI Mark collects about customers, what it holds about healthcare professionals, and how to have your information removed.",
  alternates: { canonical: "/privacy" },
  openGraph: socialCard(
    "/privacy",
    "Privacy Policy",
    "What we hold about customers and about healthcare professionals, and how to have it removed.",
  ),
};

export default async function PrivacyPage() {
  await connection();
  return (
    <div className="nd-home">
      <div className="hero2 tm-top">
        <NewDesignHeader />
        <section className="tm-hero">
          <div className="wrap">
            <div className="tm-banner">
              <span className="tm-lines" aria-hidden="true" />
              <div className="tm-copy">
                <div className="sp-kicker">Legal</div>
                <h1>Privacy Policy</h1>
                <p className="tm-sub">What we collect about our customers, what we hold about the healthcare professionals in our database, how either can exercise their choices, and how to reach us.</p>
                <div className="tm-meta">
                  <span className="tm-ver"><i className="ph-fill ph-seal-check" />Version 2026-10-26.1</span>
                  <span className="tm-meta-i"><i className="ph ph-list-numbers" />19 sections &middot; 2 parts</span>
                  <button type="button" className="tm-print" id="tmPrint"><i className="ph ph-printer" />Print</button>
                </div>
                <div className="pv-quick">
                  <a href="#partA"><span className="pv-q-ic"><i className="ph-duotone ph-buildings" /></span><span><b>I&rsquo;m a customer</b><em>Part A &middot; sections 2&ndash;5</em></span></a>
                  <a href="#partB"><span className="pv-q-ic"><i className="ph-duotone ph-stethoscope" /></span><span><b>I&rsquo;m in the database</b><em>Part B &middot; sections 6&ndash;15</em></span></a>
                  <Link href="/remove-my-information" className="rm"><span className="pv-q-ic"><i className="ph-duotone ph-user-minus" /></span><span><b>Remove my information</b><em>Free, no account needed</em></span></Link>
                </div>
              </div>
              <div className="pv-art" aria-hidden="true">
                <div className="pv-card">
                  <div className="pv-card-h"><span className="pv-av"><i className="ph-fill ph-user" /></span><div><b>Provider record</b><em>NPI &bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull; &bull;&bull;</em></div><span className="pv-sup">suppressed</span></div>
                  <ul>
                    <li><span>Work email</span><b>&bull;&bull;&bull;&bull;&bull;&bull;@&bull;&bull;&bull;&bull;.org</b></li>
                    <li><span>Practice phone</span><b>(&bull;&bull;&bull;) &bull;&bull;&bull;-&bull;&bull;&bull;&bull;</b></li>
                    <li><span>Home &amp; cell</span><b>contract only</b></li>
                  </ul>
                  <div className="pv-scan" />
                </div>
                <span className="pv-shield"><i className="ph-fill ph-shield-check" /></span>
                <span className="pv-chip c1"><i className="ph-fill ph-cookie" />Essential cookies only</span>
                <span className="pv-chip c2"><i className="ph-fill ph-hand-palm" />Global Privacy Control honored</span>
                <span className="pv-chip c3"><i className="ph-fill ph-prohibit" />No patient data</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="tm-progress" aria-hidden="true"><i id="tmProg" /></div>

      <section className="tm-body">
        <div className="wrap tm-layout">
          <aside className="tm-toc">
            <button type="button" className="tm-toc-toggle" aria-expanded="false" aria-controls="tmTocList"><i className="ph ph-list" /><span>Contents</span><b id="tmCur">1. Who we are</b><i className="ph ph-caret-down tm-caret" /></button>
            <nav id="tmTocList" aria-label="Contents">
              <a href="#s1"><em>1</em><span>Who we are</span></a>
              <span className="pv-toc-part">Part A &middot; Customers and site visitors</span>
              <a href="#s2"><em>2</em><span>What we collect about customers</span></a>
              <a href="#s3"><em>3</em><span>Cookies</span></a>
              <a href="#s4"><em>4</em><span>How we use customer information</span></a>
              <a href="#s5"><em>5</em><span>Who we share customer information with</span></a>
              <span className="pv-toc-part">Part B &middot; Healthcare professionals in our database</span>
              <a href="#s6"><em>6</em><span>What we hold about healthcare professionals</span></a>
              <a href="#s7"><em>7</em><span>Where it comes from</span></a>
              <a href="#s8"><em>8</em><span>How it is used and who receives it</span></a>
              <a href="#s9"><em>9</em><span>Our data broker registrations</span></a>
              <a href="#s10" className="key"><em>10</em><span>Removing your information</span></a>
              <a href="#s11" className="key"><em>11</em><span>Do Not Sell or Share My Personal Information</span></a>
              <a href="#s12" className="key"><em>12</em><span>Deleting your information</span></a>
              <a href="#s13"><em>13</em><span>How we verify requests, how long we take, and authorized agents</span></a>
              <a href="#s14"><em>14</em><span>California and other state privacy rights</span></a>
              <a href="#s15"><em>15</em><span>How long we keep information</span></a>
              <a href="#s16"><em>16</em><span>Security</span></a>
              <a href="#s17"><em>17</em><span>Children</span></a>
              <a href="#s18"><em>18</em><span>Changes to this policy</span></a>
              <a href="#s19"><em>19</em><span>Contact</span></a>
            </nav>
            <p className="tm-key-note"><i /><span>Your choices: remove, opt out, delete</span></p>
          </aside>

          <article className="tm-doc-body">
            <section className="tm-s" id="s1">
              <div className="tm-s-h"><span className="tm-num">01</span><h2>Who we are</h2><a className="tm-anchor" href="#s1" aria-label="Link to section 1"><i className="ph ph-link-simple" /></a></div>
              <div className="tm-s-b">
                <p>NPI Mark is operated by Lorann LLC, a New York limited liability company, trading as NPI Mark, in the United States (&ldquo;we&rdquo;, &ldquo;us&rdquo;). Our published address is 382 NE 191st St, Ste 463398, Miami, Florida 33179-3899. We are responsible for the personal information described in this policy.</p>
                <p>This policy has two parts. <a href="#partA">Part A</a> covers people who visit our website or use the Service for their organization. <a href="#partB">Part B</a> covers the healthcare providers and the leaders of healthcare organizations whose professional information is in our database. If you want information about you removed, go straight to <Link href="/remove-my-information">Remove my information</Link>.</p>
              </div>
            </section>

            <div className="pv-part" id="partA"><span className="pv-part-ic"><i className="ph-duotone ph-buildings" /></span><div><em>Part A</em><h2>Customers and site visitors</h2><p>People who visit our website or use the Service for their organization.</p></div></div>

            <section className="tm-s" id="s2">
              <div className="tm-s-h"><span className="tm-num">02</span><h2>What we collect about customers</h2><a className="tm-anchor" href="#s2" aria-label="Link to section 2"><i className="ph ph-link-simple" /></a></div>
              <div className="tm-s-b">
                <ul>
                  <li>Account details: your name, work email, organization name, password (stored only as a one-way hash), and, if you turn on two-step sign-in, an encrypted authenticator secret and hashed recovery codes.</li>
                  <li>Billing details: the organization and contact we invoice. When card billing launches, card payments will be handled by our payment processor; we will not see or store full card numbers.</li>
                  <li>Usage records: the searches, reveals, exports, Append runs, alerts and API calls made under your account, with the user or API key, the time, your IP address and browser type. We need these to meter your plan, keep the Service secure and detect misuse.</li>
                  <li>Files you upload: lists you give the Append tool, and the results.</li>
                  <li>Correspondence: what you send us, and our replies.</li>
                </ul>
              </div>
            </section>

            <section className="tm-s" id="s3">
              <div className="tm-s-h"><span className="tm-num">03</span><h2>Cookies</h2><a className="tm-anchor" href="#s3" aria-label="Link to section 3"><i className="ph ph-link-simple" /></a></div>
              <div className="tm-s-b">
                <p>We use only cookies the site needs to work: one that keeps you signed in, a short-lived one used during two-step or single sign-on, and one-time cookies that show you a new API key or invite link once and then expire. We do not use advertising or tracking cookies, and we do not allow third parties to track you across our site.</p>
                <p>Analytics, only if you allow it: on our public pages we may ask whether we can measure which pages are read, using Google Analytics. Until you press Allow, no analytics script is loaded, no analytics cookie is set and nothing is sent. If you allow it, Google Analytics sets its _ga cookies and receives the address of the public page you are reading, with no query string, together with your browser type and an IP address that Google truncates. It receives nothing about provider pages, searches, sign-in, your account or any form. You can turn it off on Your Privacy Choices, which removes the cookies, and a browser sending Global Privacy Control is treated as having said no.</p>
                <p>When our bot check is switched on, the sign-up, password-reset and removal forms load Cloudflare Turnstile, which processes information about your browser and connection to tell people from automated scripts.</p>
              </div>
            </section>

            <section className="tm-s" id="s4">
              <div className="tm-s-h"><span className="tm-num">04</span><h2>How we use customer information</h2><a className="tm-anchor" href="#s4" aria-label="Link to section 4"><i className="ph ph-link-simple" /></a></div>
              <div className="tm-s-b">
                <ul>
                  <li>to provide the Service, run your account and apply your plan&rsquo;s limits;</li>
                  <li>to send service messages: address confirmation, password resets, alerts you set up, and notices about your account or these policies;</li>
                  <li>to secure the Service and enforce our <Link href="/terms">Terms of Service</Link>, including detecting scraping, resale and unusual activity;</li>
                  <li>to answer your questions, and to tell you about NPI Mark products where the law allows (you can opt out of marketing messages at any time).</li>
                </ul>
                <p>We do not sell customer account information, and we do not use the contents of your uploaded files to market to you.</p>
              </div>
            </section>

            <section className="tm-s" id="s5">
              <div className="tm-s-h"><span className="tm-num">05</span><h2>Who we share customer information with</h2><a className="tm-anchor" href="#s5" aria-label="Link to section 5"><i className="ph ph-link-simple" /></a></div>
              <div className="tm-s-b">
                <p>Service providers who host the Service, deliver our email, process payments and check for automated traffic, each under contract and only for that purpose; professional advisers; and authorities where the law requires it or to protect the Service and its users. If our business is sold or merged, customer information may pass to the new owner under this policy.</p>
              </div>
            </section>

            <div className="pv-part" id="partB"><span className="pv-part-ic"><i className="ph-duotone ph-stethoscope" /></span><div><em>Part B</em><h2>Healthcare professionals in our database</h2><p>The healthcare providers and leaders of healthcare organizations whose professional information is in our database.</p></div></div>

            <section className="tm-s" id="s6">
              <div className="tm-s-h"><span className="tm-num">06</span><h2>What we hold about healthcare professionals</h2><a className="tm-anchor" href="#s6" aria-label="Link to section 6"><i className="ph ph-link-simple" /></a></div>
              <div className="tm-s-b">
                <p>NPI Mark is a business-to-business directory of US healthcare providers who hold a National Provider Identifier, and of the healthcare organizations they work in. We hold information about people in their professional capacity:</p>
                <ul>
                  <li>Identity and profession: name, credentials, NPI, specialty and taxonomy, license state, enumeration date, and whether the NPI is active.</li>
                  <li>Practice: practice and mailing address, practice phone and fax, other practice locations, and group and employer affiliations.</li>
                  <li>Professional standing: listings on public exclusion and sanction registers, with dates.</li>
                  <li>Work email: a professional email address with its verification status and a trust tier.</li>
                  <li>Organization leadership: the names and titles of owners, executives and other leaders of healthcare organizations, and business phone numbers where we have them.</li>
                  <li>Premium residence data: for providers only, a provider-matched home address and cell phone number. This is licensed data we are entitled to resell. It is offered only to customers who have signed an agreement stating the permissible use, carries a confidence score (it is matched, not guaranteed), is revealed one provider at a time, and is never included in exports or lists.</li>
                </ul>
                <p><strong>We do not hold clinical, patient or health information about anyone.</strong></p>
              </div>
            </section>

            <section className="tm-s" id="s7">
              <div className="tm-s-h"><span className="tm-num">07</span><h2>Where it comes from</h2><a className="tm-anchor" href="#s7" aria-label="Link to section 7"><i className="ph ph-link-simple" /></a></div>
              <div className="tm-s-b">
                <p>Public government registers of healthcare providers and organizations; licensed commercial data providers; business information that organizations publish about themselves; and our own checks, for example confirming that an email address still accepts mail. Every field records when we last confirmed it.</p>
              </div>
            </section>

            <section className="tm-s" id="s8">
              <div className="tm-s-h"><span className="tm-num">08</span><h2>How it is used and who receives it</h2><a className="tm-anchor" href="#s8" aria-label="Link to section 8"><i className="ph ph-link-simple" /></a></div>
              <div className="tm-s-b">
                <p>Our public pages show only public-record information (such as name, specialty, practice location and practice phone) and, for organization leaders, counts rather than names.</p>
                <p>Signed-in business customers may search the database and, within their plan&rsquo;s limits, reveal work email addresses and phone numbers one record at a time, export rows, and add fields to their own lists. They must use the information only for business purposes relevant to your professional role, must honor opt-outs, and are responsible for complying with email, calling and texting laws; our <Link href="/terms">Terms of Service</Link> prohibit resale and redistribution, and we trace exports to the account that made them.</p>
              </div>
            </section>

            <section className="tm-s" id="s9">
              <div className="tm-s-h"><span className="tm-num">09</span><h2>Our data broker registrations</h2><a className="tm-anchor" href="#s9" aria-label="Link to section 9"><i className="ph ph-link-simple" /></a></div>
              <div className="tm-s-b">
                <p>Lorann LLC has applied to register as a data broker in California, Texas, Oregon and Vermont &mdash; the states that keep a registry. Those applications are with the states and have not yet been granted, so we do not yet appear on those registries under this name. The existing entries in those four states are InfoDepots LLC&rsquo;s, and they are public records.</p>
                <p>Being a registered data broker means we must let you opt out of the sale and sharing of your personal information, must process deletion requests &mdash; in California including requests made through the state&rsquo;s Delete Request and Opt-out Platform (DROP) &mdash; and must tell you here how to exercise those rights. Sections 10 to 13 say how, and <Link href="/privacy-choices">Your Privacy Choices</Link> is the short version.</p>
              </div>
            </section>

            <section className="tm-s key" id="s10">
              <div className="tm-s-h"><span className="tm-num">10</span><h2>Removing your information</h2><a className="tm-anchor" href="#s10" aria-label="Link to section 10"><i className="ph ph-link-simple" /></a></div>
              <div className="tm-s-b">
                <p>You can ask us to remove your work email, your phone number, your home address and cell phone, or your whole record from everything our customers can see. Use the <Link href="/remove-my-information">Remove my information</Link> form or write to the privacy address shown on our contact page.</p>
                <ul>
                  <li>If we can send email, we will send a confirmation link to the address you give. Your request is reviewed once you follow it, so that nobody can remove someone else&rsquo;s listing. If we cannot confirm by email, we will verify you another way before acting.</li>
                  <li>A member of our team reviews every request. Our target is to complete it within 45 days, and we will write to tell you the outcome.</li>
                  <li>Removal takes effect across search, reveals, exports, list append and the API. We keep a minimal record of what was removed &mdash; for example your NPI or the email address &mdash; so that it stays removed when our data is next refreshed. That record is used for nothing else.</li>
                </ul>
                <p>Removal stops the information appearing in our Service from then on. We cannot recall copies a customer obtained before your request.</p>
              </div>
            </section>

            <section className="tm-s key" id="s11">
              <div className="tm-s-h"><span className="tm-num">11</span><h2>Do Not Sell or Share My Personal Information</h2><a className="tm-anchor" href="#s11" aria-label="Link to section 11"><i className="ph ph-link-simple" /></a></div>
              <div className="tm-s-b">
                <p>You can tell us not to sell or share your personal information, whether or not you are a customer. Use <Link href="/privacy-choices">Your Privacy Choices</Link>, the <Link href="/remove-my-information">Remove my information</Link> form, or write to the privacy address shown on our contact page.</p>
                <p>An opt-out is recorded as a suppression: your details stop being returned in search, contact reveals, exports, list append and the API, and the suppression stays in place when our data is next refreshed. We never delete a suppression, because deleting it would undo your opt-out.</p>
                <p>We honor the Global Privacy Control signal. If your browser or an extension sends the Sec-GPC header, we treat it as an opt-out of the sale and sharing of your personal information for that browser, with no form to fill in; the footer of every page says so when we see it.</p>
                <p>We do not charge you for opting out, do not give you a lesser service for it, and do not ask you to create an account to do it.</p>
              </div>
            </section>

            <section className="tm-s key" id="s12">
              <div className="tm-s-h"><span className="tm-num">12</span><h2>Deleting your information</h2><a className="tm-anchor" href="#s12" aria-label="Link to section 12"><i className="ph ph-link-simple" /></a></div>
              <div className="tm-s-b">
                <p>You can ask us to delete your information. Once the request is verified we suppress the record straight away: from that moment we stop using your information and stop supplying it to anyone, so it no longer appears in search, contact reveals, exports, list append or the API, and the suppression stays in place when our data is next refreshed.</p>
                <p>Erasing the values from our own copies follows as a second step. Until it is carried out we still hold them, suppressed and supplied to nobody, and your request is recorded as awaiting erasure so that it is not lost. When it is carried out, all we keep is a one-way hash of those identifiers, used for nothing except making sure the same details are never loaded again from a later data delivery.</p>
                <p>If you are a California resident you may also send a deletion request through the state&rsquo;s Delete Request and Opt-out Platform (DROP). We process requests that reach us there in the same way as requests made on this site.</p>
                <p>Some information we may have to keep: records we need to comply with the law, to establish or defend a legal claim, or to run security and fraud prevention.</p>
              </div>
            </section>

            <section className="tm-s" id="s13">
              <div className="tm-s-h"><span className="tm-num">13</span><h2>How we verify requests, how long we take, and authorized agents</h2><a className="tm-anchor" href="#s13" aria-label="Link to section 13"><i className="ph ph-link-simple" /></a></div>
              <div className="tm-s-b">
                <ul>
                  <li>We email a confirmation link to the address you give and review the request only once you follow it, so nobody can opt out or delete on somebody else&rsquo;s behalf. If we cannot confirm by email we will verify you another way before acting.</li>
                  <li>A member of our team matches the identifiers you gave &mdash; your name, email address, phone number, street address, ZIP code and, for providers, your NPI &mdash; against our records. We ask only for what we need to make the match, and we do not add any of it to the database.</li>
                  <li>Our target is to complete a request within 45 days of verifying it, and we write to tell you the outcome.</li>
                  <li>An authorized agent may make a request for you with your written permission; we may still contact you to confirm that you asked for it.</li>
                </ul>
                <p>If we refuse a request we tell you why.</p>
              </div>
            </section>

            <section className="tm-s" id="s14">
              <div className="tm-s-h"><span className="tm-num">14</span><h2>California and other state privacy rights</h2><a className="tm-anchor" href="#s14" aria-label="Link to section 14"><i className="ph ph-link-simple" /></a></div>
              <div className="tm-s-b">
                <p>Depending on where you live, you may have the right to know what personal information we hold about you and how we use and disclose it; to have it corrected or deleted; to opt out of its sale or sharing; and not to be treated differently for using these rights. To use any of them, use <Link href="/privacy-choices">Your Privacy Choices</Link> or the <Link href="/remove-my-information">Remove my information</Link> form, or write to the privacy address shown on our contact page. Sections 11 to 13 explain the opt-out, the deletion right and how we verify a request, including when an authorized agent makes one for you.</p>
                <p>We are registered as a data broker in California, Texas, Oregon and Vermont; see <a href="#s9">section 9</a>. California&rsquo;s Delete Act requires registered data brokers to process deletion requests received through DROP, which we do.</p>
              </div>
            </section>

            <section className="tm-s" id="s15">
              <div className="tm-s-h"><span className="tm-num">15</span><h2>How long we keep information</h2><a className="tm-anchor" href="#s15" aria-label="Link to section 15"><i className="ph ph-link-simple" /></a></div>
              <div className="tm-s-b">
                <ul>
                  <li>Customer accounts: while the account is open, and for 2 years after it closes, for our records and to resolve disputes &mdash; longer where we are required to keep it for tax, accounting, contract or legal records.</li>
                  <li>Usage and audit records: 3 years, because they are how we trace misuse of the data.</li>
                  <li>Files uploaded to Append: at most 90 days after the run, unless you delete them sooner.</li>
                  <li>Removal requests: the request itself for 3 years; the suppression it created for as long as we hold data about you, so the removal keeps working.</li>
                  <li>Database records: for as long as they remain accurate and useful, subject to removal requests.</li>
                </ul>
              </div>
            </section>

            <section className="tm-s" id="s16">
              <div className="tm-s-h"><span className="tm-num">16</span><h2>Security</h2><a className="tm-anchor" href="#s16" aria-label="Link to section 16"><i className="ph ph-link-simple" /></a></div>
              <div className="tm-s-b">
                <p>We protect information with encryption in transit, passwords stored only as one-way hashes, optional two-step sign-in, role-based access limited to the staff who need it, rate limits and automatic locks against scraping, and an audit log of access to contact information. No system is perfectly secure; if a breach affects your information we will tell you as the law requires.</p>
              </div>
            </section>

            <section className="tm-s" id="s17">
              <div className="tm-s-h"><span className="tm-num">17</span><h2>Children</h2><a className="tm-anchor" href="#s17" aria-label="Link to section 17"><i className="ph ph-link-simple" /></a></div>
              <div className="tm-s-b">
                <p>The Service is for businesses and is not directed to children. We do not knowingly collect information from anyone under 16.</p>
              </div>
            </section>

            <section className="tm-s" id="s18">
              <div className="tm-s-h"><span className="tm-num">18</span><h2>Changes to this policy</h2><a className="tm-anchor" href="#s18" aria-label="Link to section 18"><i className="ph ph-link-simple" /></a></div>
              <div className="tm-s-b">
                <p>We will post any change here with a new version date, and tell customers by email or in the application before a material change takes effect. This is version 2026-10-26.1.</p>
              </div>
            </section>

            <section className="tm-s" id="s19">
              <div className="tm-s-h"><span className="tm-num">19</span><h2>Contact</h2><a className="tm-anchor" href="#s19" aria-label="Link to section 19"><i className="ph ph-link-simple" /></a></div>
              <div className="tm-s-b">
                <p>Privacy questions and requests: the privacy address shown on our <Link href="/contact">contact page</Link>. Account and billing: <a href="mailto:support@npimark.com">support@npimark.com</a>.</p>
              </div>
            </section>

            <div className="tm-end">
              <span className="tm-end-ic"><i className="ph-duotone ph-question" /></span>
              <p>Privacy questions and requests: the privacy address on our <Link href="/contact">contact page</Link>. Want your details out? <Link href="/remove-my-information">Remove my information</Link>.</p>
              <a className="tm-top-link" href="#s1"><i className="ph ph-arrow-up" />Back to top</a>
            </div>
          </article>
        </div>
      </section>

      <NewDesignCta />
      <DarkFooter />
      <NewDesignScripts />
      <Script src="https://unpkg.com/@phosphor-icons/web@2.1.1" strategy="beforeInteractive" />
      <Script id="privacy-interactions" strategy="afterInteractive">{`
        (function(){
          var p=document.getElementById("tmPrint");if(p)p.addEventListener("click",function(){window.print()});
          var toc=document.querySelector(".tm-toc"),tog=document.querySelector(".tm-toc-toggle");
          if(tog)tog.addEventListener("click",function(){toc.classList.toggle("open");tog.setAttribute("aria-expanded",toc.classList.contains("open"))});
          var prog=document.getElementById("tmProg"),cur=document.getElementById("tmCur"),secs=[].slice.call(document.querySelectorAll(".tm-s")),tocLinks=[].slice.call(document.querySelectorAll(".tm-toc nav a"));
          function up(){var h=document.documentElement.scrollHeight-window.innerHeight;if(prog&&h>0)prog.style.width=Math.min(100,window.scrollY/h*100)+"%";
            var active=null;secs.forEach(function(s){if(s.getBoundingClientRect().top<120)active=s});
            tocLinks.forEach(function(a){a.classList.remove("on")});
            if(active){var id=active.id,link=document.querySelector('.tm-toc nav a[href="#'+id+'"]');if(link){link.classList.add("on");if(cur){var t=link.querySelector("span");if(t)cur.textContent=link.querySelector("em").textContent+". "+t.textContent}}}}
          window.addEventListener("scroll",up,{passive:true});up();
        })();
      `}</Script>
    </div>
  );
}
