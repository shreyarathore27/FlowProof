import { ArrowDown, ArrowRight, BadgeCheck, ChartNoAxesCombined, Fingerprint, ShieldCheck } from 'lucide-react';
import { Logo } from '../components/ui';

const steps = [
  { number: '01', icon: Fingerprint, title: 'Your data, your choice', text: 'Connect only the accounts you choose. Your financial data is used only with your explicit consent.' },
  { number: '02', icon: ChartNoAxesCombined, title: 'See the story in your numbers', text: 'Turn everyday business activity into clear, explainable financial insights and eligibility signals.' },
  { number: '03', icon: BadgeCheck, title: 'Find a way forward', text: 'Explore relevant services, understand what you may qualify for, and follow each step transparently.' },
];

export function LandingPage({ demoAvailable, onGetStarted, onExploreDemo, onPlayDemo }: { demoAvailable: boolean; onGetStarted: () => void; onExploreDemo: () => void; onPlayDemo: () => void }) {
  return (
    <main className="landing">
      <header className="landing-nav">
        <a className="landing-brand" href="#home" aria-label="FlowProof home"><Logo /><span>FlowProof</span></a>
        <nav aria-label="Main navigation"><a href="#how-it-works">How it works</a><a href="#built-on-trust">Built on trust</a><button className="landing-signin" onClick={onGetStarted}>Sign in <ArrowRight size={16} /></button></nav>
      </header>

      <section className="landing-hero" id="home">
        <div className="landing-copy">
          <span className="landing-eyebrow"><i /> FINANCIAL CLARITY FOR EVERYDAY BUSINESS</span>
          <h1>Your hard work<br />should <em>count.</em></h1>
          <p>FlowProof helps small businesses turn the financial activity they already have into a clearer path to the services they need.</p>
          <div className="landing-actions">{demoAvailable ? <><button className="landing-cta" onClick={onExploreDemo}>Try the interactive demo <ArrowRight size={18} /></button><button className="landing-demo-link" onClick={onPlayDemo}>Watch the full journey <ArrowDown size={15} /></button></> : <button className="landing-cta" onClick={onGetStarted}>Sign in to FlowProof <ArrowRight size={18} /></button>}</div>
          <div className="landing-trustline"><ShieldCheck size={17} /><span>You stay in control of what you share</span><b>·</b><span>Consent-led by design</span></div>
        </div>

        <div className="landing-art" aria-label="A gold FlowProof coin travels up and down a set of lavender stairs">
          <div className="stair-scene" aria-hidden="true">
            <svg className="stairs-art" viewBox="0 0 650 520" preserveAspectRatio="none" role="presentation">
              <defs>
                <linearGradient id="stairTop" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff"/><stop offset=".62" stopColor="#f7f6fc"/><stop offset="1" stopColor="#e7e3f1"/></linearGradient>
                <linearGradient id="stairFace" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#dcd8e9"/><stop offset=".55" stopColor="#f1eff8"/><stop offset="1" stopColor="#d4cfe2"/></linearGradient>
                <linearGradient id="stairSide" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#d8d4e6"/><stop offset="1" stopColor="#c7c2d9"/></linearGradient>
              </defs>
              <g className="stair-shape stair-one"><path d="M20 385 180 302 342 384 180 468Z" fill="url(#stairTop)"/><path d="M20 385 180 468 180 520 20 438Z" fill="url(#stairSide)"/><path d="m180 468 162-84v52l-162 84Z" fill="url(#stairFace)"/></g>
              <g className="stair-shape stair-two"><path d="m180 302 160-84 160 82-160 85Z" fill="url(#stairTop)"/><path d="m180 302 160 83v53l-160-82Z" fill="url(#stairSide)"/><path d="m340 385 160-85v53l-160 85Z" fill="url(#stairFace)"/></g>
              <g className="stair-shape stair-three"><path d="m340 218 160-84 150 78-150 88Z" fill="url(#stairTop)"/><path d="m340 218 160 82v55l-160-85Z" fill="url(#stairSide)"/><path d="m500 300 150-88v54l-150 89Z" fill="url(#stairFace)"/></g>
            </svg>
            <div className="coin-route"><div className="gold-coin"><span>₹</span></div></div>
          </div>
          <div className="art-note art-note-top"><span className="art-dot" /> PROGRESS, BUILT STEP BY STEP</div>
          <div className="art-note art-note-bottom"><span className="art-check"><BadgeCheck size={15} /></span> EVERY TRANSACTION COUNTS</div>
        </div>
        <div className="landing-scroll"><span>THE FLOWPROOF JOURNEY</span><i /></div>
      </section>

      <section className="landing-how" id="how-it-works">
        <div className="landing-section-heading"><span className="landing-eyebrow">A clearer way forward</span><h2>From everyday activity<br />to confident decisions.</h2><p>No financial jargon or mystery decisions. Just a journey you can follow, with your consent at every step.</p></div>
        <div className="landing-steps">{steps.map(({ number, icon: Icon, title, text }) => <article className="landing-step" key={number}><div className="step-top"><span>{number}</span><Icon size={20} /></div><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>

      <section className="landing-bottom" id="built-on-trust"><div><span className="landing-eyebrow">A more transparent financial journey</span><h2>Your business has a story.<br />Make it count.</h2></div><button className="landing-cta" onClick={onGetStarted}>Get started <ArrowRight size={18} /></button></section>
      <footer className="landing-footer"><a className="landing-brand" href="#home"><Logo /><span>FlowProof</span></a><span>Financial clarity, on your terms.</span><span>Demo environment · Synthetic data only</span></footer>
    </main>
  );
}
