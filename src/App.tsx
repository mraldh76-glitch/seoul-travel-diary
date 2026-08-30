import React, { useState } from 'react';
import './App.css';

export default function App() {
  const [currentDay, setCurrentDay] = useState(null);
  const [likes, setLikes] = useState({});
  const [comments, setComments] = useState({});
  const [commentText, setCommentText] = useState('');
  const [activeCommentDay, setActiveCommentDay] = useState(null);

  const days = [
    {
      id: 1,
      number: '01',
      dayEn: 'Arrival & First Impressions',
      dayAr: 'الوصول والانطباعات الأولى',
      dateEn: 'Tuesday',
      dateAr: 'الثلاثاء',
      date: 'June 1, 2026',
      emoji: '✈️',
      stops: [
        { num: '01', nameEn: 'Incheon International Airport', nameAr: 'مطار إنتشيون الدولي', desc: 'وصول الوفد الاقتصادي الإماراتي إلى سيول. استقبال حار من فريق Metabuild.' },
        { num: '02', nameEn: 'City Orientation', nameAr: 'جولة استكشافية', desc: 'استكشاف حي جانغن وشوارع سيول الحيوية.' },
        { num: '03', nameEn: 'Welcome Dinner', nameAr: 'عشاء الترحيب', desc: 'عشاء تقليدي كوري مع فريق Metabuild.' }
      ],
      recap: ['✈️ Arrival', '🏨 Settle', '🌆 Explore', '🍜 Dining']
    },
    {
      id: 2,
      number: '02',
      dayEn: 'Cultural Heritage & Nature',
      dayAr: 'التراث الثقافي والطبيعة',
      dateEn: 'Wednesday',
      dateAr: 'الأربعاء',
      date: 'June 2, 2026',
      emoji: '🌸',
      stops: [
        { num: '01', nameEn: 'Gyeongbokgung Palace', nameAr: 'قصر جيونغبوك الملكي', desc: 'القصر الملكي التاريخي مع عرض حرس الشرف التقليدي.' },
        { num: '02', nameEn: 'Cherry Blossoms & Temples', nameAr: 'زهور الكرز والمعابد', desc: 'جولة في الحدائق الخضراء ومعابد بوذية تقليدية.' },
        { num: '03', nameEn: 'Traditional Korean BBQ', nameAr: 'شواء كوري تقليدي', desc: 'تجربة الشواء الكوري الأصلي مع أطباق جانبية متنوعة' }
      ],
      recap: ['🏯 Palace', '🌸 Nature', '🏯 Temple', '🍖 BBQ']
    },
    {
      id: 3,
      number: '03',
      dayEn: 'Island Adventure',
      dayAr: 'مغامرة جزرية',
      dateEn: 'Thursday',
      dateAr: 'الخميس',
      date: 'June 3, 2026',
      emoji: '🚢',
      stops: [
        { num: '01', nameEn: 'Nami Island Ferry', nameAr: 'عبّارة جزيرة ناميو', desc: 'رحلة بحرية هادئة إلى جزيرة ناميو الشهيرة.' },
        { num: '02', nameEn: 'Nami Island Park', nameAr: 'حديقة جزيرة ناميو', desc: 'استكشاف الجزيرة بأشجارها الصنوبية وممشاها الجميل.' },
        { num: '03', nameEn: 'Contemporary Art Gallery', nameAr: 'معرض الفن المعاصر', desc: 'معارض فنية تجمع بين الفن الحديث والمنحوتات الكلاسيكية.' }
      ],
      recap: ['🚢 Journey', '🌲 Nature', '🎨 Art', '🍱 Dining']
    },
    {
      id: 4,
      number: '04',
      dayEn: 'AI Innovation & Korea\'s AX Playbook',
      dayAr: 'ابتكار الذكاء الاصطناعي',
      dateEn: 'Thursday',
      dateAr: 'الأربعاء',
      date: 'June 4, 2026',
      emoji: '🤖',
      stops: [
        { num: '01', nameEn: 'Hipertech', nameAr: 'شركة هايبرتك', desc: 'شركة تقنية كورية متخصصة في حلول البرمجيات.' },
        { num: '02', nameEn: 'Rainbow Brain', nameAr: 'شركة رينبو برين', desc: 'شركة متخصصة في الذكاء الاصطناعي والتكنولوجيا التعليمية.' },
        { num: '03', nameEn: 'MCCAAi - AI Vision Intelligence', nameAr: 'MCCAAi — ذكاء الرؤية', desc: 'شركة متخصصة في تقنيات الذكاء الاصطناعي للإعلانات المرئية.' },
        { num: '04', nameEn: 'Ki Vision - Smart Surveillance', nameAr: 'Ki Vision — المراقبة الذكية', desc: 'منصة مراقبة ذكية متكاملة بالذكاء الاصطناعي.' },
        { num: '05', nameEn: 'Korea\'s AX Playbook - Prof. Kunwoo Kim', nameAr: 'محاضرة: منهجية التحول بالذكاء الاصطناعي', desc: 'محاضرة استثنائية عن نموذج AX الثلاثي وخارطة الطريق 100 يوم للإمارات.' }
      ],
      recap: ['💻 Tech', '🤖 AI', '🎓 Keynote', '🇦🇪 Vision']
    },
    {
      id: 5,
      number: '05',
      dayEn: 'Metabuild & Royal Heritage',
      dayAr: 'Metabuild والتراث الملكي',
      dateEn: 'Friday',
      dateAr: 'الجمعة',
      date: 'June 5, 2026',
      emoji: '👑',
      stops: [
        { num: '01', nameEn: 'Metabuild DX-AX Innovation', nameAr: 'Metabuild — حلول الابتكار', desc: 'عرض شامل من شركة Metabuild لوفد الاقتصادي الإماراتي الرسمي.' },
        { num: '🍛', nameEn: 'Saffron Indian Restaurant', nameAr: 'مطعم زعفران الهندي', desc: 'وجبة غداء هندية فاخرة مع الكاري والنان البنجابي' },
        { num: '02', nameEn: 'Jogyesa Temple', nameAr: 'معبد جوجيسا البوذي', desc: 'أقدم معبد بوذي في سيول برحاب هادئة وعمارة تقليدية.' },
        { num: '03', nameEn: 'Deoksugung Palace', nameAr: 'قصر دوكسوجونج الملكي', desc: 'القصر الملكي التاريخي بعمارته المزدوجة والكلاسيكية.' }
      ],
      recap: ['🏢 Metabuild', '🏯 Temple', '👑 Palace', '🇦🇪 Partnership']
    }
  ];

  const toggleLike = (dayId) => {
    setLikes(prev => ({
      ...prev,
      [dayId]: !prev[dayId]
    }));
  };

  const addComment = (dayId) => {
    if (!commentText.trim()) return;
    setComments(prev => ({
      ...prev,
      [dayId]: [...(prev[dayId] || []), { text: commentText, time: new Date().toLocaleDateString('ar') }]
    }));
    setCommentText('');
  };

  return (
    <div className="app">
      {/* HERO */}
      <section className="hero">
        <div className="hero-badge">· SEOUL TRAVEL DIARY ·</div>
        <h1 className="hero-title">SEOUL</h1>
        <h2 className="hero-subtitle">سيول</h2>
        <div className="hero-line"></div>
        <div className="hero-flags">🇰🇷 🤝 🇦🇪</div>
        <div className="hero-meta">
          <span>June 2026</span>
          <span>5 Days</span>
          <span>UAE Economic Delegation</span>
        </div>
      </section>

      {/* NAVIGATION */}
      <nav className="nav">
        {days.map(day => (
          <button key={day.id} className="nav-btn" onClick={() => setCurrentDay(day.id)}>
            Day {day.number}
          </button>
        ))}
      </nav>

      {/* DAYS GRID */}
      <section className="days-grid">
        {days.map((day, idx) => (
          <article key={day.id} className={`day-card ${idx % 2 === 0 ? 'light' : 'dark'}`}>
            <div className="day-header">
              <span className="day-number">{day.number}</span>
              <h2 className="day-title-en">{day.dayEn}</h2>
              <h3 className="day-title-ar">{day.dayAr}</h3>
              <p className="day-date">📍 {day.date}</p>
            </div>

            <div className="day-content">
              {day.stops.map((stop, i) => (
                <div key={i} className="stop-item">
                  <span className="stop-num">{stop.num}</span>
                  <div className="stop-details">
                    <h4 className="stop-name-en">{stop.nameEn}</h4>
                    <h5 className="stop-name-ar">{stop.nameAr}</h5>
                    <p className="stop-desc">{stop.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="day-recap">
              {day.recap.map((item, i) => (
                <span key={i} className="recap-badge">{item}</span>
              ))}
            </div>

            <div className="day-footer">
              <div className="day-actions">
                <button className={`like-btn ${likes[day.id] ? 'liked' : ''}`} onClick={() => toggleLike(day.id)}>
                  {likes[day.id] ? '❤️' : '🤍'} Like
                </button>
                <button className="comment-btn" onClick={() => setActiveCommentDay(activeCommentDay === day.id ? null : day.id)}>
                  💬 Comments
                </button>
              </div>

              {activeCommentDay === day.id && (
                <div className="comments-section">
                  <div className="comment-input">
                    <input
                      type="text"
                      placeholder="Add your comment..."
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addComment(day.id)}
                    />
                    <button onClick={() => addComment(day.id)}>Send</button>
                  </div>
                  <div className="comments-list">
                    {comments[day.id]?.map((comment, i) => (
                      <div key={i} className="comment">
                        <p>{comment.text}</p>
                        <span className="comment-date">{comment.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </article>
        ))}
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-flags">🇰🇷 🤝 🇦🇪</div>
          <h2 className="footer-title">SEOUL TRAVEL DIARY</h2>
          <p className="footer-subtitle">سيول ✨ June 2026</p>
          <p className="footer-meta">UAE Economic Delegation</p>
        </div>
      </footer>
    </div>
  );
}
