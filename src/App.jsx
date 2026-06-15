import React from 'react';

const services = [
  { icon: '✂', name: 'Haarknippen', desc: 'Een frisse knipbeurt op maat — voor elk type haar.' },
  { icon: '💇', name: 'Haarstyling', desc: 'Van casual tot verzorgd, we maken er wat moois van.' },
  { icon: '🎨', name: 'Haarkleuring', desc: 'De juiste kleur die bij jou past, niet bij de trend.' },
  { icon: '✦', name: 'Highlights', desc: 'Subtiel of opvallend — jij kiest, wij verzorgen.' },
  { icon: '〰', name: 'Permanenten', desc: 'Blijvende vorm met een natuurlijk resultaat.' },
  { icon: '🌿', name: 'Schoonheidsbehandelingen', desc: 'Even op adem — goed voor jezelf zorgen.' },
];

const ScissorWatermark = () => (
  <svg className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none" xmlns="http://www.w3.org/2000/svg">
    {[...Array(6)].map((_, i) => [...Array(8)].map((_, j) => (
      <text key={`${i}-${j}`} x={j * 160 + (i % 2) * 80} y={i * 120 + 60} fontSize="48" fill="#3B2F2F" fontFamily="serif">✂</text>
    )))}
  </svg>
);

export default function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [form, setForm] = React.useState({ name: '', email: '', message: '' });

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [{ label: 'Over ons', href: '#about' }, { label: 'Diensten', href: '#services' }, { label: 'Contact', href: '#contact' }];

  return (
    <div className="bg-[#F9F5F0] text-[#1E1715]" style={{ fontFamily: "'Lato', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Lato:wght@400;700&display=swap" rel="stylesheet" />

      {/* NAV */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md' : 'bg-transparent'}`}>
        <div className="max-w-6xl mx-auto px-6 md:px-12 flex items-center justify-between h-16">
          <a href="#" style={{ fontFamily: "'Playfair Display', serif" }} className="text-xl font-bold text-[#3B2F2F]">Roman / Sabine</a>
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(l => <a key={l.href} href={l.href} className="text-[#3B2F2F] hover:text-[#C49A6C] transition-colors duration-300 text-sm font-bold tracking-wide">{l.label}</a>)}
            <a href="#contact" className="bg-[#C49A6C] text-white font-bold text-sm tracking-widest uppercase px-6 py-3 rounded-full hover:bg-[#3B2F2F] transition-colors duration-300 shadow-sm">Maak een afspraak</a>
          </div>
          <button className="md:hidden flex flex-col gap-1.5 p-2" onClick={() => setMenuOpen(!menuOpen)}>
            <span className={`block w-6 h-0.5 bg-[#3B2F2F] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-[#3B2F2F] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-[#3B2F2F] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-[#F0E8DF] px-6 py-4 flex flex-col gap-4">
            {navLinks.map(l => <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="text-[#3B2F2F] font-bold text-sm tracking-wide">{l.label}</a>)}
            <a href="#contact" onClick={() => setMenuOpen(false)} className="bg-[#C49A6C] text-white font-bold text-sm tracking-widest uppercase px-6 py-3 rounded-full text-center hover:bg-[#3B2F2F] transition-colors duration-300">Maak een afspraak</a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="hero" className="relative min-h-screen flex items-center py-32 px-6 md:px-12">
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E1715]/70 via-[#1E1715]/40 to-transparent z-10" />
        <img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1920&q=85" alt="Kapperssalon Roman Sabine Oostende" className="absolute inset-0 w-full h-full object-cover" />
        <div className="relative z-20 max-w-6xl mx-auto w-full">
          <div className="max-w-2xl">
            <h1 style={{ fontFamily: "'Playfair Display', serif" }} className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">Jouw kapper in Oostende</h1>
            <p className="text-white/90 text-lg md:text-xl leading-relaxed mb-10 max-w-xl">Bij Roman & Sabine voel je je meteen op je gemak — voor een knipbeurt, een kleurbehandeling of gewoon een goed gesprek.</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="bg-[#C49A6C] text-white font-bold text-sm tracking-widest uppercase px-8 py-4 rounded-full hover:bg-white hover:text-[#3B2F2F] transition-colors duration-300 shadow-sm text-center">Maak een afspraak</a>
              <a href="#services" className="border-2 border-white text-white font-bold text-sm tracking-widest uppercase px-8 py-4 rounded-full hover:bg-white hover:text-[#3B2F2F] transition-colors duration-300 text-center">Bekijk onze diensten</a>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <div className="bg-[#3B2F2F] py-4 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-10 text-white/90 text-sm font-bold tracking-wide text-center">
          <span>✦ Kapper & Schoonheidssalon</span>
          <span>✦ Amsterdamstraat 29, Oostende</span>
          <span>✦ Voor mannen & vrouwen</span>
        </div>
      </div>

      {/* ABOUT */}
      <section id="about" className="py-20 px-6 md:px-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <img src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85" alt="Roman en Sabine kapsalon Oostende" className="rounded-2xl object-cover shadow-md w-full h-80 md:h-[480px]" />
          <div>
            <span className="text-[#C49A6C] text-sm font-bold tracking-widest uppercase">Over ons</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-5xl font-semibold italic text-[#3B2F2F] mt-2 mb-6 leading-snug">Hier ken je iedereen</h2>
            <p className="text-[#1E1715] text-lg leading-relaxed mb-8">Roman en Sabine runnen al jaren hun kapsalon in het hart van Oostende. Geen groot bedrijf, geen anoniem concept — gewoon twee mensen die goed zijn in hun vak en je bij naam kennen. Je komt voor je haar, maar je gaat weg met een goed gevoel. Dat is hoe het hoort.</p>
            <blockquote className="border-l-4 border-[#C49A6C] pl-5 italic text-[#7A6A5F] text-lg leading-relaxed" style={{ fontFamily: "'Playfair Display', serif" }}>
              "We willen gewoon dat je je thuis voelt — zonder gedoe, zonder pretenties. Gewoon jezelf."
              <footer className="mt-2 text-sm not-italic font-bold text-[#3B2F2F]">— Roman & Sabine</footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="relative py-20 px-6 md:px-12 bg-[#F9F5F0] overflow-hidden">
        <ScissorWatermark />
        <div className="relative max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-[#C49A6C] text-sm font-bold tracking-widest uppercase">Wat we doen</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-5xl font-semibold text-[#3B2F2F] mt-2">Goed voor jezelf zorgen</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(s => (
              <div key={s.name} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300 border border-[#F0E8DF]">
                <div className="text-3xl mb-4">{s.icon}</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-xl font-semibold text-[#3B2F2F] mb-2">{s.name}</h3>
                <p className="text-[#7A6A5F] text-base leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="py-20 px-6 md:px-12 bg-[#3B2F2F]">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-[#C49A6C] text-sm font-bold tracking-widest uppercase">Wat mensen zeggen</span>
          <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-5xl font-semibold text-white mt-2 mb-10">Een vertrouwd gezicht</h2>
          <blockquote style={{ fontFamily: "'Playfair Display', serif" }} className="text-white/95 text-2xl md:text-3xl italic leading-relaxed mb-8">
            "Verzorgd interieur, vriendelijk onthaal en een heel mooi resultaat. Je voelt meteen dat ze hier met aandacht werken."
          </blockquote>
          <div className="flex items-center justify-center gap-1 mb-4">
            {[1,2,3,4].map(i => <span key={i} className="text-[#C49A6C] text-xl">★</span>)}
            <span className="text-white/40 text-xl">★</span>
          </div>
          <div className="inline-flex items-center gap-3 bg-white/10 rounded-full px-6 py-3">
            <svg width="20" height="20" viewBox="0 0 48 48" className="flex-shrink-0"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.29-8.16 2.29-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
            <span className="text-white font-bold text-sm">3.8 / 5</span>
            <span className="text-white/60 text-sm">op basis van Google reviews</span>
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section id="location" className="py-20 px-6 md:px-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2498.6!2d2.9163!3d51.2288!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47dcced4c5fd6e77%3A0x1!2sAmsterdamstraat%2029%2C%208400%20Oostende!5e0!3m2!1snl!2sbe!4v1"
            className="w-full h-80 rounded-2xl shadow-md border-0"
            allowFullScreen loading="lazy" title="Roman Sabine Kapsalon Oostende"
          />
          <div className="space-y-5">
            <div>
              <span className="text-[#C49A6C] text-sm font-bold tracking-widest uppercase">Hoe ons vinden</span>
              <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl font-semibold text-[#3B2F2F] mt-2 mb-6">In het hart van Oostende</h2>
            </div>
            {[
              { icon: '📍', title: 'Adres', lines: ['Amsterdamstraat 29', '8400 Oostende, België'] },
              { icon: '📞', title: 'Telefoon', lines: ['059 50 74 73'] },
              { icon: '🕐', title: 'Openingstijden', lines: ['Ma–vr: neem contact op voor uren', 'Za: op afspraak'] },
            ].map(card => (
              <div key={card.title} className="bg-white rounded-2xl p-6 shadow-sm border border-[#F0E8DF] flex gap-4">
                <span className="text-2xl">{card.icon}</span>
                <div>
                  <p className="font-bold text-[#3B2F2F] mb-1">{card.title}</p>
                  {card.lines.map(l => <p key={l} className="text-[#7A6A5F] text-sm leading-relaxed">{l}</p>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 px-6 md:px-12 bg-[#F9F5F0]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          <div>
            <span className="text-[#C49A6C] text-sm font-bold tracking-widest uppercase">Contact</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl font-semibold text-[#3B2F2F] mt-2 mb-4">Zet een afspraak in</h2>
            <p className="text-[#7A6A5F] text-lg leading-relaxed mb-8">Stuur ons een berichtje of bel ons op — we helpen je graag verder. Geen formulieren die verdwijnen in het niets: Roman of Sabine antwoordt persoonlijk.</p>
            <div className="space-y-4 text-[#3B2F2F]">
              <p className="font-bold">📍 Amsterdamstraat 29, 8400 Oostende</p>
              <p className="font-bold">📞 059 50 74 73</p>
            </div>
          </div>
          <form onSubmit={e => { e.preventDefault(); alert('Bedankt! We nemen snel contact op.'); setForm({ name: '', email: '', message: '' }); }} className="space-y-4">
            <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Jouw naam" required className="w-full border border-[#D5C9BF] rounded-xl px-5 py-3 text-[#1E1715] placeholder-[#7A6A5F] focus:outline-none focus:ring-2 focus:ring-[#C49A6C] bg-white transition" />
            <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Telefoon of e-mail" required className="w-full border border-[#D5C9BF] rounded-xl px-5 py-3 text-[#1E1715] placeholder-[#7A6A5F] focus:outline-none focus:ring-2 focus:ring-[#C49A6C] bg-white transition" />
            <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Je bericht of gewenste afspraak" rows={5} className="w-full border border-[#D5C9BF] rounded-xl px-5 py-3 text-[#1E1715] placeholder-[#7A6A5F] focus:outline-none focus:ring-2 focus:ring-[#C49A6C] bg-white transition resize-none" />
            <button type="submit" className="bg-[#C49A6C] text-white font-bold text-sm tracking-widest uppercase px-8 py-4 rounded-full hover:bg-[#3B2F2F] transition-colors duration-300 shadow-sm w-full">Maak een afspraak</button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#1E1715] pt-12 pb-6 px-6 md:px-12">
        <div className="max-w-6xl mx-auto border-t-2 border-[#C49A6C] pt-10">
          <div className="grid md:grid-cols-3 gap-8 mb-10">
            <div>
              <span style={{ fontFamily: "'Playfair Display', serif" }} className="text-xl font-bold text-white">Roman / Sabine</span>
              <p className="text-white/50 text-sm mt-2 leading-relaxed">Kapper & Schoonheidssalon in het hart van Oostende.</p>
            </div>
            <div className="flex flex-col gap-3 md:items-center">
              {navLinks.map(l => <a key={l.href} href={l.href} className="text-white/70 hover:text-[#C49A6C] transition-colors duration-300 text-sm font-bold tracking-wide">{l.label}</a>)}
            </div>
            <div className="text-white/70 text-sm space-y-1 md:text-right">
              <p>Amsterdamstraat 29</p>
              <p>8400 Oostende, België</p>
              <p>059 50 74 73</p>
            </div>
          </div>
          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-white/40 text-xs">
            <span>© {new Date().getFullYear()} Roman / Sabine. Alle rechten voorbehouden.</span>
            <span>Kapper & Schoonheidssalon Oostende</span>
          </div>
        </div>
      </footer>
    </div>
  );
}