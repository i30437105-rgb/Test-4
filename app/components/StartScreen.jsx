'use client';

// SVG иконки для рубежей (серые, неактивные)
function FlagIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
      <path d="M8 4v24M8 4h16l-4 6 4 6H8" stroke="#666" strokeWidth="2" fill="rgba(102,102,102,0.1)"/>
    </svg>
  );
}

function BicepIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
      <path d="M6 18c0-4 2-8 6-10s8 0 10 4c1 2 2 4 4 4h2c0 4-2 8-6 10s-8 0-10-4c-1-2-2-4-4-4H6z" stroke="#666" strokeWidth="2" fill="rgba(102,102,102,0.1)"/>
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
      <path d="M16 4L6 8v8c0 6 4 10 10 12 6-2 10-6 10-12V8L16 4z" stroke="#666" strokeWidth="2" fill="rgba(102,102,102,0.1)"/>
      <path d="M12 16l3 3 5-6" stroke="#666" strokeWidth="2" fill="none"/>
    </svg>
  );
}

function TrophyIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
      <path d="M10 6h12v8c0 4-2.5 7-6 7s-6-3-6-7V6z" stroke="#666" strokeWidth="2" fill="rgba(102,102,102,0.1)"/>
      <path d="M10 9H7c-1 0-2 1-2 2v1c0 2 1.5 4 3 4h2" stroke="#666" strokeWidth="2"/>
      <path d="M22 9h3c1 0 2 1 2 2v1c0 2-1.5 4-3 4h-2" stroke="#666" strokeWidth="2"/>
      <rect x="13" y="21" width="6" height="3" fill="#666"/>
      <rect x="11" y="24" width="10" height="2" rx="1" fill="#666"/>
    </svg>
  );
}

export function StartScreen({ onStart }) {
  const icons = [FlagIcon, BicepIcon, ShieldIcon, TrophyIcon];

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      padding: '40px 20px', 
      background: 'linear-gradient(180deg, #0a0a0a 0%, #111 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Декоративные элементы */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '5%',
        width: '300px',
        height: '300px',
        background: 'radial-gradient(circle, rgba(34,197,94,0.05) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(60px)'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '10%',
        right: '5%',
        width: '350px',
        height: '350px',
        background: 'radial-gradient(circle, rgba(234,179,8,0.05) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(80px)'
      }} />

      <div style={{ maxWidth: '600px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        {/* Лейбл */}
        <div style={{ 
          fontFamily: 'monospace', 
          fontSize: '12px', 
          color: '#555', 
          letterSpacing: '3px', 
          marginBottom: '24px',
          textTransform: 'uppercase'
        }}>
          METHOD ZMS
        </div>

        {/* Заголовок */}
        <h1 style={{ 
          fontSize: 'clamp(28px, 6vw, 42px)', 
          fontWeight: 800, 
          marginBottom: '20px', 
          color: '#fff',
          lineHeight: 1.1
        }}>
          Краш-тест маркетинга
        </h1>

        {/* Дескриптор */}
        <p style={{ 
          fontSize: '16px', 
          color: '#999', 
          marginBottom: '32px',
          lineHeight: 1.6,
          maxWidth: '500px',
          margin: '0 auto 32px'
        }}>
          Этот тест снимет розовые очки. Он покажет, в каком именно узле вы теряете деньги прямо сейчас и что конкретно исправить сегодня, чтобы завтра продажи пошли вверх.
        </p>

        {/* Иконки с линией */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center',
          marginBottom: '32px',
          position: 'relative',
          padding: '0 20px'
        }}>
          {icons.map((IconComponent, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ 
                width: '44px', 
                height: '44px', 
                borderRadius: '50%', 
                background: '#1a1a1a', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                border: '2px solid #333',
                flexShrink: 0
              }}>
                <IconComponent />
              </div>
              {idx < icons.length - 1 && (
                <div style={{
                  width: '40px',
                  height: '3px',
                  background: '#333',
                  borderRadius: '2px',
                  margin: '0 -2px'
                }} />
              )}
            </div>
          ))}
        </div>

        {/* Булиты */}
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '12px', 
          marginBottom: '40px',
          textAlign: 'left',
          maxWidth: '400px',
          margin: '0 auto 40px'
        }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
            <span style={{ color: '#22c55e', fontSize: '18px', lineHeight: 1 }}>✓</span>
            <span style={{ fontSize: '14px', color: '#aaa', lineHeight: 1.4 }}>25 вопросов по принципу «Да/Нет»</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
            <span style={{ color: '#22c55e', fontSize: '18px', lineHeight: 1 }}>✓</span>
            <span style={{ fontSize: '14px', color: '#aaa', lineHeight: 1.4 }}>Проверка на трех уровнях — Стратегия, Лидген, Продажи</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
            <span style={{ color: '#22c55e', fontSize: '18px', lineHeight: 1 }}>✓</span>
            <span style={{ fontSize: '14px', color: '#aaa', lineHeight: 1.4 }}>Войдите в 36% тех, кто дошел до финиша и заслужил ранг «Целеустремленный лидер»</span>
          </div>
        </div>

        {/* Кнопка */}
        <button 
          onClick={onStart} 
          style={{ 
            padding: '18px 48px', 
            fontSize: '16px', 
            fontWeight: 700, 
            background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)', 
            color: '#fff', 
            border: 'none', 
            borderRadius: '12px', 
            cursor: 'pointer',
            fontFamily: 'inherit',
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 20px rgba(34, 197, 94, 0.3)'
          }}
          onMouseOver={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 6px 30px rgba(34, 197, 94, 0.4)';
          }}
          onMouseOut={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 4px 20px rgba(34, 197, 94, 0.3)';
          }}
        >
          Начать аудит →
        </button>
      </div>
    </div>
  );
}
