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
  title: "Sign in — NPImark Provider Data",
  description:
    "Healthcare contact data for recruiting and sales. Find providers by specialty, location, or organization, then compare plans for work email access and exports.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/sign-in" },
  openGraph: socialCard(
    "/sign-in",
    "Sign in — NPImark Provider Data",
    "Full search results, reveals, exports and your API keys.",
  ),
};

export default function SignInPage() {
  return (
    <>
      <main className="nd-signin nd-home">
        <div className="hero2 si-top">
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

          <section className="si-wrap">
            <div className="wrap">
              <div className="si-split">
                <aside className="si-art" aria-hidden="true">
                  <img src="/assets/hero.webp" alt="" />
                  <span className="si-grid" />
                  <div className="si-art-copy">
                    <span className="si-badge"><i className="ph-fill ph-lock-key" />Your workspace</span>
                    <ul className="si-unlocks">
                      <li><i className="ph-duotone ph-magnifying-glass" /><span><b>Full search results</b>every matching record, not a preview</span></li>
                      <li><i className="ph-duotone ph-eye" /><span><b>Reveals</b>work email, one provider at a time</span></li>
                      <li><i className="ph-duotone ph-file-arrow-down" /><span><b>Exports</b>lists in the columns your CRM expects</span></li>
                      <li><i className="ph-duotone ph-key" /><span><b>Your API keys</b>scoped to your organization</span></li>
                    </ul>
                  </div>
                  <div className="si-chip"><span className="si-dot" />Session secured</div>
                </aside>

                <div className="si-form-col">
                  <form className="si-card" id="siForm" action="#" method="post" noValidate>
                    <div className="si-kicker">Sign in</div>
                    <h1>Welcome back.</h1>
                    <p className="si-sub">Full search results, reveals, exports and your API keys.</p>
                    <div className="si-field">
                      <label htmlFor="siEmail">Work email</label>
                      <div className="si-input"><i className="ph ph-envelope-simple" /><input id="siEmail" name="email" type="email" autoComplete="email" required placeholder="you@yourcompany.com" /></div>
                      <p className="si-err" id="siEmailErr" hidden>Enter the work email you signed up with.</p>
                    </div>
                    <div className="si-field">
                      <label htmlFor="siPass">Password</label>
                      <div className="si-input"><i className="ph ph-lock-simple" /><input id="siPass" name="password" type="password" autoComplete="current-password" required placeholder="Your password" /><button type="button" className="si-eye" id="siEye" aria-label="Show password" aria-pressed="false"><i className="ph ph-eye" /></button></div>
                      <p className="si-err" id="siPassErr" hidden>Enter your password.</p>
                    </div>
                    <button type="submit" className="si-submit" id="siSubmit"><span>Sign in</span><i className="ph-bold ph-arrow-right" /></button>
                    <p className="si-links"><Link href="/forgot">Forgot your password?</Link> · New here? <Link href="/sign-up">Create an account</Link></p>
                  </form>
                  <p className="si-note"><i className="ph-duotone ph-devices" /><span>Sessions are tied to this device. You can sign out everywhere from settings.</span></p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <DarkFooter />

      <NewDesignScripts />
      <Script src="https://unpkg.com/@phosphor-icons/web@2.1.1" strategy="beforeInteractive" />
      <script dangerouslySetInnerHTML={{ __html: `
(function(){
  var f=document.getElementById('siForm'),email=document.getElementById('siEmail'),pass=document.getElementById('siPass');
  var eye=document.getElementById('siEye'),btn=document.getElementById('siSubmit');
  if(!f||!email||!pass||!eye||!btn)return;
  eye.addEventListener('click',function(){
    var show=pass.type==='password';
    pass.type=show?'text':'password';
    eye.setAttribute('aria-pressed',String(show));
    eye.setAttribute('aria-label',show?'Hide password':'Show password');
    eye.querySelector('i').className=show?'ph ph-eye-slash':'ph ph-eye';
  });
  function check(input,errId,ok){
    var bad=!ok(input.value.trim());
    input.closest('.si-field').classList.toggle('bad',bad);
    document.getElementById(errId).hidden=!bad;
    input.setAttribute('aria-invalid',String(bad));
    return !bad;
  }
  var okEmail=function(v){return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(v)},okPass=function(v){return v.length>0};
  email.addEventListener('blur',function(){if(email.value)check(email,'siEmailErr',okEmail)});
  [email,pass].forEach(function(i){i.addEventListener('input',function(){if(i.closest('.si-field').classList.contains('bad'))check(i,i===email?'siEmailErr':'siPassErr',i===email?okEmail:okPass)})});
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var a=check(email,'siEmailErr',okEmail),b=check(pass,'siPassErr',okPass);
    if(!a)return email.focus();if(!b)return pass.focus();
    btn.classList.add('busy');btn.querySelector('span').textContent='Signing in…';btn.querySelector('i').className='ph-bold ph-circle-notch';
    setTimeout(function(){
      btn.classList.remove('busy');btn.querySelector('span').textContent='Sign in';btn.querySelector('i').className='ph-bold ph-arrow-right';
      var t=f.querySelector('.si-toast');if(!t){t=document.createElement('p');t.className='si-toast';t.setAttribute('role','status');f.appendChild(t);}
      t.textContent='This is a design preview — sign-in will connect to your account system.';
    },900);
  });
})();
      `}} />
    </>
  );
}
