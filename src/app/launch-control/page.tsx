import type { Metadata } from 'next';
import Script from 'next/script';
import { notFound, redirect } from 'next/navigation';
import { DarkFooter } from '@/components/DarkFooter';
import { NewDesignHeader } from '@/components/NewDesignHeader';
import { NewDesignCta } from '@/components/NewDesignCta';
import { NewDesignScripts } from '@/components/NewDesignScripts';
import { getMe } from '@/lib/session';
import { launchEnabled, launchReady, launchOperator, readLaunch } from '@/lib/launchGate';
import LaunchConsole from './LaunchConsole';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Launch NPIMARK', robots: { index: false, follow: false } };
export default async function LaunchControl() {
  const me = await getMe();
  if (!me) redirect('/sign-in');
  if (!me.permissions.includes('settings.manage') || !launchOperator(me.id) ||
    (me.org.mfa_required && !me.mfa_enabled)) notFound();
  return <>
    <main className="nd-home">
      <NewDesignHeader />
      <LaunchConsole enabled={launchEnabled()} ready={launchReady()} receipt={await readLaunch()} />
    </main>
    <NewDesignCta />
    <DarkFooter />
    <NewDesignScripts />
    <Script src="https://unpkg.com/@phosphor-icons/web@2.1.1" strategy="beforeInteractive" />
  </>;
}
