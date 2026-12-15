import { connection } from "next/server";
import type { Metadata } from "next";
import Script from "next/script";
import { draftOf, draftRobots } from "@/lib/draft";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { DarkFooter } from "@/components/DarkFooter";
import { NewDesignHeader } from "@/components/NewDesignHeader";
import { NewDesignCta } from "@/components/NewDesignCta";
import { NewDesignScripts } from "@/components/NewDesignScripts";
import { COMPANY, channels, answered } from "@/content/company";
import { SITE_NAME, siteUrl, socialCard } from "@/lib/site";

export const metadata: Metadata = {
  ...draftRobots("/contact"),
  title: "Contact us",
  description:
    "How to reach NPI Mark: sales and plans, support for customers, privacy and removal requests, and security reports - with what each route is for.",
  alternates: { canonical: "/contact" },
  openGraph: socialCard(
    "/contact",
    "Contact us",
    "Sales, support, privacy and removal, and security reports - and what each route is for.",
  ),
};

export default async function ContactPage() {
  await connection();
  const contact = channels();
  const named = contact.filter((c) => c.address !== null);

  return (
    <>
      <div className="hero2 ct-top nd-home">
        <NewDesignHeader />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "ContactPage",
                "@id": siteUrl("/contact#page"),
                name: "Contact us",
                url: siteUrl("/contact"),
                description: metadata.description as string,
              },
              {
                "@type": "Organization",
                "@id": siteUrl("/#org"),
                name: SITE_NAME,
                url: siteUrl("/"),
                ...(named.length > 0
                  ? {
                      contactPoint: named.map((c) => ({
                        "@type": "ContactPoint",
                        contactType: c.name,
                        email: c.address,
                        areaServed: "US",
                        availableLanguage: "English",
                      })),
                    }
                  : {}),
              },
            ],
          }}
        />
        <section className="ct-hero">
          <div className="wrap">
            <div className="ct-banner">
              <span className="ct-grid-bg" aria-hidden="true" />
              <div className="ct-copy">
                <div className="ct-kicker">Contact</div>
                <h1>Let&rsquo;s talk about your next <span className="sp-hl">provider-data project.</span></h1>
                <p className="ct-sub">Pick the one that fits what you are writing about. If you are here because your own details are in the database and you want them out, you do not need to write to anybody: use the <Link href="/remove-my-information">removal form</Link>, which is open to everyone and free.</p>
                <div className="ct-jump">
                  <a href="#r-sales"><i className="ph-duotone ph-handshake" />Sales and plans</a>
                  <a href="#r-support"><i className="ph-duotone ph-lifebuoy" />Support for customers</a>
                  <a href="#r-privacy"><i className="ph-duotone ph-user-minus" />Privacy and removal</a>
                  <a href="#r-security"><i className="ph-duotone ph-shield-check" />Security reports</a>
                </div>
              </div>
              <div className="ct-art" aria-hidden="true">
                <div className="ct-hub"><span className="ct-ring r1" /><span className="ct-ring r2" /><span className="ct-core"><i className="ph-fill ph-chat-circle-dots" /></span></div>
                <span className="ct-node n1"><i className="ph-fill ph-handshake" /><b>Sales</b></span>
                <span className="ct-node n2"><i className="ph-fill ph-lifebuoy" /><b>Support</b></span>
                <span className="ct-node n3"><i className="ph-fill ph-user-minus" /><b>Removal</b></span>
                <span className="ct-node n4"><i className="ph-fill ph-shield-check" /><b>Security</b></span>
                <svg className="ct-lines" viewBox="0 0 400 360" preserveAspectRatio="none"><path d="M200 180 L70 70" /><path d="M200 180 L330 70" /><path d="M200 180 L70 290" /><path d="M200 180 L330 290" /></svg>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="ct-sec ct-first-sec nd-home">
        <div className="wrap">
          <div className="ct-first">
            <div>
              <div className="ct-kicker">A useful first conversation</div>
              <h2>Tell us who you need to find.</h2>
              <p>Share your target specialties, states, approximate volume and whether you need the website, exports or an API integration. That gives us a concrete starting point for discussing fit.</p>
            </div>
            <div className="ct-first-act">
              <div className="ct-btns">
                <Link className="ct-btn solid" href="/pricing">Explore plans with us</Link>
                <Link className="ct-btn line" href="/tour">Take the product tour</Link>
              </div>
              <Link className="ct-link" href="/why-npi-mark">Comparing providers? Start here <i className="ph ph-arrow-right" /></Link>
            </div>
          </div>
          <div className="ct-routes">
            <article className="ct-r" id="r-sales">
              <span className="ct-r-ic"><i className="ph-duotone ph-handshake" /></span>
              <h3>Sales and plans</h3>
              <p>Prices, what a plan includes, contract terms, and access to provider-matched home address and cell phone, which is contract-only.</p>
              <div className="ct-r-act"><a className="ct-mail" href="mailto:sales@npimark.com"><i className="ph ph-envelope-simple" />sales@npimark.com</a></div>
            </article>
            <article className="ct-r" id="r-support">
              <span className="ct-r-ic"><i className="ph-duotone ph-lifebuoy" /></span>
              <h3>Support for customers</h3>
              <p>Your account, seats, billing, a search that is not returning what you expect, an export or append job that failed, and API keys.</p>
              <div className="ct-r-act"><a className="ct-mail" href="mailto:support@npimark.com"><i className="ph ph-envelope-simple" />support@npimark.com</a></div>
            </article>
            <article className="ct-r" id="r-privacy">
              <span className="ct-r-ic"><i className="ph-duotone ph-user-minus" /></span>
              <h3>Privacy and removal</h3>
              <p>Opt out of the sale and sharing of your information, ask for it to be deleted, or have particular fields removed. You do not need an account, and we never charge for it.</p>
              <div className="ct-r-act"><Link className="ct-mail" href="/remove-my-information"><i className="ph ph-arrow-right" />Use the removal form</Link></div>
              <p className="ct-r-note"><i className="ph ph-info" />An email address for this team is not currently listed. The button above opens the available resource.</p>
            </article>
            <article className="ct-r" id="r-security">
              <span className="ct-r-ic"><i className="ph-duotone ph-shield-check" /></span>
              <h3>Security reports</h3>
              <p>A vulnerability in the site, the API or the application. Tell us what you found and how to reproduce it, and we will confirm we have it.</p>
              <div className="ct-r-act"><Link className="ct-mail" href="/security"><i className="ph ph-arrow-right" />Read the security page</Link></div>
              <p className="ct-r-note"><i className="ph ph-info" />An email address for this team is not currently listed. The button above opens the available resource.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="ct-sec ct-tint nd-home">
        <div className="wrap">
          <div className="ct-kicker">What to expect</div>
          <h2 className="ct-h2">What each route does with your message.</h2>
          <div className="ct-expect">
            <article className="ct-e"><div className="ct-e-h"><span className="ct-e-ic"><i className="ph-duotone ph-user-minus" /></span><em>01</em></div><h3>If you are asking to be removed</h3><p>The form is the fastest route and the only one that needs no account. We email a confirmation link to the address you give, review the request when you follow it, and write to tell you the outcome; the target is 45 days from verifying it. A removal is a suppression rather than a deletion, and it applies to every search, page, count, export and appended file, and keeps applying when the data is next refreshed. What each kind of request does is set out in <Link href="/privacy-choices">your privacy choices</Link>.</p></article>
            <article className="ct-e"><div className="ct-e-h"><span className="ct-e-ic"><i className="ph-duotone ph-wrench" /></span><em>02</em></div><h3>If you are a customer with a problem</h3><p>If the platform itself looks slow or broken, <Link href="/status">platform status</Link> says whether search, reveals, exports and the API are working right now, and when we last checked &mdash; which is faster than writing to us and waiting for the same answer. Otherwise: tell us what you searched for and what you expected, or the identifier of the export or append job that failed &mdash; every job keeps one, and it is what lets us find your run rather than guess at it. The <Link href="/help">help pages</Link> cover the questions that come up most, including how allowances, reveals and API limits behave.</p></article>
            <article className="ct-e"><div className="ct-e-h"><span className="ct-e-ic"><i className="ph-duotone ph-bug-beetle" /></span><em>03</em></div><h3>If you are reporting a vulnerability</h3><p>Send enough for us to reproduce it and we will confirm we have it. Please do not test against other people&rsquo;s accounts or records, and do not download more data than you need to demonstrate the problem. What is in scope, and what we can tell you about how the platform is protected, is on <Link href="/security">security and trust</Link>.</p></article>
            <article className="ct-e"><div className="ct-e-h"><span className="ct-e-ic"><i className="ph-duotone ph-shopping-cart" /></span><em>04</em></div><h3>If you want to buy something</h3><p>Say what you are trying to reach and how you intend to use it. The <Link href="/pricing">pricing page</Link> lists what each plan includes and what it costs; the prices there are introductory. You choose a plan at sign-up and card details are taken in checkout. Check the current plan page for purchase options and contact sales for contract requirements. Access to provider-matched home address and cell phone is arranged under a signed contract with a stated permissible use rather than bought online.</p></article>
          </div>
        </div>
      </section>

      <section className="ct-sec nd-home">
        <div className="wrap">
          <div className="ct-post">
            <div className="ct-post-ic"><i className="ph-duotone ph-envelope-open" /></div>
            <div>
              <h2>By phone or by post</h2>
              <address>Business mailing address: 382 NE 191st St, Ste 463398, Miami, Florida 33179-3899, United States.</address>
            </div>
          </div>
          <div className="ct-before">
            <div>
              <h2>Before you write about the data itself.</h2>
              <p>Search is open without an account, and the field catalog says what a record holds and how often each part of it is refreshed. Most questions about coverage are faster to answer that way than by asking us.</p>
            </div>
            <div className="ct-btns">
              <Link className="ct-btn solid" href="/search"><i className="ph ph-magnifying-glass" />Search providers</Link>
              <Link className="ct-btn line" href="/data">What is in the data</Link>
              <Link className="ct-btn line" href="/about">About the company</Link>
            </div>
          </div>
        </div>
      </section>

      <NewDesignCta />
      <DarkFooter />
      <NewDesignScripts />
      <Script src="https://unpkg.com/@phosphor-icons/web@2.1.1" strategy="beforeInteractive" />
    </>
  );
}
