import { buildMcq, type McqInput } from './paket-builder.js';
import {
  arrowLine,
  cell,
  circle,
  line,
  PAT,
  path,
  poly,
  rect,
  regularPoly,
  starShape,
  type CellSpec,
} from './figural-helpers.js';

const REFS = [{ title: 'Pedoman TIU Penalaran Figural SKD 2026', source: 'Kisi-Kisi BKN' }];

const mat = (grid: Array<Array<CellSpec | null>>) => ({ kind: 'matrix', grid });
const ser = (frames: CellSpec[]) => ({ kind: 'serial', frames });
const ana = (pairA: CellSpec[], pairB: CellSpec[]) => ({ kind: 'analogy', pairA, pairB });

const DATA: McqInput[] = [
  // ================= PENALARAN MATRIKS (+4 -> 40) =================
  {
    id: 'TIU-2026-130',
    subject: 'TIU',
    topicSlug: 'penalaran-matriks',
    subtopic: 'Distribusi Bentuk, Arsiran & Rotasi Elemen',
    difficulty: 'MEDIUM',
    stem: 'Perhatikan matriks gambar 3×3 berikut. Tentukan gambar yang paling tepat untuk melengkapi sel yang kosong.',
    visualSpec: mat([
      [
        cell([circle(50, 50, 32, PAT.WHITE), arrowLine(50, 68, 50, 30, 2.4, 7)]),
        cell([rect(18, 18, 64, 64, PAT.DIAG), arrowLine(32, 50, 70, 50, 2.4, 7)]),
        cell([regularPoly(50, 52, 34, 3, PAT.BLACK), arrowLine(50, 34, 50, 70, 2.4, 7)]),
      ],
      [
        cell([rect(18, 18, 64, 64, PAT.BLACK), arrowLine(32, 50, 70, 50, 2.4, 7)]),
        cell([regularPoly(50, 52, 34, 3, PAT.WHITE), arrowLine(50, 34, 50, 70, 2.4, 7)]),
        cell([circle(50, 50, 32, PAT.DIAG), arrowLine(50, 68, 50, 30, 2.4, 7)]),
      ],
      [
        cell([regularPoly(50, 52, 34, 3, PAT.DIAG), arrowLine(50, 34, 50, 70, 2.4, 7)]),
        cell([circle(50, 50, 32, PAT.BLACK), arrowLine(50, 68, 50, 30, 2.4, 7)]),
        null,
      ],
    ]),
    options: {
      A: {
        text: 'Persegi putih dengan panah ke kanan',
        why: 'Tepat: setiap baris memuat Lingkaran, Persegi, dan Segitiga dengan arsiran Putih, Arsir Diagonal, dan Hitam tepat satu kali; panah mengikuti bentuk Persegi (ke kanan).',
        visualSpec: cell([rect(18, 18, 64, 64, PAT.WHITE), arrowLine(32, 50, 70, 50, 2.4, 7)]),
      },
      B: {
        text: 'Persegi putih dengan panah ke atas',
        why: 'Arah panah untuk persegi selalu mengarah ke kanan, bukan ke atas.',
        visualSpec: cell([rect(18, 18, 64, 64, PAT.WHITE), arrowLine(50, 68, 50, 30, 2.4, 7)]),
      },
      C: {
        text: 'Persegi arsir diagonal dengan panah ke kanan',
        why: 'Arsiran diagonal sudah muncul pada sel pertama baris ke-3.',
        visualSpec: cell([rect(18, 18, 64, 64, PAT.DIAG), arrowLine(32, 50, 70, 50, 2.4, 7)]),
      },
      D: {
        text: 'Lingkaran putih dengan panah ke kanan',
        why: 'Bentuk pada sel kosong harus Persegi, bukan Lingkaran.',
        visualSpec: cell([circle(50, 50, 32, PAT.WHITE), arrowLine(32, 50, 70, 50, 2.4, 7)]),
      },
      E: {
        text: 'Persegi hitam dengan panah ke bawah',
        why: 'Isi hitam sudah muncul pada baris ke-3, dan arah panahnya keliru.',
        visualSpec: cell([rect(18, 18, 64, 64, PAT.BLACK), arrowLine(50, 34, 50, 70, 2.4, 7)]),
      },
    },
    correct: 'A',
    concept: 'Kombinasi aturan Latin Square pada bentuk luar dan jenis arsiran, disertai pasangan tetap atribut arah panah per bentuk.',
    steps: [
      'Baris 3 sudah memiliki Segitiga dan Lingkaran, maka sel kosong berbentuk Persegi.',
      'Baris 3 sudah memiliki arsiran Diagonal dan Hitam, maka sel kosong berwarna Putih.',
      'Di seluruh matriks, Persegi selalu berpasangan dengan panah menghadap ke kanan.',
    ],
    correctReason: 'Persegi putih dengan panah ke kanan memenuhi distribusi baris-kolom secara utuh.',
    quickTrick: 'Cari yang belum ada di baris 3: Bentuk = Persegi, Isi = Putih, Panah Persegi = Kanan.',
    commonMistakes: 'Lupa memeriksa arah panah di dalam bangun.',
    tip: 'Pecah matriks menjadi 3 variabel terpisah: bentuk, isi, dan ornamen dalam.',
    refs: REFS,
  },
  {
    id: 'TIU-2026-131',
    subject: 'TIU',
    topicSlug: 'penalaran-matriks',
    subtopic: 'Superposisi XOR Garis Matriks 3×3',
    difficulty: 'HARD',
    stem: 'Pada tiap baris matriks 3×3 berikut, gambar kolom ke-3 dihasilkan dari penggabungan kolom ke-1 dan kolom ke-2 dengan aturan: segmen garis yang sama di kedua kolom akan saling meniadakan (hilang), sedangkan yang hanya ada di salah satu kolom tetap muncul. Tentukan gambar ke-3 pada baris terakhir.',
    visualSpec: mat([
      [
        cell([rect(22, 22, 56, 56, PAT.NONE, 2.2), line(22, 22, 78, 78, 2.6)]),
        cell([line(22, 22, 78, 22, 2.6), line(78, 22, 78, 78, 2.6), line(22, 22, 78, 78, 2.6)]),
        cell([line(22, 22, 22, 78, 2.6), line(22, 78, 78, 78, 2.6)]),
      ],
      [
        cell([line(50, 16, 50, 84, 2.6), line(16, 50, 84, 50, 2.6)]),
        cell([line(50, 16, 50, 84, 2.6), circle(50, 50, 24, PAT.NONE, 2.4)]),
        cell([line(16, 50, 84, 50, 2.6), circle(50, 50, 24, PAT.NONE, 2.4)]),
      ],
      [
        cell([rect(22, 22, 56, 56, PAT.NONE, 2.2), line(22, 78, 78, 22, 2.6), line(50, 22, 50, 78, 2.6)]),
        cell([line(22, 22, 78, 22, 2.6), line(22, 78, 78, 78, 2.6), line(50, 22, 50, 78, 2.6)]),
        null,
      ],
    ]),
    options: {
      A: {
        text: 'Dua sisi vertikal persegi (kiri & kanan) dan satu diagonal /',
        why: 'Tepat: sisi atas, sisi bawah, dan garis vertikal tengah sama-sama muncul di kolom 1 & 2 sehingga hilang; tersisa sisi kiri, sisi kanan, dan diagonal /.',
        visualSpec: cell([line(22, 22, 22, 78, 2.6), line(78, 22, 78, 78, 2.6), line(22, 78, 78, 22, 2.6)]),
      },
      B: {
        text: 'Dua sisi horizontal (atas & bawah) dan diagonal /',
        why: 'Sisi atas dan bawah justru sama di kedua kolom sehingga harus hilang.',
        visualSpec: cell([line(22, 22, 78, 22, 2.6), line(22, 78, 78, 78, 2.6), line(22, 78, 78, 22, 2.6)]),
      },
      C: {
        text: 'Persegi utuh tanpa garis dalam',
        why: 'Salah mengeliminasi garis diagonal yang hanya ada di kolom 1.',
        visualSpec: cell([rect(22, 22, 56, 56, PAT.NONE, 2.4)]),
      },
      D: {
        text: 'Sisi kiri, kanan, garis tengah vertikal, dan diagonal /',
        why: 'Garis tengah vertikal muncul di kedua kolom sehingga harus dihilangkan.',
        visualSpec: cell([line(22, 22, 22, 78, 2.6), line(78, 22, 78, 78, 2.6), line(50, 22, 50, 78, 2.6), line(22, 78, 78, 22, 2.6)]),
      },
      E: {
        text: 'Hanya diagonal / saja',
        why: 'Sisi kiri dan sisi kanan hanya ada di kolom 1 sehingga tetap muncul.',
        visualSpec: cell([line(22, 78, 78, 22, 2.6)]),
      },
    },
    correct: 'A',
    concept: 'Operasi XOR (exclusive OR) visual: elemen yang identik di kolom 1 dan kolom 2 saling menghapus, elemen unik bertahan di kolom 3.',
    steps: [
      'Kolom 1 baris 3 punya: 4 sisi persegi + diagonal / + vertikal tengah.',
      'Kolom 2 baris 3 punya: sisi atas + sisi bawah + vertikal tengah.',
      'Eliminasi segmen yang sama (atas, bawah, vertikal tengah) -> tersisa sisi kiri, sisi kanan, dan diagonal /.',
    ],
    correctReason: 'Penerapan aturan XOR segmen garis pada baris ke-3.',
    quickTrick: 'Sama = hapus, beda = simpan!',
    commonMistakes: 'Menggunakan operasi OR biasa (menggabung semua garis) alih-alih XOR.',
    tip: 'Soal XOR matriks sangat sering muncul di TIU Figural tingkat menengah-sulit.',
    refs: REFS,
  },
  {
    id: 'TIU-2026-132',
    subject: 'TIU',
    topicSlug: 'penalaran-matriks',
    subtopic: 'Penjumlahan Elemen Baris & Pergeseran Sudut',
    difficulty: 'EASY',
    stem: 'Amati pola jumlah titik hitam dan jumlah sisi poligon pada tiap baris matriks berikut, lalu pilih gambar yang tepat untuk mengisi tanda tanya.',
    visualSpec: mat([
      [
        cell([regularPoly(50, 50, 30, 3, PAT.WHITE), circle(50, 50, 4.5, PAT.BLACK)]),
        cell([regularPoly(50, 50, 30, 4, PAT.WHITE), circle(42, 50, 4.5, PAT.BLACK), circle(58, 50, 4.5, PAT.BLACK)]),
        cell([regularPoly(50, 50, 30, 5, PAT.WHITE), circle(36, 50, 4.5, PAT.BLACK), circle(50, 50, 4.5, PAT.BLACK), circle(64, 50, 4.5, PAT.BLACK)]),
      ],
      [
        cell([regularPoly(50, 50, 30, 4, PAT.WHITE), circle(50, 50, 4.5, PAT.BLACK)]),
        cell([regularPoly(50, 50, 30, 5, PAT.WHITE), circle(42, 50, 4.5, PAT.BLACK), circle(58, 50, 4.5, PAT.BLACK)]),
        cell([regularPoly(50, 50, 30, 6, PAT.WHITE), circle(36, 50, 4.5, PAT.BLACK), circle(50, 50, 4.5, PAT.BLACK), circle(64, 50, 4.5, PAT.BLACK)]),
      ],
      [
        cell([regularPoly(50, 50, 30, 5, PAT.WHITE), circle(50, 50, 4.5, PAT.BLACK)]),
        cell([regularPoly(50, 50, 30, 6, PAT.WHITE), circle(42, 50, 4.5, PAT.BLACK), circle(58, 50, 4.5, PAT.BLACK)]),
        null,
      ],
    ]),
    options: {
      A: {
        text: 'Segienam dengan 3 titik hitam',
        why: 'Jumlah sisi harus bertambah dari 6 menjadi 7 (segilima -> segienam -> segitujuh).',
        visualSpec: cell([regularPoly(50, 50, 30, 6, PAT.WHITE), circle(36, 50, 4.5, PAT.BLACK), circle(50, 50, 4.5, PAT.BLACK), circle(64, 50, 4.5, PAT.BLACK)]),
      },
      B: {
        text: 'Segitujuh dengan 2 titik hitam',
        why: 'Jumlah titik harus bertambah dari 2 menjadi 3.',
        visualSpec: cell([regularPoly(50, 50, 30, 7, PAT.WHITE), circle(42, 50, 4.5, PAT.BLACK), circle(58, 50, 4.5, PAT.BLACK)]),
      },
      C: {
        text: 'Segidelapan dengan 3 titik hitam',
        why: 'Penambahan sisi per kolom adalah +1, bukan +2.',
        visualSpec: cell([regularPoly(50, 50, 30, 8, PAT.WHITE), circle(36, 50, 4.5, PAT.BLACK), circle(50, 50, 4.5, PAT.BLACK), circle(64, 50, 4.5, PAT.BLACK)]),
      },
      D: {
        text: 'Segitujuh dengan 3 titik hitam',
        why: 'Tepat: tiap bergerak ke kanan jumlah sisi +1 (5 -> 6 -> 7) dan jumlah titik hitam +1 (1 -> 2 -> 3).',
        visualSpec: cell([regularPoly(50, 50, 30, 7, PAT.WHITE), circle(36, 50, 4.5, PAT.BLACK), circle(50, 50, 4.5, PAT.BLACK), circle(64, 50, 4.5, PAT.BLACK)]),
      },
      E: {
        text: 'Segitujuh dengan 4 titik hitam',
        why: 'Jumlah titik hitam di kolom ke-3 selalu 3.',
        visualSpec: cell([regularPoly(50, 50, 30, 7, PAT.WHITE), circle(32, 50, 4, PAT.BLACK), circle(44, 50, 4, PAT.BLACK), circle(56, 50, 4, PAT.BLACK), circle(68, 50, 4, PAT.BLACK)]),
      },
    },
    correct: 'D',
    concept: 'Progresi aritmetika dua atribut secara serentak: sisi poligon +1 ke kanan dan +1 ke bawah, sedangkan titik hitam mengikuti nomor kolom (1, 2, 3).',
    steps: [
      'Cek sisi pada baris 3: segilima (5) -> segienam (6) -> segitujuh (7).',
      'Cek jumlah titik pada tiap kolom: kolom 1 = 1 titik, kolom 2 = 2 titik, kolom 3 = 3 titik.',
      'Gabungan keduanya adalah Segitujuh dengan 3 titik hitam (D).',
    ],
    correctReason: 'Segitujuh dengan 3 titik hitam konsisten terhadap baris dan kolom.',
    quickTrick: 'Sisi +1 ke kanan; jumlah titik = nomor kolom (3).',
    commonMistakes: 'Salah menghitung sisi segienam vs segitujuh secara cepat.',
    tip: 'Hitung jumlah sisi dari titik sudut tertinggi terlebih dahulu agar akurat.',
    refs: REFS,
  },
  {
    id: 'TIU-2026-133',
    subject: 'TIU',
    topicSlug: 'penalaran-matriks',
    subtopic: 'Rotasi Jarum & Perubahan Warna Bintang',
    difficulty: 'MEDIUM',
    stem: 'Tentukan gambar yang melengkapi sudut kanan bawah matriks 3×3 berikut berdasarkan pola rotasi dan warna pusat.',
    visualSpec: mat([
      [
        cell([circle(50, 50, 32, PAT.WHITE), line(50, 50, 50, 18, 3), starShape(50, 50, 12, 5, 5, PAT.BLACK)]),
        cell([circle(50, 50, 32, PAT.WHITE), line(50, 50, 82, 50, 3), starShape(50, 50, 12, 5, 5, PAT.WHITE)]),
        cell([circle(50, 50, 32, PAT.WHITE), line(50, 50, 50, 82, 3), starShape(50, 50, 12, 5, 5, PAT.BLACK)]),
      ],
      [
        cell([circle(50, 50, 32, PAT.WHITE), line(50, 50, 82, 50, 3), starShape(50, 50, 12, 5, 5, PAT.WHITE)]),
        cell([circle(50, 50, 32, PAT.WHITE), line(50, 50, 50, 82, 3), starShape(50, 50, 12, 5, 5, PAT.BLACK)]),
        cell([circle(50, 50, 32, PAT.WHITE), line(50, 50, 18, 50, 3), starShape(50, 50, 12, 5, 5, PAT.WHITE)]),
      ],
      [
        cell([circle(50, 50, 32, PAT.WHITE), line(50, 50, 50, 82, 3), starShape(50, 50, 12, 5, 5, PAT.BLACK)]),
        cell([circle(50, 50, 32, PAT.WHITE), line(50, 50, 18, 50, 3), starShape(50, 50, 12, 5, 5, PAT.WHITE)]),
        null,
      ],
    ]),
    options: {
      A: {
        text: 'Jarum mengarah ke atas dengan bintang putih',
        why: 'Bintang harus bergantian warna (Hitam -> Putih -> Hitam).',
        visualSpec: cell([circle(50, 50, 32, PAT.WHITE), line(50, 50, 50, 18, 3), starShape(50, 50, 12, 5, 5, PAT.WHITE)]),
      },
      B: {
        text: 'Jarum mengarah ke kanan dengan bintang hitam',
        why: 'Rotasi jarum searah jam 90° dari kiri adalah ke atas, bukan ke kanan.',
        visualSpec: cell([circle(50, 50, 32, PAT.WHITE), line(50, 50, 82, 50, 3), starShape(50, 50, 12, 5, 5, PAT.BLACK)]),
      },
      C: {
        text: 'Jarum mengarah ke atas dengan bintang hitam',
        why: 'Tepat: tiap langkah ke kanan jarum berputar 90° searah jarum jam (bawah -> kiri -> atas) dan warna bintang bergantian (Hitam -> Putih -> Hitam).',
        visualSpec: cell([circle(50, 50, 32, PAT.WHITE), line(50, 50, 50, 18, 3), starShape(50, 50, 12, 5, 5, PAT.BLACK)]),
      },
      D: {
        text: 'Jarum mengarah ke bawah dengan bintang hitam',
        why: 'Posisi bawah sudah ditempati kolom 1 baris 3.',
        visualSpec: cell([circle(50, 50, 32, PAT.WHITE), line(50, 50, 50, 82, 3), starShape(50, 50, 12, 5, 5, PAT.BLACK)]),
      },
      E: {
        text: 'Jarum mengarah ke kiri dengan bintang hitam',
        why: 'Posisi kiri sudah ditempati kolom 2 baris 3.',
        visualSpec: cell([circle(50, 50, 32, PAT.WHITE), line(50, 50, 18, 50, 3), starShape(50, 50, 12, 5, 5, PAT.BLACK)]),
      },
    },
    correct: 'C',
    concept: 'Kombinasi rotasi jarum +90° searah jarum jam dan pergantian biner warna bintang pusat.',
    steps: [
      'Arah jarum pada baris 3: 6 jam (bawah) -> 9 jam (kiri) -> 12 jam (atas).',
      'Warna bintang pada baris 3: Hitam -> Putih -> Hitam.',
      'Hasil yang tepat adalah jarum ke atas dengan bintang hitam (C).',
    ],
    correctReason: 'Mengikuti pola rotasi +90° CW dan alternasi warna hitam-putih.',
    quickTrick: 'Bawah -> Kiri -> Atas; Hitam -> Putih -> Hitam.',
    commonMistakes: 'Tertukar arah putaran jarum (searah vs berlawanan jarum jam).',
    tip: 'Gunakan analogi angka jam (12, 3, 6, 9) untuk melacak rotasi 90° dengan cepat.',
    refs: REFS,
  },

  // ================= FIGURAL SERIAL (+1 -> 40) =================
  {
    id: 'TIU-2026-134',
    subject: 'TIU',
    topicSlug: 'figural-serial',
    subtopic: 'Serial Rotasi Panah + Pergeseran Titik Sudut',
    difficulty: 'MEDIUM',
    stem: 'Perhatikan urutan empat gambar berikut secara berurutan dari kiri ke kanan, lalu tentukan gambar kelima yang paling tepat.',
    visualSpec: ser([
      cell([rect(20, 20, 60, 60, PAT.WHITE), arrowLine(50, 68, 50, 32, 2.6, 7), circle(28, 28, 5, PAT.BLACK)]),
      cell([rect(20, 20, 60, 60, PAT.WHITE), arrowLine(32, 50, 68, 50, 2.6, 7), circle(72, 28, 5, PAT.BLACK)]),
      cell([rect(20, 20, 60, 60, PAT.WHITE), arrowLine(50, 32, 50, 68, 2.6, 7), circle(72, 72, 5, PAT.BLACK)]),
      cell([rect(20, 20, 60, 60, PAT.WHITE), arrowLine(68, 50, 32, 50, 2.6, 7), circle(28, 72, 5, PAT.BLACK)]),
    ]),
    options: {
      A: {
        text: 'Panah ke atas, titik hitam di sudut kanan atas',
        why: 'Titik hitam harus kembali ke sudut kiri atas setelah 4 langkah searah jarum jam.',
        visualSpec: cell([rect(20, 20, 60, 60, PAT.WHITE), arrowLine(50, 68, 50, 32, 2.6, 7), circle(72, 28, 5, PAT.BLACK)]),
      },
      B: {
        text: 'Panah ke atas, titik hitam di sudut kiri atas',
        why: 'Tepat: baik panah maupun titik sudut sama-sama berputar 90° searah jarum jam per langkah sehingga langkah ke-5 kembali ke posisi awal (atas + sudut kiri atas).',
        visualSpec: cell([rect(20, 20, 60, 60, PAT.WHITE), arrowLine(50, 68, 50, 32, 2.6, 7), circle(28, 28, 5, PAT.BLACK)]),
      },
      C: {
        text: 'Panah ke kanan, titik hitam di sudut kiri atas',
        why: 'Panah dari posisi ke-4 (kiri) berputar +90° CW menjadi ke atas, bukan ke kanan.',
        visualSpec: cell([rect(20, 20, 60, 60, PAT.WHITE), arrowLine(32, 50, 68, 50, 2.6, 7), circle(28, 28, 5, PAT.BLACK)]),
      },
      D: {
        text: 'Panah ke bawah, titik hitam di sudut kiri bawah',
        why: 'Tidak sesuai rotasi langkah ke-5.',
        visualSpec: cell([rect(20, 20, 60, 60, PAT.WHITE), arrowLine(50, 32, 50, 68, 2.6, 7), circle(28, 72, 5, PAT.BLACK)]),
      },
      E: {
        text: 'Panah ke atas, titik putih di sudut kiri atas',
        why: 'Titik selalu berwarna hitam pekat, tidak berubah putih.',
        visualSpec: cell([rect(20, 20, 60, 60, PAT.WHITE), arrowLine(50, 68, 50, 32, 2.6, 7), circle(28, 28, 5, PAT.WHITE)]),
      },
    },
    correct: 'B',
    concept: 'Transformasi periodik berulang tiap 4 langkah (rotasi 90° searah jarum jam pada 2 komponen sekaligus).',
    steps: [
      'Panah: atas -> kanan -> bawah -> kiri -> kembali ke atas.',
      'Titik hitam: kiri-atas -> kanan-atas -> kanan-bawah -> kiri-bawah -> kembali ke kiri-atas.',
      'Maka gambar ke-5 identik dengan gambar ke-1 (B).',
    ],
    correctReason: 'Siklus 4 kuadran penuh kembali ke posisi ke-1 pada suku ke-5.',
    quickTrick: 'Periode 4 langkah: suku ke-5 = suku ke-1.',
    commonMistakes: 'Mengira gambar ke-5 tidak mungkin sama dengan gambar ke-1.',
    tip: 'Pada deret 4-state (90° per langkah), posisi suku ke-5 selalu kembali ke suku ke-1.',
    refs: REFS,
  },

  // ================= FIGURAL ANALOGI (+1 -> 40) =================
  {
    id: 'TIU-2026-135',
    subject: 'TIU',
    topicSlug: 'figural-analogi',
    subtopic: 'Analogi Inversi Warna & Penambahan Elemen Dalam',
    difficulty: 'MEDIUM',
    stem: 'Tentukan gambar keempat yang memiliki hubungan transformasi yang sama dengan pasangan gambar pertama dan kedua.',
    visualSpec: ana(
      [
        cell([rect(20, 20, 60, 60, PAT.WHITE), circle(50, 50, 14, PAT.BLACK)]),
        cell([rect(20, 20, 60, 60, PAT.BLACK), circle(50, 50, 14, PAT.WHITE), circle(50, 50, 5, PAT.BLACK)]),
      ],
      [
        cell([regularPoly(50, 52, 34, 3, PAT.WHITE), rect(42, 46, 16, 16, PAT.BLACK)]),
      ],
    ),
    options: {
      A: {
        text: 'Segitiga hitam dengan persegi putih di dalam tanpa titik',
        why: 'Kurang elemen inti kecil ketiga di pusat.',
        visualSpec: cell([regularPoly(50, 52, 34, 3, PAT.BLACK), rect(42, 46, 16, 16, PAT.WHITE)]),
      },
      B: {
        text: 'Segitiga putih dengan persegi hitam dan persegi kecil putih',
        why: 'Warna luar-dalam tidak tertukar (harus terbalik menjadi hitam di luar).',
        visualSpec: cell([regularPoly(50, 52, 34, 3, PAT.WHITE), rect(42, 46, 16, 16, PAT.BLACK), rect(47, 51, 6, 6, PAT.WHITE)]),
      },
      C: {
        text: 'Segitiga arsir diagonal dengan persegi putih',
        why: 'Transformasi mengubah putih <-> hitam, bukan arsir diagonal.',
        visualSpec: cell([regularPoly(50, 52, 34, 3, PAT.DIAG), rect(42, 46, 16, 16, PAT.WHITE)]),
      },
      D: {
        text: 'Segitiga hitam dengan persegi putih dan persegi kecil hitam di pusat',
        why: 'Tepat: bangun luar berbalik dari putih menjadi hitam, bangun tengah berbalik dari hitam menjadi putih, dan bertambah bangun kecil hitam yang sebangun di pusat.',
        visualSpec: cell([regularPoly(50, 52, 34, 3, PAT.BLACK), rect(42, 46, 16, 16, PAT.WHITE), rect(47, 51, 6, 6, PAT.BLACK)]),
      },
      E: {
        text: 'Persegi hitam dengan segitiga putih di tengah',
        why: 'Bentuk luar dan dalam tidak boleh bertukar posisi bentuknya.',
        visualSpec: cell([rect(20, 20, 60, 60, PAT.BLACK), regularPoly(50, 52, 16, 3, PAT.WHITE)]),
      },
    },
    correct: 'D',
    concept: 'Analogi inversi warna lapisan (putih ↔ hitam) plus penambahan satu lapisan inti sebangun di pusat.',
    steps: [
      'Pasangan 1: Persegi luar (putih -> hitam), Lingkaran tengah (hitam -> putih), lalu muncul lingkaran kecil hitam di tengah.',
      'Terapkan pada Segitiga + Persegi: Segitiga luar (putih -> hitam), Persegi tengah (hitam -> putih), lalu muncul persegi kecil hitam di pusat (D).',
    ],
    correctReason: 'Mempertahankan bentuk, membalik warna putih-hitam tiap lapisan, dan menambah inti sebangun.',
    quickTrick: 'Balik warna (Putih ↔ Hitam) + tambah 1 inti sebangun hitam di pusat.',
    commonMistakes: 'Lupa menambah elemen kecil ketiga di tengah atau menukar bentuk luar dengan dalam.',
    tip: 'Bandingkan perubahan atribut warna dan jumlah lapisan secara terpisah.',
    refs: REFS,
  },
];

export const TOPUP_2026_TIU_FIGURAL = DATA.map(buildMcq);
