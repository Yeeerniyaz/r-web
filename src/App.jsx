import { useEffect, useMemo, useState } from 'react';
import {
  CATEGORIES,
  FAQ_ITEMS,
  INSTAGRAM_URL,
  NAV_ITEMS,
  PHONE_DISPLAY,
  PHONE_HREF,
  PROCESS_STEPS,
  TIKTOK_URL,
  VIDEO_FILTERS,
  WORK_VIDEOS,
  buildWhatsAppUrl,
} from './data/catalog.js';

function PlayIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState('overview');
  const [videoFilter, setVideoFilter] = useState('all');
  const [playingVideos, setPlayingVideos] = useState({});
  const [openFaq, setOpenFaq] = useState(0);

  // Interactive WhatsApp brief builder (100% static, zero fake prices)
  const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0].title);
  const [dimensions, setDimensions] = useState('');
  const [needMeasure, setNeedMeasure] = useState(true);
  const [needInstall, setNeedInstall] = useState(true);
  const [comment, setComment] = useState('');

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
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
  }, []);

  const filteredVideos = useMemo(() => {
    if (videoFilter === 'all') return WORK_VIDEOS;
    return WORK_VIDEOS.filter((video) => video.category === videoFilter);
  }, [videoFilter]);

  const quoteMessage = useMemo(() => {
    const lines = [
      'Здравствуйте! Хочу узнать стоимость в Royal Banners.',
      `Направление: ${selectedCategory}`,
    ];
    if (dimensions.trim()) {
      lines.push(`Примерные размеры: ${dimensions.trim()}`);
    }
    lines.push(`Бесплатный замер в Алматы: ${needMeasure ? 'нужен' : 'не нужен'}`);
    lines.push(`Монтаж на объекте: ${needInstall ? 'нужен' : 'только изготовление'}`);
    if (comment.trim()) {
      lines.push(`Комментарий: ${comment.trim()}`);
    }
    return lines.join('\n');
  }, [selectedCategory, dimensions, needMeasure, needInstall, comment]);

  const togglePlayVideo = (id) => {
    setPlayingVideos((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="rb-shell">
      {/* Desktop Left Royal Navy Rail */}
      <aside className="rb-rail" aria-label="Навигация по сайту Royal Banners">
        <div>
          <a href="#overview" className="rb-brand">
            <span className="rb-crest">
              <img src="/assets/logo.svg" alt="Логотип Royal Banners" />
            </span>
            <span>
              <span className="rb-brand-name">ROYAL<br />BANNERS</span>
              <span className="rb-brand-city">АЛМАТЫ · ЦЕХ</span>
            </span>
          </a>

          <nav className="rb-rail-nav">
            {NAV_ITEMS.map((item) => (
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
          <a href={PHONE_HREF} className="rb-rail-phone">
            {PHONE_DISPLAY}
          </a>
          <div className="rb-rail-note">Алматы · Бесплатный замер · Цены в WhatsApp</div>
          <a
            href={buildWhatsAppUrl('Здравствуйте! Подскажите, пожалуйста, стоимость изготовления наружной рекламы.')}
            target="_blank"
            rel="noreferrer"
            className="rb-btn-wa"
          >
            Рассчитать в WhatsApp
          </a>
          <div className="rb-rail-socials">
            <a href={TIKTOK_URL} target="_blank" rel="noreferrer">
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
          <a
            href={buildWhatsAppUrl('Здравствуйте! Хочу узнать стоимость вывески или баннера.')}
            target="_blank"
            rel="noreferrer"
            className="rb-btn-wa"
            style={{ padding: '9px 14px', fontSize: '13px' }}
          >
            WhatsApp
          </a>
        </div>
        <nav className="rb-mobile-nav" aria-label="Разделы">
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.num} {item.label}
            </a>
          ))}
        </nav>
      </header>

      {/* Main Content */}
      <main className="rb-main">
        {/* 01. Hero + Daylight/Night Split */}
        <section id="overview" className="rb-hero">
          <div>
            <div className="rb-eyebrow">НАРУЖНАЯ РЕКЛАМА ПОЛНОГО ЦИКЛА · АЛМАТЫ</div>
            <h1>Заметные вывески для бизнеса днём и ночью</h1>
            <p className="rb-hero-lead">
              Изготавливаем баннеры, световые лайтбоксы IP67, фасадные вывески, объемные 3D-буквы и
              сварные металлокаркасы в собственном цеху без посредников. Точную стоимость рассчитываем
              напрямую в WhatsApp по размерам и фото фасада.
            </p>
            <div className="rb-hero-actions">
              <a
                href={buildWhatsAppUrl('Здравствуйте! Нужен расчёт стоимости наружной рекламы в Алматы.')}
                target="_blank"
                rel="noreferrer"
                className="rb-btn-wa"
              >
                Узнать цену в WhatsApp
              </a>
              <a href="#videos" className="rb-btn-outline">
                Смотреть видео работ (6)
              </a>
            </div>
          </div>

          <div className="rb-kpi-list" aria-label="Ключевые условия">
            <div className="rb-kpi-row">
              <span>СРОК ПРОИЗВОДСТВА</span>
              <strong>1–5 ДНЕЙ</strong>
            </div>
            <div className="rb-kpi-row">
              <span>ВЫЕЗД НА ЗАМЕР</span>
              <strong>БЕСПЛАТНО В АЛМАТЫ</strong>
            </div>
            <div className="rb-kpi-row">
              <span>ГАРАНТИЯ</span>
              <strong>12 МЕСЯЦЕВ</strong>
            </div>
            <div className="rb-kpi-row">
              <span>РАСЧЁТ ЦЕНЫ</span>
              <strong>ТОЛЬКО В WHATSAPP</strong>
            </div>
          </div>
        </section>

        {/* Daylight vs Night Facade Architectural Contrast */}
        <section className="rb-contrast" aria-label="Дневные и ночные конструкции">
          <div className="rb-day-band">
            <div className="rb-band-kicker">ДНЕВНОЙ ФАСАД</div>
            <h2>Баннеры, композитные фризы, витрины и каркасы</h2>
            <p>
              Чёткая широкоформатная печать на литом баннере и сетке, аккуратная оклейка стёкол и
              сварные металлокаркасы с антикоррозийной грунтовкой под климат Алматы.
            </p>
          </div>
          <div className="rb-night-band">
            <div className="rb-band-kicker">НОЧНАЯ ПОДСВЕТКА</div>
            <h2>Лайтбоксы IP67 и объемные 3D-буквы</h2>
            <p>
              Равномерное свечение без тёмных пятен, влагозащищённые светодиоды и блоки питания,
              лицевая или контражурная подсветка с подключением на фасаде.
            </p>
          </div>
        </section>

        {/* 02. Services Catalog */}
        <section id="services" className="rb-section">
          <div className="rb-sec-head">
            <div>
              <div className="rb-sec-num">02 / КАТАЛОГ ПРОИЗВОДСТВА</div>
              <h2>Шесть направлений собственного цеха</h2>
            </div>
            <div className="rb-sec-note">Прямой расчёт цены по каждой позиции в WhatsApp</div>
          </div>

          <div className="rb-services-grid">
            {CATEGORIES.map((cat) => (
              <article key={cat.id} className="rb-service-card">
                <div>
                  <div className="rb-service-top">
                    <span>
                      {cat.num} / {cat.mode.toUpperCase()}
                    </span>
                    <span className="rb-service-lead">{cat.leadTime}</span>
                  </div>
                  <h3>{cat.title}</h3>
                  <p className="rb-service-desc">{cat.shortDesc}</p>
                  <ul className="rb-service-list">
                    {cat.services.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    `Здравствуйте! Интересует направление «${cat.title}». Подскажите, пожалуйста, ориентировочную стоимость и сроки.`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="rb-service-cta"
                >
                  <span>Узнать цену в WhatsApp</span>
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
              <div className="rb-sec-num">03 / ВИДЕО РЕАЛЬНЫХ РАБОТ</div>
              <h2>Съемки из цеха и с монтажей в Алматы</h2>
            </div>
            <a href={TIKTOK_URL} target="_blank" rel="noreferrer" className="rb-btn-navy">
              Все ролики в TikTok @royal.banners →
            </a>
          </div>

          <div className="rb-filter-row" role="tablist" aria-label="Фильтр видео по категориям">
            {VIDEO_FILTERS.map((filter) => (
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
                        aria-label={`Воспроизвести видео: ${video.title}`}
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
                        <span>{video.num} / {video.categoryLabel}</span>
                        <span>TIKTOK</span>
                      </div>
                      <h3 className="rb-video-title">{video.title}</h3>
                    </div>

                    <a
                      href={buildWhatsAppUrl(
                        `Здравствуйте! Посмотрел(а) видео «${video.title}» на сайте banners.nrty.dev. Хочу рассчитать похожий проект.`,
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="rb-video-wa"
                    >
                      Рассчитать похожий проект в WhatsApp →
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
              <div className="rb-sec-num">04 / БЫСТРЫЙ ЗАПРОС РАСЧЁТА</div>
              <h2>Соберите заявку и отправьте в WhatsApp</h2>
            </div>
            <div className="rb-sec-note">Без шаблонных прайсов — считаем точно под ваш фасад</div>
          </div>

          <div className="rb-quote-grid">
            <div className="rb-form-card">
              <div className="rb-field">
                <label htmlFor="rb-category">Что нужно изготовить</label>
                <select
                  id="rb-category"
                  className="rb-select"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.title}>
                      {cat.title} ({cat.leadTime})
                    </option>
                  ))}
                </select>
              </div>

              <div className="rb-field">
                <label htmlFor="rb-dimensions">Примерные размеры (если известны)</label>
                <input
                  id="rb-dimensions"
                  type="text"
                  className="rb-input"
                  placeholder="Например: 3 × 1.2 м или фасад магазина"
                  value={dimensions}
                  onChange={(e) => setDimensions(e.target.value)}
                />
              </div>

              <div className="rb-checks">
                <label className="rb-check">
                  <input
                    type="checkbox"
                    checked={needMeasure}
                    onChange={(e) => setNeedMeasure(e.target.checked)}
                  />
                  <span>Нужен бесплатный замер в Алматы</span>
                </label>
                <label className="rb-check">
                  <input
                    type="checkbox"
                    checked={needInstall}
                    onChange={(e) => setNeedInstall(e.target.checked)}
                  />
                  <span>Нужен монтаж на объекте</span>
                </label>
              </div>

              <div className="rb-field">
                <label htmlFor="rb-comment">Комментарий или адрес объекта</label>
                <textarea
                  id="rb-comment"
                  rows={3}
                  className="rb-textarea"
                  placeholder="Например: световые буквы с контражуром, 1-й этаж, район Абая"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
              </div>
            </div>

            <div className="rb-preview-card">
              <div>
                <div className="rb-preview-kicker">ГОТОВОЕ СООБЩЕНИЕ ДЛЯ WHATSAPP · {PHONE_DISPLAY}</div>
                <pre className="rb-preview-text">{quoteMessage}</pre>
              </div>

              <a
                href={buildWhatsAppUrl(quoteMessage)}
                target="_blank"
                rel="noreferrer"
                className="rb-btn-wa"
              >
                Отправить запрос в WhatsApp →
              </a>
            </div>
          </div>
        </section>

        {/* 05. Process Steps */}
        <section id="process" className="rb-section rb-section-tinted">
          <div className="rb-sec-head">
            <div>
              <div className="rb-sec-num">05 / ЭТАПЫ РАБОТЫ</div>
              <h2>От сообщения в WhatsApp до готовой вывески</h2>
            </div>
          </div>

          <div className="rb-steps-grid">
            {PROCESS_STEPS.map((step) => (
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
              <div className="rb-sec-num">06 / ЧАСТЫЕ ВОПРОСЫ</div>
              <h2>Условия заказа, сроки и гарантия</h2>
            </div>
          </div>

          <div className="rb-faq-list">
            {FAQ_ITEMS.map((item, idx) => {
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
            <strong>ROYAL BANNERS</strong> · Наружная реклама в Алматы ·{' '}
            <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
          </div>
          <div className="rb-footer-links">
            <a
              href={buildWhatsAppUrl('Здравствуйте! Хочу проконсультироваться по наружной рекламе.')}
              target="_blank"
              rel="noreferrer"
            >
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
