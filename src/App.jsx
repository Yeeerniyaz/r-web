import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CONTENT,
  INSTAGRAM_URL,
  LANGS,
  LANG_LABELS,
  PHONE_DISPLAY,
  PHONE_HREF,
  TIKTOK_URL,
  buildWhatsAppUrl,
} from './data/catalog.js';

function PlayIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function rbTrack(event, data = {}) {
  try {
    if (typeof window !== 'undefined' && window.goatcounter && typeof window.goatcounter.count === 'function') {
      const extra = data && (data.source || data.product || data.id) ? `/${data.source || data.product || data.id}` : '';
      window.goatcounter.count({ path: `banners/${event}${extra}`, title: `Royal Banners: ${event}`, event: true });
    }
  } catch {
    // ignore analytics errors
  }
}

function getInitialLang() {
  if (typeof window === 'undefined') return 'ru';
  const param = new URLSearchParams(window.location.search).get('lang');
  if (param && LANGS.includes(param)) return param;
  const saved = window.localStorage.getItem('rb_lang');
  if (saved && LANGS.includes(saved)) return saved;
  return 'ru';
}

export default function App() {
  const [lang, setLang] = useState(getInitialLang);
  const [activeSection, setActiveSection] = useState('overview');
  const [videoFilter, setVideoFilter] = useState('all');
  const [playingVideos, setPlayingVideos] = useState({});
  const [openFaq, setOpenFaq] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const heroVideoRef = useRef(null);

  const t = CONTENT[lang] || CONTENT.ru;

  // Interactive WhatsApp brief builder (100% static, zero fake prices)
  const [selectedCategoryId, setSelectedCategoryId] = useState('banners');
  const [dimensions, setDimensions] = useState('');
  const [needDesign, setNeedDesign] = useState(true);
  const [needInstall, setNeedInstall] = useState(true);
  const [comment, setComment] = useState('');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    try {
      window.localStorage.setItem('rb_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang, t.meta.title]);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq?.matches && heroVideoRef.current) {
      heroVideoRef.current.pause();
      setHeroPaused(true);
    }
  }, []);

  useEffect(() => {
    const sections = t.nav.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [t.nav]);

  const filteredVideos = useMemo(() => {
    if (videoFilter === 'all') return t.videos.items;
    return t.videos.items.filter((video) => video.category === videoFilter);
  }, [videoFilter, t.videos.items]);

  const selectedCategoryObj = useMemo(
    () => t.services.items.find((c) => c.id === selectedCategoryId) || t.services.items[0],
    [selectedCategoryId, t.services.items],
  );

  const quoteMessage = useMemo(
    () =>
      t.quote.buildMessage({
        category: selectedCategoryObj.title,
        dimensions,
        needDesign,
        needInstall,
        comment,
      }),
    [t.quote, selectedCategoryObj.title, dimensions, needDesign, needInstall, comment],
  );

  const togglePlayVideo = (id) => {
    rbTrack('video_play', { id, lang });
    setPlayingVideos((prev) => ({ ...prev, [id]: true }));
  };

  const toggleHeroVideo = () => {
    const video = heroVideoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setHeroPaused(false);
    } else {
      video.pause();
      setHeroPaused(true);
    }
  };

  return (
    <div className="rb-shell">
      {/* Desktop Left Royal Navy Rail */}
      <aside className="rb-rail" aria-label={t.brand.navAria}>
        <div>
          <a href="#overview" className="rb-brand">
            <span className="rb-crest">
              <img src="/assets/logo.svg" alt="Royal Banners" />
            </span>
            <span>
              <span className="rb-brand-name">
                ROYAL
                <br />
                BANNERS
              </span>
              <span className="rb-brand-city">{t.brand.city}</span>
            </span>
          </a>

          <div className="rb-lang-switch" role="group" aria-label={t.brand.langAria}>
            {LANGS.map((code) => (
              <button
                key={code}
                type="button"
                className={`rb-lang-btn${lang === code ? ' is-active' : ''}`}
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
              >
                {LANG_LABELS[code]}
              </button>
            ))}
          </div>

          <nav className="rb-rail-nav">
            {t.nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rb-rail-link${activeSection === item.id ? ' is-active' : ''}`}
              >
                <span className="rb-rail-num">{item.num}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
        </div>

        <div className="rb-rail-foot">
          <a href={PHONE_HREF} className="rb-rail-phone" onClick={() => rbTrack('phone_click', { location: 'rail' })}>
            {PHONE_DISPLAY}
          </a>
          <div className="rb-rail-note">{t.brand.railNote}</div>
          <a
            href={buildWhatsAppUrl(t.brand.railWaMsg)}
            target="_blank"
            rel="noreferrer"
            className="rb-btn-wa"
            onClick={() => rbTrack('service_wa_click', { location: 'rail' })}
          >
            {t.brand.railWaBtn}
          </a>
          <div className="rb-rail-socials">
            <a href={TIKTOK_URL} target="_blank" rel="noreferrer" onClick={() => rbTrack('tiktok_click', { location: 'rail' })}>
              TikTok @royal.banners
            </a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
              Instagram
            </a>
          </div>
        </div>
      </aside>

      {/* Mobile Sticky Header */}
      <header className="rb-mobile-bar">
        <div className="rb-mobile-top">
          <a href="#overview" className="rb-brand">
            <span className="rb-crest">
              <img src="/assets/logo.svg" alt="Royal Banners" />
            </span>
            <span className="rb-brand-name">ROYAL BANNERS</span>
          </a>
          <div className="rb-mobile-controls">
            <div className="rb-lang-switch rb-lang-switch-sm" role="group" aria-label={t.brand.langAria}>
              {LANGS.map((code) => (
                <button
                  key={code}
                  type="button"
                  className={`rb-lang-btn${lang === code ? ' is-active' : ''}`}
                  onClick={() => setLang(code)}
                  aria-pressed={lang === code}
                >
                  {LANG_LABELS[code]}
                </button>
              ))}
            </div>
            <a
              href={buildWhatsAppUrl(t.brand.mobileWaMsg)}
              target="_blank"
              rel="noreferrer"
              className="rb-btn-wa rb-btn-wa-sm"
            >
              WhatsApp
            </a>
          </div>
        </div>
        <nav className="rb-mobile-nav" aria-label={t.brand.mobileNavAria}>
          {t.nav.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.num} {item.label}
            </a>
          ))}
        </nav>
      </header>

      {/* Main Content */}
      <main className="rb-main">
        {/* 01. Cinematic Full-Bleed Royal Navy Hero */}
        <section id="overview" className="rb-hero">
          <div className="rb-hero-media" aria-hidden="true">
            <video
              ref={heroVideoRef}
              className="rb-hero-video"
              src="/assets/hero-bg.mp4"
              poster="/assets/hero-poster.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
            <div className="rb-hero-scrim" />
          </div>

          <button
            type="button"
            className="rb-hero-toggle"
            onClick={toggleHeroVideo}
            aria-label={heroPaused ? t.hero.playVideo : t.hero.pauseVideo}
          >
            {heroPaused ? t.hero.playVideo : t.hero.pauseVideo}
          </button>

          <div className="rb-hero-inner">
            <div>
              <div className="rb-eyebrow">{t.hero.eyebrow}</div>
              <h1>{t.hero.title}</h1>
              <p className="rb-hero-lead">{t.hero.lead}</p>
              <div className="rb-hero-actions">
                <a
                  href={buildWhatsAppUrl(t.hero.ctaWaMsg)}
                  target="_blank"
                  rel="noreferrer"
                  className="rb-btn-wa"
                >
                  {t.hero.ctaWa}
                </a>
                <a href="#videos" className="rb-btn-hero-outline">
                  {t.hero.ctaVideos}
                </a>
              </div>
            </div>

            <div className="rb-kpi-list" aria-label={t.brand.heroAria}>
              {t.hero.kpis.map((kpi) => (
                <div key={kpi.label} className="rb-kpi-row">
                  <span>{kpi.label}</span>
                  <strong>{kpi.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust Strip: Clients & Payment Options */}
        <section className="rb-trust-strip" aria-label={t.trust.clientsLabel}>
          <div className="rb-trust-col">
            <span className="rb-trust-kicker">{t.trust.clientsLabel}</span>
            <div className="rb-trust-clients">
              {t.trust.clients.map((client) => (
                <span key={client} className="rb-trust-client">
                  {client}
                </span>
              ))}
              <a href="#videos" className="rb-trust-cases-link">
                {t.trust.casesLink}
              </a>
            </div>
          </div>
          <div className="rb-trust-col rb-trust-col-pay">
            <span className="rb-trust-kicker">{t.trust.payLabel}</span>
            <div className="rb-trust-badges">
              {t.trust.payments.map((pay) => (
                <span key={pay} className="rb-trust-badge">
                  {pay}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Daylight vs Night Architectural Showcase Split */}
        <section className="rb-contrast" aria-label={t.brand.contrastAria}>
          <div className="rb-day-band">
            <figure className="rb-contrast-figure">
              <picture>
                <source srcSet="/assets/workshop.webp" type="image/webp" />
                <img
                  src="/assets/workshop.jpg"
                  alt={t.contrast.day.alt}
                  loading="lazy"
                  className="rb-contrast-img"
                />
              </picture>
              <figcaption>{t.contrast.day.caption}</figcaption>
            </figure>
            <div className="rb-band-body">
              <div className="rb-band-kicker">{t.contrast.day.kicker}</div>
              <h2>{t.contrast.day.title}</h2>
              <p>{t.contrast.day.desc}</p>
            </div>
          </div>

          <div className="rb-night-band">
            <figure className="rb-contrast-figure">
              <picture>
                <source srcSet="/assets/facade.webp" type="image/webp" />
                <img
                  src="/assets/facade.jpg"
                  alt={t.contrast.night.alt}
                  loading="lazy"
                  className="rb-contrast-img"
                />
              </picture>
              <figcaption>{t.contrast.night.caption}</figcaption>
            </figure>
            <div className="rb-band-body">
              <div className="rb-band-kicker">{t.contrast.night.kicker}</div>
              <h2>{t.contrast.night.title}</h2>
              <p>{t.contrast.night.desc}</p>
            </div>
          </div>
        </section>

        {/* 02. Services Catalog */}
        <section id="services" className="rb-section">
          <div className="rb-sec-head">
            <div>
              <div className="rb-sec-num">{t.services.num}</div>
              <h2>{t.services.title}</h2>
            </div>
            <div className="rb-sec-note">{t.services.note}</div>
          </div>

          <div className="rb-services-grid">
            {t.services.items.map((cat) => (
              <article key={cat.id} className="rb-service-card">
                <div>
                  <div className="rb-service-top">
                    <span>
                      {cat.num} / {cat.mode.toUpperCase()}
                    </span>
                    <span className="rb-service-lead">{cat.leadTime}</span>
                  </div>
                  <h3>{cat.title}</h3>
                  {cat.priceFrom && <div className="rb-service-price">{cat.priceFrom}</div>}
                  <p className="rb-service-desc">{cat.shortDesc}</p>
                  <ul className="rb-service-list">
                    {cat.services.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <a
                  href={buildWhatsAppUrl(t.services.waTemplate(cat.title))}
                  target="_blank"
                  rel="noreferrer"
                  className="rb-service-cta"
                  onClick={() => rbTrack('service_wa_click', { service: cat.id, lang })}
                >
                  <span>{t.services.cta}</span>
                  <span aria-hidden="true">→</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* 03. Real TikTok Work Videos */}
        <section id="videos" className="rb-section rb-section-tinted">
          <div className="rb-sec-head">
            <div>
              <div className="rb-sec-num">{t.videos.num}</div>
              <h2>{t.videos.title}</h2>
            </div>
            <a href={TIKTOK_URL} target="_blank" rel="noreferrer" className="rb-btn-navy">
              {t.videos.tiktokBtn}
            </a>
          </div>

          <div className="rb-filter-row" role="tablist" aria-label={t.brand.filterAria}>
            {t.videos.filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={videoFilter === filter.id}
                className={`rb-filter-btn${videoFilter === filter.id ? ' is-active' : ''}`}
                onClick={() => setVideoFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="rb-video-grid">
            {filteredVideos.map((video) => {
              const isPlaying = Boolean(playingVideos[video.id]);
              return (
                <article key={video.id} className="rb-video-card">
                  <div className="rb-video-stage">
                    {isPlaying ? (
                      <video
                        src={video.src}
                        poster={video.poster}
                        controls
                        autoPlay
                        playsInline
                        preload="none"
                      />
                    ) : (
                      <button
                        type="button"
                        className="rb-video-trigger"
                        onClick={() => togglePlayVideo(video.id)}
                        aria-label={t.videos.playAria(video.title)}
                      >
                        <img
                          src={video.poster}
                          alt={video.title}
                          loading="lazy"
                          className="rb-video-poster"
                        />
                        <span className="rb-video-scrim">
                          <span className="rb-play-circle">
                            <PlayIcon />
                          </span>
                        </span>
                      </button>
                    )}
                  </div>

                  <div className="rb-video-body">
                    <div>
                      <div className="rb-video-meta">
                        <span>
                          {video.num} / {video.categoryLabel}
                        </span>
                        <span>TIKTOK</span>
                      </div>
                      <h3 className="rb-video-title">{video.title}</h3>
                    </div>

                    <a
                      href={buildWhatsAppUrl(t.videos.waTemplate(video.title))}
                      target="_blank"
                      rel="noreferrer"
                      className="rb-video-wa"
                    >
                      {t.videos.waCta}
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 04. Static WhatsApp Quote Builder */}
        <section id="quote" className="rb-section">
          <div className="rb-sec-head">
            <div>
              <div className="rb-sec-num">{t.quote.num}</div>
              <h2>{t.quote.title}</h2>
            </div>
            <div className="rb-sec-note">{t.quote.note}</div>
          </div>

          <div className="rb-quote-grid">
            <div className="rb-form-card">
              <div className="rb-field">
                <label htmlFor="rb-category">{t.quote.categoryLabel}</label>
                <select
                  id="rb-category"
                  className="rb-select"
                  value={selectedCategoryId}
                  onChange={(e) => setSelectedCategoryId(e.target.value)}
                >
                  {t.services.items.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.title} ({cat.leadTime})
                    </option>
                  ))}
                </select>
              </div>

              <div className="rb-field">
                <label htmlFor="rb-dimensions">{t.quote.dimensionsLabel}</label>
                <input
                  id="rb-dimensions"
                  type="text"
                  className="rb-input"
                  placeholder={t.quote.dimensionsPlaceholder}
                  value={dimensions}
                  onChange={(e) => setDimensions(e.target.value)}
                />
              </div>

              <div className="rb-checks">
                <label className="rb-check">
                  <input
                    type="checkbox"
                    checked={needDesign}
                    onChange={(e) => setNeedDesign(e.target.checked)}
                  />
                  <span>{t.quote.designCheck}</span>
                </label>
                <label className="rb-check">
                  <input
                    type="checkbox"
                    checked={needInstall}
                    onChange={(e) => setNeedInstall(e.target.checked)}
                  />
                  <span>{t.quote.installCheck}</span>
                </label>
              </div>

              <div className="rb-field">
                <label htmlFor="rb-comment">{t.quote.commentLabel}</label>
                <textarea
                  id="rb-comment"
                  rows={3}
                  className="rb-textarea"
                  placeholder={t.quote.commentPlaceholder}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
              </div>
            </div>

            <div className="rb-preview-card">
              <div>
                <div className="rb-preview-kicker">
                  {t.quote.previewKicker} · {PHONE_DISPLAY}
                </div>
                <pre className="rb-preview-text">{quoteMessage}</pre>
              </div>

              <a
                href={buildWhatsAppUrl(quoteMessage)}
                target="_blank"
                rel="noreferrer"
                className="rb-btn-wa"
                onClick={() => rbTrack('quote_submit_wa', { service: selectedCategoryId, lang })}
              >
                {t.quote.submitWa}
              </a>
            </div>
          </div>
        </section>

        {/* 05. Process Steps */}
        <section id="process" className="rb-section rb-section-tinted">
          <div className="rb-sec-head">
            <div>
              <div className="rb-sec-num">{t.process.num}</div>
              <h2>{t.process.title}</h2>
            </div>
          </div>

          <div className="rb-steps-grid">
            {t.process.steps.map((step) => (
              <div key={step.step} className="rb-step-card">
                <div className="rb-step-num">{step.step}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 06. FAQ */}
        <section id="faq" className="rb-section">
          <div className="rb-sec-head">
            <div>
              <div className="rb-sec-num">{t.faq.num}</div>
              <h2>{t.faq.title}</h2>
            </div>
          </div>

          <div className="rb-faq-list">
            {t.faq.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="rb-faq-item">
                  <button
                    type="button"
                    className="rb-faq-q"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && <p className="rb-faq-a">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </section>

        {/* Footer */}
        <footer className="rb-footer">
          <div>
            <strong>ROYAL BANNERS</strong> · {t.footer.tagline} ·{' '}
            <a href={PHONE_HREF} onClick={() => rbTrack('phone_click', { location: 'footer' })}>
              {PHONE_DISPLAY}
            </a>
          </div>
          <div className="rb-footer-links">
            <a href={buildWhatsAppUrl(t.footer.waMsg)} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <a href={TIKTOK_URL} target="_blank" rel="noreferrer">
              TikTok
            </a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href="https://nrty.dev" target="_blank" rel="noreferrer">
              NRTY.DEV
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
