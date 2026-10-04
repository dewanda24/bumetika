import React, { useState } from 'react';
import { UserProgress } from '../../types/mission';
import { resetProgress } from '../../services/storage';
import { 
  Monitor, RefreshCcw, Download, BookOpen, Play, 
  Sparkles, Clock, Users, Award, ShieldAlert,
  Lock, KeyRound, Check, LogOut, CheckCircle2,
  Printer, FileSpreadsheet, X
} from 'lucide-react';

interface TeacherScreenProps {
  userProgress: UserProgress;
  onProgressReset: (fresh: UserProgress) => void;
  onLaunchClassroomSession: (chapterId: number) => void;
}

export const TeacherScreen: React.FC<TeacherScreenProps> = ({
  userProgress,
  onProgressReset,
  onLaunchClassroomSession
}) => {
  const [selectedClassroomChapter, setSelectedClassroomChapter] = useState<number>(1);
  const [isIfpActive, setIsIfpActive] = useState<boolean>(() => {
    return document.body.classList.contains('ifp-mode');
  });

  const [confirmReset, setConfirmReset] = useState<boolean>(false);
  const [exportToast, setExportToast] = useState<string | null>(null);
  const [showPrintReport, setShowPrintReport] = useState<boolean>(false);

  // GAP-05: PIN Protection for Teacher Screen
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('bumetika_teacher_auth') === 'true';
  });
  const [enteredPin, setEnteredPin] = useState<string>('');
  const [pinError, setPinError] = useState<string>('');

  const correctPin = localStorage.getItem('bumetika_teacher_pin') || '1234';

  const handleVerifyPin = (pinToTest?: string) => {
    const pin = pinToTest !== undefined ? pinToTest : enteredPin;
    if (pin === correctPin) {
      setIsAuthenticated(true);
      sessionStorage.setItem('bumetika_teacher_auth', 'true');
      setPinError('');
    } else {
      setPinError('PIN salah! Silakan masukkan 4-digit PIN guru.');
      setEnteredPin('');
    }
  };

  const handleKeypadPress = (val: string) => {
    setPinError('');
    if (val === 'C') {
      setEnteredPin('');
    } else if (val === 'OK') {
      handleVerifyPin();
    } else {
      if (enteredPin.length < 6) {
        const next = enteredPin + val;
        setEnteredPin(next);
        if (next.length === 4) {
          handleVerifyPin(next);
        }
      }
    }
  };

  const handleLockPanel = () => {
    sessionStorage.removeItem('bumetika_teacher_auth');
    setIsAuthenticated(false);
    setEnteredPin('');
    setPinError('');
  };

  const toggleIfpMode = () => {
    if (isIfpActive) {
      document.body.classList.remove('ifp-mode');
      setIsIfpActive(false);
    } else {
      document.body.classList.add('ifp-mode');
      setIsIfpActive(true);
    }
  };

  const handleExecuteReset = () => {
    const fresh = resetProgress();
    onProgressReset(fresh);
    setConfirmReset(false);
  };

  const handleExportData = () => {
    const blob = new Blob([JSON.stringify(userProgress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bumetika_audit_kelas_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setExportToast('File JSON audit kelas berhasil diunduh!');
    setTimeout(() => setExportToast(null), 3500);
  };

  // GAP-28: Export Data to CSV for Excel
  const handleExportCSV = () => {
    const chapters = [
      { id: 1, name: 'Bab 1 — Sensus Hijau (Bilangan Cacah s.d. 100.000)' },
      { id: 2, name: 'Bab 2 — Jadwal Penjaga Kebun (KPK & FPB)' },
      { id: 3, name: 'Bab 3 — Laboratorium Takaran (Pecahan Eco-Enzyme)' },
      { id: 4, name: 'Bab 4 — Kebun Sekolah (Keliling Pagar Bambu)' },
      { id: 5, name: 'Bab 5 — Selamatkan Lahan (Luas Kisi Resapan)' },
      { id: 6, name: 'Bab 6 — Air Harus Mengalir (Sudut Busur Derajat)' },
      { id: 7, name: 'Bab 7 — Desainer Sekolah (Ciri Bangun Datar)' },
      { id: 8, name: 'Bab 8 — Detektif Sampah (Turus & Diagram Batang)' },
      { id: 9, name: 'Bab 9 — Satu Juta Kebaikan (Operasi Hitung Jutaan)' }
    ];

    const rows = [
      ['REKAP CAPAIAN NUMERASI LINGKUNGAN BUMETIKA v2'],
      ['Tanggal Unduh', new Date().toLocaleDateString('id-ID')],
      [],
      ['No', 'Bab & Materi', 'Status Bab', 'Tahap Progres'],
      ...chapters.map(c => {
        const isUnlocked = userProgress.unlockedChapters.includes(c.id);
        const activeStep = userProgress.activeStepPerChapter[c.id] ?? 0;
        return [
          c.id,
          `"${c.name}"`,
          isUnlocked ? 'Terbuka / Selesai' : 'Terkunci',
          `Step ${activeStep + 1}`
        ];
      }),
      [],
      ['REKAP SKOR 5 PILAR ADIWIYATA'],
      ['Pilar Eksplorasi', userProgress.scores.eksplorasi],
      ['Pilar Pemahaman', userProgress.scores.pemahaman],
      ['Pilar Strategi', userProgress.scores.strategi],
      ['Pilar Kolaborasi', userProgress.scores.kolaborasi],
      ['Pilar Aksi Lingkungan', userProgress.scores.aksi],
      ['TOTAL SKOR KELAS', 
        userProgress.scores.eksplorasi +
        userProgress.scores.pemahaman +
        userProgress.scores.strategi +
        userProgress.scores.kolaborasi +
        userProgress.scores.aksi
      ]
    ];

    const csvContent = '\uFEFF' + rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rekap_nilai_bumetika_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    setExportToast('File CSV Rekap Nilai berhasil diunduh untuk Excel!');
    setTimeout(() => setExportToast(null), 3500);
  };

  // If not authenticated, show PIN Gate
  if (!isAuthenticated) {
    return (
      <div style={{
        maxWidth: '480px',
        margin: '40px auto 80px',
        padding: '0 16px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '20px'
      }}>
        <div className="glass-panel-elevated" style={{
          width: '100%',
          padding: '36px 28px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '20px',
          textAlign: 'center'
        }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: 'rgba(16, 185, 129, 0.15)',
            border: '2px solid var(--emerald-400)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Lock size={32} color="#34d399" />
          </div>

          <div>
            <span className="badge badge-sky" style={{ marginBottom: '8px' }}>AKSES TERBATAS GURU</span>
            <h2 style={{ fontSize: '1.5rem', color: '#fff', margin: '6px 0' }}>Autentikasi Pendidik</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Masukkan 4-digit PIN Guru untuk mengelola sesi IFP dan data kelas.
            </p>
          </div>

          {/* PIN Dots indicator */}
          <div style={{ display: 'flex', gap: '14px', margin: '8px 0' }}>
            {[0, 1, 2, 3].map(idx => (
              <div
                key={idx}
                style={{
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  border: '2px solid var(--emerald-400)',
                  background: enteredPin.length > idx ? 'var(--emerald-400)' : 'transparent',
                  transition: 'all 0.2s ease'
                }}
              />
            ))}
          </div>

          {pinError && (
            <div style={{ color: '#fda4af', fontSize: '0.85rem', background: 'rgba(244,63,94,0.15)', padding: '6px 14px', borderRadius: '8px' }}>
              {pinError}
            </div>
          )}

          {/* Numeric Touch Keypad for IFP */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '10px',
            width: '100%',
            maxWidth: '280px'
          }}>
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'OK'].map(key => (
              <button
                key={key}
                onClick={() => handleKeypadPress(key)}
                className={key === 'OK' ? 'btn-primary' : 'btn-secondary'}
                style={{
                  height: '52px',
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 0
                }}
              >
                {key}
              </button>
            ))}
          </div>

          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
            💡 <em>PIN bawaan sekolah: <strong>1234</strong></em>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      maxWidth: '960px',
      margin: '0 auto',
      padding: '24px 16px 80px',
      display: 'flex',
      flexDirection: 'column',
      gap: '24px'
    }}>
      {/* Header with Lock Button */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <span className="badge badge-sky" style={{ marginBottom: '6px' }}>PANEL GURU & KELAS</span>
          <h1 style={{ fontSize: '2.2rem', color: '#fff' }}>Mode Pendidik & IFP Interaktif</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Kelola sesi pembelajaran kelas 80 menit, aktifkan mode layar sentuh papan tulis interaktif (IFP), dan pantau capaian numerasi lingkungan.
          </p>
        </div>
        <button
          onClick={handleLockPanel}
          className="btn-secondary"
          style={{ padding: '8px 14px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px' }}
          title="Kunci kembali panel guru"
        >
          <LogOut size={16} /> Kunci Panel
        </button>
      </div>

      {/* Export Toast Notification */}
      {exportToast && (
        <div style={{
          background: 'rgba(16, 185, 129, 0.2)',
          border: '1px solid var(--emerald-400)',
          color: '#6ee7b7',
          padding: '12px 18px',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          fontSize: '0.9rem',
          animation: 'fadeIn 0.3s ease'
        }}>
          <CheckCircle2 size={18} /> {exportToast}
        </div>
      )}

      {/* ========================================================
          HERO: CLASSROOM LEARNING SESSION 80-MENIT LAUNCHER
      ======================================================== */}
      <div className="glass-panel-elevated" style={{
        padding: '32px 24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: '-40px', right: '-40px',
          width: '180px', height: '180px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(16, 185, 129, 0.4), transparent 70%)',
          pointerEvents: 'none'
        }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '14px' }}>
          <div>
            <span className="badge badge-gold" style={{ marginBottom: '8px' }}>
              JOYFUL LEARNING — SESI LENGKAP KELAS
            </span>
            <h2 style={{ fontSize: '1.8rem', color: '#fff', lineHeight: 1.2 }}>
              Sesi Pembelajaran Kelas 80 Menit di IFP
            </h2>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', maxWidth: '640px', marginTop: '6px' }}>
              Membimbing kelas tahap demi tahap: Mood Check (3m) → Pre-Assessment (7m) → Tim 5 Peran (5m) → Icebreaker (5m) → Eksplorasi (12m) → Main Game di IFP (15m) → Misi Meja (18m) → Showtime (7m) → Post-Assessment (8m).
            </p>
          </div>
          <Clock size={40} color="#34d399" />
        </div>

        {/* Chapter Selector Dropdown */}
        <div style={{
          background: 'rgba(0,0,0,0.35)',
          padding: '16px 20px',
          borderRadius: '16px',
          border: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '14px'
        }}>
          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--emerald-300)', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
              PILIH BAB YANG AKAN DIAJARKAN DI KELAS HARI INI:
            </label>
            <select
              value={selectedClassroomChapter}
              onChange={(e) => setSelectedClassroomChapter(Number(e.target.value))}
              style={{
                background: 'rgba(255,255,255,0.08)',
                color: '#fff',
                border: '1px solid var(--border-active)',
                borderRadius: '10px',
                padding: '10px 14px',
                fontSize: '1rem',
                fontFamily: 'inherit',
                outline: 'none',
                minWidth: '280px'
              }}
            >
              <option value={1} style={{ background: '#0b241c' }}>Bab 1 — Sensus Hijau (Bilangan Cacah s.d. 100.000)</option>
              <option value={2} style={{ background: '#0b241c' }}>Bab 2 — Jadwal Penjaga Kebun (KPK & FPB)</option>
              <option value={3} style={{ background: '#0b241c' }}>Bab 3 — Laboratorium Takaran (Pecahan Eco-Enzyme)</option>
              <option value={4} style={{ background: '#0b241c' }}>Bab 4 — Kebun Sekolah (Keliling Pagar Bambu)</option>
              <option value={5} style={{ background: '#0b241c' }}>Bab 5 — Selamatkan Lahan (Luas Kisi Resapan ≥60%)</option>
              <option value={6} style={{ background: '#0b241c' }}>Bab 6 — Air Harus Mengalir (Sudut Busur Derajat)</option>
              <option value={7} style={{ background: '#0b241c' }}>Bab 7 — Desainer Sekolah (Ciri Bangun Datar)</option>
              <option value={8} style={{ background: '#0b241c' }}>Bab 8 — Detektif Sampah (Turus & Diagram Batang)</option>
              <option value={9} style={{ background: '#0b241c' }}>Bab 9 — Satu Juta Kebaikan (Operasi Hitung Jutaan)</option>
            </select>
          </div>

          <button
            onClick={() => onLaunchClassroomSession(selectedClassroomChapter)}
            className="btn-primary"
            style={{
              padding: '14px 28px',
              fontSize: '1.05rem',
              boxShadow: '0 8px 24px rgba(16, 185, 129, 0.4)'
            }}
          >
            <Play size={18} fill="#fff" /> Luncurkan Sesi Kelas 80 Menit di Layar IFP
          </button>
        </div>
      </div>

      {/* IFP Mode Toggle Card */}
      <div className="glass-panel" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            width: '52px',
            height: '52px',
            borderRadius: '14px',
            background: isIfpActive ? 'linear-gradient(135deg, #10b981, #059669)' : 'rgba(255,255,255,0.06)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Monitor size={28} color={isIfpActive ? '#fff' : '#94a3b8'} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.2rem', color: '#fff' }}>Mode IFP (Interactive Flat Panel)</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Membesarkan target sentuh, tombol interaksi, dan font untuk papan tulis pintar di depan kelas.
            </p>
          </div>
        </div>

        <button
          onClick={toggleIfpMode}
          className={isIfpActive ? 'btn-primary' : 'btn-secondary'}
          style={{ padding: '12px 20px', fontSize: '0.95rem' }}
        >
          {isIfpActive ? '✓ Mode IFP Aktif' : 'Aktifkan Mode IFP'}
        </button>
      </div>

      {/* Curriculum Matrix Summary */}
      <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <BookOpen size={24} color="#34d399" />
          <h3 style={{ fontSize: '1.2rem', color: '#fff' }}>Matriks 9 Bab Kurikulum BUMETIKA v2</h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '10px' }}>
          {[
            { ch: 1, title: 'Sensus Hijau', math: 'Bilangan Cacah s.d. 100.000', eco: 'Pemetaan Aset Tanaman' },
            { ch: 2, title: 'Jadwal Penjaga Kebun', math: 'KPK & FPB', eco: 'Manajemen Air & Bibit' },
            { ch: 3, title: 'Laboratorium Takaran', math: 'Pecahan Biasa & Senilai', eco: 'Eco-Enzyme Sisa Buah' },
            { ch: 4, title: 'Kebun Sekolah', math: 'Keliling Bangun Datar', eco: 'Pagar Perlindungan Bambu' },
            { ch: 5, title: 'Selamatkan Lahan', math: 'Luas & Kisi Satuan (≥60%)', eco: 'Resapan Air Cegah Banjir' },
            { ch: 6, title: 'Air Harus Mengalir', math: 'Busur Sudut & Derajat', eco: 'Pemanenan Air Hujan' },
            { ch: 7, title: 'Desainer Sekolah', math: 'Sifat Geometri Datar', eco: 'Rumah Kompos Kayu Bekas' },
            { ch: 8, title: 'Detektif Sampah', math: 'Statistika, Turus, & Diagram', eco: 'Audit Kantin Bebas Plastik' },
            { ch: 9, title: 'Satu Juta Kebaikan', math: 'Operasi Bilangan s.d. 1 Juta', eco: 'Green Budgeting Sekolah' },
          ].map(item => (
            <div
              key={item.ch}
              style={{
                background: 'rgba(255,255,255,0.03)',
                padding: '12px',
                borderRadius: '8px',
                border: '1px solid var(--border-subtle)',
                fontSize: '0.85rem'
              }}
            >
              <strong style={{ color: '#fff', display: 'block' }}>Bab {item.ch}: {item.title}</strong>
              <span style={{ color: 'var(--emerald-400)', display: 'block', fontSize: '0.8rem' }}>📐 {item.math}</span>
              <span style={{ color: 'var(--text-dim)', fontSize: '0.75rem' }}>🌱 {item.eco}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Actions: Export Data, Print View & Reset (GAP-28) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
        {/* Export CSV & JSON */}
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h4 style={{ color: '#fff', fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FileSpreadsheet size={18} color="#34d399" /> Unduh Rekap Data
          </h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Unduh rekap nilai numerasi dalam format CSV untuk Excel atau format JSON lengkap.
          </p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button onClick={handleExportCSV} className="btn-primary" style={{ flex: 1, padding: '10px', fontSize: '0.85rem' }}>
              <Download size={14} /> Unduh CSV (Excel)
            </button>
            <button onClick={handleExportData} className="btn-secondary" style={{ padding: '10px 14px', fontSize: '0.85rem' }}>
              JSON
            </button>
          </div>
        </div>

        {/* Print Portfolio Report */}
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h4 style={{ color: '#fff', fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Printer size={18} color="#38bdf8" /> Portofolio Siap Cetak
          </h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Lihat lembar rapor capaian 9 bab dan 5 pilar adiwiyata dengan kop resmi untuk dicetak.
          </p>
          <button 
            onClick={() => setShowPrintReport(true)} 
            className="btn-secondary" 
            style={{ padding: '10px', fontSize: '0.85rem', borderColor: 'rgba(56, 189, 248, 0.4)' }}
          >
            🖨️ Buka Lembar Cetak
          </button>
        </div>

        {/* Reset Progress */}
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h4 style={{ color: '#fff', fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <RefreshCcw size={18} color="#f43f5e" /> Mulai Sesi Baru / Reset
          </h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Hapus data progress lokal untuk digunakan oleh rombongan belajar atau kelas baru.
          </p>

          {!confirmReset ? (
            <button
              onClick={() => setConfirmReset(true)}
              style={{
                background: 'rgba(244, 63, 94, 0.15)',
                color: '#fda4af',
                border: '1px solid rgba(244, 63, 94, 0.3)',
                padding: '10px',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.85rem'
              }}
            >
              Reset Data Progress Kelas
            </button>
          ) : (
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={handleExecuteReset}
                style={{
                  flex: 1,
                  background: '#f43f5e',
                  color: '#fff',
                  padding: '8px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.8rem'
                }}
              >
                Ya, Hapus Semua
              </button>
              <button
                onClick={() => setConfirmReset(false)}
                className="btn-secondary"
                style={{ flex: 1, padding: '8px', fontSize: '0.8rem' }}
              >
                Batal
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Printable Classroom Portfolio Report Modal (GAP-28) */}
      {showPrintReport && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.85)',
          backdropFilter: 'blur(8px)',
          zIndex: 100,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '20px',
          overflowY: 'auto'
        }}>
          {/* Modal Top Control Bar */}
          <div style={{
            maxWidth: '800px',
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '16px'
          }}>
            <button
              onClick={() => window.print()}
              className="btn-primary"
              style={{ padding: '10px 20px', fontSize: '0.9rem', gap: '8px' }}
            >
              <Printer size={16} /> Cetak Dokumen Sekarang
            </button>
            <button
              onClick={() => setShowPrintReport(false)}
              className="btn-secondary"
              style={{ padding: '8px 14px', fontSize: '0.85rem' }}
            >
              <X size={16} /> Tutup
            </button>
          </div>

          {/* Printable White Sheet Document */}
          <div style={{
            maxWidth: '800px',
            width: '100%',
            background: '#ffffff',
            color: '#0f172a',
            borderRadius: '12px',
            padding: '40px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
            fontFamily: 'serif'
          }}>
            {/* School Header */}
            <div style={{ textAlign: 'center', borderBottom: '3px double #0f172a', paddingBottom: '16px', marginBottom: '24px' }}>
              <h3 style={{ margin: 0, fontSize: '1.1rem', letterSpacing: '1px', textTransform: 'uppercase' }}>
                KEMENTERIAN PENDIDIKAN, KEBUDAYAAN, RISET, DAN TEKNOLOGI
              </h3>
              <h2 style={{ margin: '4px 0', fontSize: '1.4rem', fontWeight: 800 }}>
                PORTOFOLIO NUMERASI LINGKUNGAN HIDUP — BUMETIKA v2
              </h2>
              <p style={{ margin: 0, fontSize: '0.9rem', fontStyle: 'italic', color: '#475569' }}>
                Kurikulum Merdeka • Pembelajaran Kontekstual Adiwiyata & Matematika Terapan
              </p>
            </div>

            {/* Class Info Meta */}
            <table style={{ width: '100%', marginBottom: '20px', fontSize: '0.95rem', borderCollapse: 'collapse' }}>
              <tbody>
                <tr>
                  <td style={{ width: '18%', fontWeight: 700, padding: '4px 0' }}>Rombel / Kelas</td>
                  <td style={{ width: '32%', padding: '4px 0' }}>: Kelas IV (Empat) SD</td>
                  <td style={{ width: '18%', fontWeight: 700, padding: '4px 0' }}>Tanggal Cetak</td>
                  <td style={{ width: '32%', padding: '4px 0' }}>: {new Date().toLocaleDateString('id-ID', { dateStyle: 'full' })}</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: 700, padding: '4px 0' }}>Status Belajar</td>
                  <td style={{ padding: '4px 0' }}>: {userProgress.unlockedChapters.length} dari 9 Bab Terbuka</td>
                  <td style={{ fontWeight: 700, padding: '4px 0' }}>Total Skor Adiwiyata</td>
                  <td style={{ padding: '4px 0' }}>: <strong>{userProgress.scores.eksplorasi + userProgress.scores.pemahaman + userProgress.scores.strategi + userProgress.scores.kolaborasi + userProgress.scores.aksi} Poin</strong></td>
                </tr>
              </tbody>
            </table>

            {/* 9 Chapters Progress Table */}
            <h4 style={{ fontSize: '1.05rem', margin: '16px 0 8px', borderBottom: '1px solid #cbd5e1', paddingBottom: '4px' }}>
              A. Rekap Capaian 9 Bab Numerasi Lingkungan
            </h4>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', marginBottom: '24px' }}>
              <thead>
                <tr style={{ background: '#f1f5f9', borderBottom: '2px solid #94a3b8' }}>
                  <th style={{ padding: '8px', border: '1px solid #cbd5e1', width: '35px', textAlign: 'center' }}>No</th>
                  <th style={{ padding: '8px', border: '1px solid #cbd5e1', textAlign: 'left' }}>Bab & Topik Numerasi</th>
                  <th style={{ padding: '8px', border: '1px solid #cbd5e1', width: '110px', textAlign: 'center' }}>Status</th>
                  <th style={{ padding: '8px', border: '1px solid #cbd5e1', width: '100px', textAlign: 'center' }}>Progres</th>
                  <th style={{ padding: '8px', border: '1px solid #cbd5e1', width: '100px', textAlign: 'center' }}>Paraf Guru</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { id: 1, title: 'Bab 1 — Sensus Hijau (Nilai Tempat s.d. 100.000)' },
                  { id: 2, title: 'Bab 2 — Jadwal Penjaga Kebun (KPK & FPB Kalender)' },
                  { id: 3, title: 'Bab 3 — Laboratorium Takaran (Pecahan & Rasio Eco-Enzyme)' },
                  { id: 4, title: 'Bab 4 — Kebun Sekolah (Keliling Pagar Bambu)' },
                  { id: 5, title: 'Bab 5 — Selamatkan Lahan (Luas Kisi Resapan ≥60%)' },
                  { id: 6, title: 'Bab 6 — Air Harus Mengalir (Sudut Busur Derajat)' },
                  { id: 7, title: 'Bab 7 — Desainer Sekolah (Ciri Bangun Datar & Poligon)' },
                  { id: 8, title: 'Bab 8 — Detektif Sampah (Turus & Diagram Batang)' },
                  { id: 9, title: 'Bab 9 — Satu Juta Kebaikan (Operasi Hitung Jutaan)' }
                ].map(item => {
                  const isDone = userProgress.unlockedChapters.includes(item.id);
                  const stepIdx = userProgress.activeStepPerChapter[item.id] ?? 0;
                  return (
                    <tr key={item.id}>
                      <td style={{ padding: '6px', border: '1px solid #cbd5e1', textAlign: 'center' }}>{item.id}</td>
                      <td style={{ padding: '6px', border: '1px solid #cbd5e1' }}>{item.title}</td>
                      <td style={{ padding: '6px', border: '1px solid #cbd5e1', textAlign: 'center', color: isDone ? '#059669' : '#64748b', fontWeight: 600 }}>
                        {isDone ? '✓ TUNTAS' : 'BELUM'}
                      </td>
                      <td style={{ padding: '6px', border: '1px solid #cbd5e1', textAlign: 'center' }}>
                        Step {stepIdx + 1}
                      </td>
                      <td style={{ padding: '6px', border: '1px solid #cbd5e1', textAlign: 'center' }}></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {/* 5 Pillars Table */}
            <h4 style={{ fontSize: '1.05rem', margin: '16px 0 8px', borderBottom: '1px solid #cbd5e1', paddingBottom: '4px' }}>
              B. Nilai Perolehan 5 Pilar Karakter Adiwiyata
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '10px', marginBottom: '32px', textAlign: 'center' }}>
              <div style={{ border: '1px solid #cbd5e1', borderRadius: '6px', padding: '10px' }}>
                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>EKSPLORASI</div>
                <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#059669' }}>{userProgress.scores.eksplorasi}</div>
              </div>
              <div style={{ border: '1px solid #cbd5e1', borderRadius: '6px', padding: '10px' }}>
                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>PEMAHAMAN</div>
                <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0284c7' }}>{userProgress.scores.pemahaman}</div>
              </div>
              <div style={{ border: '1px solid #cbd5e1', borderRadius: '6px', padding: '10px' }}>
                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>STRATEGI</div>
                <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#d97706' }}>{userProgress.scores.strategi}</div>
              </div>
              <div style={{ border: '1px solid #cbd5e1', borderRadius: '6px', padding: '10px' }}>
                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>KOLABORASI</div>
                <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#7c3aed' }}>{userProgress.scores.kolaborasi}</div>
              </div>
              <div style={{ border: '1px solid #cbd5e1', borderRadius: '6px', padding: '10px' }}>
                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>AKSI NYATA</div>
                <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#e11d48' }}>{userProgress.scores.aksi}</div>
              </div>
            </div>

            {/* Signature Block */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px', padding: '0 20px', fontSize: '0.9rem' }}>
              <div style={{ textAlign: 'center' }}>
                <div>Mengetahui,</div>
                <div>Kepala Sekolah</div>
                <div style={{ height: '60px' }} />
                <div style={{ borderBottom: '1px solid #0f172a', width: '180px', margin: '0 auto' }}></div>
                <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '4px' }}>NIP. .....................................</div>
              </div>

              <div style={{ textAlign: 'center' }}>
                <div>Guru Kelas / Fasilitator Numerasi</div>
                <div>SD Negeri Adiwiyata</div>
                <div style={{ height: '60px' }} />
                <div style={{ borderBottom: '1px solid #0f172a', width: '180px', margin: '0 auto' }}></div>
                <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '4px' }}>NIP. .....................................</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
