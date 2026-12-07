import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

export const Route = createFileRoute("/")({ component: Index });

const services = [
  { n: "01", title: "Flatbed transportation", body: "A practical option for freight that needs an open-deck setup. Share your load dimensions, weight, pickup and delivery points so the team can review the move." },
  { n: "02", title: "Freight coordination", body: "Clear shipment details make for a smoother conversation. Tell us what is moving, where it is headed and when you need it transported." },
  { n: "03", title: "Shipment enquiries", body: "Planning a one-time move or exploring an ongoing relationship? Start with the details and ask the team about availability." },
];

function Mark({ light = false }: { light?: boolean }) {
  return <div className={`brand-mark ${light ? "brand-mark-light" : ""}`} aria-label="P and A Elite Trucking">
    <svg viewBox="0 0 54 54" role="img" aria-hidden="true"><path d="M7 43V11h16c9 0 14 4 14 12S32 35 23 35H16v8H7Zm9-16h7c3 0 5-1 5-4s-2-4-5-4h-7v8Z" fill="currentColor"/><path d="M35 43 46 11h-9l-11 32h9Z" fill="#A9BDB3"/><path d="M8 47h38" stroke="currentColor" strokeWidth="2"/></svg>
    <span><b>P&amp;A ELITE</b><small>TRUCKING INC.</small></span>
  </div>;
}

function TruckIllustration() {
  return <svg className="truck-art" viewBox="0 0 900 520" role="img" aria-label="Illustration of a flatbed semi truck traveling on an open road">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#dbe6df"/><stop offset="1" stopColor="#f4f5ef"/></linearGradient>
      <linearGradient id="cab" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#315d50"/><stop offset="1" stopColor="#153b35"/></linearGradient>
      <linearGradient id="trailer" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#c6d0ca"/><stop offset="1" stopColor="#879891"/></linearGradient>
    </defs>
    <rect width="900" height="520" fill="url(#sky)"/>
    <circle cx="715" cy="103" r="55" fill="#fff" opacity=".52"/>
    <path d="M0 305 120 228l105 66 116-105 119 105 100-64 110 80 111-91 119 88v213H0Z" fill="#c8d8ce"/>
    <path d="M0 350 148 280l123 68 130-78 126 81 115-65 130 69 128-54v219H0Z" fill="#a9beb2"/>
    <path d="M0 410q200-60 400 0t500 0v110H0Z" fill="#526e63"/>
    <path d="M0 454q250-54 480 0t420-5" fill="none" stroke="#e6e9df" strokeWidth="7" strokeDasharray="42 34" opacity=".8"/>
    <g transform="translate(120 170)">
      <path d="M40 117h450v120H40z" fill="url(#trailer)"/><path d="M40 117h450" stroke="#f5f6f1" strokeWidth="8"/><path d="M65 134h398" stroke="#71867d" strokeWidth="3"/><path d="M65 151h398" stroke="#71867d" strokeWidth="2" opacity=".5"/>
      <path d="M490 156h85l75 61v20H490Z" fill="url(#cab)"/><path d="M555 167h20l49 43h-69Z" fill="#a9c1b6"/><path d="M494 169h45v45h-45Z" fill="#e4e9e3"/><path d="M490 237h160" stroke="#142f2a" strokeWidth="8"/>
      <path d="M575 231h78v8h-78z" fill="#b8c6bd"/><path d="M650 225h16v12h-16z" fill="#e6e9df"/><path d="M43 238h620" stroke="#183c34" strokeWidth="8"/>
      <g fill="#24332e"><circle cx="155" cy="244" r="34"/><circle cx="380" cy="244" r="34"/><circle cx="548" cy="244" r="34"/><circle cx="622" cy="244" r="34"/></g>
      <g fill="#b9c6bf"><circle cx="155" cy="244" r="14"/><circle cx="380" cy="244" r="14"/><circle cx="548" cy="244" r="14"/><circle cx="622" cy="244" r="14"/></g>
      <path d="M67 115V97h14v18m382 0V97h14v18" stroke="#526e63" strokeWidth="5"/>
      <path d="M503 225h15" stroke="#f1d9a7" strokeWidth="7"/>
      <path d="M95 120v-20h100v20m22 0V100h100v20m22 0V100h100v20" fill="none" stroke="#e7ece6" strokeWidth="4" opacity=".9"/>
    </g>
    <g opacity=".65" fill="none" stroke="#fff" strokeWidth="2"><path d="M70 92h155M70 104h86M750 340h95M750 352h65"/></g>
    <text x="54" y="64" fill="#31584d" fontSize="15" letterSpacing="4" fontWeight="700">THE ROAD AHEAD, HANDLED WITH CARE</text>
  </svg>;
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", origin: "", destination: "", freight: "", timing: "" });
  const update = (key: keyof typeof form, value: string) => setForm((old) => ({ ...old, [key]: value }));
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const summary = ["P&A ELITE TRUCKING — QUOTE ENQUIRY", ...Object.entries(form).map(([key, value]) => `${key[0].toUpperCase()}${key.slice(1)}: ${value || "Not provided"}`)].join("\n");
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return <main className="pa-site">
    <div className="topline"><span>VETERAN-OWNED BUSINESS</span><span>MONROE, NORTH CAROLINA <i /> TRANSPORTATION ENQUIRIES</span></div>
    <header className="site-header">
      <a href="#home" className="brand-link"><Mark /></a>
      <button className="mobile-menu" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "CLOSE" : "MENU"}<span>{menuOpen ? "−" : "+"}</span></button>
      <nav className={menuOpen ? "nav-open" : ""} aria-label="Main navigation">
        <a href="#services" onClick={() => setMenuOpen(false)}>Services</a><a href="#about" onClick={() => setMenuOpen(false)}>About</a><a href="#reviews" onClick={() => setMenuOpen(false)}>Reviews</a><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
      </nav>
      <a className="header-cta" href="#contact">REQUEST A QUOTE <span>↗</span></a>
    </header>

    <section className="hero" id="home">
      <div className="hero-art-wrap"><TruckIllustration /><div className="hero-art-caption"><span>01 / BUILT AROUND THE JOURNEY</span><span>FLATBED TRANSPORTATION</span></div></div>
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-line"/> A STEADY HAND ON THE ROAD</div>
        <h1>Moving business<br/><em>forward.</em></h1>
        <div className="hero-bottom"><p>Freight starts with a conversation. Tell P&amp;A Elite Trucking what you need moved, where it needs to go, and when it needs to arrive.</p><div className="hero-actions"><a className="btn-primary" href="#contact">Discuss your shipment <span>↗</span></a><a className="text-link" href="tel:+15127871625">Call (512) 787-1625</a></div></div>
        <div className="hero-index"><span>01</span><span className="index-rule"/><span>DEPENDABLE BY DESIGN</span></div>
      </div>
    </section>

    <section className="trust-strip" aria-label="Business highlights"><div><span className="trust-icon">✳</span><span><b>Veteran-owned</b><small>Business profile designation</small></span></div><div><span className="trust-stars">★★★★★</span><span><b>5.0 / 5.0</b><small>34 Google reviews shown on profile</small></span></div><div><span className="trust-icon">⌖</span><span><b>Monroe, North Carolina</b><small>Based at 1810 Love Road</small></span></div></section>

    <section className="section services-section" id="services">
      <div className="section-kicker"><span>01 — WHAT WE DO</span><span>TRANSPORTATION, WITHOUT THE GUESSWORK</span></div>
      <div className="services-heading"><h2>Every shipment<br/>has a <em>starting point.</em></h2><p>Share the essentials. The team can review your freight details and discuss whether the move is a fit.</p></div>
      <div className="service-list">{services.map((service) => <article className="service-row" key={service.n}><span className="service-number">{service.n}</span><h3>{service.title}</h3><p>{service.body}</p><a href="#contact" aria-label={`Enquire about ${service.title}`}>↗</a></article>)}</div>
      <p className="service-note">Service availability, equipment and routes are confirmed directly with the company for each enquiry.</p>
    </section>

    <section className="equipment-section" id="about"><div className="equipment-visual"><div className="equipment-grid"/><div className="equipment-stamp">P&amp;A<br/>ELITE <span>— EST.</span></div><svg viewBox="0 0 600 340" role="img" aria-label="Technical line illustration of a flatbed truck"><path d="M50 220h360V95H50zM410 155h90l55 65v25H410z" fill="#d5dfd8" stroke="#47665a" strokeWidth="4"/><path d="M420 169h68l38 45h-106z" fill="#8fa99b"/><path d="M50 230h505" stroke="#244a3d" strokeWidth="8"/><path d="M85 220v-20h290v20" fill="none" stroke="#47665a" strokeWidth="3"/><g fill="#263b33"><circle cx="130" cy="238" r="28"/><circle cx="330" cy="238" r="28"/><circle cx="455" cy="238" r="28"/></g><g fill="#d4ded7"><circle cx="130" cy="238" r="11"/><circle cx="330" cy="238" r="11"/><circle cx="455" cy="238" r="11"/></g><path d="M60 85h335" stroke="#8fa99b" strokeWidth="2" strokeDasharray="7 7"/></svg><span className="visual-label">EQUIPMENT DETAIL / 001</span></div><div className="equipment-copy"><div className="section-kicker"><span>02 — THE EQUIPMENT</span></div><h2>Ready for the<br/><em>road ahead.</em></h2><p>The company profile highlights a 2017 Western Star with a 48-foot flatbed air-ride setup. If your shipment may be a fit, share the load details for a direct conversation.</p><div className="spec-card"><div><small>TRUCK PROFILE</small><b>2017 Western Star</b></div><div><small>TRAILER PROFILE</small><b>48′ Flatbed · Air Ride</b></div><div><small>NEXT STEP</small><b>Confirm availability</b></div></div><a className="text-link dark-link" href="#contact">Talk through your load <span>↗</span></a></div></section>

    <section className="statement-section"><div className="statement-mark">“</div><div><div className="section-kicker light-kicker"><span>03 — THE APPROACH</span><span>GOOD BUSINESS STARTS WITH GOOD COMMUNICATION</span></div><h2>Clear details.<br/><em>Honest communication.</em><br/>A better way forward.</h2><p>We believe the first step to a good freight experience is knowing who to talk to and what information to share. Start with your shipment. Let's see what is possible.</p></div><div className="statement-side">P&amp;A ELITE<br/>TRUCKING INC.<span>MONROE, NC</span></div></section>

    <section className="review-section section" id="reviews"><div className="section-kicker"><span>04 — CUSTOMER FEEDBACK</span><span>REPUTATION, IN THEIR WORDS</span></div><div className="review-layout"><div><div className="review-rating">5.0 <span>★★★★★</span></div><p className="review-count">34 reviews on the business profile</p></div><blockquote><div className="quote-mark">“</div><p>One of the best I've ever met. Honest and great communication.</p><footer><span>GOOGLE BUSINESS REVIEW</span><span>★★★★★</span></footer></blockquote></div><p className="review-disclaimer">Review excerpt and rating are displayed as shown on the business profile supplied for this project.</p></section>

    <section className="contact-section" id="contact"><div className="contact-intro"><div className="section-kicker light-kicker"><span>05 — START A CONVERSATION</span></div><h2>Let's get your<br/><em>shipment moving.</em></h2><p>Give us a few details about your freight. Your enquiry summary can be copied and shared when you call the business.</p><a className="contact-phone" href="tel:+15127871625"><small>CALL THE BUSINESS</small>(512) 787-1625 <span>↗</span></a><div className="contact-address"><small>BUSINESS ADDRESS</small>1810 Love Rd<br/>Monroe, NC 28110, USA</div></div>
      <form className="quote-form" onSubmit={submit}><div className="form-heading"><span>QUOTE ENQUIRY</span><small>FIELDS MARKED * ARE REQUIRED</small></div><div className="form-grid"><label>Your name *<input required value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Full name"/></label><label>Company<input value={form.company} onChange={(e) => update("company", e.target.value)} placeholder="Business name (optional)"/></label><label>Email address *<input required type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="you@company.com"/></label><label>Phone number<input type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="Best contact number"/></label><label>Pickup location *<input required value={form.origin} onChange={(e) => update("origin", e.target.value)} placeholder="City, State"/></label><label>Delivery location *<input required value={form.destination} onChange={(e) => update("destination", e.target.value)} placeholder="City, State"/></label><label className="full-field">Freight / load details *<textarea required value={form.freight} onChange={(e) => update("freight", e.target.value)} placeholder="Describe the freight, dimensions, weight and any special details." rows={3}/></label><label className="full-field">Preferred pickup date or timing<input value={form.timing} onChange={(e) => update("timing", e.target.value)} placeholder="Your preferred timing"/></label></div><button className="form-submit" type="submit">COPY ENQUIRY SUMMARY <span>↗</span></button><p className="form-feedback" aria-live="polite">{copied ? "Enquiry copied. Call the business and share these details to discuss availability." : "This form does not submit to a server. It prepares a summary you can copy and share by phone."}</p></form>
    </section>

    <footer className="site-footer"><div className="footer-top"><Mark light/><p>Moving business forward.<br/>One conversation at a time.</p><a href="#home">BACK TO TOP ↑</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} P&amp;A ELITE TRUCKING INC.</span><span>VETERAN-OWNED · MONROE, NORTH CAROLINA</span><a href="tel:+15127871625">(512) 787-1625</a></div></footer>
  </main>;
}
