import React, { useState } from 'react';
import { CHAPTER_CLASSROOM_DATA } from '../../data/classroomCurriculum';
import { BUMETIKA_MISSIONS } from '../../data/missions';
import { Printer, X, Download, BookOpen, CheckSquare, Award } from 'lucide-react';

interface PrintableClassroomMaterialsProps {
  initialChapterId: number;
  teams?: Array<{ name: string; icon: string; roles: any }>;
  onClose: () => void;
}

export const PrintableClassroomMaterials: React.FC<PrintableClassroomMaterialsProps> = ({
  initialChapterId,
  teams,
  onClose
}) => {
  const [selectedChapter, setSelectedChapter] = useState<number>(initialChapterId || 1);
  const chapterData = CHAPTER_CLASSROOM_DATA[selectedChapter] || CHAPTER_CLASSROOM_DATA[1];
  const missionInfo = BUMETIKA_MISSIONS.find(m => m.chapter === selectedChapter) || BUMETIKA_MISSIONS[0];

  const handlePrint = () => {
    window.print();
  };

  const defaultRoles = [
    { title: 'PEMBACA INSTRUKSI', icon: '📖', desc: 'Membaca soal dan petunjuk misi di meja dengan suara jelas untuk semua anggota regu.' },
    { title: 'PENCATAT STRATEGI', icon: '📝', desc: 'Mencatat angka, hitungan, dan cara penyelesaian yang disepakati bersama di LKPD.' },
    { title: 'PEMIKIR STRATEGI', icon: '🧠', desc: 'Mengusulkan rumus matematika dan mengecek ketelitian hasil sebelum dikirim.' },
    { title: 'OPERATOR IFP', icon: '👆', desc: 'Maju ke depan kelas mewakili kelompok untuk menyentuh layar simulator di IFP.' },
    { title: 'PRESENTER KELOMPOK', icon: '🗣️', desc: 'Menjelaskan temuan dan keputusan lingkungan kelompok kepada seluruh teman kelas.' }
  ];

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0, 0, 0, 0.92)',
      backdropFilter: 'blur(10px)',
      zIndex: 120,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '20px',
      overflowY: 'auto'
    }}>
      {/* Non-printed Navigation Bar */}
      <div className="no-print" style={{
        maxWidth: '860px',
        width: '100%',
        background: 'rgba(11, 36, 28, 0.95)',
        border: '1px solid var(--border-active)',
        borderRadius: '16px',
        padding: '16px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <select
            value={selectedChapter}
            onChange={(e) => setSelectedChapter(Number(e.target.value))}
            style={{
              background: '#041610',
              color: '#fff',
              border: '1.5px solid #10b981',
              borderRadius: '8px',
              padding: '10px 14px',
              fontSize: '0.95rem',
              fontWeight: 600
            }}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(ch => (
              <option key={ch} value={ch}>
                Bab {ch}: {CHAPTER_CLASSROOM_DATA[ch]?.chapterTitle || `Bab ${ch}`} — LKPD Siap Cetak
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={handlePrint}
            className="btn-primary"
            style={{ padding: '10px 22px', fontSize: '1rem', fontWeight: 700 }}
          >
            <Printer size={18} /> Cetak / Simpan PDF (A4)
          </button>
          <button
            onClick={onClose}
            className="btn-secondary"
            style={{ padding: '10px 16px', fontSize: '0.95rem' }}
          >
            <X size={18} /> Tutup
          </button>
        </div>
      </div>

      {/* Printable Sheet (Simulates A4 paper format) */}
      <div id="printable-area" style={{
        maxWidth: '820px',
        width: '100%',
        background: '#ffffff',
        color: '#0f172a',
        padding: '40px 45px',
        borderRadius: '8px',
        boxShadow: '0 10px 35px rgba(0,0,0,0.6)',
        fontFamily: "'Times New Roman', Times, serif",
        lineHeight: 1.45
      }}>
        {/* Document Header */}
        <div style={{ borderBottom: '3px double #047857', paddingBottom: '14px', marginBottom: '20px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.35rem', color: '#047857', margin: 0, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            LEMBAR KERJA PESERTA DIDIK (LKPD) KELAS V SD
          </h2>
          <div style={{ fontSize: '0.95rem', color: '#334155', fontWeight: 'bold', marginTop: '4px' }}>
            BUMETIKA v2: Joyful Numeracy & Environmental Learning — Fase C
          </div>
          <h3 style={{ fontSize: '1.15rem', color: '#0f172a', marginTop: '6px' }}>
            {missionInfo.icon} Bab {missionInfo.chapter}: {missionInfo.title} ({missionInfo.mathTopic})
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '10px',
            fontSize: '0.9rem',
            color: '#1e293b',
            marginTop: '12px',
            textAlign: 'left',
            background: '#f8fafc',
            padding: '10px 14px',
            borderRadius: '6px',
            border: '1px solid #cbd5e1'
          }}>
            <div><strong>Nama Regu:</strong> ________________</div>
            <div><strong>Kelas:</strong> V (Lima) SD</div>
            <div><strong>Hari/Tanggal:</strong> ______________</div>
          </div>
        </div>

        {/* SECTION 1: 5 KARTU PERAN KELOMPOK */}
        <div style={{ marginBottom: '24px' }}>
          <h4 style={{ fontSize: '0.95rem', color: '#047857', borderBottom: '1.5px solid #047857', paddingBottom: '3px', textTransform: 'uppercase', marginBottom: '10px' }}>
            BAGIAN A: 5 KARTU IDENTITAS PERAN MEJA REGU (Gunting / Pasang pada Meja)
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
            {defaultRoles.map((r, i) => (
              <div
                key={i}
                style={{
                  border: '1.5px dashed #047857',
                  borderRadius: '6px',
                  padding: '10px 12px',
                  background: '#f8fafc',
                  pageBreakInside: 'avoid'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 'bold', fontSize: '0.85rem', color: '#0f172a' }}>
                  <span>{r.icon}</span>
                  <span>{r.title}</span>
                </div>
                <div style={{ fontSize: '0.78rem', color: '#475569', marginTop: '2px' }}>
                  {r.desc}
                </div>
                <div style={{ marginTop: '6px', fontSize: '0.8rem', borderTop: '1px solid #e2e8f0', paddingTop: '3px', fontWeight: 'bold' }}>
                  Nama Murid: ___________________________
                </div>
              </div>
            ))}
            <div style={{
              border: '1.5px dashed #047857',
              borderRadius: '6px',
              padding: '10px 12px',
              background: '#f0fdf4',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              textAlign: 'center',
              pageBreakInside: 'avoid'
            }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#047857' }}>🌟 IKRAR PENJAGA BUMI</span>
              <span style={{ fontSize: '0.75rem', color: '#334155', marginTop: '2px' }}>
                "Kami belajar berhitung teliti demi menjaga kebersihan dan kelestarian sekolah bersama!"
              </span>
            </div>
          </div>
        </div>

        {/* SECTION 2: LEMBAR MISI KHUSUS PER BAB */}
        <div style={{ marginBottom: '24px' }}>
          <h4 style={{ fontSize: '0.95rem', color: '#047857', borderBottom: '1.5px solid #047857', paddingBottom: '3px', textTransform: 'uppercase', marginBottom: '10px' }}>
            BAGIAN B: PANDUAN KERJA KELOMPOK ({chapterData.teamMissionGuide.title})
          </h4>

          <div style={{ background: '#f1f5f9', padding: '12px 14px', borderRadius: '6px', fontSize: '0.88rem', marginBottom: '14px', borderLeft: '4px solid #047857' }}>
            <strong>Tantangan Meja Regu:</strong> {chapterData.teamMissionGuide.missionPrompt}
          </div>

          {/* ========================================================
              SPECIFIC STRUCTURED WORKSHEET TABLES FOR CHAPTERS 1 - 9
          ======================================================== */}
          {/* BAB 1: TABEL SENSUS POHON & NILAI TEMPAT */}
          {selectedChapter === 1 && (
            <div>
              <div style={{ fontSize: '0.88rem', fontWeight: 'bold', marginBottom: '6px' }}>
                Tabel Analisis Nilai Tempat Sensus Hijau (Hingga 100.000):
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', marginBottom: '14px' }}>
                <thead>
                  <tr style={{ background: '#e2e8f0', textAlign: 'center' }}>
                    <th style={{ border: '1px solid #94a3b8', padding: '6px' }}>Aset Pohon / Bibit</th>
                    <th style={{ border: '1px solid #94a3b8', padding: '6px' }}>Bilangan Cacah</th>
                    <th style={{ border: '1px solid #94a3b8', padding: '6px' }}>Puluh Ribuan</th>
                    <th style={{ border: '1px solid #94a3b8', padding: '6px' }}>Ribuan</th>
                    <th style={{ border: '1px solid #94a3b8', padding: '6px' }}>Ratusan</th>
                    <th style={{ border: '1px solid #94a3b8', padding: '6px' }}>Puluhan</th>
                    <th style={{ border: '1px solid #94a3b8', padding: '6px' }}>Satuan</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}>Pohon Trembesi Kanopi</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center', fontWeight: 'bold' }}>26.932</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center' }}>2 (20.000)</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center' }}>6 (6.000)</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center' }}>9 (900)</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center' }}>3 (30)</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center' }}>2 (2)</td>
                  </tr>
                  <tr>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}>Bibit Sayur Organik</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center', fontWeight: 'bold' }}>48.715</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}></td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}></td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}></td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}></td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}></td>
                  </tr>
                  <tr>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}>Koleksi Botol Daur Ulang</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center', fontWeight: 'bold' }}>53.902</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}></td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}></td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}></td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}></td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}></td>
                  </tr>
                </tbody>
              </table>
              <div style={{ fontSize: '0.85rem', marginBottom: '8px' }}>
                <strong>Bentuk Penjumlahan Notasi Panjang Bilangan 48.715:</strong>
                <div style={{ height: '36px', borderBottom: '1.5px dotted #64748b', marginTop: '4px' }} />
              </div>
            </div>
          )}

          {/* BAB 2: TABEL KPK & FPB JADWAL KEBUN */}
          {selectedChapter === 2 && (
            <div>
              <div style={{ fontSize: '0.88rem', fontWeight: 'bold', marginBottom: '6px' }}>
                Tabel Kelipatan Jadwal Penyiraman (KPK 30 Hari):
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', marginBottom: '14px' }}>
                <thead>
                  <tr style={{ background: '#e2e8f0', textAlign: 'center' }}>
                    <th style={{ border: '1px solid #94a3b8', padding: '6px' }}>Jenis Tanaman</th>
                    <th style={{ border: '1px solid #94a3b8', padding: '6px' }}>Interval Siram</th>
                    <th style={{ border: '1px solid #94a3b8', padding: '6px' }}>Daftar Tanggal Penyiraman (1 s.d. 30)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}>Tanaman Cabai Rawit</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center' }}>Tiap 2 Hari</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}>2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30</td>
                  </tr>
                  <tr>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}>Pohon Tomat Cherry</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center' }}>Tiap 3 Hari</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}>3, 6, 9, 12, 15, 18, 21, 24, 27, 30</td>
                  </tr>
                  <tr>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}>Bedeng Bayam Hijau</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center' }}>Tiap 4 Hari</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}></td>
                  </tr>
                </tbody>
              </table>
              <div style={{ fontSize: '0.85rem' }}>
                <strong>Titik Temu KPK (Hari Pertama Siram Serempak):</strong> Hari ke-________
              </div>
            </div>
          )}

          {/* BAB 3: TABEL PECAHAN TAKARAN ECO-ENZYME */}
          {selectedChapter === 3 && (
            <div>
              <div style={{ fontSize: '0.88rem', fontWeight: 'bold', marginBottom: '6px' }}>
                Tabel Rasio & Pecahan Formula Fermentasi Eco-Enzyme (1 : 3 : 10):
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', marginBottom: '14px' }}>
                <thead>
                  <tr style={{ background: '#e2e8f0', textAlign: 'center' }}>
                    <th style={{ border: '1px solid #94a3b8', padding: '6px' }}>Bahan Alami</th>
                    <th style={{ border: '1px solid #94a3b8', padding: '6px' }}>Bagian (Rasio)</th>
                    <th style={{ border: '1px solid #94a3b8', padding: '6px' }}>Bentuk Pecahan</th>
                    <th style={{ border: '1px solid #94a3b8', padding: '6px' }}>Batch 1400 ml (Gram/ml)</th>
                    <th style={{ border: '1px solid #94a3b8', padding: '6px' }}>Pecahan Senilai (x2)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}>Molase / Gula Merah</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center' }}>1 Bagian</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center', fontWeight: 'bold' }}>1/14</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center' }}>100 gram</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center' }}>2/28</td>
                  </tr>
                  <tr>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}>Kulit Buah / Sayur</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center' }}>3 Bagian</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center', fontWeight: 'bold' }}>3/14</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center' }}>300 gram</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center' }}></td>
                  </tr>
                  <tr>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}>Air Bersih</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center' }}>10 Bagian</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center', fontWeight: 'bold' }}>10/14</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center' }}>1000 ml</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center' }}></td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {/* BAB 4: KELILING PAGAR KEBUN SEKOLAH */}
          {selectedChapter === 4 && (
            <div>
              <div style={{ fontSize: '0.88rem', fontWeight: 'bold', marginBottom: '6px' }}>
                Rancangan Denah & Keliling Pagar Bambu Kebun Sekolah:
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '14px', marginBottom: '14px' }}>
                <div style={{ border: '1px solid #94a3b8', borderRadius: '6px', height: '110px', padding: '8px', position: 'relative' }}>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Sketsa Petak Persegi Panjang:</div>
                  <div style={{ border: '2px solid #047857', height: '65px', width: '85%', margin: '8px auto', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', fontWeight: 'bold' }}>
                    Panjang = 8 m | Lebar = 5 m
                  </div>
                </div>
                <div style={{ fontSize: '0.82rem', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div><strong>Rumus Keliling:</strong> K = 2 &times; (p + l)</div>
                  <div><strong>Hitungan:</strong> K = 2 &times; (8 + 5) = ________ m</div>
                  <div><strong>Kebutuhan Bambu:</strong> Keliling &times; 4 bilah/m = ________ bilah</div>
                </div>
              </div>
            </div>
          )}

          {/* BAB 5: GRID 100 PETAK KONSERVASI RESAPAN */}
          {selectedChapter === 5 && (
            <div>
              <div style={{ fontSize: '0.88rem', fontWeight: 'bold', marginBottom: '6px' }}>
                Petak 100 Konservasi Luas Lahan Hijau (Minimal 60% Resapan):
              </div>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '14px' }}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(10, 16px)',
                  gap: '2px',
                  border: '1.5px solid #047857',
                  padding: '4px',
                  background: '#f8fafc'
                }}>
                  {Array.from({ length: 100 }).map((_, idx) => (
                    <div key={idx} style={{ width: '16px', height: '16px', border: '1px solid #cbd5e1', background: idx < 60 ? '#dcfce7' : '#ffffff' }} />
                  ))}
                </div>
                <div style={{ fontSize: '0.82rem', flex: 1 }}>
                  <div><strong>Petak Diarsir Hijau:</strong> ______ petak</div>
                  <div><strong>Luas Resapan Air:</strong> ______ m&sup2;</div>
                  <div><strong>Persentase Resapan:</strong> ______ %</div>
                  <div><strong>Status Keamanan:</strong> (&nbsp;&nbsp;) Lolos Bebas Banjir &nbsp;&nbsp; (&nbsp;&nbsp;) Bahaya</div>
                </div>
              </div>
            </div>
          )}

          {/* BAB 6: SUDUT KEMIRINGAN TALANG AIR */}
          {selectedChapter === 6 && (
            <div>
              <div style={{ fontSize: '0.88rem', fontWeight: 'bold', marginBottom: '6px' }}>
                Pengukuran Busur Derajat Kemiringan Saluran Hujan:
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', fontSize: '0.82rem', marginBottom: '14px' }}>
                <div style={{ border: '1px solid #cbd5e1', padding: '8px', borderRadius: '4px', textAlign: 'center' }}>
                  <strong>Sudut Lancip (&lt; 90&deg;)</strong>
                  <div style={{ height: '40px', marginTop: '4px', borderBottom: '1px solid #e2e8f0' }} />
                  <span style={{ fontSize: '0.75rem' }}>Ideal: 15&deg; s.d. 35&deg;</span>
                </div>
                <div style={{ border: '1px solid #cbd5e1', padding: '8px', borderRadius: '4px', textAlign: 'center' }}>
                  <strong>Sudut Siku-Siku (= 90&deg;)</strong>
                  <div style={{ height: '40px', marginTop: '4px', borderBottom: '1px solid #e2e8f0' }} />
                  <span style={{ fontSize: '0.75rem' }}>Tegak Lurus</span>
                </div>
                <div style={{ border: '1px solid #cbd5e1', padding: '8px', borderRadius: '4px', textAlign: 'center' }}>
                  <strong>Sudut Tumpul (&gt; 90&deg;)</strong>
                  <div style={{ height: '40px', marginTop: '4px', borderBottom: '1px solid #e2e8f0' }} />
                  <span style={{ fontSize: '0.75rem' }}>Terlalu Terbuka</span>
                </div>
              </div>
            </div>
          )}

          {/* BAB 7: GEOMETRI RUMAH KOMPOS */}
          {selectedChapter === 7 && (
            <div>
              <div style={{ fontSize: '0.88rem', fontWeight: 'bold', marginBottom: '6px' }}>
                Identifikasi Sifat Bangun Datar Fasilitas Rumah Kompos:
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', marginBottom: '14px' }}>
                <thead>
                  <tr style={{ background: '#e2e8f0', textAlign: 'center' }}>
                    <th style={{ border: '1px solid #94a3b8', padding: '6px' }}>Bagian Bangunan</th>
                    <th style={{ border: '1px solid #94a3b8', padding: '6px' }}>Bangun Datar</th>
                    <th style={{ border: '1px solid #94a3b8', padding: '6px' }}>Jumlah Sisi</th>
                    <th style={{ border: '1px solid #94a3b8', padding: '6px' }}>Jumlah Sudut</th>
                    <th style={{ border: '1px solid #94a3b8', padding: '6px' }}>Alasan Ketahanan</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}>Atap Pelindung</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}>Segitiga Sama Kaki</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center' }}>3</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center' }}>3</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}>Air hujan cepat meluncur turun</td>
                  </tr>
                  <tr>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}>Dinding Utama</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}>Persegi Panjang</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center' }}>4</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center' }}>4 (Siku-siku)</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}>Kapasitas tampung luas</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {/* BAB 8: TABEL TURUS & DIAGRAM BATANG SAMPAH */}
          {selectedChapter === 8 && (
            <div>
              <div style={{ fontSize: '0.88rem', fontWeight: 'bold', marginBottom: '6px' }}>
                Tabel Turus (Tally Sheet) & Data Sampah Sekolah:
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', marginBottom: '14px' }}>
                <thead>
                  <tr style={{ background: '#e2e8f0', textAlign: 'center' }}>
                    <th style={{ border: '1px solid #94a3b8', padding: '6px' }}>Jenis Sampah</th>
                    <th style={{ border: '1px solid #94a3b8', padding: '6px' }}>Pencatatan Turus (Tally)</th>
                    <th style={{ border: '1px solid #94a3b8', padding: '6px' }}>Frekuensi (Angka)</th>
                    <th style={{ border: '1px solid #94a3b8', padding: '6px' }}>Tindakan Pengelolaan</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}>Plastik Botol / Gelas</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}>|||| |||| || (12)</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center' }}>12</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}>Kirim ke Bank Sampah</td>
                  </tr>
                  <tr>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}>Kertas & Kardus Bekas</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}></td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center' }}></td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}>Daur Ulang Kertas Baru</td>
                  </tr>
                  <tr>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}>Sisa Buah & Daun Organik</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}></td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center' }}></td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}>Kompos / Eco-Enzyme</td>
                  </tr>
                </tbody>
              </table>
              <div style={{ border: '1px dashed #94a3b8', height: '70px', borderRadius: '4px', padding: '6px', fontSize: '0.75rem', color: '#64748b' }}>
                Area Sketsa Diagram Batang (Sumbu Tegak: Frekuensi | Sumbu Datar: Kategori Sampah)
              </div>
            </div>
          )}

          {/* BAB 9: ANGGARAN HIJAU RP1.000.000 */}
          {selectedChapter === 9 && (
            <div>
              <div style={{ fontSize: '0.88rem', fontWeight: 'bold', marginBottom: '6px' }}>
                Rencana Anggaran Biaya (RAB) Hijau Rp1.000.000 (Satu Juta Rupiah):
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', marginBottom: '14px' }}>
                <thead>
                  <tr style={{ background: '#e2e8f0', textAlign: 'center' }}>
                    <th style={{ border: '1px solid #94a3b8', padding: '6px' }}>Item Belanja Aset Hijau</th>
                    <th style={{ border: '1px solid #94a3b8', padding: '6px' }}>Harga Satuan</th>
                    <th style={{ border: '1px solid #94a3b8', padding: '6px' }}>Kuantitas</th>
                    <th style={{ border: '1px solid #94a3b8', padding: '6px' }}>Total Biaya (Rupiah)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}>20 Bibit Pohon Pelindung</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}>Rp31.250</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center' }}>1 Paket</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'right' }}>Rp625.000</td>
                  </tr>
                  <tr>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}>Drum Komposter Bio-Aktif</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}>Rp350.000</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center' }}>1 Unit</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'right' }}>Rp350.000</td>
                  </tr>
                  <tr>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}>Benih Sayur Organik</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px' }}>Rp5.000</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'center' }}>5 Sachet</td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'right' }}>Rp25.000</td>
                  </tr>
                  <tr style={{ background: '#f8fafc', fontWeight: 'bold' }}>
                    <td colSpan={3} style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'right' }}>
                      TOTAL ANGGARAN TERSERAP:
                    </td>
                    <td style={{ border: '1px solid #94a3b8', padding: '6px', textAlign: 'right', color: '#047857' }}>
                      Rp1.000.000
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {/* Team Decision Conclusion */}
          <div style={{ marginTop: '12px' }}>
            <strong style={{ fontSize: '0.88rem' }}>Kesimpulan Strategi & Tindakan Nyata Regu untuk Sekolah:</strong>
            <div style={{ height: '50px', border: '1px solid #94a3b8', borderRadius: '4px', marginTop: '4px' }} />
          </div>
        </div>

        {/* Footer Signature */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px', fontSize: '0.82rem', textAlign: 'center', pageBreakInside: 'avoid' }}>
          <div>
            <div>Guru Pembimbing Kelas V:</div>
            <div style={{ height: '40px' }} />
            <div>( __________________________ )</div>
          </div>
          <div>
            <div>Pencatat Regu:</div>
            <div style={{ height: '40px' }} />
            <div>( __________________________ )</div>
          </div>
          <div>
            <div>Presenter Regu:</div>
            <div style={{ height: '40px' }} />
            <div>( __________________________ )</div>
          </div>
        </div>
      </div>
    </div>
  );
};
