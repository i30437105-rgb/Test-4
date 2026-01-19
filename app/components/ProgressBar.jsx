'use client';
import { checkpoints, preCheckpointMessages, motivationalMessages } from '../data/gamification';

// SVG иконки для рубежей
function FlagIcon({ active }) {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <path d="M8 4v24M8 4h16l-4 6 4 6H8" 
        stroke={active ? "#22c55e" : "#444"} 
        strokeWidth="2" 
        fill={active ? "rgba(34,197,94,0.2)" : "none"}
      />
    </svg>
  );
}

function BicepIcon({ active }) {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <path d="M6 18c0-4 2-8 6-10s8 0 10 4c1 2 2 4 4 4h2c0 4-2 8-6 10s-8 0-10-4c-1-2-2-4-4-4H6z" 
        stroke={active ? "#eab308" : "#444"} 
        strokeWidth="2"
        fill={active ? "rgba(234,179,8,0.2)" : "none"}
      />
    </svg>
  );
}

function ShieldIcon({ active }) {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <path d="M16 4L6 8v8c0 6 4 10 10 12 6-2 10-6 10-12V8L16 4z" 
        stroke={active ? "#3b82f6" : "#444"} 
        strokeWidth="2"
        fill={active ? "rgba(59,130,246,0.2)" : "none"}
      />
      <path d="M12 16l3 3 5-6" 
        stroke={active ? "#3b82f6" : "#444"} 
        strokeWidth="2"
        fill="none"
      />
    </svg>
  );
}

function TrophyIcon({ active }) {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <path d="M10 6h12v8c0 4-2.5 7-6 7s-6-3-6-7V6z" 
        stroke={active ? "#ffd700" : "#444"} 
        strokeWidth="2"
        fill={active ? "rgba(255,215,0,0.3)" : "none"}
      />
      <path d="M10 9H7c-1 0-2 1-2 2v1c0 2 1.5 4 3 4h2" stroke={active ? "#ffd700" : "#444"} strokeWidth="2"/>
      <path d="M22 9h3c1 0 2 1 2 2v1c0 2-1.5 4-3 4h-2" stroke={active ? "#ffd700" : "#444"} strokeWidth="2"/>
      <rect x="13" y="21" width="6" height="3" fill={active ? "#ffd700" : "#444"}/>
      <rect x="11" y="24" width="10" height="2" rx="1" fill={active ? "#ffd700" : "#444"}/>
    </svg>
  );
}

export function ProgressBar({ currentQuestion, totalQuestions }) {
  const progress = (currentQuestion / totalQuestions) * 100;
  
  // Позиции чекпоинтов (в процентах)
  const checkpointPositions = [
    { pos: 0, icon: FlagIcon, question: 1 },
    { pos: 44, icon: BicepIcon, question: 11 },
    { pos: 76, icon: ShieldIcon, question: 19 },
    { pos: 100, icon: TrophyIcon, question: 25 }
  ];

  // Текущий и следующий чекпоинт
  const currentCheckpoint = checkpoints.filter(c => currentQuestion >= c.question).pop();
  const nextCheckpoint = checkpoints.find(c => c.question > currentQuestion);
  const questionsToNext = nextCheckpoint ? nextCheckpoint.question - currentQuestion : 0;

  return (
    <div style={{ marginBottom: '24px', paddingTop: '16px' }}>
      {/* Иконки и прогресс-бар */}
      <div style={{ position: 'relative', height: '48px', marginBottom: '16px' }}>
        {/* Линия между иконками */}
        <div style={{
          position: 'absolute',
          top: '15px',
          left: '16px',
          right: '16px',
          height: '6px',
          background: '#1a1a1a',
          borderRadius: '3px',
          zIndex: 0
        }} />
        
        {/* Заполненная часть линии */}
        <div style={{
          position: 'absolute',
          top: '15px',
          left: '16px',
          width: `calc(${Math.min(progress, 100)}% - 32px)`,
          height: '6px',
          background: 'linear-gradient(90deg, #22c55e 0%, #22c55e 45%, #eab308 45%, #eab308 77%, #3b82f6 77%, #3b82f6 100%)',
          borderRadius: '3px',
          zIndex: 1,
          transition: 'width 0.3s ease'
        }} />
        
        {/* Иконки */}
        {checkpointPositions.map((cp, idx) => {
          const IconComponent = cp.icon;
          const isActive = currentQuestion >= cp.question;
          return (
            <div key={idx} style={{
              position: 'absolute',
              left: `${cp.pos}%`,
              top: 0,
              transform: 'translateX(-50%)',
              zIndex: 2,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: isActive ? 'rgba(255,255,255,0.1)' : '#0a0a0a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: `2px solid ${isActive ? 'transparent' : '#333'}`,
                transition: 'all 0.3s ease'
              }}>
                <IconComponent active={isActive} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Строка 1: процент и номер вопроса */}
      <div style={{ fontSize: '13px', color: '#888', textAlign: 'left', marginBottom: '4px' }}>
        <span style={{ color: '#fff', fontWeight: 600 }}>{Math.round(progress)}%</span> пройдено • Вопрос {currentQuestion} из {totalQuestions}
      </div>

      {/* Строка 2: текущий уровень и до следующего рубежа */}
      {currentCheckpoint && (
        <div style={{ fontSize: '13px', color: '#888', textAlign: 'left' }}>
          Текущий уровень: <span style={{ color: '#22c55e' }}>{currentCheckpoint.title}</span>
          {nextCheckpoint && (
            <span>, до рубежа <span style={{ color: '#fff' }}>{nextCheckpoint.title}</span>: {questionsToNext} {questionsToNext === 1 ? 'вопрос' : questionsToNext < 5 ? 'вопроса' : 'вопросов'}</span>
          )}
        </div>
      )}
    </div>
  );
}

export function MotivationalMessage({ questionNumber }) {
  const preCheckpoint = preCheckpointMessages[questionNumber];
  const motivational = motivationalMessages[questionNumber];
  const message = preCheckpoint || motivational;
  
  if (!message) return null;
  
  const isPreCheckpoint = !!preCheckpoint;
  
  return (
    <div style={{
      padding: '16px 20px',
      background: isPreCheckpoint ? 'rgba(234, 179, 8, 0.1)' : 'rgba(66, 153, 225, 0.1)',
      border: `1px solid ${isPreCheckpoint ? 'rgba(234, 179, 8, 0.3)' : 'rgba(66, 153, 225, 0.3)'}`,
      borderRadius: '12px',
      fontSize: '14px',
      lineHeight: 1.6,
      color: isPreCheckpoint ? '#eab308' : '#4299e1'
    }}>
      {message}
    </div>
  );
}

export function CheckpointMessage({ checkpoint }) {
  return (
    <div style={{
      padding: '16px 20px',
      background: 'rgba(34, 197, 94, 0.1)',
      border: '1px solid rgba(34, 197, 94, 0.3)',
      borderRadius: '12px',
      fontSize: '14px',
      lineHeight: 1.6,
      color: '#22c55e'
    }}>
      🏆 Рубеж достигнут: <strong>{checkpoint.title}</strong>!
    </div>
  );
}
