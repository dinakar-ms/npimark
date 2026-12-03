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
  title: "Get Started — NPImark Provider Data",
  description:
    "Healthcare contact data for recruiting and sales. Find providers by specialty, location, or organization, then compare plans for work email access and exports.",
  alternates: { canonical: "/sign-up" },
  openGraph: socialCard(
    "/sign-up",
    "Get Started — NPImark Provider Data",
    "Compare three ways to search healthcare professionals and access work contact details.",
  ),
};

export default function SignUpPage() {
  return (
    <>
      <main className="nd-signup nd-home">
        <div className="hero2 su-top">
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
                <Link className="btn-solid" href="/sign-up">Get Started <i className="ph ph-arrow-right" /></Link>
              </div>
            </div>
          </header>

          <section className="su-hero">
            <div className="wrap">
              <div className="su-banner">
                <img src="/assets/hero.webp" alt="" aria-hidden="true" />
                <span className="su-grid" aria-hidden="true" />
                <div className="su-copy">
                  <div className="su-kicker">Your next healthcare connection starts here</div>
                  <h1>Choose your plan. <span className="sp-hl">Find your people.</span></h1>
                  <p className="su-lead">Compare three ways to search healthcare professionals and access work contact details. Select a package, then create your account.</p>
                  <p className="su-trial"><i className="ph-duotone ph-calendar-check" /><span>Eligible organizations can start a seven-day trial after secure card setup. Review renewal and cancellation terms before confirming in checkout.</span></p>
                </div>
                <ol className="su-steps" aria-label="Steps">
                  <li className="on" id="suStep1"><span>1</span>Choose your package</li>
                  <li id="suStep2"><span>2</span>Create your account</li>
                  <li><span>3</span>Review plan in checkout</li>
                </ol>
              </div>
            </div>
          </section>
        </div>

        <section className="su-main">
          <div className="wrap su-grid2">
            <div className="su-plans-col">
              <h2 className="su-h2"><em>1.</em> Choose your package</h2>
              <div className="su-plans" role="radiogroup" aria-label="Choose your package">
                <label className="su-plan" data-plan="starter">
                  <input type="radio" name="plan" value="starter" />
                  <span className="su-radio" aria-hidden="true"><i className="ph-bold ph-check" /></span>
                  <span className="su-name">Starter</span>
                  <span className="su-price"><b>$99</b><em>USD / month after the trial</em></span>
                  <ul>
                    <li><i className="ph-bold ph-check" /><span><b>250</b> work email reveals</span></li>
                    <li><i className="ph-bold ph-check" /><span><b>5,000</b> records across exports, API and append</span></li>
                    <li><i className="ph-bold ph-check" /><span><b>10,000</b> API calls</span></li>
                    <li><i className="ph-bold ph-check" /><span><b>3</b> separate user accounts included</span></li>
                    <li><i className="ph-bold ph-check" /><span>Search and build lists</span></li>
                  </ul>
                  <span className="su-pick">Select Starter<i className="ph ph-arrow-right" /></span>
                </label>
                <label className="su-plan pop" data-plan="professional">
                  <input type="radio" name="plan" value="professional" />
                  <span className="su-pop">Most teams pick this</span>
                  <span className="su-radio" aria-hidden="true"><i className="ph-bold ph-check" /></span>
                  <span className="su-name">Professional</span>
                  <span className="su-price"><b>$399</b><em>USD / month after the trial</em></span>
                  <ul>
                    <li><i className="ph-bold ph-check" /><span><b>1,500</b> work email reveals</span></li>
                    <li><i className="ph-bold ph-check" /><span><b>25,000</b> records across exports, API and append</span></li>
                    <li><i className="ph-bold ph-check" /><span><b>50,000</b> API calls</span></li>
                    <li><i className="ph-bold ph-check" /><span><b>5</b> separate user accounts included</span></li>
                    <li><i className="ph-bold ph-check" /><span>Upload your own list for append</span></li>
                  </ul>
                  <span className="su-pick">Select Professional<i className="ph ph-arrow-right" /></span>
                </label>
                <label className="su-plan" data-plan="scale">
                  <input type="radio" name="plan" value="scale" />
                  <span className="su-radio" aria-hidden="true"><i className="ph-bold ph-check" /></span>
                  <span className="su-name">Scale</span>
                  <span className="su-price"><b>$999</b><em>USD / month after the trial</em></span>
                  <ul>
                    <li><i className="ph-bold ph-check" /><span><b>6,000</b> work email reveals</span></li>
                    <li><i className="ph-bold ph-check" /><span><b>100,000</b> records across exports, API and append</span></li>
                    <li><i className="ph-bold ph-check" /><span><b>250,000</b> API calls</span></li>
                    <li><i className="ph-bold ph-check" /><span><b>10</b> separate user accounts included</span></li>
                    <li><i className="ph-bold ph-check" /><span>Upload your own list for append</span></li>
                  </ul>
                  <span className="su-pick">Select Scale<i className="ph ph-arrow-right" /></span>
                </label>
              </div>
              <p className="su-fine">Allowances shown are for a paid month. Trial allowances, eligibility and the exact end date are confirmed in billing. Included users have separate logins; the price is for the package.</p>
              <p className="su-fine">Need bulk data or a custom agreement? <Link href="/contact">Talk to sales</Link>. See <Link href="/pricing">full plan details</Link>.</p>
            </div>

            <aside className="su-form-col">
              <form className="su-card" id="suForm" action="#" method="post" noValidate>
                <h2 className="su-h2"><em>2.</em> Create your account</h2>
                <p className="su-sel" id="suSel"><i className="ph-duotone ph-package" /><span>No package selected yet</span></p>
                <p className="su-sub">Card details, when required, are entered securely in Stripe after account creation.</p>
                <div className="si-field">
                  <label htmlFor="suName">Your name</label>
                  <div className="si-input"><i className="ph ph-user" /><input id="suName" name="name" autoComplete="name" required /></div>
                  <p className="si-err" id="suNameErr" hidden>Enter your name.</p>
                </div>
                <div className="si-field">
                  <label htmlFor="suOrg">Organization</label>
                  <div className="si-input"><i className="ph ph-buildings" /><input id="suOrg" name="organization" autoComplete="organization" required /></div>
                  <p className="si-err" id="suOrgErr" hidden>Enter your organization.</p>
                </div>
                <div className="si-field">
                  <label htmlFor="suEmail">Work email</label>
                  <div className="si-input"><i className="ph ph-envelope-simple" /><input id="suEmail" name="email" type="email" autoComplete="email" required placeholder="you@yourcompany.com" /></div>
                  <p className="si-err" id="suEmailErr" hidden>Enter a valid work email.</p>
                </div>
                <div className="si-field">
                  <label htmlFor="suPass">Password, 12 characters or more</label>
                  <div className="si-input"><i className="ph ph-lock-simple" /><input id="suPass" name="password" type="password" autoComplete="new-password" minLength={12} required /><button type="button" className="si-eye" id="suEye" aria-label="Show password" aria-pressed="false"><i className="ph ph-eye" /></button></div>
                  <div className="su-meter" aria-hidden="true"><i id="suMeter" /></div>
                  <p className="si-err" id="suPassErr" hidden>Use 12 characters or more.</p>
                </div>
                <label className="su-agree"><input type="checkbox" id="suAgree" required /><span>I agree to the <Link href="/terms">Terms of Service</Link> and <Link href="/privacy">Privacy Policy</Link></span></label>
                <p className="si-err" id="suAgreeErr" hidden>Agree to the terms to continue.</p>
                <div className="su-human" id="suHuman" role="status"><i className="ph-duotone ph-shield-check" /><span>Human check</span><em>Verified on submit</em></div>
                <p className="si-err" id="suPlanErr" hidden>Choose a package first.</p>
                <button type="submit" className="si-submit" id="suSubmit"><span>Create account and review plan</span><i className="ph-bold ph-arrow-right" /></button>
              </form>
            </aside>
          </div>
          <div className="wrap">
            <p className="su-foot"><i className="ph-duotone ph-scales" /><span>Contact details are available only for the purposes your plan permits &mdash; the <Link href="/terms">Terms</Link> say it in full. Already have an account? <Link href="/sign-in">Sign in</Link>.</span></p>
          </div>
        </section>
      </main>

      <DarkFooter />

      <NewDesignScripts />
      <Script src="https://unpkg.com/@phosphor-icons/web@2.1.1" strategy="beforeInteractive" />
      <script dangerouslySetInnerHTML={{ __html: `
(function () {
  document.addEventListener('click', function (e) {
    var inp = e.target.closest('.su-plan input[type="radio"]');
    if (!inp) return;
    var plan = inp.closest('.su-plan');
    document.querySelectorAll('.su-plan').forEach(function (p) { p.classList.toggle('on', p === plan); });
    var n = plan.querySelector('.su-name').textContent, pr = plan.querySelector('.su-price b').textContent;
    var sel = document.getElementById('suSel');
    sel.classList.add('on'); sel.querySelector('span').textContent = n + ' \\u00b7 ' + pr + ' USD / month after the trial';
    var s1 = document.getElementById('suStep1'), s2 = document.getElementById('suStep2');
    s1.classList.remove('on'); s1.classList.add('done'); s2.classList.add('on');
    document.getElementById('suPlanErr').hidden = true;
    if (window.innerWidth < 1100) { var f = document.getElementById('suForm'); window.scrollTo({ top: f.getBoundingClientRect().top + window.scrollY - 20, behavior: 'smooth' }); }
  });
  document.addEventListener('click', function (e) {
    var eye = e.target.closest('#suEye');
    if (!eye) return;
    var pass = document.getElementById('suPass');
    var show = pass.type === 'password'; pass.type = show ? 'text' : 'password';
    eye.setAttribute('aria-pressed', String(show)); eye.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
    eye.querySelector('i').className = show ? 'ph ph-eye-slash' : 'ph ph-eye';
  });
  document.addEventListener('input', function (e) {
    if (e.target.id === 'suPass') {
      var meter = document.getElementById('suMeter'), l = e.target.value.length;
      var w = Math.min(100, l / 16 * 100);
      meter.style.width = w + '%'; meter.style.background = l >= 16 ? '#1f9d55' : l >= 12 ? '#3fd178' : l >= 8 ? '#ffc94a' : '#d0453a';
    }
    var field = e.target.closest('.si-field');
    if (field && field.classList.contains('bad')) {
      var id = e.target.id, rules = { suName: function (v) { return v.length > 0; }, suOrg: function (v) { return v.length > 0; }, suEmail: function (v) { return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(v); }, suPass: function (v) { return v.length >= 12; } };
      if (rules[id]) { var ok = rules[id](e.target.value.trim()); field.classList.toggle('bad', !ok); var err = document.getElementById(id + 'Err'); if (err) err.hidden = ok; e.target.setAttribute('aria-invalid', String(!ok)); }
    }
  });
  document.addEventListener('change', function (e) {
    if (e.target.id === 'suAgree' && e.target.checked) document.getElementById('suAgreeErr').hidden = true;
  });
  document.addEventListener('submit', function (e) {
    if (e.target.id !== 'suForm') return;
    e.preventDefault();
    var rules = [['suName', function (v) { return v.length > 0; }], ['suOrg', function (v) { return v.length > 0; }], ['suEmail', function (v) { return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(v); }], ['suPass', function (v) { return v.length >= 12; }]];
    var bad = [];
    rules.forEach(function (r) {
      var el = document.getElementById(r[0]), ok = r[1](el.value.trim());
      el.closest('.si-field').classList.toggle('bad', !ok); document.getElementById(r[0] + 'Err').hidden = ok; el.setAttribute('aria-invalid', String(!ok));
      if (!ok) bad.push(r[0]);
    });
    var chosen = document.querySelector('.su-plan.on'); document.getElementById('suPlanErr').hidden = !!chosen;
    var agree = document.getElementById('suAgree'); document.getElementById('suAgreeErr').hidden = agree.checked;
    if (bad.length) return document.getElementById(bad[0]).focus();
    if (!agree.checked) return agree.focus();
    if (!chosen) return document.querySelector('.su-plan input').focus();
    var btn = document.getElementById('suSubmit');
    btn.classList.add('busy'); btn.querySelector('span').textContent = 'Creating your account\\u2026'; btn.querySelector('i').className = 'ph-bold ph-circle-notch';
    setTimeout(function () {
      var human = document.getElementById('suHuman'); human.classList.add('ok'); human.querySelector('em').textContent = 'Success';
      btn.classList.remove('busy'); btn.querySelector('span').textContent = 'Create account and review plan'; btn.querySelector('i').className = 'ph-bold ph-arrow-right';
      var t = e.target.querySelector('.si-toast'); if (!t) { t = document.createElement('p'); t.className = 'si-toast'; t.setAttribute('role', 'status'); e.target.appendChild(t); }
      t.textContent = 'This is a design preview \\u2014 account creation and Stripe checkout will connect here.';
    }, 900);
  });
})();
      `}} />
    </>
  );
}
