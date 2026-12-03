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
  title: "What is in the data — NPImark Provider Data",
  description:
    "Healthcare contact data for recruiting and sales. Find providers by specialty, location, or organization, then compare plans for work email access and exports.",
  alternates: { canonical: "/fields" },
  openGraph: socialCard(
    "/fields",
    "What is in the data — NPImark Provider Data",
    "Every field carries the date it was last confirmed.",
  ),
};

export default function FieldsPage() {
  return (
    <>
      <main className="nd-fields nd-home">
        <div className="hero2 dt-top">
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

          <section className="dt-hero">
            <div className="wrap">
              <div className="dt-banner">
                <span className="dt-grid-bg" aria-hidden="true" />
                <div className="dt-copy">
                  <div className="dt-kicker">What is in the data</div>
                  <h1>Every field carries the <span className="sp-hl">date it was last confirmed.</span></h1>
                  <p className="dt-sub">Most provider databases are sold on a single number and a promise. This page is the other thing: what a record actually holds, how current each part of it is, how a work email earns the right to be shown to you, and what we do not hold at all. Every count on this page is read from the same API a customer calls.</p>
                  <div className="dt-btns">
                    <Link className="dt-btn solid" href="/search">Search the records</Link>
                    <Link className="dt-btn ghost" href="/pricing">See plans</Link>
                  </div>
                </div>
                <div className="dt-art" aria-hidden="true">
                  <div className="dt-rec">
                    <div className="dt-rec-h">
                      <span className="dt-rec-av"><i className="ph-fill ph-stethoscope" /></span>
                      <div><b>Internal Medicine Physician</b><span>NPI •••• •••• ••</span></div>
                    </div>
                    <ul>
                      <li><span>Identity</span><em>confirmed</em><time>this week</time></li>
                      <li><span>Specialty</span><em>confirmed</em><time>this week</time></li>
                      <li><span>Practice location</span><em>confirmed</em><time>this week</time></li>
                      <li><span>Affiliations</span><em>confirmed</em><time>this month</time></li>
                      <li><span>Standing</span><em>confirmed</em><time>this month</time></li>
                      <li><span>Work email</span><em className="tier">trusted</em><time>continuous</time></li>
                    </ul>
                  </div>
                  <span className="dt-stamp"><i className="ph-fill ph-calendar-check" />dated<br />per field</span>
                </div>
              </div>
              <div className="dt-stats">
                <div className="dt-stat"><b>9,560,845</b><span>providers, individuals and organizations</span></div>
                <div className="dt-stat"><b>48,353</b><span>certified facilities, across five families</span></div>
                <div className="dt-stat"><b>762</b><span>specialty lists with rows behind them</span></div>
                <div className="dt-stat"><b>142,874</b><span>leadership contacts, counted by role on public pages</span></div>
              </div>
            </div>
          </section>
        </div>

        <nav className="dt-toc" aria-label="On this page">
          <div className="wrap"><div className="dt-toc-in">
            <a href="#provider"><em>01</em>A provider record</a>
            <a href="#bills"><em>02</em>What they do</a>
            <a href="#specialty"><em>03</em>By specialty</a>
            <a href="#org"><em>04</em>An organization record</a>
            <a href="#email"><em>05</em>Work email tiers</a>
            <a href="#suppression"><em>06</em>Suppression</a>
            <a href="#not-here"><em>07</em>What is not here</a>
            <a href="#faq"><em>08</em>Questions</a>
          </div></div>
        </nav>

        <section className="dt-sec" id="provider">
          <div className="wrap">
            <div className="dt-head two">
              <div><div className="dt-kicker">A provider record</div><h2>Seven kinds of fact about one person, reconciled onto one record.</h2></div>
              <p>Each group is refreshed on its own schedule, and each field carries the date it was last confirmed — so a record is never uniformly &ldquo;current&rdquo; or &ldquo;stale&rdquo;, and you can see which parts of it to lean on.</p>
            </div>
            <div className="dt-groups">
              <article className="dt-g"><span className="dt-g-ic"><i className="ph-duotone ph-identification-card" /></span><h3>Identity</h3><p>Name and credentials as filed — the whole name, and the parts it was filed in: prefix, first, middle, last and suffix for a person, its own name for an organization. The ten-digit identifier, whether the record is a person or an organization, whether it is active, and the date the identifier was first issued.</p><span className="dt-ref weekly"><i />Weekly</span></article>
              <article className="dt-g"><span className="dt-g-ic"><i className="ph-duotone ph-stethoscope" /></span><h3>Specialty</h3><p>Primary and secondary taxonomies, the classification and specialization each one sits under, and the state each was filed against. Asking for a classification matches every specialty beneath it.</p><span className="dt-ref weekly"><i />Weekly</span></article>
              <article className="dt-g"><span className="dt-g-ic"><i className="ph-duotone ph-map-pin" /></span><h3>Practice location</h3><p>Practice and mailing address, city, state and ZIP, practice phone and fax, and the additional locations an organization files under the same identifier.</p><span className="dt-ref weekly"><i />Weekly</span></article>
              <article className="dt-g"><span className="dt-g-ic"><i className="ph-duotone ph-buildings" /></span><h3>Affiliations</h3><p>The employer or group a provider bills under, billing reassignments, and the organization identifier where the employer has one of its own.</p><span className="dt-ref monthly"><i />Monthly</span></article>
              <article className="dt-g"><span className="dt-g-ic"><i className="ph-duotone ph-certificate" /></span><h3>Licenses</h3><p>License number and state as filed against each taxonomy on the record.</p><span className="dt-ref monthly"><i />Monthly</span></article>
              <article className="dt-g"><span className="dt-g-ic"><i className="ph-duotone ph-scales" /></span><h3>Standing</h3><p>Federal program exclusions with the dates they began, and opt-out and revocation flags — so you can see, before you spend anything, whether a provider can be billed for at all.</p><span className="dt-ref monthly"><i />Monthly</span></article>
              <article className="dt-g"><span className="dt-g-ic"><i className="ph-duotone ph-envelope-simple" /></span><h3>Work email</h3><p>A work email where one has been confirmed, carrying the tier it was confirmed at and the date. Shown to signed-in customers, one provider at a time, never on a public page.</p><span className="dt-ref continuous"><i />Continuous</span></article>
            </div>
            <div className="dt-notes">
              <p>These are groups, not fields. Every individual field — what it means, what it is used for, how complete it is, what it costs, and its name in the API, in an export column and in the append tool — is on the <Link href="/fields">field reference</Link>.</p>
              <p className="dt-lock"><i className="ph-duotone ph-lock-key" /><span>A provider&apos;s home address and personal mobile are a separate, licensed product: available under contract only, matched to the named provider, and never included in an export or a list. They are revealed one provider at a time, counted, and logged.</span></p>
            </div>
          </div>
        </section>

        <section className="dt-sec dt-tint" id="bills">
          <div className="wrap">
            <div className="dt-head two">
              <div><div className="dt-kicker">What they do</div><h2>What a provider bills, and what they prescribe.</h2></div>
              <p>The rest of this page is who a provider is. This part is what they do: the procedures they billed Medicare for, code by code, and the drugs they prescribed under Part D, drug by drug. You can filter on either without knowing a code — search &ldquo;total knee replacement&rdquo; or &ldquo;Eliquis&rdquo; — and read the detail for a provider you care about. The limits are below, in full, because they decide whether this is any use to you.</p>
            </div>
            <div className="dt-claims">
              <article className="dt-cl">
                <div className="dt-cl-top"><span className="dt-g-ic"><i className="ph-duotone ph-first-aid-kit" /></span><span className="dt-year">2024</span></div>
                <h3>Procedures billed</h3>
                <p>Every procedure code a provider billed, at each place of service, with the volume and the published average charge, allowed amount and payment.</p>
                <div className="dt-meter"><div className="dt-ring" style={{ "--p": 23 } as React.CSSProperties}><b>23%</b></div><div><b>1,711,970</b> of 7,563,893<span>23% of active individual providers</span></div></div>
              </article>
              <article className="dt-cl">
                <div className="dt-cl-top"><span className="dt-g-ic"><i className="ph-duotone ph-pill" /></span><span className="dt-year">2024</span></div>
                <h3>Prescribing</h3>
                <p>Every drug a prescriber wrote under Part D, by brand and by generic name, with claims, beneficiaries and drug cost as published.</p>
                <div className="dt-meter"><div className="dt-ring" style={{ "--p": 15 } as React.CSSProperties}><b>15%</b></div><div><b>1,135,048</b> of 7,563,893<span>15% of active individual providers</span></div></div>
              </article>
            </div>
            <p className="dt-fine">Both counts were measured on 2026-11-25. They are counts of providers with at least one published row, not estimates, and they are read from the platform&apos;s own measurement rather than typed onto this page. Counting distinct providers across ten million procedure lines is not something a page load can do while you wait, which is why they carry a date instead of claiming to be live.</p>
            <div className="dt-warn">
              <div className="dt-warn-h"><span><i className="ph-duotone ph-warning-diamond" /></span><h3>Read this before you price it in</h3></div>
              <ul>
                <li>This is published Medicare data for 2024 — fee-for-service only. It is not all-payor claims: a provider&apos;s commercial, Medicaid and Medicare Advantage volume is not in it.</li>
                <li>It covers about one in four clinicians. 1,711,970 of 7,563,893 active individual providers have a published procedure line and 1,135,048 have a published prescribing row, measured 2026-11-25. The other three in four are blank on these columns, and some of your own list will be too — though the share is far higher in the specialties that bill Medicare Part B for a living, and it is published per specialty rather than left as a national average.</li>
                <li>A provider with nothing here reads &ldquo;No published Medicare volume&rdquo;, and that is one phrase because it has to be: low-volume providers are removed from the published file before we ever receive it, so it covers a provider with no Medicare volume, one below the publication threshold, and one who does not bill Medicare at all. Nothing in the published data separates them, and we will not pretend to tell them apart.</li>
                <li>One year is held and no history yet, so nothing here supports a trend: we cannot tell you a procedure count is rising or that somebody recently started performing one.</li>
                <li>Every figure is an aggregate published about the provider. There is no patient-level data here, in any form.</li>
              </ul>
              <p>Through the API, one published procedure line and one published prescribing line each count as one row against your plan&apos;s row allowance — the same allowance an export spends — so thirty procedure lines for one surgeon are thirty rows. Asking about a provider whose Medicare volume was never published returns nothing and costs no rows, and the procedure and drug pickers cost no rows at all. Reading the detail on screen in the app is included, like search, and filtering a search on a procedure or a drug costs nothing beyond the providers it returns. In a file it is priced differently, because a file carries the summary and not the lines: the claims columns widen a row and never add one, so an export or an append costs exactly the same rows with them as without. How it compares with an all-payor claims vendor is set out on <Link href="/why-npi-mark">why NPImark</Link>; the individual fields, and what each one is for, are on the <Link href="/fields">field reference</Link>.</p>
            </div>
          </div>
        </section>

        <section className="dt-sec" id="specialty">
          <div className="wrap">
            <div className="dt-head two">
              <div><div className="dt-kicker">By specialty</div><h2>The national share is not your specialty&apos;s share.</h2></div>
              <p>About one in four clinicians has a published procedure line, and that average carries every profession that never bills Medicare Part B at all — dentists, most therapists, practices that see no Medicare patients. Measured per specialty, over the same population and in the same pass, the picture is different enough to matter. These are the largest specialties we publish a list for, highest share first. Each one links to its own list page, where the same figure appears beside the contact coverage for that segment.</p>
            </div>
            <div className="dt-sp">
              <div className="dt-sp-head"><span>Specialty</span><span>Clinicians</span><span>With a procedure line</span><span>With prescribing</span></div>
              <Link className="dt-sp-row" href="/lists">
                <span className="dt-sp-n">Emergency medicine physicians</span>
                <span className="dt-sp-c" data-l="Clinicians">76,461</span>
                <span className="dt-sp-m" data-l="Procedure line"><span className="dt-bar"><i style={{ width: "81%" }} /></span><b>81%</b><em>61,839 clinicians</em></span>
                <span className="dt-sp-m rx" data-l="Prescribing"><span className="dt-bar"><i style={{ width: "52%" }} /></span><b>52%</b><em>39,635 clinicians</em></span>
              </Link>
              <Link className="dt-sp-row" href="/lists">
                <span className="dt-sp-n">Nurse Anesthetist, Certified Registered</span>
                <span className="dt-sp-c" data-l="Clinicians">76,646</span>
                <span className="dt-sp-m" data-l="Procedure line"><span className="dt-bar"><i style={{ width: "78%" }} /></span><b>78%</b><em>59,917 clinicians</em></span>
                <span className="dt-sp-m rx" data-l="Prescribing"><span className="dt-bar"><i style={{ width: "0.6%" }} /></span><b>under 1%</b><em>143 clinicians</em></span>
              </Link>
              <Link className="dt-sp-row" href="/lists">
                <span className="dt-sp-n">Internal medicine physicians</span>
                <span className="dt-sp-c" data-l="Clinicians">309,981</span>
                <span className="dt-sp-m" data-l="Procedure line"><span className="dt-bar"><i style={{ width: "78%" }} /></span><b>78%</b><em>242,170 clinicians</em></span>
                <span className="dt-sp-m rx" data-l="Prescribing"><span className="dt-bar"><i style={{ width: "64%" }} /></span><b>64%</b><em>197,356 clinicians</em></span>
              </Link>
              <Link className="dt-sp-row" href="/lists">
                <span className="dt-sp-n">Family medicine physicians</span>
                <span className="dt-sp-c" data-l="Clinicians">167,369</span>
                <span className="dt-sp-m" data-l="Procedure line"><span className="dt-bar"><i style={{ width: "74%" }} /></span><b>74%</b><em>123,468 clinicians</em></span>
                <span className="dt-sp-m rx" data-l="Prescribing"><span className="dt-bar"><i style={{ width: "66%" }} /></span><b>66%</b><em>110,927 clinicians</em></span>
              </Link>
              <Link className="dt-sp-row" href="/lists">
                <span className="dt-sp-n">Physician assistants</span>
                <span className="dt-sp-c" data-l="Clinicians">225,256</span>
                <span className="dt-sp-m" data-l="Procedure line"><span className="dt-bar"><i style={{ width: "63%" }} /></span><b>63%</b><em>142,278 clinicians</em></span>
                <span className="dt-sp-m rx" data-l="Prescribing"><span className="dt-bar"><i style={{ width: "50%" }} /></span><b>50%</b><em>112,516 clinicians</em></span>
              </Link>
              <Link className="dt-sp-row" href="/lists">
                <span className="dt-sp-n">Psychiatry &amp; Neurology</span>
                <span className="dt-sp-c" data-l="Clinicians">98,263</span>
                <span className="dt-sp-m" data-l="Procedure line"><span className="dt-bar"><i style={{ width: "56%" }} /></span><b>56%</b><em>55,061 clinicians</em></span>
                <span className="dt-sp-m rx" data-l="Prescribing"><span className="dt-bar"><i style={{ width: "49%" }} /></span><b>49%</b><em>47,698 clinicians</em></span>
              </Link>
              <Link className="dt-sp-row" href="/lists">
                <span className="dt-sp-n">Nurse practitioners</span>
                <span className="dt-sp-c" data-l="Clinicians">530,809</span>
                <span className="dt-sp-m" data-l="Procedure line"><span className="dt-bar"><i style={{ width: "53%" }} /></span><b>53%</b><em>280,189 clinicians</em></span>
                <span className="dt-sp-m rx" data-l="Prescribing"><span className="dt-bar"><i style={{ width: "43%" }} /></span><b>43%</b><em>226,617 clinicians</em></span>
              </Link>
              <Link className="dt-sp-row" href="/lists">
                <span className="dt-sp-n">Chiropractors</span>
                <span className="dt-sp-c" data-l="Clinicians">104,643</span>
                <span className="dt-sp-m" data-l="Procedure line"><span className="dt-bar"><i style={{ width: "49%" }} /></span><b>49%</b><em>51,398 clinicians</em></span>
                <span className="dt-sp-m rx" data-l="Prescribing"><span className="dt-bar"><i style={{ width: "0.6%" }} /></span><b>under 1%</b><em>16 clinicians</em></span>
              </Link>
              <Link className="dt-sp-row" href="/lists">
                <span className="dt-sp-n">Physical therapists</span>
                <span className="dt-sp-c" data-l="Clinicians">291,619</span>
                <span className="dt-sp-m" data-l="Procedure line"><span className="dt-bar"><i style={{ width: "44%" }} /></span><b>44%</b><em>128,113 clinicians</em></span>
                <span className="dt-sp-m rx" data-l="Prescribing"><span className="dt-bar"><i style={{ width: "0.6%" }} /></span><b>under 1%</b><em>8 clinicians</em></span>
              </Link>
              <Link className="dt-sp-row" href="/lists">
                <span className="dt-sp-n">Psychologists</span>
                <span className="dt-sp-c" data-l="Clinicians">157,984</span>
                <span className="dt-sp-m" data-l="Procedure line"><span className="dt-bar"><i style={{ width: "16%" }} /></span><b>16%</b><em>24,742 clinicians</em></span>
                <span className="dt-sp-m rx" data-l="Prescribing"><span className="dt-bar"><i style={{ width: "0.6%" }} /></span><b>under 1%</b><em>169 clinicians</em></span>
              </Link>
              <Link className="dt-sp-row" href="/lists">
                <span className="dt-sp-n">Occupational therapists</span>
                <span className="dt-sp-c" data-l="Clinicians">161,114</span>
                <span className="dt-sp-m" data-l="Procedure line"><span className="dt-bar"><i style={{ width: "13%" }} /></span><b>13%</b><em>20,731 clinicians</em></span>
                <span className="dt-sp-m rx" data-l="Prescribing"><span className="dt-bar"><i style={{ width: "0.6%" }} /></span><b>under 1%</b><em>2 clinicians</em></span>
              </Link>
              <Link className="dt-sp-row" href="/lists">
                <span className="dt-sp-n">Social workers</span>
                <span className="dt-sp-c" data-l="Clinicians">466,990</span>
                <span className="dt-sp-m" data-l="Procedure line"><span className="dt-bar"><i style={{ width: "9%" }} /></span><b>9%</b><em>43,248 clinicians</em></span>
                <span className="dt-sp-m rx" data-l="Prescribing"><span className="dt-bar"><i style={{ width: "0.6%" }} /></span><b>under 1%</b><em>9 clinicians</em></span>
              </Link>
              <Link className="dt-sp-row" href="/lists">
                <span className="dt-sp-n">Pediatricians</span>
                <span className="dt-sp-c" data-l="Clinicians">112,438</span>
                <span className="dt-sp-m" data-l="Procedure line"><span className="dt-bar"><i style={{ width: "4%" }} /></span><b>4%</b><em>4,168 clinicians</em></span>
                <span className="dt-sp-m rx" data-l="Prescribing"><span className="dt-bar"><i style={{ width: "3%" }} /></span><b>3%</b><em>3,719 clinicians</em></span>
              </Link>
              <Link className="dt-sp-row" href="/lists">
                <span className="dt-sp-n">Speech-language pathologists</span>
                <span className="dt-sp-c" data-l="Clinicians">205,146</span>
                <span className="dt-sp-m" data-l="Procedure line"><span className="dt-bar"><i style={{ width: "2%" }} /></span><b>2%</b><em>4,849 clinicians</em></span>
                <span className="dt-sp-m rx" data-l="Prescribing"><span className="dt-bar"><i style={{ width: "0.6%" }} /></span><b>under 1%</b><em>4 clinicians</em></span>
              </Link>
              <Link className="dt-sp-row" href="/lists">
                <span className="dt-sp-n">Student in an Organized Health Care Education/Training Program</span>
                <span className="dt-sp-c" data-l="Clinicians">271,465</span>
                <span className="dt-sp-m" data-l="Procedure line"><span className="dt-bar"><i style={{ width: "2%" }} /></span><b>2%</b><em>4,660 clinicians</em></span>
                <span className="dt-sp-m rx" data-l="Prescribing"><span className="dt-bar"><i style={{ width: "8%" }} /></span><b>8%</b><em>22,848 clinicians</em></span>
              </Link>
              <Link className="dt-sp-row" href="/lists">
                <span className="dt-sp-n">Dentists</span>
                <span className="dt-sp-c" data-l="Clinicians">275,164</span>
                <span className="dt-sp-m" data-l="Procedure line"><span className="dt-bar"><i style={{ width: "1%" }} /></span><b>1%</b><em>3,383 clinicians</em></span>
                <span className="dt-sp-m rx" data-l="Prescribing"><span className="dt-bar"><i style={{ width: "42%" }} /></span><b>42%</b><em>116,315 clinicians</em></span>
              </Link>
              <Link className="dt-sp-row" href="/lists">
                <span className="dt-sp-n">Registered nurses</span>
                <span className="dt-sp-c" data-l="Clinicians">254,413</span>
                <span className="dt-sp-m" data-l="Procedure line"><span className="dt-bar"><i style={{ width: "0.6%" }} /></span><b>under 1%</b><em>2,285 clinicians</em></span>
                <span className="dt-sp-m rx" data-l="Prescribing"><span className="dt-bar"><i style={{ width: "0.6%" }} /></span><b>under 1%</b><em>1,111 clinicians</em></span>
              </Link>
              <Link className="dt-sp-row" href="/lists">
                <span className="dt-sp-n">Counselors</span>
                <span className="dt-sp-c" data-l="Clinicians">654,114</span>
                <span className="dt-sp-m" data-l="Procedure line"><span className="dt-bar"><i style={{ width: "0.6%" }} /></span><b>under 1%</b><em>4,960 clinicians</em></span>
                <span className="dt-sp-m rx" data-l="Prescribing"><span className="dt-bar"><i style={{ width: "0.6%" }} /></span><b>under 1%</b><em>72 clinicians</em></span>
              </Link>
              <Link className="dt-sp-row" href="/lists">
                <span className="dt-sp-n">Marriage &amp; Family Therapist</span>
                <span className="dt-sp-c" data-l="Clinicians">103,287</span>
                <span className="dt-sp-m" data-l="Procedure line"><span className="dt-bar"><i style={{ width: "0.6%" }} /></span><b>under 1%</b><em>468 clinicians</em></span>
                <span className="dt-sp-m rx" data-l="Prescribing"><span className="dt-bar"><i style={{ width: "0.6%" }} /></span><b>under 1%</b><em>9 clinicians</em></span>
              </Link>
              <Link className="dt-sp-row" href="/lists">
                <span className="dt-sp-n">Behavior Analyst</span>
                <span className="dt-sp-c" data-l="Clinicians">111,977</span>
                <span className="dt-sp-m" data-l="Procedure line"><span className="dt-bar"><i style={{ width: "0.6%" }} /></span><b>under 1%</b><em>36 clinicians</em></span>
                <span className="dt-sp-m rx" data-l="Prescribing"><span className="dt-bar"><i style={{ width: "0.6%" }} /></span><b>under 1%</b><em>10 clinicians</em></span>
              </Link>
              <Link className="dt-sp-row" href="/lists">
                <span className="dt-sp-n">Case Manager/Care Coordinator</span>
                <span className="dt-sp-c" data-l="Clinicians">164,010</span>
                <span className="dt-sp-m" data-l="Procedure line"><span className="dt-bar"><i style={{ width: "0.6%" }} /></span><b>under 1%</b><em>48 clinicians</em></span>
                <span className="dt-sp-m rx" data-l="Prescribing"><span className="dt-bar"><i style={{ width: "0.6%" }} /></span><b>under 1%</b><em>8 clinicians</em></span>
              </Link>
              <Link className="dt-sp-row" href="/lists">
                <span className="dt-sp-n">Pharmacists</span>
                <span className="dt-sp-c" data-l="Clinicians">331,390</span>
                <span className="dt-sp-m" data-l="Procedure line"><span className="dt-bar"><i style={{ width: "0.6%" }} /></span><b>under 1%</b><em>48 clinicians</em></span>
                <span className="dt-sp-m rx" data-l="Prescribing"><span className="dt-bar"><i style={{ width: "8%" }} /></span><b>8%</b><em>25,955 clinicians</em></span>
              </Link>
              <Link className="dt-sp-row" href="/lists">
                <span className="dt-sp-n">Behavior Technician</span>
                <span className="dt-sp-c" data-l="Clinicians">611,903</span>
                <span className="dt-sp-m" data-l="Procedure line"><span className="dt-bar"><i style={{ width: "0.6%" }} /></span><b>under 1%</b><em>25 clinicians</em></span>
                <span className="dt-sp-m rx" data-l="Prescribing"><span className="dt-bar"><i style={{ width: "0.6%" }} /></span><b>under 1%</b><em>8 clinicians</em></span>
              </Link>
              <Link className="dt-sp-row" href="/lists">
                <span className="dt-sp-n">Technician</span>
                <span className="dt-sp-c" data-l="Clinicians">114,282</span>
                <span className="dt-sp-m" data-l="Procedure line"><span className="dt-bar"><i style={{ width: "0.6%" }} /></span><b>under 1%</b><em>4 clinicians</em></span>
                <span className="dt-sp-m rx" data-l="Prescribing"><span className="dt-bar"><i style={{ width: "0.6%" }} /></span><b>under 1%</b><em>3 clinicians</em></span>
              </Link>
            </div>
            <div className="dt-notes">
              <p>Counted over active individual providers filed under each specialty — the same population as the national figure above, so the two can be read together and the specialties sum back to it. That is a different base from the record counts on a list page, which are after removals and include the organizations filed under the same specialty. Every published specialty carries its own figure on its own list page, and all of them are in <Link href="/docs/api">fields.json</Link>.</p>
              <p>A high share here means the published Medicare data covers that specialty well. It says nothing about how complete our contact data is for it — different datasets, measured over different populations — and the email, phone and location fill rates are counted and published separately on the same page.</p>
              <p>Everything in the boundary above applies to every row here: published Medicare fee-for-service data for 2024, low-volume rows removed before publication so a blank cannot be told from no volume, one year and no history, and provider-level aggregates only.</p>
            </div>
          </div>
        </section>

        <section className="dt-sec dt-tint" id="org">
          <div className="wrap">
            <div className="dt-head two">
              <div><div className="dt-kicker">An organization record</div><h2>The places they practice, and who runs them.</h2></div>
              <p>Certified facilities carry everything a provider record does, plus what only an organization has: a certification, a size, an owner, a chain and a leadership team.</p>
            </div>
            <div className="dt-groups">
              <article className="dt-g"><span className="dt-g-ic"><i className="ph-duotone ph-tree-structure" /></span><h3>Family</h3><p>Which kind of certified organization it is — hospital, nursing home, hospice, home health agency, dialysis center, or another certified type — and the category beneath that.</p><span className="dt-ref monthly"><i />Monthly</span></article>
              <article className="dt-g"><span className="dt-g-ic"><i className="ph-duotone ph-seal-check" /></span><h3>Certification</h3><p>The certification number where the organization holds one, the date it was certified, and whether it is still in the program. One that has left is dropped from search and from its own page rather than left standing.</p><span className="dt-ref monthly"><i />Monthly</span></article>
              <article className="dt-g"><span className="dt-g-ic"><i className="ph-duotone ph-bed" /></span><h3>Size and ownership</h3><p>Certified beds, ownership type, the chain it reports under, whether it offers emergency services, and its published quality ratings.</p><span className="dt-ref monthly"><i />Monthly</span></article>
              <article className="dt-g"><span className="dt-g-ic"><i className="ph-duotone ph-buildings" /></span><h3>Health system</h3><p>Whether it belongs to a system or chain large enough to publish, which one, and what else that system operates.</p><span className="dt-ref monthly"><i />Monthly</span></article>
              <article className="dt-g"><span className="dt-g-ic"><i className="ph-duotone ph-crown-simple" /></span><h3>Leadership</h3><p>How many named leadership contacts the organization has, by role — chief executives, finance, nursing, medical directors, administrators, compliance, board members and owners. Counts on public pages; the names themselves for signed-in customers.</p><span className="dt-ref monthly"><i />Monthly</span></article>
              <article className="dt-g"><span className="dt-g-ic"><i className="ph-duotone ph-users-three" /></span><h3>Linked providers</h3><p>The clinicians who bill under the organization or practice at the facility, counted by specialty, and the other locations filed under the same identifier.</p><span className="dt-ref weekly"><i />Weekly</span></article>
            </div>
            <div className="dt-browse">
              <span>Browse it:</span>
              <Link href="/lists">Hospitals</Link><Link href="/lists">Nursing homes</Link><Link href="/lists">Home health agencies</Link><Link href="/lists">Hospices</Link><Link href="/lists">Dialysis centers</Link><Link href="/systems">Health systems</Link><Link href="/directory">The whole directory</Link>
            </div>
            <p className="dt-fine">48,353 certified facilities on file, 2,704,687 certified beds between them. 24 systems and chains have a page of their own, which takes 5 or more active facilities.</p>
          </div>
        </section>

        <section className="dt-sec dt-dark" id="email">
          <div className="wrap">
            <div className="dt-head two">
              <div><div className="dt-kicker">How a work email is confirmed</div><h2>A tier with its reasoning attached, not a green tick.</h2></div>
              <p>A work email is the one field on a record that cannot simply be read off a filing, so it is the one field we score. Each address is measured against signals we can each name — whether its domain belongs to a real employer or is a consumer mailbox, whether a verifier found it deliverable, whether the address matches the provider&apos;s own name, whether it is a shared desk address rather than a person, how many other providers carry the identical address, and whether the domain resolves at all.</p>
            </div>
            <div className="dt-tiers">
              <article className="dt-t trusted"><span className="dt-t-n">01</span><i className="ph-duotone ph-shield-check" /><h3>Trusted</h3><p>Safe to send. This is the only tier the append tool will use unless you widen it.</p></article>
              <article className="dt-t probable"><span className="dt-t-n">02</span><i className="ph-duotone ph-check-circle" /><h3>Probable</h3><p>Good enough to tell you where somebody works, not good enough to mail without care.</p></article>
              <article className="dt-t doubtful"><span className="dt-t-n">03</span><i className="ph-duotone ph-question" /><h3>Doubtful</h3><p>Kept and shown to you, and never acted on.</p></article>
              <article className="dt-t rejected"><span className="dt-t-n">04</span><i className="ph-duotone ph-x-circle" /><h3>Rejected</h3><p>Not usable, and said so rather than quietly dropped.</p></article>
            </div>
            <div className="dt-two">
              <article className="dt-c"><h3>Every score keeps its own arithmetic</h3><p>A tier stores the signals that produced it and what each one contributed, so a badge is explainable rather than asserted. When you ask why an address is only probable, there is an answer, and it is the same answer every time.</p></article>
              <article className="dt-c"><h3>Unmeasured is never treated as fine</h3><p>An address that has not been scored yet fails every trust filter and is not used to derive anything. The alternative — defaulting an unknown to acceptable — is how a database quietly fills with addresses nobody ever checked.</p></article>
            </div>
          </div>
        </section>

        <section className="dt-sec" id="suppression">
          <div className="wrap">
            <div className="dt-head">
              <div><div className="dt-kicker">When somebody asks to be left alone</div><h2>Suppression applies to every search, page, count and file.</h2></div>
            </div>
            <div className="dt-three">
              <article className="dt-c"><span className="dt-g-ic"><i className="ph-duotone ph-globe-simple" /></span><h3>Everywhere, not just the search box</h3><p>A request reaches the public pages, the signed-in search, the counts the directory publishes, every export and every appended file. A suppression that held in one place and not another would be no suppression at all.</p></article>
              <article className="dt-c"><span className="dt-g-ic"><i className="ph-duotone ph-eye-slash" /></span><h3>Withheld, and never just missing</h3><p>On a page a withheld value says it was withheld, because a quiet blank reads as &ldquo;nothing on file&rdquo; and sends somebody looking for it somewhere else. In a file the value is left out and counted in the job result, so the gap is a number you can check rather than one you have to notice.</p></article>
              <article className="dt-c"><span className="dt-g-ic"><i className="ph-duotone ph-arrows-clockwise" /></span><h3>It keeps applying</h3><p>Records are rebuilt from filings every week, so a removal has to survive the rebuild. The mark is held against the identifier rather than the row, which is why the record is never simply deleted: a deleted record is one the next refresh recreates.</p></article>
            </div>
            <p className="dt-fine">Healthcare professionals can ask for their own details to be removed at <Link href="/remove-my-information">remove my information</Link>. Customers are held to the same line in the <Link href="/terms">terms</Link>.</p>
          </div>
        </section>

        <section className="dt-sec dt-tint" id="not-here">
          <div className="wrap">
            <div className="dt-head two">
              <div><div className="dt-kicker">What is not here</div><h2>The part of a data sheet nobody else writes down.</h2></div>
              <p>A buyer can verify what we claim to hold by looking. What we do not hold has to be said out loud, because absence is the one thing a search cannot demonstrate.</p>
            </div>
            <div className="dt-not">
              <article className="dt-n"><span className="dt-n-ic"><i className="ph-duotone ph-user-circle-minus" /></span><h3>No patient data, in any form</h3><p>Not identified, not de-identified, not aggregated, not a single line with a person behind it. The platform knows who a provider is and where they practice. It knows nothing about anybody they have treated, and it never will.</p></article>
              <article className="dt-n"><span className="dt-n-ic"><i className="ph-duotone ph-receipt" /></span><h3>No all-payor claims</h3><p>What we hold is published Medicare fee-for-service volume for 2024, covering about one in four clinicians nationally, and more of the specialties that bill it most. A vendor licensing all-payor claims sees commercial, Medicaid and Medicare Advantage volume across nearly every clinician, and sees it sooner. That is a real difference and we are not going to argue it away — <Link href="/why-npi-mark">we set out where each one wins</Link>.</p></article>
              <article className="dt-n"><span className="dt-n-ic"><i className="ph-duotone ph-file-x" /></span><h3>No clinical records</h3><p>No diagnoses, no notes, no outcomes attributable to an individual patient. Where we carry a facility&apos;s quality rating it is the rating as published, about the facility, and we neither recompute it nor infer anything beneath it.</p></article>
              <article className="dt-n"><span className="dt-n-ic"><i className="ph-duotone ph-shopping-bag" /></span><h3>No consumer marketing file mixed in</h3><p>A provider record is a provider record. Nothing from a consumer audience is folded into it, blended into a count, or shipped inside a provider export. The licensed home address and mobile are a contract of their own, revealed per provider and never listed.</p></article>
              <article className="dt-n"><span className="dt-n-ic"><i className="ph-duotone ph-chart-line-down" /></span><h3>No scores we cannot show you the working for</h3><p>No propensity number, no likelihood-to-buy, no invented completeness grade. Where we do score something — a work email — the arithmetic travels with it. Changes we report are <Link href="/data">dated facts</Link> instead.</p></article>
            </div>
          </div>
        </section>

        <section className="dt-sec" id="faq">
          <div className="wrap dt-faq-wrap">
            <div><div className="dt-kicker">Questions</div><h2>What buyers ask before they trust a file.</h2></div>
            <div className="dt-faq">
              <details><summary><span>Where does the data come from?</span><i className="ph ph-plus" /></summary><p>From public federal filings, rebuilt on each group&apos;s own schedule — identity, specialty and practice location weekly, affiliations, licenses and standing monthly — with published Medicare data for procedures and prescribing, and work emails confirmed continuously.</p></details>
              <details><summary><span>What does the confirmed date actually mean?</span><i className="ph ph-plus" /></summary><p>It is the date that field was last confirmed against its source. Each group is refreshed on its own schedule, so a record is never uniformly &ldquo;current&rdquo; or &ldquo;stale&rdquo;, and you can see which parts of it to lean on.</p></details>
              <details><summary><span>How complete is the contact coverage?</span><i className="ph ph-plus" /></summary><p>It varies by specialty. Email, phone and location fill rates are counted and published separately on each list page, so you can check your own segment rather than a national total.</p></details>
              <details><summary><span>Do you have claims data?</span><i className="ph ph-plus" /></summary><p>We hold published Medicare fee-for-service data for 2024: procedures billed and Part D prescribing. It is not all-payor claims; a provider&apos;s commercial, Medicaid and Medicare Advantage volume is not in it.</p></details>
              <details><summary><span>Why is a provider blank on the procedure columns?</span><i className="ph ph-plus" /></summary><p>Low-volume providers are removed from the published file before we receive it, so a blank covers a provider with no Medicare volume, one below the publication threshold, and one who does not bill Medicare at all. Nothing in the published data separates them.</p></details>
              <details><summary><span>Is there a field-by-field data dictionary?</span><i className="ph ph-plus" /></summary><p>Yes. Every individual field — what it means, what it is used for, how complete it is, what it costs, and its name in the API, in an export column and in the append tool — is on the <Link href="/fields">field reference</Link>.</p></details>
              <details><summary><span>Is there any patient data in here?</span><i className="ph ph-plus" /></summary><p>No. Not identified, not de-identified, not aggregated, not a single line with a person behind it.</p></details>
              <details><summary><span>What happens when a provider asks to be removed?</span><i className="ph ph-plus" /></summary><p>The suppression applies to every search, page, count and file, and it survives the weekly rebuild because the mark is held against the identifier rather than the row.</p></details>
              <details><summary><span>Can I check a claim on this page?</span><i className="ph ph-plus" /></summary><p>Yes. Search is open without an account. Look somebody up, check what we have against what you know, and decide from that rather than from a page.</p></details>
            </div>
          </div>
        </section>

        <section className="dt-sec dt-final-sec">
          <div className="wrap">
            <div className="dt-final">
              <div>
                <h2>Judge it on a provider you already know.</h2>
                <p>Search is open without an account. Look somebody up, check what we have against what you know, and decide from that rather than from a page.</p>
              </div>
              <div className="dt-btns">
                <Link className="dt-btn solid light" href="/search"><i className="ph ph-magnifying-glass" />Search providers</Link>
                <Link className="dt-btn ghost" href="/physicians">Physician data</Link>
                <Link className="dt-btn ghost" href="/nurses">Nurse and NP data</Link>
              </div>
            </div>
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
              <Link className="cta-ghost" href="/docs/api">Building an integration? Explore the API →</Link>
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
    </>
  );
}
