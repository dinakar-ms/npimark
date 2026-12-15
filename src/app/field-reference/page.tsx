import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { DarkFooter } from "@/components/DarkFooter";
import { NewDesignHeader } from "@/components/NewDesignHeader";
import { NewDesignCta } from "@/components/NewDesignCta";
import { NewDesignScripts } from "@/components/NewDesignScripts";
import { socialCard } from "@/lib/site";

export const metadata: Metadata = {
  title: "Field reference — NPImark Provider Data",
  description:
    "Every field on a provider record: what it means, what it costs, and the names it travels under in the API, in an export, and in an append.",
  alternates: { canonical: "/field-reference" },
  openGraph: socialCard(
    "/field-reference",
    "Field reference — NPImark Provider Data",
    "Every field on a provider record, one entry per field.",
  ),
};

export default function FieldReferencePage() {
  return (
    <>
      <div className="hero2 fr-top nd-home">
        <NewDesignHeader />
        <section className="fr-hero">
          <div className="wrap">
            <div className="fr-banner">
              <span className="fr-grid-bg" aria-hidden="true" />
              <div className="fr-copy">
                <div className="fr-kicker">
                  Every field · what it means · what it costs
                </div>
                <h1>
                  The field reference,{" "}
                  <span className="sp-hl">one entry per field.</span>
                </h1>
                <p className="fr-sub">
                  Each field on a record, what it is for, how complete it is,
                  what it costs, and the names it travels under&nbsp;&mdash; in
                  the API, in an export, and in an append. Where a field exists
                  on one surface and not another, the entry says so, because
                  that is the thing people write in to ask.
                </p>
                <div className="fr-btns">
                  <Link className="fr-btn solid" href="/pricing">
                    See plans
                  </Link>
                  <Link className="fr-btn ghost" href="/fields">
                    What is in the data
                  </Link>
                </div>
              </div>
              <div className="fr-art" aria-hidden="true">
                <div className="fr-spec">
                  <div className="fr-spec-h">
                    <b>NPI</b>
                    <span className="fr-band free">Free and public</span>
                  </div>
                  <div className="fr-spec-r">
                    <em>example</em>
                    <code>0000000000</code>
                  </div>
                  <div className="fr-map">
                    <div>
                      <em>API</em>
                      <code>npi</code>
                    </div>
                    <div>
                      <em>Export</em>
                      <code>NPI</code>
                    </div>
                    <div>
                      <em>Append</em>
                      <code>npi</code>
                    </div>
                  </div>
                </div>
                <span className="fr-tag t1">api_field</span>
                <span className="fr-tag t2">Export column</span>
                <span className="fr-tag t3">append_field</span>
              </div>
            </div>
            <div className="fr-stats">
              <div className="fr-stat">
                <b>71</b>
                <span>fields documented here</span>
              </div>
              <div className="fr-stat">
                <b>48</b>
                <span>returned by the API</span>
              </div>
              <div className="fr-stat">
                <b>36</b>
                <span>available as export columns</span>
              </div>
              <div className="fr-stat">
                <b>44</b>
                <span>you can append to your own file</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="fr-sec nd-home">
        <div className="wrap">
          <div className="fr-kicker">How to read an entry</div>
          <h2 className="fr-h2">
            Five things a reference page usually leaves out.
          </h2>
          <div className="fr-how">
            <article className="fr-c">
              <span className="fr-c-ic">
                <i className="ph-duotone ph-flask" />
              </span>
              <h3>The examples are invented, and say so</h3>
              <p>
                Every example value on this page is fictional&nbsp;&mdash; the
                shape of the value, in obviously made-up data. We do not put a
                real provider&rsquo;s details on a public page to illustrate a
                field, and we never dress an invented value up as a real one.
              </p>
            </article>
            <article className="fr-c">
              <span className="fr-c-ic">
                <i className="ph-duotone ph-chart-bar" />
              </span>
              <h3>
                Coverage is live, dated, or it says &ldquo;not published&rdquo;
              </h3>
              <p>
                Work email, trusted-tier email, practice phone and practice
                location are counted by the platform and quoted here from that
                count. Those counts were last recomputed on 2026-12-01. The two
                Medicare utilization fields are counted over ten million
                procedure lines, which is too slow to do while you wait, so they
                are read from the platform&rsquo;s own measurement and carry the
                date it was taken on instead of pretending to be live. Every
                other field says <b>not published</b> rather than carrying a
                fill rate nobody measured.
              </p>
            </article>
            <article className="fr-c">
              <span className="fr-c-ic">
                <i className="ph-duotone ph-tag" />
              </span>
              <h3>Three names, because there are three surfaces</h3>
              <p>
                A field can be on the API, in an export column, in the append
                catalog, or in some but not all three. Each entry gives all
                three names and prints <b>Not exportable</b> or{" "}
                <b>Not appendable</b> where one is missing, so a developer and a
                buyer can use the same page.
              </p>
            </article>
            <article className="fr-c">
              <span className="fr-c-ic">
                <i className="ph-duotone ph-coins" />
              </span>
              <h3>Cost in the plan&rsquo;s own terms</h3>
              <p>
                Free and public, included with an account, a metered reveal, or
                contract only. The{" "}
                <Link href="/pricing">plans page</Link> is where
                the numbers behind those words live; this page never restates an
                allowance, because a figure repeated where nobody is looking is a
                figure that goes stale.
              </p>
              <p>
                The band describes the field, not the door. Taking a record out
                of the platform costs one row against your plan&rsquo;s row
                allowance whatever its fields cost, in an export and in an API
                response alike, and a metered reveal costs its reveal on top of
                that wherever you ask for it.
              </p>
            </article>
          </div>
        </div>
      </section>

      <div className="fr-tools nd-home">
        <div className="wrap">
          <div className="fr-tools-in">
            <label className="fr-search">
              <i className="ph ph-magnifying-glass" />
              <input
                type="search"
                id="frQ"
                placeholder="Find a field, or an API / export name…"
                aria-label="Search fields"
              />
              <span id="frHits" className="fr-hits" aria-live="polite" />
            </label>
            <div className="fr-filter" role="group" aria-label="Filter by cost">
              <button type="button" className="on" data-band="">
                All
              </button>
              <button type="button" data-band="free">
                Free
              </button>
              <button type="button" data-band="account">
                Account
              </button>
              <button type="button" data-band="reveal">
                Reveal
              </button>
              <button type="button" data-band="contract">
                Contract
              </button>
            </div>
          </div>
          <div className="fr-groups" id="frGroups" aria-label="Field groups" />
        </div>
      </div>

      <div id="frList" className="nd-home" />
      <p className="fr-empty wrap nd-home" id="frEmpty" hidden>
        No field matches. Try a shorter word, or the API name.
      </p>

      <NewDesignCta />
      <DarkFooter />
      <NewDesignScripts />
      <Script
        src="https://unpkg.com/@phosphor-icons/web@2.1.1"
        strategy="beforeInteractive"
      />
    </>
  );
}
