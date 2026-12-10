# BUMETIKA

**BUMETIKA** (*Pembelajaran Matematika Kontekstual Berbasis Aksi Lingkungan Hidup*) adalah aplikasi pembelajaran interaktif untuk siswa Sekolah Dasar yang dibangun dengan **React**, **TypeScript**, **Vite**, dan **Capacitor Android** (`id.bumetika.app`).

## Fitur Utama

- **Beranda & Misi Kontekstual:** Eksplorasi bab dan misi pembelajaran matematika yang dikaitkan dengan aksi pelestarian lingkungan hidup.
- **Pelacakan Progres & Pencapaian:** Penyimpanan progres siswa secara lokal (*local storage*), lencana pencapaian (*achievements*), dan pemantauan perkembangan.
- **Mode Guru:** Tampilan khusus bagi guru untuk mendampingi aktivitas pembelajaran.
- **Build Android Native:** Terintegrasi dengan Capacitor Android beserta alur GitHub Actions untuk pembangunan APK.

## Tech Stack

- **Frontend:** React + TypeScript + Vite
- **Mobile Wrapper:** Capacitor (Android)
- **Ikon & Tooling:** Lucide React, Oxlint

## Memulai Secara Lokal

### Versi Web

```bash
npm install
npm run dev
```

### Build & Sinkronisasi Android (Capacitor)

Prasyarat: Android Studio & JDK 21.

```bash
npm run cap:sync   # build web & sinkronkan ke proyek Android
npm run cap:open   # buka proyek di Android Studio
```

## Skrip Tersedia

| Perintah | Deskripsi |
| :--- | :--- |
| `npm run dev` | Menjalankan server pengembangan Vite |
| `npm run build` | Kompilasi TypeScript dan build produksi Vite |
| `npm run preview` | Pratinjau hasil build produksi |
| `npm run lint` | Pemeriksaan kode menggunakan Oxlint |
| `npm run cap:sync` | Build aplikasi web dan sinkronisasi ke proyek Android |
| `npm run cap:open` | Membuka proyek Android di Android Studio |
