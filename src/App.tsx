import { useEffect, useState } from 'react';
import { ErrorBar, Narrator, Sidebar, Toasts, TopBar } from './components/Chrome';
import * as A from './state/actions';
import { currentPage, setState, useApp } from './state/store';
import { AuthPage, type AuthSession } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { LandingPage } from './pages/LandingPage';
import { ConsentPage } from './pages/merchant/ConsentPage';
import { SignalsPage } from './pages/merchant/SignalsPage';
import { OptionsPage } from './pages/merchant/OptionsPage';
import { OfferPage } from './pages/merchant/OfferPage';
import { AccountPage } from './pages/merchant/AccountPage';
import { ApplicantsPage } from './pages/lender/ApplicantsPage';
import { LedgerPage } from './pages/LedgerPage';
import { playDemo } from './state/demo';
import { api } from './api/client';
import type { MerchantPage } from './state/store';

const raviDemo: AuthSession = {
  fullName: 'Ravi Kumar', email: 'ravi@flowproof.demo', mobile: '9876543210', city: 'Jaipur',
  occupation: 'Small business owner', financialGoal: 'Working capital', finBridgeId: 'FB-USER-8A72K91',
  demoProfile: 'ravi', demoBankPreview: { institution: 'SBI', accountType: 'Savings', maskedNumber: 'XXXX XXXX 1234' },
  connectedAccounts: [{ institution: 'SBI', accountType: 'Savings', maskedNumber: 'XXXX XXXX 1234' }],
};

export default function App() {
  const s = useApp();
  const [session, setSession] = useState<AuthSession | null>(() => {
    try { return JSON.parse(localStorage.getItem('finbridge_session_v1') ?? 'null') as AuthSession | null; }
    catch { return null; }
  });
  const [connecting, setConnecting] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    let active = true;
    // Show sign-in immediately while demo data loads in the background.
    A.boot().catch((error: unknown) => {
      if (!active) return;
      setAuthError(error instanceof Error ? error.message : 'Unable to connect to the demo services.');
    });
    if (session) {
      A.login(session.demoProfile).then(() => {
        if (active) setState((s) => ({ pages: { ...s.pages, merchant: 'dashboard' } }));
      }).catch((error: unknown) => {
        if (active) setAuthError(error instanceof Error ? error.message : 'Unable to restore your session.');
      });
    }
    return () => { active = false; };
  }, []);

  const authenticate = async (next: AuthSession) => {
    setAuthError('');
    try {
      await A.login(next.demoProfile);
      try { localStorage.setItem('finbridge_session_v1', JSON.stringify(next)); } catch { /* Session still works for this tab. */ }
      setSession(next);
      setConnecting(false);
      setState((s) => ({ view: 'merchant', pages: { ...s.pages, merchant: 'dashboard' } }));
    } catch {
      setAuthError('Sign-in failed. Check your ID and password, then try again.');
    }
  };

  const signOut = () => {
    try { localStorage.removeItem('finbridge_session_v1'); } catch { /* Sign out in memory even when storage is blocked. */ }
    setSession(null);
    setConnecting(false);
    A.logout();
  };

  const startInteractiveDemo = async () => {
    if (session?.demoProfile !== 'ravi') await authenticate(raviDemo);
  };

  const startDemo = async () => {
    await startInteractiveDemo();
    await playDemo();
  };

  const renderMerchantPage = (page: MerchantPage) => {
    switch (page) {
      case 'dashboard': return <DashboardPage session={session!} onAddAccount={() => setConnecting(true)} onSignOut={signOut} onPlayDemo={startDemo} />;
      case 'consent': return <ConsentPage />;
      case 'signals': return <SignalsPage />;
      case 'options': case 'recommendations': return <OptionsPage />;
      case 'offer': return <OfferPage />;
      case 'account': case 'consents': case 'history': return <AccountPage />;
      case 'ledger': case 'verification': return <LedgerPage />;
      default: return <ConsentPage />;
    }
  };

  if (!session && !showAuth) return <LandingPage demoAvailable={api.mode === 'mock'} onGetStarted={() => setShowAuth(true)} onExploreDemo={startInteractiveDemo} onPlayDemo={startDemo} />;
  if (!session) return <AuthPage onAuthenticated={authenticate} initialError={authError} />;
  if (connecting) return <AuthPage mode="connect" existingSession={session} onAuthenticated={authenticate} onBack={() => setConnecting(false)} />;

  return (
    <div>
      <TopBar />
      <Narrator />
      <ErrorBar />
      <Toasts />
      <div className="shell">
        <Sidebar onSignOut={signOut} accountName={session.fullName} />
        <main className="main">
          <div className="page" aria-live="polite">
            {s.view === 'merchant'
              ? renderMerchantPage(currentPage(s) as MerchantPage)
              : currentPage(s) === 'ledger' ? <LedgerPage /> : <ApplicantsPage />}
          </div>
        </main>
      </div>
    </div>
  );
}
