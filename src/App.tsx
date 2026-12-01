import { useState } from 'react'
import { ArrowDown, ArrowRight, Check, Droplets, Menu, Phone, Waves, X } from 'lucide-react'
import { useLanguage } from './i18n/LanguageProvider'

const phone = '+17867220121'
const publicBase = import.meta.env.BASE_URL
const photoPaths = ['foto-1-piscina-riptide.jpg', 'pool-tropical.jpg', 'foto-1-piscina-riptide.jpg'].map((path) => `${publicBase}img/${path}`)

function whatsappLink(message: string) {
  return `https://wa.me/${phone.replace('+', '')}?text=${encodeURIComponent(message)}`
}

function Header() {
  const { language, setLanguage, copy } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const links = [
    ['#servicios', copy.nav.services], ['#nosotros', copy.nav.about], ['#galeria', copy.nav.gallery], ['#contacto', copy.nav.contact],
  ]
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="topline"><div className="container topline-inner"><span><span className="status-dot" /> {copy.hero.eyebrow}</span><a href={`tel:${phone}`}><Phone size={13} aria-hidden="true" /> +1 786-722-0121</a></div></div>
      <div className="container nav-wrap">
        <a className="brand" href="#inicio" aria-label="PRIME POOL SERVICE — home" onClick={closeMenu}>
          <span className="brand-mark"><Waves size={25} strokeWidth={2.3} aria-hidden="true" /></span>
          <span className="brand-name">PRIME POOL<span>SERVICE</span></span>
        </a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={menuOpen ? copy.nav.close : copy.nav.menu} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav id="primary-navigation" className={`navigation${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          {links.map(([href, label]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          <div className="nav-actions">
            <div className="language-switch" role="group" aria-label="Language">
              <button type="button" lang="en" aria-pressed={language === 'en'} onClick={() => { setLanguage('en'); closeMenu() }}>EN</button>
              <span aria-hidden="true">/</span>
              <button type="button" lang="es" aria-pressed={language === 'es'} onClick={() => { setLanguage('es'); closeMenu() }}>ES</button>
            </div>
            <a className="button button-dark nav-cta" href={whatsappLink(copy.whatsapp)} target="_blank" rel="noreferrer">{copy.nav.quote}<ArrowRight size={15} aria-hidden="true" /></a>
          </div>
        </nav>
      </div>
    </header>
  )
}

function App() {
  const { copy } = useLanguage()
  return (
    <>
      <Header />
      <main>
        <section className="hero" id="inicio">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-mark"><Droplets size={13} aria-hidden="true" /></span>{copy.hero.eyebrow}</p>
              <h1>{copy.hero.title}</h1>
              <p className="hero-description">{copy.hero.description}</p>
              <div className="hero-actions">
                <a className="button button-primary" href={whatsappLink(copy.whatsapp)} target="_blank" rel="noreferrer">{copy.hero.quote}<ArrowRight size={17} aria-hidden="true" /></a>
                <a className="text-link" href="#servicios">{copy.hero.services}<ArrowDown size={15} aria-hidden="true" /></a>
              </div>
              <div className="hero-rule" />
              <div className="hero-footnote"><span className="check-icon"><Check size={13} aria-hidden="true" /></span>{copy.hero.note}<a href={`tel:${phone}`}>+1 786-722-0121</a></div>
            </div>
            <div className="hero-visual">
              <div className="hero-image-wrap"><img src={photoPaths[0]} alt={copy.gallery.alts[0]} fetchPriority="high" /></div>
              <div className="image-caption"><span className="caption-icon"><Droplets size={16} aria-hidden="true" /></span><span><strong>PRIME POOL SERVICE</strong><small>{copy.hero.tagline}</small></span><span className="caption-number">01 / 03</span></div>
              <div className="visual-watermark" aria-hidden="true">PRIME<br />POOL</div>
            </div>
          </div>
          <div className="hero-bottom container"><span>{copy.hero.tagline}</span><span>MIAMI, FLORIDA <span className="scroll-cue">↓</span></span></div>
        </section>

        <section className="offer-band" aria-labelledby="offer-title">
          <div className="container offer-inner"><div className="offer-copy"><p className="eyebrow eyebrow-light">{copy.offer.eyebrow}</p><h2 id="offer-title">{copy.offer.title}</h2><p>{copy.offer.description}</p><small>{copy.offer.fine}</small></div><a className="button button-offer" href={whatsappLink(copy.whatsappOffer)} target="_blank" rel="noreferrer">{copy.offer.cta}<ArrowRight size={17} aria-hidden="true" /></a></div>
        </section>

        <section className="section services-section" id="servicios">
          <div className="container"><div className="section-heading"><p className="eyebrow">{copy.services.eyebrow}</p><h2>{copy.services.title}</h2><p>{copy.services.description}</p></div>
            <div className="services-grid">{copy.services.items.map(([title, description], index) => {
              const icons = [<Waves />, <Droplets />, <span className="chemical-icon">pH</span>, <span className="brush-icon">✳</span>, <Check />, <ArrowRight />]
              return <article className="service-item" key={title}><div className="service-item-top"><span className="service-icon">{icons[index]}</span><span className="service-index">0{index + 1}</span></div><h3>{title}</h3><p>{description}</p></article>
            })}</div>
          </div>
        </section>

        <section className="about-section" id="nosotros">
          <div className="container about-grid"><div className="about-image"><img src={`${publicBase}img/prime-pool-mark.jpg`} alt={copy.gallery.adAlt} loading="lazy" /><span className="image-stamp"><Waves size={17} aria-hidden="true" /> MIAMI · FL</span></div>
            <div className="about-copy"><p className="eyebrow">{copy.about.eyebrow}</p><h2>{copy.about.title}</h2><p className="about-description">{copy.about.description}</p><div className="promise-list">{copy.about.promises.map(([title, description], index) => <div className="promise" key={title}><span className="promise-num">0{index + 1}</span><div><h3>{title}</h3><p>{description}</p></div></div>)}</div><a className="text-link" href={`tel:${phone}`}>{copy.contact.phoneLabel}<ArrowRight size={15} aria-hidden="true" /></a></div>
          </div>
        </section>

        <section className="section gallery-section" id="galeria"><div className="container"><div className="gallery-heading"><div className="section-heading"><p className="eyebrow">{copy.gallery.eyebrow}</p><h2>{copy.gallery.title}</h2></div><p>{copy.gallery.description}</p></div><div className="gallery-grid">{photoPaths.map((path, index) => <figure className={`gallery-photo gallery-photo-${index + 1}`} key={`${path}-${index}`}><img src={path} alt={copy.gallery.alts[index]} loading="lazy" /><figcaption><span>0{index + 1}</span><span>PRIME POOL SERVICE</span></figcaption></figure>)}</div>
          <div className="video-feature"><div className="video-copy"><p className="eyebrow"><span className="eyebrow-mark"><Waves size={13} aria-hidden="true" /></span>{copy.gallery.videoEyebrow}</p><h3>{copy.gallery.videoTitle}</h3><p>{copy.gallery.videoDescription}</p><span className="video-meta"><span className="status-dot" /> {copy.gallery.videoLabel}</span></div><div className="video-frame"><video controls playsInline preload="metadata" poster={photoPaths[1]} aria-label={copy.gallery.videoLabel}><source src={`${publicBase}videos/pool-service.mp4`} type="video/mp4" />{copy.gallery.videoFallback}</video><span className="video-frame-label">PRIME POOL SERVICE <span>·</span> MIAMI, FL</span></div></div>
        </div></section>

        <section className="contact-section" id="contacto"><div className="container contact-grid"><div className="contact-copy"><p className="eyebrow eyebrow-light">{copy.contact.eyebrow}</p><h2>{copy.contact.title}</h2><p>{copy.contact.description}</p><p className="contact-area"><span className="status-dot" />{copy.footer.area}</p></div><div className="contact-card"><div className="contact-card-top"><span className="contact-symbol"><Droplets size={21} aria-hidden="true" /></span><span>PRIME POOL SERVICE</span></div><h3>{copy.contact.cardTitle}</h3><p>{copy.contact.cardText}</p><a className="contact-number" href={`tel:${phone}`}>+1 786-722-0121<ArrowRight size={18} aria-hidden="true" /></a><a className="button button-primary contact-button" href={whatsappLink(copy.whatsapp)} target="_blank" rel="noreferrer">{copy.contact.whatsapp}<ArrowRight size={16} aria-hidden="true" /></a></div></div></section>
      </main>

      <footer className="footer"><div className="container footer-main"><a className="brand brand-footer" href="#inicio"><span className="brand-mark"><Waves size={22} aria-hidden="true" /></span><span className="brand-name">PRIME POOL<span>SERVICE</span></span></a><p>{copy.footer.service}</p><a href={`tel:${phone}`} className="footer-phone">+1 786-722-0121</a></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} PRIME POOL SERVICE. {copy.footer.rights}</span><span>{copy.footer.area}</span></div></footer>
      <a className="floating-contact" href={whatsappLink(copy.whatsapp)} target="_blank" rel="noreferrer" aria-label={copy.floating}><span className="floating-dot" />{copy.nav.quote}<ArrowRight size={15} aria-hidden="true" /></a>
    </>
  )
}

export default App
