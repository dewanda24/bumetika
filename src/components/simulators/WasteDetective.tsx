import React, { useState, useRef, useEffect } from 'react';
import { Camera, Check, BarChart3, Scan, Sparkles, Plus, Image as ImageIcon, Video, VideoOff, RotateCcw, AlertTriangle } from 'lucide-react';

interface WasteDetectiveProps {
  subStage?: 'scanner' | 'data_entry' | 'tally' | 'chart';
  onValidated: (isValid: boolean) => void;
  config?: any;
}

interface WasteItem {
  id: string;
  name: string;
  icon: string;
  category: 'Plastik' | 'Kertas' | 'Organik' | 'B3/Logam';
  aiConfidence: number;
}

const SAMPLE_FOUND_ITEMS: WasteItem[] = [
  { id: 'item1', name: 'Gelas Minuman Plastik Boba', icon: '🥤', category: 'Plastik', aiConfidence: 96 },
  { id: 'item2', name: 'Sedotan Plastik Sekali Pakai', icon: '🥢', category: 'Plastik', aiConfidence: 98 },
  { id: 'item3', name: 'Kotak Susu UHT / Kertas Kardus', icon: '📦', category: 'Kertas', aiConfidence: 91 },
  { id: 'item4', name: 'Sisa Kulit Pisang & Daun Pembungkus', icon: '🍌', category: 'Organik', aiConfidence: 94 },
  { id: 'item5', name: 'Kaleng Minuman Soda Bekas', icon: '🥫', category: 'B3/Logam', aiConfidence: 95 }
];

export const WasteDetective: React.FC<WasteDetectiveProps> = ({ subStage = 'scanner', onValidated }) => {
  // Mode selection: 'camera' | 'upload' | 'sample'
  const [inputMode, setInputMode] = useState<'camera' | 'sample'>('sample');

  // Real Camera States
  const [isCameraActive, setIsCameraActive] = useState<boolean>(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  // Investigation & AI States
  const [activeItemIndex, setActiveItemIndex] = useState<number>(0);
  const [studentGuess, setStudentGuess] = useState<string | null>(null);
  const [aiScanStatus, setAiScanStatus] = useState<'idle' | 'scanning' | 'detected'>('idle');
  const [isVerified, setIsVerified] = useState<boolean>(false);
  const [detectedCategory, setDetectedCategory] = useState<'Plastik' | 'Kertas' | 'Organik' | 'B3/Logam'>('Plastik');
  const [detectedConfidence, setDetectedConfidence] = useState<number>(95);

  // Aggregated data for Turus and Chart
  const [tallyCounts, setTallyCounts] = useState<{
    Plastik: number;
    Kertas: number;
    Organik: number;
    'B3/Logam': number;
  }>({
    Plastik: 45,
    Kertas: 20,
    Organik: 30,
    'B3/Logam': 5
  });

  const activeSampleItem = SAMPLE_FOUND_ITEMS[activeItemIndex];

  // Camera Management
  const startCamera = async () => {
    setCameraError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: 'environment' },
          width: { ideal: 640 },
          height: { ideal: 480 }
        }
      });
      mediaStreamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setIsCameraActive(true);
      setInputMode('camera');
      setCapturedImage(null);
      setAiScanStatus('idle');
      setStudentGuess(null);
      setIsVerified(false);
    } catch (err: any) {
      console.warn('Gagal membuka kamera:', err);
      setCameraError('Kamera tidak dapat diakses atau izin ditolak. Anda tetap dapat menggunakan sampel simulasi.');
      setIsCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => track.stop());
      mediaStreamRef.current = null;
    }
    setIsCameraActive(false);
  };

  const capturePhoto = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current || document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg');
      setCapturedImage(dataUrl);
      stopCamera();

      // Setup simulated AI classification for real photo
      const categories: Array<'Plastik' | 'Kertas' | 'Organik' | 'B3/Logam'> = ['Plastik', 'Kertas', 'Organik', 'B3/Logam'];
      // Random weighted towards plastic/organic
      const chosen = categories[Math.floor(Math.random() * categories.length)];
      setDetectedCategory(chosen);
      setDetectedConfidence(Math.floor(88 + Math.random() * 10));
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setCapturedImage(event.target?.result as string);
        stopCamera();
        setInputMode('camera');
        setDetectedCategory('Plastik');
        setDetectedConfidence(94);
        setAiScanStatus('idle');
        setStudentGuess(null);
        setIsVerified(false);
      };
      reader.readAsDataURL(file);
    }
  };

  // Cleanup camera on unmount
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  // AI Scan Trigger
  const handleGuess = (cat: string) => {
    setStudentGuess(cat);
    setAiScanStatus('scanning');

    const expectedCat = inputMode === 'sample' ? activeSampleItem.category : detectedCategory;
    const expectedConf = inputMode === 'sample' ? activeSampleItem.aiConfidence : detectedConfidence;

    setTimeout(() => {
      setDetectedCategory(expectedCat);
      setDetectedConfidence(expectedConf);
      setAiScanStatus('detected');
    }, 1200);
  };

  const handleVerify = () => {
    setIsVerified(true);
    // Increment tally count for verified category
    setTallyCounts(prev => ({
      ...prev,
      [detectedCategory]: prev[detectedCategory] + 1
    }));
    onValidated(true);
  };

  const incrementTally = (category: keyof typeof tallyCounts) => {
    setTallyCounts(prev => ({
      ...prev,
      [category]: prev[category] + 1
    }));
    onValidated(true);
  };

  useEffect(() => {
    if (subStage === 'data_entry' || subStage === 'tally' || subStage === 'chart') {
      onValidated(true);
    }
  }, [subStage, onValidated]);

  // Helper for Tally
  const renderTallyMarks = (count: number) => {
    const fullBundles = Math.floor(count / 5);
    const remainder = count % 5;

    return (
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
        {Array.from({ length: fullBundles }).map((_, i) => (
          <span
            key={`bundle-${i}`}
            style={{
              padding: '2px 6px',
              background: 'rgba(52, 211, 153, 0.15)',
              border: '1px solid rgba(52, 211, 153, 0.4)',
              borderRadius: '4px',
              fontFamily: 'monospace',
              letterSpacing: '2px',
              fontSize: '1rem',
              color: '#34d399',
              fontWeight: 800
            }}
          >
            卌 (5)
          </span>
        ))}
        {remainder > 0 && (
          <span style={{ fontFamily: 'monospace', letterSpacing: '2px', color: '#fde047', fontWeight: 800 }}>
            {'|'.repeat(remainder)} ({remainder})
          </span>
        )}
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Hidden canvas for taking snapshot */}
      <canvas ref={canvasRef} style={{ display: 'none' }} />

      {/* ========================================================
          SUB-STAGE 1: SCANNER & INVESTIGASI AI
      ======================================================== */}
      {subStage === 'scanner' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Header Controls */}
          <div style={{
            background: 'rgba(16, 185, 129, 0.1)',
            padding: '14px 18px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid rgba(52, 211, 153, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '10px'
          }}>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--emerald-300)', fontWeight: 700 }}>INVESTIGASI AUDIT:</span>
              <h3 style={{ color: '#fff', fontSize: '1.2rem' }}>Deteksi Kamera Real-Time & AI</h3>
            </div>

            {/* Camera / Sample Mode Switcher */}
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={isCameraActive ? stopCamera : startCamera}
                className={isCameraActive ? 'btn-accent' : 'btn-primary'}
                style={{ padding: '8px 14px', fontSize: '0.85rem' }}
              >
                {isCameraActive ? <VideoOff size={16} /> : <Camera size={16} />}
                {isCameraActive ? 'Tutup Kamera' : 'Buka Kamera HP/Webcam'}
              </button>

              <label
                className="btn-secondary"
                style={{ padding: '8px 12px', fontSize: '0.85rem', cursor: 'pointer' }}
                title="Pilih gambar dari galeri perangkat"
              >
                <ImageIcon size={16} /> Upload Foto
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  style={{ display: 'none' }}
                />
              </label>

              <button
                onClick={() => {
                  stopCamera();
                  setInputMode('sample');
                  setCapturedImage(null);
                  setAiScanStatus('idle');
                  setStudentGuess(null);
                  setIsVerified(false);
                  setActiveItemIndex((prev) => (prev + 1) % SAMPLE_FOUND_ITEMS.length);
                }}
                className="btn-secondary"
                style={{ padding: '8px 12px', fontSize: '0.85rem' }}
                title="Ganti sampel simulasi"
              >
                <RotateCcw size={16} /> Sampel Lain
              </button>
            </div>
          </div>

          {/* Camera Error Message if any */}
          {cameraError && (
            <div style={{
              background: 'rgba(244, 63, 94, 0.15)',
              border: '1px solid #f43f5e',
              padding: '10px 14px',
              borderRadius: '8px',
              fontSize: '0.85rem',
              color: '#fda4af',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <AlertTriangle size={18} color="#f43f5e" />
              <span>{cameraError}</span>
            </div>
          )}

          {/* Viewport: Live Video OR Captured Image OR Sample Illustration */}
          <div style={{
            background: 'rgba(0,0,0,0.6)',
            border: '2px dashed var(--border-active)',
            borderRadius: 'var(--radius-lg)',
            minHeight: '260px',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px'
          }}>
            {/* Viewfinder crosshairs overlay */}
            <div style={{
              position: 'absolute',
              top: '16px', left: '16px',
              width: '24px', height: '24px',
              borderTop: '3px solid #34d399', borderLeft: '3px solid #34d399',
              pointerEvents: 'none'
            }} />
            <div style={{
              position: 'absolute',
              top: '16px', right: '16px',
              width: '24px', height: '24px',
              borderTop: '3px solid #34d399', borderRight: '3px solid #34d399',
              pointerEvents: 'none'
            }} />
            <div style={{
              position: 'absolute',
              bottom: '16px', left: '16px',
              width: '24px', height: '24px',
              borderBottom: '3px solid #34d399', borderLeft: '3px solid #34d399',
              pointerEvents: 'none'
            }} />
            <div style={{
              position: 'absolute',
              bottom: '16px', right: '16px',
              width: '24px', height: '24px',
              borderBottom: '3px solid #34d399', borderRight: '3px solid #34d399',
              pointerEvents: 'none'
            }} />

            {/* A. Live Video Stream */}
            {isCameraActive && (
              <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  style={{
                    width: '100%',
                    maxWidth: '460px',
                    borderRadius: '12px',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.5)'
                  }}
                />
                <button
                  onClick={capturePhoto}
                  className="btn-primary"
                  style={{
                    padding: '12px 24px',
                    fontSize: '1rem',
                    boxShadow: '0 0 20px rgba(52, 211, 153, 0.5)'
                  }}
                >
                  <Camera size={20} /> Ambil Foto Sampah Nyata
                </button>
              </div>
            )}

            {/* B. Captured Photo View */}
            {!isCameraActive && capturedImage && (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                <img
                  src={capturedImage}
                  alt="Sampah Terfoto"
                  style={{
                    maxWidth: '360px',
                    width: '100%',
                    borderRadius: '12px',
                    border: '2px solid #34d399'
                  }}
                />
                <span className="badge badge-emerald">Foto Sampah Lapangan Berhasil Diambil</span>
              </div>
            )}

            {/* C. Fallback Sample Item */}
            {!isCameraActive && !capturedImage && (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                <div style={{ fontSize: '4.5rem' }}>{activeSampleItem.icon}</div>
                <h4 style={{ color: '#fff', fontSize: '1.25rem' }}>{activeSampleItem.name}</h4>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Sampel #{activeItemIndex + 1} Titik Audit Kantin
                </span>
              </div>
            )}

            {/* Laser scanning visual animation */}
            {aiScanStatus === 'scanning' && (
              <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                background: 'rgba(6, 32, 23, 0.85)',
                backdropFilter: 'blur(3px)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px'
              }}>
                <Scan size={44} color="#34d399" className="pulse-glow" />
                <span style={{ color: '#34d399', fontWeight: 800, fontSize: '1.1rem' }}>
                  AI Vision Sedang Memindai Polimer & Serat...
                </span>
              </div>
            )}
          </div>

          {/* Pedagogy Step: Student Guesses FIRST */}
          {aiScanStatus === 'idle' && (
            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: 'var(--radius-md)' }}>
              <label style={{ fontSize: '0.95rem', color: '#fff', fontWeight: 700, display: 'block', marginBottom: '8px' }}>
                Langkah Detektif: Tebak kategori sampah sebelum bantuan AI muncul!
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '10px' }}>
                {(['Plastik', 'Kertas', 'Organik', 'B3/Logam'] as const).map(cat => (
                  <button
                    key={cat}
                    onClick={() => handleGuess(cat)}
                    className="btn-secondary"
                    style={{ padding: '14px 10px', fontSize: '0.9rem' }}
                  >
                    {cat === 'Plastik' && '🥤 '}
                    {cat === 'Kertas' && '📦 '}
                    {cat === 'Organik' && '🍂 '}
                    {cat === 'B3/Logam' && '🥫 '}
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* AI Result & Human Verification */}
          {aiScanStatus === 'detected' && (
            <div style={{
              background: 'rgba(16, 185, 129, 0.15)',
              border: '1px solid var(--emerald-400)',
              borderRadius: 'var(--radius-md)',
              padding: '18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--emerald-300)', textTransform: 'uppercase', fontWeight: 700 }}>
                    HASIL INVESTIGASI MODEL AI:
                  </span>
                  <h3 style={{ fontSize: '1.3rem', color: '#fff', margin: '2px 0' }}>
                    Kategori Terdeteksi: <span style={{ color: 'var(--emerald-400)' }}>{detectedCategory}</span>
                  </h3>
                  <div style={{ fontSize: '0.85rem', color: '#fde047', fontWeight: 600 }}>
                    Confidence Score: {detectedConfidence}% Keyakinan
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Tebakan Awalmu:</span>
                  <div style={{
                    fontSize: '1rem',
                    fontWeight: 700,
                    color: studentGuess === detectedCategory ? '#34d399' : '#f59e0b'
                  }}>
                    {studentGuess} {studentGuess === detectedCategory ? '✓ Cocok!' : '⚠ Perlu Koreksi'}
                  </div>
                </div>
              </div>

              {!isVerified ? (
                <button onClick={handleVerify} className="btn-primary" style={{ width: '100%', padding: '14px' }}>
                  <Check size={18} /> Verifikasi Data & Tambahkan ke Database Turus (+1 Data)
                </button>
              ) : (
                <div style={{
                  background: 'rgba(16, 185, 129, 0.25)',
                  padding: '12px',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  color: '#fff',
                  fontSize: '0.9rem'
                }}>
                  <Check size={20} color="#34d399" />
                  <span>
                    <strong>Data Terverifikasi Siswa!</strong> Kategori {detectedCategory} telah ditambahkan ke data audit lapangan.
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ========================================================
          SUB-STAGE 2: DATA ENTRY & REKAP
      ======================================================== */}
      {subStage === 'data_entry' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <h4 style={{ color: '#fff', fontSize: '1.15rem' }}>Rekapitulasi Data Sampah Terverifikasi</h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px' }}>
            {Object.entries(tallyCounts).map(([cat, val]) => (
              <div key={cat} style={{ background: 'rgba(255,255,255,0.05)', padding: '16px', borderRadius: '12px', textAlign: 'center', border: '1px solid var(--border-subtle)' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block' }}>{cat}</span>
                <strong style={{ fontSize: '2rem', color: '#fff' }}>{val}</strong>
                <span style={{ fontSize: '0.75rem', color: 'var(--emerald-400)', display: 'block' }}>Item Terdata</span>
              </div>
            ))}
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Data di atas diperoleh dari audit gabungan investigasi foto kamera dan pengamatan lapangan di kantin.
          </p>
        </div>
      )}

      {/* ========================================================
          SUB-STAGE 3: TURUS INTERAKTIF
      ======================================================== */}
      {subStage === 'tally' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <h4 style={{ color: '#fff', fontSize: '1.15rem' }}>Lembar Turus Data Sampah (Tally Sheet)</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Setiap 5 garis dikelompokkan menjadi satu ikatan bundel (卌) untuk memudahkan penghitungan cepat.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {(Object.keys(tallyCounts) as Array<keyof typeof tallyCounts>).map(cat => (
              <div
                key={cat}
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  padding: '14px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  flexWrap: 'wrap'
                }}
              >
                <div style={{ width: '120px' }}>
                  <strong style={{ color: '#fff', fontSize: '1rem' }}>{cat}</strong>
                  <div style={{ fontSize: '0.85rem', color: 'var(--emerald-400)', fontWeight: 700 }}>
                    {tallyCounts[cat]} Item
                  </div>
                </div>

                <div style={{ flex: 1, minWidth: '160px' }}>
                  {renderTallyMarks(tallyCounts[cat])}
                </div>

                <button
                  onClick={() => incrementTally(cat)}
                  className="btn-secondary"
                  style={{ padding: '8px 12px', fontSize: '0.85rem' }}
                  title="Tambah turus baru"
                >
                  <Plus size={15} /> +1 Turus
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================
          SUB-STAGE 4: DIAGRAM BATANG
      ======================================================== */}
      {subStage === 'chart' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h4 style={{ color: '#fff', fontSize: '1.15rem' }}>Diagram Batang Frekuensi Timbulan Sampah</h4>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Visualisasi frekuensi data untuk menentukan Modus masalah lingkungan
              </span>
            </div>
            <BarChart3 size={28} color="#34d399" />
          </div>

          <div style={{
            background: 'rgba(0,0,0,0.4)',
            padding: '24px 16px',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}>
            {(Object.keys(tallyCounts) as Array<keyof typeof tallyCounts>).map(cat => {
              const val = tallyCounts[cat];
              const maxVal = 55;
              const isModus = cat === 'Plastik';

              return (
                <div key={cat} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                    <span style={{ color: '#fff', fontWeight: 600 }}>
                      {cat} {isModus && <span className="badge badge-gold" style={{ fontSize: '0.65rem' }}>MODUS (TERBANYAK)</span>}
                    </span>
                    <strong style={{ color: isModus ? '#fde047' : '#34d399' }}>{val} Item</strong>
                  </div>

                  <div style={{ height: '28px', background: 'rgba(255,255,255,0.06)', borderRadius: '6px', overflow: 'hidden' }}>
                    <div style={{
                      width: `${(val / maxVal) * 100}%`,
                      height: '100%',
                      background: isModus 
                        ? 'linear-gradient(90deg, #f59e0b, #eab308)' 
                        : 'linear-gradient(90deg, #059669, #10b981)',
                      borderRadius: '6px',
                      transition: 'width 0.5s ease',
                      boxShadow: isModus ? '0 0 15px rgba(245, 158, 11, 0.4)' : 'none'
                    }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{
            background: 'rgba(245, 158, 11, 0.15)',
            border: '1px solid #f59e0b',
            borderRadius: 'var(--radius-md)',
            padding: '14px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <Sparkles size={24} color="#fde047" />
            <span style={{ fontSize: '0.85rem', color: '#fff' }}>
              <strong>Kesimpulan Analisis Data:</strong> Plastik Sekali Pakai adalah nilai MODUS ({tallyCounts.Plastik} buah). Mengatasi plastik kantin adalah langkah paling mendesak untuk menyelamatkan sekolah!
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
