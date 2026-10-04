import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Trophy, Flame, Timer, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEffects } from '../../services/audioService';

interface Question {
  text: string;
  options: number[];
  correctAnswer: number;
  storyContext: string;
}

export const SpeedMathSprint: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [timeLeft, setTimeLeft] = useState<number>(60);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [maxStreak, setMaxStreak] = useState<number>(0);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);

  const [highScore, setHighScore] = useState<number>(() => {
    return Number(localStorage.getItem('bumetika_math_sprint_highscore') || '0');
  });

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Generate dynamic contextual math question
  const generateQuestion = (): Question => {
    const types = ['add', 'sub', 'mul', 'div'];
    const type = types[Math.floor(Math.random() * types.length)];

    let text = '';
    let correctAnswer = 0;
    let storyContext = '';

    if (type === 'add') {
      const a = Math.floor(Math.random() * 45) + 12;
      const b = Math.floor(Math.random() * 35) + 8;
      correctAnswer = a + b;
      text = `${a} + ${b} = ?`;
      storyContext = `${a} bibit mahoni + ${b} bibit trembesi`;
    } else if (type === 'sub') {
      const b = Math.floor(Math.random() * 30) + 10;
      const ans = Math.floor(Math.random() * 40) + 15;
      const a = b + ans;
      correctAnswer = ans;
      text = `${a} - ${b} = ?`;
      storyContext = `${a} liter air tandon terpakai ${b} liter`;
    } else if (type === 'mul') {
      const a = Math.floor(Math.random() * 8) + 3;
      const b = Math.floor(Math.random() * 8) + 2;
      correctAnswer = a * b;
      text = `${a} × ${b} = ?`;
      storyContext = `${a} kelompok masing-masing mengumpulkan ${b} botol`;
    } else {
      const b = Math.floor(Math.random() * 7) + 2;
      const ans = Math.floor(Math.random() * 9) + 2;
      const a = b * ans;
      correctAnswer = ans;
      text = `${a} ÷ ${b} = ?`;
      storyContext = `${a} kg pupuk kompos dibagi rata ke ${b} petak kebun`;
    }

    // Generate 3 plausible distractors
    const optionsSet = new Set<number>([correctAnswer]);
    while (optionsSet.size < 4) {
      const offset = (Math.floor(Math.random() * 7) + 1) * (Math.random() > 0.5 ? 1 : -1);
      const fake = Math.max(1, correctAnswer + offset);
      optionsSet.add(fake);
    }

    const options = Array.from(optionsSet).sort(() => Math.random() - 0.5);

    return {
      text,
      options,
      correctAnswer,
      storyContext
    };
  };

  const startGame = () => {
    soundEffects.playTap();
    setIsPlaying(true);
    setTimeLeft(60);
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setCurrentQuestion(generateQuestion());
  };

  // Timer loop
  useEffect(() => {
    if (isPlaying && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            handleGameOver();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying]);

  const handleGameOver = () => {
    setIsPlaying(false);
    soundEffects.playSchoolBell();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  useEffect(() => {
    if (!isPlaying && score > highScore) {
      setHighScore(score);
      localStorage.setItem('bumetika_math_sprint_highscore', score.toString());
    }
  }, [isPlaying, score, highScore]);

  const handleAnswer = (chosen: number) => {
    if (!isPlaying || !currentQuestion || timeLeft <= 0) return;

    if (chosen === currentQuestion.correctAnswer) {
      soundEffects.playSuccess();
      const streakBonus = Math.floor(streak / 2) * 5;
      const pts = 10 + streakBonus;
      setScore(prev => prev + pts);
      setStreak(prev => {
        const next = prev + 1;
        if (next > maxStreak) setMaxStreak(next);
        return next;
      });
    } else {
      soundEffects.playError();
      setStreak(0);
    }

    setCurrentQuestion(generateQuestion());
  };

  // Tree evolution stage based on score
  const getTreeVisual = () => {
    if (score < 40) return { icon: '🌱', label: 'Tunas Harapan' };
    if (score < 90) return { icon: '🌿', label: 'Tanaman Muda Rindang' };
    if (score < 150) return { icon: '🪴', label: 'Pohon Hijau Tumbuh' };
    return { icon: '🌳', label: 'Pohon Raksasa Lestari' };
  };

  const tree = getTreeVisual();

  return (
    <div className="glass-panel" style={{
      maxWidth: '750px',
      margin: '0 auto',
      padding: '24px 20px',
      borderRadius: '24px',
      border: '1.5px solid var(--border-active)',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      background: 'radial-gradient(circle at 50% 20%, rgba(13, 56, 41, 0.8) 0%, rgba(4, 22, 16, 0.95) 100%)'
    }}>
      {/* Game Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '10px',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        paddingBottom: '14px'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="badge badge-sky">⏱️ SPRINT HITUNG CEPAT</span>
            <span className="badge badge-gold">TIDAK TERIKAT MISI</span>
          </div>
          <h2 style={{ fontSize: '1.4rem', color: '#fff', margin: '4px 0 0' }}>
            Numerasi Kilat Penjaga Bumi (60 Detik)
          </h2>
        </div>

        <div style={{
          background: 'rgba(253, 224, 71, 0.12)',
          border: '1px solid rgba(253, 224, 71, 0.3)',
          padding: '6px 14px',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          color: '#fde047',
          fontSize: '0.85rem',
          fontWeight: 700
        }}>
          <Trophy size={16} /> Rekor: {highScore}
        </div>
      </div>

      {!isPlaying && timeLeft === 60 && (
        <div style={{
          padding: '40px 20px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '16px'
        }}>
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '24px',
            background: 'linear-gradient(135deg, #0284c7, #38bdf8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2.5rem',
            boxShadow: '0 10px 25px rgba(2, 132, 199, 0.3)'
          }}>
            ⚡
          </div>

          <div>
            <h3 style={{ fontSize: '1.4rem', color: '#fff' }}>
              Pacu Kecepatan Berhitungmu!
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '500px', margin: '6px auto 0', lineHeight: 1.5 }}>
              Jawab soal hitung kontekstual lingkungan secepat mungkin dalam 60 detik.
              Semakin banyak jawaban benar beruntun (combo), pohon pohonmu akan tumbuh semakin besar!
            </p>
          </div>

          <button
            onClick={startGame}
            className="btn-primary"
            style={{ padding: '14px 32px', fontSize: '1.1rem', gap: '8px', marginTop: '10px' }}
          >
            <Play size={20} fill="#fff" /> Mulai Sprint 60 Detik
          </button>
        </div>
      )}

      {(isPlaying || timeLeft === 0) && (
        <>
          {/* HUD Status */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '10px',
            textAlign: 'center'
          }}>
            <div style={{ background: 'rgba(255,255,255,0.04)', padding: '10px', borderRadius: '12px' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>
                WAKTU
              </span>
              <div style={{
                fontSize: '1.4rem',
                fontWeight: 800,
                color: timeLeft <= 10 ? '#f43f5e' : '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px'
              }}>
                <Timer size={18} /> {timeLeft}s
              </div>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.04)', padding: '10px', borderRadius: '12px' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>
                SKOR
              </span>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--emerald-400)' }}>
                {score}
              </div>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.04)', padding: '10px', borderRadius: '12px' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>
                COMBO
              </span>
              <div style={{
                fontSize: '1.4rem',
                fontWeight: 800,
                color: streak >= 3 ? '#fde047' : '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px'
              }}>
                <Flame size={18} color={streak >= 3 ? '#fde047' : '#94a3b8'} /> {streak}x
              </div>
            </div>
          </div>

          {isPlaying && currentQuestion && (
            <div style={{
              background: 'rgba(0,0,0,0.4)',
              border: '2px solid rgba(56, 189, 248, 0.3)',
              borderRadius: '20px',
              padding: '24px 20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: '16px'
            }}>
              {/* Tree Status Indicator */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(16, 185, 129, 0.15)',
                border: '1px solid rgba(52, 211, 153, 0.3)',
                padding: '4px 14px',
                borderRadius: '16px',
                fontSize: '0.82rem',
                color: '#a7f3d0'
              }}>
                <span style={{ fontSize: '1.2rem' }}>{tree.icon}</span>
                <span>Pohonmu: <strong>{tree.label}</strong></span>
              </div>

              {/* Story Context & Math Problem */}
              <div>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  {currentQuestion.storyContext}
                </span>
                <div style={{
                  fontSize: '2.4rem',
                  fontWeight: 900,
                  color: '#fff',
                  letterSpacing: '1px',
                  margin: '8px 0'
                }}>
                  {currentQuestion.text}
                </div>
              </div>

              {/* 4 Answer Buttons */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '12px',
                width: '100%',
                maxWidth: '460px'
              }}>
                {currentQuestion.options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(opt)}
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      border: '2px solid rgba(56, 189, 248, 0.4)',
                      borderRadius: '16px',
                      padding: '16px',
                      color: '#fff',
                      fontSize: '1.5rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                      transition: 'transform 0.1s ease, background 0.1s ease'
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {timeLeft === 0 && (
            <div style={{
              background: 'rgba(0, 0, 0, 0.5)',
              border: '2px solid var(--sky-blue)',
              borderRadius: '20px',
              padding: '24px 20px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '16px'
            }}>
              <div style={{ fontSize: '3rem' }}>{tree.icon}</div>
              <div>
                <h3 style={{ fontSize: '1.5rem', color: '#fff', margin: 0 }}>
                  Sprint Selesai! Skor: {score} Poin
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '4px' }}>
                  Pohon yang berhasil kamu tumbuhkan: <strong>{tree.label}</strong>
                </p>
              </div>

              {score >= highScore && score > 0 && (
                <div style={{
                  color: '#fde047',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}>
                  <Sparkles size={16} /> REKOR BARU TERTINGGI!
                </div>
              )}

              <button
                onClick={startGame}
                className="btn-primary"
                style={{ padding: '12px 28px', fontSize: '1rem', gap: '8px' }}
              >
                <RotateCcw size={18} /> Coba Sprint Lagi
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};
