'use client';

import { useMemo, useState } from 'react';

const densityRanges = {
  light: { low: 1200, high: 2000, label: 'Light Brush' },
  medium: { low: 2000, high: 3500, label: 'Medium Brush' },
  heavy: { low: 3500, high: 6000, label: 'Heavy Overgrowth' },
};

const services = [
  {
    title: 'Forestry Mulching',
    blurb: 'Clear thick brush, invasive growth, saplings, and rough acreage without a messy haul-off process.',
    bullets: ['Faster than traditional clearing', 'Organic material stays mulched on site', 'Ideal for overgrown acreage'],
  },
  {
    title: 'Lot Clearing',
    blurb: 'Prepare land for building, resale, development, or visibility without dragging a project out for weeks.',
    bullets: ['Homesites and rural parcels', 'Better access and sight lines', 'Pre-construction cleanup'],
  },
  {
    title: 'Trail and Access Cutting',
    blurb: 'Open trails, shooting lanes, fence lines, and paths that improve access across the property.',
    bullets: ['Hunting property access', 'Trail systems and paths', 'Fence line clearing'],
  },
  {
    title: 'Property Cleanup',
    blurb: 'Turn neglected land into something usable, easier to maintain, and easier to sell.',
    bullets: ['Clean visual transformation', 'Improved usable acreage', 'Great for neglected parcels'],
  },
];

const process = [
  {
    title: 'Lead comes in',
    body: 'The site captures photos, acreage, address, timeline, and scope. The intake agent requests anything missing automatically.',
  },
  {
    title: 'Quote is framed fast',
    body: 'The quote assistant uses acreage, density, access, and margin rules to generate a recommended fixed-price range.',
  },
  {
    title: 'Operator gets matched',
    body: 'The subcontractor match agent picks the best available operator based on geography, equipment fit, and target margin.',
  },
  {
    title: 'Follow-up closes the deal',
    body: 'Automated reminders, SMS nudges, and human review keep leads from stalling after the first inquiry.',
  },
];

const faqs = [
  {
    q: 'How much does forestry mulching cost in Tulsa?',
    a: 'It depends on brush density, tree size, terrain, access, and acreage. We use fixed project pricing so buyers know the range before work starts.',
  },
  {
    q: 'Do you charge hourly?',
    a: 'No. Project-based pricing is cleaner for the customer and better for operations. It prevents hourly uncertainty and positions the service as an outcome, not machine time.',
  },
  {
    q: 'Who is actually doing the work?',
    a: 'This site is designed around a coordinated operator network. The customer gets one clean process, while the backend assigns the right subcontractor for the scope and location.',
  },
  {
    q: 'What information do I need to get a quote?',
    a: 'The fastest path is property address, estimated acreage, a few photos or a map pin, brush density, and desired timeline.',
  },
  {
    q: 'How fast can jobs be scheduled?',
    a: 'That depends on operator availability, weather, and scope, but fast quoting and clear intake are what shorten the delay upfront.',
  },
];

const agents = [
  {
    name: 'Lead Intake Agent',
    output: 'Reads forms, requests missing info, and tags the lead by acreage, urgency, density, and estimated value.',
  },
  {
    name: 'Quote Assistant',
    output: 'Applies pricing logic, drafts quote emails, and flags jobs outside target margin.',
  },
  {
    name: 'Sub Match Agent',
    output: 'Compares operator coverage, machine fit, and availability against the job details.',
  },
  {
    name: 'Follow-Up Agent',
    output: 'Runs SMS and email follow-up sequences until the lead is booked, lost, or marked for human review.',
  },
];

const nav = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'about', label: 'About' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

function Card({ children, className = '' }) {
  return <div className={`rounded-[2rem] border border-white/10 bg-white/5 ${className}`}>{children}</div>;
}

export default function SiteShell() {
  const [activePage, setActivePage] = useState('home');
  const [acreage, setAcreage] = useState('2');
  const [density, setDensity] = useState('medium');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hey, I am the BrushLine quote assistant. Drop your acreage, brush density, and address to get the process started fast.',
    },
  ]);
  const [chatInput, setChatInput] = useState('');

  const estimate = useMemo(() => {
    const acres = Number(acreage) || 0;
    const range = densityRanges[density];
    return {
      low: Math.round(acres * range.low),
      high: Math.round(acres * range.high),
      subLow: Math.round(acres * range.low * 0.62),
      subHigh: Math.round(acres * range.high * 0.7),
      grossLow: Math.round(acres * range.low * 0.3),
      grossHigh: Math.round(acres * range.high * 0.38),
      label: range.label,
    };
  }, [acreage, density]);

  function sendChat() {
    if (!chatInput.trim()) return;
    const userMessage = { role: 'user', text: chatInput.trim() };
    const reply = {
      role: 'assistant',
      text: 'Got it. In production, this should trigger your CRM, request photos if missing, calculate a pricing band, and notify your closer or estimator in real time.',
    };
    setMessages((prev) => [...prev, userMessage, reply]);
    setChatInput('');
  }

  const primaryButton =
    'rounded-2xl bg-orange-500 px-6 py-3 text-sm font-black text-black transition hover:scale-[1.02] hover:bg-orange-400';
  const ghostButton =
    'rounded-2xl border border-white/15 px-6 py-3 text-center text-sm font-bold text-white transition hover:border-orange-400 hover:text-orange-300';

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <button className="text-left" onClick={() => setActivePage('home')}>
            <div className="text-2xl font-black tracking-tight">
              BRUSH<span className="text-orange-500">LINE</span>
            </div>
            <div className="text-xs uppercase tracking-[0.35em] text-orange-400">Tulsa</div>
          </button>

          <nav className="hidden items-center gap-8 md:flex">
            {nav.map((item) => (
              <button
                key={item.id}
                onClick={() => setActivePage(item.id)}
                className={`text-sm font-bold transition ${activePage === item.id ? 'text-orange-400' : 'text-white hover:text-orange-300'}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:block">
            <button className={primaryButton} onClick={() => setActivePage('contact')}>
              Get a Quote
            </button>
          </div>

          <button className="rounded-xl border border-white/10 px-3 py-2 md:hidden" onClick={() => setMobileMenuOpen((prev) => !prev)}>
            Menu
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-white/10 bg-neutral-900 px-6 py-4 md:hidden">
            <div className="grid gap-3">
              {nav.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActivePage(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`rounded-xl px-4 py-3 text-left text-sm font-bold ${activePage === item.id ? 'bg-orange-500 text-black' : 'bg-white/5 text-white'}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {activePage === 'home' && (
        <>
          <section className="relative overflow-hidden border-b border-white/10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.18),transparent_35%),linear-gradient(to_bottom,rgba(0,0,0,0.25),rgba(0,0,0,0.78))]" />
            <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
              <div className="relative z-10">
                <div className="inline-flex rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.3em] text-orange-300">
                  Forestry Mulching in Tulsa, OK
                </div>
                <h1 className="mt-6 max-w-3xl text-5xl font-black leading-none md:text-7xl">
                  Premium Land Clearing Without the Usual Chaos.
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-300">
                  BrushLine Tulsa is built to sell speed, clarity, and confidence. Fast quotes. Fixed pricing. Clean coordination. Land cleared right.
                </p>
                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <button className={primaryButton} onClick={() => setActivePage('contact')}>
                    Get Your Free Quote
                  </button>
                  <a href="tel:19180000000" className={ghostButton}>
                    Call (918) 000-0000
                  </a>
                </div>
                <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
                  {['Same-Day Quote Flow', 'Fixed Project Pricing', 'Operator Network', 'Built to Convert'].map((item) => (
                    <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm font-semibold text-neutral-200">
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative z-10">
                <Card className="p-4 shadow-2xl shadow-orange-950/20">
                  <div className="rounded-[1.5rem] border border-white/10 bg-neutral-900 p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm font-bold uppercase tracking-[0.3em] text-orange-400">Instant Pricing Preview</p>
                        <h3 className="mt-2 text-3xl font-black">Estimate Range</h3>
                      </div>
                      <div className="rounded-xl bg-orange-500 px-4 py-2 text-sm font-black text-black">Live Calculator</div>
                    </div>

                    <div className="mt-8 grid gap-5">
                      <div>
                        <label className="mb-2 block text-sm font-bold text-neutral-300">Estimated Acreage</label>
                        <input value={acreage} onChange={(e) => setAcreage(e.target.value)} className="w-full rounded-2xl border border-white/10 bg-neutral-950 px-5 py-4 outline-none" placeholder="2" />
                      </div>
                      <div>
                        <label className="mb-2 block text-sm font-bold text-neutral-300">Brush Density</label>
                        <select value={density} onChange={(e) => setDensity(e.target.value)} className="w-full rounded-2xl border border-white/10 bg-neutral-950 px-5 py-4 outline-none">
                          <option value="light">Light</option>
                          <option value="medium">Medium</option>
                          <option value="heavy">Heavy</option>
                        </select>
                      </div>
                    </div>

                    <div className="mt-8 grid gap-4 md:grid-cols-2">
                      <div className="rounded-2xl bg-neutral-800 p-5">
                        <p className="text-sm text-neutral-400">Project Range</p>
                        <p className="mt-2 text-2xl font-black text-orange-400">${estimate.low.toLocaleString()} - ${estimate.high.toLocaleString()}</p>
                      </div>
                      <div className="rounded-2xl bg-neutral-800 p-5">
                        <p className="text-sm text-neutral-400">Density</p>
                        <p className="mt-2 text-2xl font-black">{estimate.label}</p>
                      </div>
                      <div className="rounded-2xl bg-neutral-800 p-5">
                        <p className="text-sm text-neutral-400">Sub Cost Target</p>
                        <p className="mt-2 text-xl font-black text-neutral-100">${estimate.subLow.toLocaleString()} - ${estimate.subHigh.toLocaleString()}</p>
                      </div>
                      <div className="rounded-2xl bg-neutral-800 p-5">
                        <p className="text-sm text-neutral-400">Gross Margin Band</p>
                        <p className="mt-2 text-xl font-black text-neutral-100">${estimate.grossLow.toLocaleString()} - ${estimate.grossHigh.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </section>

          <section className="border-b border-white/10 bg-neutral-900">
            <div className="mx-auto grid max-w-7xl gap-6 px-6 py-10 md:grid-cols-4">
              {[
                ['Fast Quotes', 'Request pricing with photos, acreage, and address details.'],
                ['Fixed Pricing', 'Project-based pricing keeps the sale cleaner and easier to trust.'],
                ['Better Buyer Experience', 'One clean point of contact instead of contractor chaos.'],
                ['Lean Operating Model', 'The real money sits in margin and process control.'],
              ].map(([title, body]) => (
                <Card key={title} className="p-6">
                  <h3 className="text-xl font-black">{title}</h3>
                  <p className="mt-3 leading-7 text-neutral-300">{body}</p>
                </Card>
              ))}
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-6 py-20">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-orange-400">Core Services</p>
              <h2 className="mt-4 text-4xl font-black md:text-5xl">Built for rural landowners, developers, investors, and neglected acreage.</h2>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {services.map((service) => (
                <Card key={service.title} className="p-6 transition hover:-translate-y-1 hover:border-orange-500/40">
                  <div className="mb-4 h-12 w-12 rounded-2xl bg-orange-500/15" />
                  <h3 className="text-2xl font-black">{service.title}</h3>
                  <p className="mt-4 leading-7 text-neutral-300">{service.blurb}</p>
                  <ul className="mt-5 space-y-2 text-sm leading-7 text-neutral-400">
                    {service.bullets.map((bullet) => (
                      <li key={bullet}>• {bullet}</li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </section>

          <section className="bg-neutral-900">
            <div className="mx-auto max-w-7xl px-6 py-20">
              <div className="max-w-3xl">
                <p className="text-sm font-bold uppercase tracking-[0.3em] text-orange-400">How the operation works</p>
                <h2 className="mt-4 text-4xl font-black md:text-5xl">This site is the front end of a middleman machine.</h2>
              </div>
              <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                {process.map((item, index) => (
                  <Card key={item.title} className="bg-black/30 p-6">
                    <div className="text-4xl font-black text-orange-500">0{index + 1}</div>
                    <h3 className="mt-4 text-2xl font-black">{item.title}</h3>
                    <p className="mt-4 leading-7 text-neutral-300">{item.body}</p>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-6 py-20">
            <div className="grid gap-10 lg:grid-cols-[1fr_0.95fr]">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.3em] text-orange-400">AI Website Assistant</p>
                <h2 className="mt-4 text-4xl font-black md:text-5xl">A simple on-site assistant can qualify buyers before you ever touch the lead.</h2>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-neutral-300">
                  In production, this widget should feed your CRM, request missing details, and move people toward quoting without slowing the page down.
                </p>
              </div>
              <Card className="p-6">
                <div className="rounded-[1.5rem] border border-white/10 bg-neutral-900 p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold uppercase tracking-[0.3em] text-orange-400">BrushLine Assistant</p>
                      <p className="text-sm text-neutral-400">Lead capture and qualification</p>
                    </div>
                    <div className="rounded-xl bg-green-500/20 px-3 py-1 text-xs font-bold text-green-300">Online</div>
                  </div>
                  <div className="space-y-3">
                    {messages.map((msg, index) => (
                      <div key={`${msg.role}-${index}`} className={`rounded-2xl px-4 py-3 text-sm leading-7 ${msg.role === 'assistant' ? 'bg-white/5 text-neutral-200' : 'bg-orange-500 text-black'}`}>
                        {msg.text}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex gap-3">
                    <input value={chatInput} onChange={(e) => setChatInput(e.target.value)} placeholder="Type acreage, address, or project details" className="flex-1 rounded-2xl border border-white/10 bg-neutral-950 px-4 py-3 text-sm outline-none" />
                    <button onClick={sendChat} className={primaryButton}>Send</button>
                  </div>
                </div>
              </Card>
            </div>
          </section>
        </>
      )}

      {activePage === 'services' && (
        <section className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-orange-400">Services</p>
          <h1 className="mt-4 text-5xl font-black md:text-6xl">Service pages ready to break out into a real multi-page build.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-neutral-300">
            This section is structured so you can split each service into its own SEO page later: forestry mulching, lot clearing, trail cutting, and property cleanup.
          </p>
          <div className="mt-12 space-y-6">
            {services.map((service) => (
              <Card key={service.title} className="p-8">
                <h2 className="text-3xl font-black">{service.title}</h2>
                <p className="mt-4 max-w-4xl text-lg leading-8 text-neutral-300">{service.blurb}</p>
                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  {service.bullets.map((bullet) => (
                    <div key={bullet} className="rounded-2xl bg-neutral-900 p-5 text-sm font-semibold text-neutral-200">{bullet}</div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </section>
      )}

      {activePage === 'pricing' && (
        <section className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-orange-400">Pricing</p>
          <h1 className="mt-4 text-5xl font-black md:text-6xl">Pre-frame the buyer before they ask what it costs.</h1>
          <div className="mt-12 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-5">
              {[
                ['Light Brush', '$1,200 - $2,000 per acre'],
                ['Medium Brush', '$2,000 - $3,500 per acre'],
                ['Heavy Overgrowth', '$3,500 - $6,000+ per acre'],
                ['Minimum Project Size', '$1,500 - $2,500'],
              ].map(([label, value]) => (
                <Card key={label} className="flex items-center justify-between px-6 py-5">
                  <span className="text-lg font-bold">{label}</span>
                  <span className="text-xl font-black text-orange-400">{value}</span>
                </Card>
              ))}
            </div>
            <Card className="border-orange-500/20 bg-orange-500/10 p-8">
              <h2 className="text-3xl font-black">What moves the number</h2>
              <ul className="mt-6 space-y-4 text-lg leading-8 text-neutral-100">
                <li>• Brush density and sapling thickness</li>
                <li>• Terrain, wet ground, slope, and obstacles</li>
                <li>• Machine access and turnaround room</li>
                <li>• Finish quality expected by the buyer</li>
                <li>• Drive time, small job friction, and detail work</li>
              </ul>
            </Card>
          </div>
        </section>
      )}

      {activePage === 'about' && (
        <section className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-orange-400">About</p>
          <h1 className="mt-4 text-5xl font-black md:text-6xl">Built to feel premium on the front end and efficient on the back end.</h1>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <Card className="p-8">
              <h2 className="text-3xl font-black">Brand Positioning</h2>
              <p className="mt-4 text-lg leading-8 text-neutral-300">
                BrushLine Tulsa is positioned as a modern industrial land-clearing brand. The angle is simple: fast response, fixed pricing, and a cleaner customer experience than the fragmented contractor market usually delivers.
              </p>
            </Card>
            <Card className="p-8">
              <h2 className="text-3xl font-black">Why this wins</h2>
              <p className="mt-4 text-lg leading-8 text-neutral-300">
                Buyers want confidence. Operators want work. The business sits in the middle, controls lead flow, controls margin, and keeps the process sharper than most local competitors can manage.
              </p>
            </Card>
          </div>

          <Card className="mt-10 bg-neutral-900 p-8">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-orange-400">Launch checklist</p>
            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {[
                'Replace placeholder phone number',
                'Connect domain and hosting',
                'Add real before and after photos',
                'Connect form to CRM and automation',
                'Set live SMS and email notifications',
                'Install analytics and call tracking',
                'Publish legal pages and privacy policy',
                'Launch Google Business Profile and reviews',
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm font-semibold text-neutral-200">{item}</div>
              ))}
            </div>
          </Card>
        </section>
      )}

      {activePage === 'faq' && (
        <section className="mx-auto max-w-5xl px-6 py-20">
          <p className="text-center text-sm font-bold uppercase tracking-[0.3em] text-orange-400">FAQ</p>
          <h1 className="mt-4 text-center text-5xl font-black md:text-6xl">Questions buyers ask before they trust the process.</h1>
          <div className="mt-12 space-y-4">
            {faqs.map((faq) => (
              <Card key={faq.q} className="p-6">
                <h2 className="text-2xl font-black">{faq.q}</h2>
                <p className="mt-4 text-lg leading-8 text-neutral-300">{faq.a}</p>
              </Card>
            ))}
          </div>
        </section>
      )}

      {activePage === 'contact' && (
        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-orange-400">Contact</p>
              <h1 className="mt-4 text-5xl font-black md:text-6xl">Get the quote funnel live and start capturing demand.</h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-300">
                This form is intentionally built to qualify the lead without creating too much friction. In production, it should trigger your AI intake flow immediately.
              </p>

              <Card className="mt-10 p-6">
                <h2 className="text-2xl font-black">Suggested AI Agents</h2>
                <div className="mt-6 space-y-4">
                  {agents.map((agent) => (
                    <div key={agent.name} className="rounded-2xl bg-neutral-900 p-5">
                      <h3 className="text-lg font-black text-orange-400">{agent.name}</h3>
                      <p className="mt-2 text-sm leading-7 text-neutral-300">{agent.output}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <Card className="p-8">
              <form className="grid gap-4 md:grid-cols-2">
                <input className="rounded-2xl border border-white/10 bg-neutral-950 px-5 py-4 outline-none placeholder:text-neutral-500" placeholder="Full Name" />
                <input className="rounded-2xl border border-white/10 bg-neutral-950 px-5 py-4 outline-none placeholder:text-neutral-500" placeholder="Phone Number" />
                <input className="rounded-2xl border border-white/10 bg-neutral-950 px-5 py-4 outline-none placeholder:text-neutral-500 md:col-span-2" placeholder="Email Address" />
                <input className="rounded-2xl border border-white/10 bg-neutral-950 px-5 py-4 outline-none placeholder:text-neutral-500 md:col-span-2" placeholder="Property Address" />
                <input className="rounded-2xl border border-white/10 bg-neutral-950 px-5 py-4 outline-none placeholder:text-neutral-500" placeholder="Estimated Acreage" />
                <select className="rounded-2xl border border-white/10 bg-neutral-950 px-5 py-4 text-neutral-400 outline-none">
                  <option>Brush Density</option>
                  <option>Light</option>
                  <option>Medium</option>
                  <option>Heavy</option>
                </select>
                <textarea className="min-h-[150px] rounded-2xl border border-white/10 bg-neutral-950 px-5 py-4 outline-none placeholder:text-neutral-500 md:col-span-2" placeholder="Tell us what needs to be cleared, the timeline, and any access details." />
                <button type="submit" className="mt-2 w-full rounded-2xl bg-orange-500 px-7 py-4 text-base font-black text-black transition hover:bg-orange-400 md:col-span-2">
                  Request My Quote
                </button>
              </form>

              <div className="mt-6 rounded-2xl border border-orange-500/20 bg-orange-500/10 p-5 text-sm leading-7 text-orange-100">
                Connect this form to Webflow forms, Formspree, Basin, GoHighLevel, HubSpot, or a Make webhook. Then fire your intake agent, CRM stage update, SMS confirmation, and internal alert automatically.
              </div>
            </Card>
          </div>
        </section>
      )}

      <footer className="border-t border-white/10 bg-black">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="text-2xl font-black tracking-tight">BRUSH<span className="text-orange-500">LINE</span></div>
            <div className="mt-1 text-xs uppercase tracking-[0.35em] text-orange-400">Tulsa</div>
            <p className="mt-5 max-w-xl text-sm leading-7 text-neutral-400">
              Fast quotes. Fixed pricing. Clean coordination. Built to support a lean, subcontractor-driven land clearing model in Tulsa and surrounding markets.
            </p>
          </div>
          <div className="grid gap-3 text-sm text-neutral-300 md:justify-end">
            <div>Phone: (918) 000-0000</div>
            <div>Email: hello@brushlinetulsa.com</div>
            <div>Service Area: Tulsa, OK and surrounding rural markets</div>
            <div className="text-neutral-500">Replace placeholders before launch.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
