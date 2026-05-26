// Page sections — tuned to the live spaceberry.studio voice & specifics.

const Nav = () => (
  <nav className="nav" data-screen-label="Nav">
    <div className="nav-brand">
      <Logo variant="color" />
    </div>
    <div className="nav-links">
      <a>Case Studies</a><a>Services</a><a>AI Services</a><a>Industries</a><a>Pricing</a><a>Our Space</a>
    </div>
    <Btn variant="primary" arrow>Contact us</Btn>
  </nav>
);

const Hero = () => (
  <section className="hero" data-screen-label="Hero">
    <div>
      <h1>
        UI/UX Design<br />
        <span className="alt">For Product Teams</span>
      </h1>
      <p className="lead">
        Fast onboarding. Immediate design impact. <span className="muted">Subscription-based design for SaaS, B2B platforms, and mobile apps — AI-driven, product-minded, award-winning.</span>
      </p>
      <div className="hero-actions">
        <Btn variant="primary" size="lg" arrow>Book a 3-day free trial</Btn>
        <Btn variant="secondary" size="lg">See case studies</Btn>
      </div>
      <div className="hero-stats">
        <div className="stat"><span className="num">9</span><span className="lab">Years on market</span></div>
        <div className="stat"><span className="num">Red Dot</span><span className="lab">Award winner</span></div>
        <div className="stat"><span className="num">50+</span><span className="lab">Projects shipped</span></div>
        <div className="stat"><span className="num">18</span><span className="lab">Behance awards</span></div>
      </div>
    </div>
    <div className="hero-art">
      <ScriptTag style={{ top: 16, right: 4 }}>Subscription · from $1,400/mo</ScriptTag>
      <div className="ring">
        <Form name="form-06-orbit-spark" className="center" style={{ width: "62%" }} />
        <Form name="form-05-asterisk" className="float float-1" />
        <Form name="form-01-spark-disc" className="float float-2" />
        <Form name="form-12-quatrefoil" className="float float-3" />
      </div>
    </div>
  </section>
);

const Trust = () => (
  <section className="trust" data-screen-label="Trust">
    <span className="label">Trusted by tech teams since 2016</span>
    <div className="logos">
      <span>Monobank</span>
      <span>ELLE</span>
      <span>Arab Bank</span>
      <span>OptimallyMe</span>
      <span>Cadmos Pay</span>
      <span>MetaMotors</span>
      <span>Farm.One</span>
    </div>
  </section>
);

const Plans = () => (
  <section className="section" data-screen-label="Pricing">
    <Eyebrow>Plans · subscription</Eyebrow>
    <h2>Subscription Service For <span className="accent">Design That Works.</span></h2>
    <div className="plans">
      <div className="plan">
        <span className="plan-tag">Light</span>
        <h3>Project support</h3>
        <div className="price">$1,400<small>/ month</small></div>
        <p className="plan-meta">For teams that need a senior designer on tap — small fixes, audits, polish.</p>
        <ul className="plan-list">
          <li>1 active task at a time</li>
          <li>Async Slack + Loom delivery</li>
          <li>Pause or cancel any time</li>
        </ul>
        <Btn variant="secondary">Start light</Btn>
        <Form name="form-02-pinwheel" className="plan-deco" />
      </div>

      <div className="plan featured">
        <span className="plan-tag">Most popular</span>
        <h3>Product team</h3>
        <div className="price">$4,800<small>/ month</small></div>
        <p className="plan-meta">A senior designer + PM in your stand-ups. End-to-end product work.</p>
        <ul className="plan-list">
          <li>Designer + PM dedicated to you</li>
          <li>Embedded in your Slack &amp; tracker</li>
          <li>UX research, audits, design system</li>
          <li>Pause, scale up, scale down</li>
        </ul>
        <Btn variant="primary" arrow>Start subscribing</Btn>
        <Form name="form-10-orbit" className="plan-deco" style={{ filter: "brightness(0) invert(1)", opacity: 0.18 }} />
      </div>

      <div className="plan">
        <span className="plan-tag">From scratch</span>
        <h3>New product</h3>
        <div className="price">$7,800<small>/ month</small></div>
        <p className="plan-meta">For founders going zero-to-one — research, brand, product, and Webflow.</p>
        <ul className="plan-list">
          <li>UX research + IA</li>
          <li>Brand &amp; design system</li>
          <li>Webflow build option</li>
          <li>2 active tracks in parallel</li>
        </ul>
        <Btn variant="secondary">Start fresh</Btn>
        <Form name="form-15-globe" className="plan-deco" />
      </div>
    </div>
    <p className="plans-foot">Every plan starts with a <strong>3-day free trial</strong> — 9 hours of real work, no commitment.</p>
  </section>
);

const Process = () => (
  <section className="process" data-screen-label="AI">
    <Eyebrow>AI-driven, human-led</Eyebrow>
    <h2>What AI-Driven <span className="accent">Means for Us.</span></h2>
    <p className="process-intro">We use AI to be faster, smarter, and more creative — giving you exactly what you need.</p>
    <div className="process-grid">
      <div className="step">
        <span className="step-num">01</span>
        <h4>Faster Design</h4>
        <p>AI for design systems, logos, and creative concepts — quality work at lightning speed.</p>
      </div>
      <div className="step">
        <span className="step-num">02</span>
        <h4>Smarter Analysis</h4>
        <p>We use AI during UX research for deeper insights and data-driven solutions.</p>
      </div>
      <div className="step">
        <span className="step-num">03</span>
        <h4>More Variations</h4>
        <p>We generate more design options faster than humans could — giving you real choice.</p>
      </div>
      <div className="step">
        <span className="step-num">04</span>
        <h4>Better Collaboration</h4>
        <p>AI handles concepts, icons, visuals — so we focus on strategy, product understanding, and meaningful insights.</p>
      </div>
    </div>
    <Form name="form-08-knot" className="deco-form" style={{ filter: "brightness(0) invert(1)", opacity: 0.06 }} />
  </section>
);

const Work = () => (
  <section className="section" data-screen-label="Work">
    <Eyebrow>Selected work</Eyebrow>
    <h2>These works deserve <span className="accent">the highest awards.</span> <em>Just have a look.</em></h2>
    <div className="work">
      <div className="case c1">
        <span className="pill">Fashion media · 2025</span>
        <h3>ELLE — top fashion media brand.</h3>
        <p>We took full responsibility for launching ELLE O'zbekiston's digital platform on a tight 2.5-month deadline. UI/UX, brand, motion, and dev oversight.</p>
        <Form name="form-06-orbit-spark" className="case-form" />
        <div className="tag-row"><span>Read case study</span><span>→</span></div>
      </div>
      <div className="case c2">
        <span className="pill">Fintech · Red Dot 2023</span>
        <h3>Option Tracker — trading tracker.</h3>
        <p>We designed a web app for Option Tracker. It went on to win a Red Dot Award for Best User Interface. Well deserved.</p>
        <Form name="form-10-orbit" className="case-form" style={{ filter: "brightness(0) invert(1)", opacity: 0.85 }} />
        <div className="tag-row"><span>Read case study</span><span>→</span></div>
      </div>
      <div className="case c3">
        <span className="pill">Healthtech · Long-running</span>
        <h3>OptimallyMe — AI-powered health.</h3>
        <p>Full-time engagement: website, admin panel, mobile app from the ground up — and we're still going strong with the client.</p>
        <Form name="form-15-globe" className="case-form" />
        <div className="tag-row"><span>Read case study</span><span>→</span></div>
      </div>
      <div className="case c4">
        <span className="pill">Web 3.0 · DeFi</span>
        <h3>Cadmos Pay — DeFi mobile app.</h3>
        <p>We redesigned the mobile app — seamless blockchain transfers and investments in a clean, modern interface.</p>
        <Form name="form-04-burst" className="case-form" style={{ filter: "brightness(0) invert(1)", opacity: 0.9 }} />
        <div className="tag-row"><span>Read case study</span><span>→</span></div>
      </div>
    </div>
  </section>
);

const Testimonial = () => (
  <section className="testimonial" data-screen-label="Identity">
    <div>
      <ScriptTag style={{ position: "static", display: "inline-block", color: "#fff", marginBottom: 12 }} withArrow={false}>
        Really, Spaceberry? Space and berry?
      </ScriptTag>
      <blockquote>
        <span className="quote-mark">"</span>We don't do "just pretty screens" — we dive deep, ask tricky questions, and build interfaces that actually work. With a background in dev, product and branding, we speak fluent tech and get the big picture fast.<span className="quote-mark">"</span>
      </blockquote>
      <div className="who">
        <span className="avatar">SB</span>
        <span>In the game since 2016 · still curious like it's day one</span>
      </div>
    </div>
    <div className="deco">
      <Form name="form-11-asterisk-fill" style={{ filter: "brightness(0) invert(1)", opacity: 0.95 }} />
    </div>
  </section>
);

const FAQ = () => (
  <section className="section" data-screen-label="FAQ">
    <Eyebrow>FAQ · don't be like Dwight Schrute</Eyebrow>
    <h2>Tricky questions, <span className="accent">straight answers.</span></h2>
    <div className="faq-list">
      <details className="faq-item" open>
        <summary>What types of projects do you typically take on?
          <span className="indicator">+</span>
        </summary>
        <p>We're interested in long-term projects that have established themselves in the market or have passed the pre-seed phase. We don't take on one-off tasks like a single logo or a single landing page.</p>
      </details>
      <details className="faq-item">
        <summary>What's the cost of UI/UX design services?
          <span className="indicator">+</span>
        </summary>
        <p>Flexible subscription plans starting at $1,400/month. Each plan is tailored — basic project support, designing products from scratch, or collaborating with product teams. Pause, cancel, scale up or down. Think of it as your on-demand design team, minus the HR headaches.</p>
      </details>
      <details className="faq-item">
        <summary>Can we collaborate efficiently across time zones?
          <span className="indicator">+</span>
        </summary>
        <p>We've worked with clients in the US, UK, Nordics, Australia and Asia. Most of our designers are in GMT+2; we arrange catch-ups whenever we're both available.</p>
      </details>
      <details className="faq-item">
        <summary>Do you offer development services or only design?
          <span className="indicator">+</span>
        </summary>
        <p>Design is what we do best. We do no-code development on Webflow ourselves, and for complex backends we have a reliable partner.</p>
      </details>
      <details className="faq-item">
        <summary>Can we integrate designers into our processes?
          <span className="indicator">+</span>
        </summary>
        <p>Absolutely. Our designers blend in like they're in-house — they hop into your Slack, your task tracker, and your calls.</p>
      </details>
    </div>
  </section>
);

const BigCta = () => (
  <section className="bigcta" data-screen-label="CTA">
    <div>
      <h2>Get started with<br/>a free 3-day trial.</h2>
      <p>Picking the right partner is tough, so we offer a trial to test the waters. By day 3 you'll have a ready-to-go task, real results, and a feel for our vibe.</p>
      <ul className="trial-list">
        <li>Demo redesign, rebranding, audit, or feature/flow design</li>
        <li>Access to a competent team that works on your request</li>
        <li>9 hours of free, customisable work</li>
        <li>A fresh take on your product and potential enhancements</li>
      </ul>
      <Btn variant="light-on-dark" size="lg" arrow>Book a call</Btn>
    </div>
    <div className="panel">
      <div>
        <label>Your email</label>
        <input type="email" placeholder="you@company.com" />
      </div>
      <div>
        <label>Project in one sentence</label>
        <input type="text" placeholder="Rebuilding our onboarding…" />
      </div>
      <Btn variant="primary" arrow>Send brief</Btn>
      <span className="panel-foot">Or write us at hello@spaceberry.studio</span>
    </div>
    <Form name="form-05-asterisk" className="deco-1" style={{ filter: "brightness(0) invert(1)", opacity: 0.4 }} />
    <Form name="form-01-spark-disc" className="deco-2" style={{ filter: "brightness(0) invert(1)", opacity: 0.3 }} />
  </section>
);

const Footer = () => (
  <footer className="footer" data-screen-label="Footer">
    <div>
      <p className="big">Designing with<br/>passion since 2016.</p>
      <p className="small">Diia.City Resident · Red Dot Winner 2023 · 38 reviews on Clutch · 18 awards on Behance</p>
    </div>
    <div>
      <h4>Services</h4>
      <ul><li>UI/UX Design</li><li>Branding &amp; Graphic</li><li>Motion &amp; 2D/3D</li><li>AI Services</li><li>Webflow Development</li></ul>
    </div>
    <div>
      <h4>Industries</h4>
      <ul><li>Healthcare</li><li>Fintech</li><li>Web 3.0</li><li>Edtech</li><li>Food &amp; Beverages</li><li>Entertainment</li></ul>
    </div>
    <div>
      <h4>Locations</h4>
      <ul><li>London, UK</li><li>New York, US</li><li>Amsterdam, NL</li><li>Kyiv, UA</li></ul>
    </div>
    <div className="footer-bottom">
      <span>hello@spaceberry.studio  ·  join@spaceberry.studio</span>
      <span>© Spaceberry Studio · Behance · Dribbble · Instagram · Clutch · LinkedIn</span>
    </div>
    <Form name="form-14-clover" className="footer-deco" style={{ filter: "brightness(0) invert(1)", opacity: 0.08 }} />
  </footer>
);

Object.assign(window, { Nav, Hero, Trust, Plans, Process, Work, Testimonial, FAQ, BigCta, Footer });
