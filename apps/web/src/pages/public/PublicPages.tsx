import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  BookMarked,
  BookOpen,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  Flag,
  Flame,
  HelpCircle,
  Layers,
  Mail,
  MapPin,
  Phone,
  Radio,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Timer,
  Trophy,
  Wallet,
  Zap,
} from 'lucide-react';
import { PublicLayout } from '../../components/layout/PublicLayout';
import { InstansiCompetitionSection } from '../../components/public/InstansiCompetitionSection';
import { TimelineTrackingSection } from '../../components/public/TimelineTrackingSection';
import { Badge, Button, Card, CardContent } from '../../components/ui';
import { NippiaLogo } from '../../components/ui/NippiaLogo';

export function LandingPage() {
  const coreFeatures = [
    {
      icon: Trophy,
      badge: 'Mode Bertahap',
      title: 'Campaign Belajar Harian (10 Soal/Unit)',
      desc: '41 unit belajar berurutan untuk TWK, TIU, dan TKP. Tuntaskan unit aktif untuk membuka level berikutnya, raih hingga 3 bintang penguasaan, dan klaim bonus XP.',
    },
    {
      icon: Radio,
      badge: 'Real-Time Event',
      title: 'Tryout Nippia Live Akbar Serentak',
      desc: 'Uji kesiapan bersama ratusan hingga ribuan peserta sekaligus dengan ruang tunggu tersinkron, timer otoritatif server, auto-save, peringkat nasional, dan sertifikat.',
    },
    {
      icon: Timer,
      badge: 'Standar BKN-Style',
      title: 'Simulasi CAT 110 Soal / 100 Menit',
      desc: 'Antarmuka ujian lengkap dengan navigasi 110 nomor, penanda ragu-ragu, pembagian subtes TWK/TIU/TKP, serta bobot skor TKP individual skala 1–5.',
    },
    {
      icon: Compass,
      badge: '24 Topik + Figural SVG',
      title: 'Drilling per Topik & Soal Figural Interaktif',
      desc: 'Latih 24 topik resmi kisi-kisi termasuk TIU Figural Serial, Analogi, dan Penalaran Matriks 3×3 yang dirender tajam secara visual di semua ukuran layar.',
    },
    {
      icon: BookMarked,
      badge: 'Spaced Repetition',
      title: 'Buku Kesalahan Pintar (H+1 s/d H+14)',
      desc: 'Setiap jawaban keliru otomatis masuk catatan lengkap berisi perbandingan pilihan Anda vs jawaban benar, visual figural, trik cepat, langkah solusi, dan catatan pribadi.',
    },
    {
      icon: Layers,
      badge: '75 Kartu 3D',
      title: 'Kartu Hafalan 3D & 24 Modul Materi',
      desc: 'Hafalkan pasal kunci UUD 1945, 9 nilai antikorupsi, rumus cepat numerik, dan strategi poin 5 TKP melalui flashcard interaktif dan Pusat Materi terstruktur.',
    },
    {
      icon: BarChart3,
      badge: 'Diagnostik Akurat',
      title: 'Analisis Kelemahan Berbasis Data',
      desc: 'Peta penguasaan per topik dengan batas sampel minimal agar diagnosa tidak bias—langsung tunjukkan topik mana yang paling perlu diprioritaskan.',
    },
    {
      icon: CalendarDays,
      badge: 'Adaptif + Kualitas',
      title: 'Perencana 14 Hari, Streak & Report Soal',
      desc: 'Jadwal belajar otomatis menyesuaikan target skor dan tanggal ujian Anda, dilengkapi pengingat streak harian serta ikon bendera report soal untuk validasi tim admin.',
    },
  ];

  const kisiKisiGroups = [
    {
      code: 'TWK',
      badge: 'navy' as const,
      title: 'Tes Wawasan Kebangsaan',
      subtitle: '8 Topik Inti • Penilaian +5 / 0',
      topics: [
        'Nasionalisme',
        'Integritas & Antikorupsi',
        'Bela Negara (UU PSDN)',
        'Pancasila (Dasar, Instrumental, Praksis)',
        'UUD 1945 & Kelembagaan',
        'NKRI & Wawasan Nusantara',
        'Bhinneka Tunggal Ika',
        'Bahasa Indonesia (EYD V & KBBI)',
      ],
    },
    {
      code: 'TIU',
      badge: 'indigo' as const,
      title: 'Tes Intelegensia Umum',
      subtitle: '10 Topik Verbal, Numerik & Figural',
      topics: [
        'Silogisme & Kontraposisi',
        'Penalaran Induktif',
        'Penalaran Analitis (Urutan & Jadwal)',
        'Berhitung Cepat & Pecahan',
        'Deret Angka Multi-Larik',
        'Perbandingan Kuantitatif (P vs Q)',
        'Soal Cerita Aplikatif',
        'Figural Serial, Analogi & Matriks 3×3',
      ],
    },
    {
      code: 'TKP',
      badge: 'success' as const,
      title: 'Tes Karakteristik Pribadi',
      subtitle: '6 Kompetensi ASN • Skala 1–5',
      topics: [
        'Pelayanan Publik Ramah & Taat SOP',
        'Jejaring Kerja & Kolaborasi Lintas Unit',
        'Sosial Budaya & Perekat Bangsa',
        'Adaptasi TIK, SPBE & Keamanan Data',
        'Profesionalisme & Netralitas ASN',
        'Anti Radikalisme & Ketahanan Ideologi',
      ],
    },
  ];

  const steps = [
    {
      num: '01',
      title: 'Masuk Instan & Atur Target',
      desc: 'Daftar dengan Google atau Email dalam hitungan detik, lalu tentukan target skor, instansi impian, dan durasi belajar harian saat onboarding.',
    },
    {
      num: '02',
      title: 'Ikuti Campaign Harian 10 Soal',
      desc: 'Kerjakan minimal 1 unit Campaign (10 soal) dan tinjau Kartu Hafalan 3D setiap hari untuk menjaga Streak serta membuka unit lanjutan.',
    },
    {
      num: '03',
      title: 'Uji Nyali di CAT & Live Akbar',
      desc: 'Biasakan ritme 100 menit pada Simulasi CAT 110 soal atau ikuti event Tryout Live Akbar untuk mengukur peringkat Anda terhadap peserta lain.',
    },
    {
      num: '04',
      title: 'Tambal Kelemahan sampai Siap',
      desc: 'Ulangi soal yang keliru lewat Buku Kesalahan berjadwal, pelajari Pusat Materi, dan pantau perkembangan penguasaan topik Anda.',
    },
  ];

  return (
    <PublicLayout>
      {/* 1. Hero Section */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-indigo-50/70 via-white to-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Badge variant="indigo" className="mb-4">
                <Sparkles className="h-3.5 w-3.5" />
                Platform Persiapan CPNS SKD Terpadu • Berbasis Analitik &amp; Latihan Adaptif
              </Badge>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl leading-[1.14]">
                Taklukkan Seleksi Kompetensi Dasar dengan{' '}
                <span className="text-indigo-600">Campaign Harian</span>, Simulasi CAT & Live Akbar.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Nippia — SKD Master menyatukan bank soal terkurasi TWK, TIU (termasuk Figural visual),
                dan TKP dengan pembelajaran bertahap 10 soal per unit, Buku Kesalahan <em>spaced repetition</em>,
                Kartu Hafalan 3D, dan Pusat Materi dalam satu dasbor.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link to="/register">
                  <Button variant="indigo" size="lg">
                    Mulai Belajar Gratis
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/login">
                  <Button variant="outline" size="lg">
                    Masuk ke Akun Anda
                  </Button>
                </Link>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> Login Instan via Google
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> Pembahasan + Trik Cepat
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> Sesuai Kisi-Kisi SKD
                </span>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-200/80 pt-6 sm:grid-cols-4 max-w-xl">
                <div>
                  <p className="text-xl font-extrabold text-slate-900">420+ Soal</p>
                  <p className="text-xs text-slate-500">TWK, TIU Figural & TKP</p>
                </div>
                <div>
                  <p className="text-xl font-extrabold text-slate-900">41 Unit</p>
                  <p className="text-xs text-slate-500">Campaign 10 soal/unit</p>
                </div>
                <div>
                  <p className="text-xl font-extrabold text-slate-900">24 Topik</p>
                  <p className="text-xs text-slate-500">Kisi-kisi resmi lengkap</p>
                </div>
                <div>
                  <p className="text-xl font-extrabold text-slate-900">75 Kartu</p>
                  <p className="text-xs text-slate-500">Hafalan 3D + 24 Modul</p>
                </div>
              </div>
            </div>

            {/* Hero Right Preview Card */}
            <div className="lg:col-span-5">
              <Card className="border-slate-800 bg-slate-900 text-white p-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="space-y-1.5">
                    <NippiaLogo variant="wordmark" onDark size="sm" />
                    <p className="text-base font-bold">Simulasi CAT Terukur</p>
                  </div>
                  <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30">
                    Siap Ujian
                  </Badge>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl bg-slate-800/90 px-2.5 py-2 border border-slate-700/60">
                    <p className="text-[10px] text-slate-400">Streak Belajar</p>
                    <p className="mt-0.5 flex items-center justify-center gap-1 text-xs font-bold text-amber-400">
                      <Flame className="h-3.5 w-3.5" /> 14 Hari
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-800/90 px-2.5 py-2 border border-slate-700/60">
                    <p className="text-[10px] text-slate-400">Campaign</p>
                    <p className="mt-0.5 flex items-center justify-center gap-1 text-xs font-bold text-indigo-300">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> Unit 12
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-800/90 px-2.5 py-2 border border-slate-700/60">
                    <p className="text-[10px] text-slate-400">Live Akbar</p>
                    <p className="mt-0.5 text-xs font-bold text-emerald-400">437 Poin</p>
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  {[
                    { name: 'TWK — Wawasan Kebangsaan', score: '115 / 150', pct: 77, pg: 'Min. 65' },
                    { name: 'TIU — Intelegensia Umum', score: '130 / 175', pct: 74, pg: 'Min. 80' },
                    { name: 'TKP — Karakteristik Pribadi', score: '192 / 225', pct: 85, pg: 'Min. 166' },
                  ].map((s) => (
                    <div key={s.name} className="rounded-xl bg-slate-800/80 p-3.5 border border-slate-700/50">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-slate-200">{s.name}</span>
                        <span className="font-bold text-white">{s.score}</span>
                      </div>
                      <div className="mt-2 h-2 w-full rounded-full bg-slate-700 overflow-hidden">
                        <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${s.pct}%` }} />
                      </div>
                      <p className="mt-1.5 text-[11px] text-slate-400">
                        Acuan ambang batas awal: {s.pg} (dapat disesuaikan admin)
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-[11px] text-slate-400">
                  * Nippia adalah platform belajar independen, bukan layanan resmi BKN.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Spotlight: Nippia Live Akbar */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
        <div className="overflow-hidden rounded-3xl bg-slate-900 text-white shadow-xl border border-slate-800">
          <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/20 border border-rose-400/30 px-3 py-1 text-xs font-semibold text-rose-200">
                <Radio className="h-3.5 w-3.5 animate-pulse" /> Event Ujian Serentak Real-Time
              </span>
              <h2 className="text-2xl font-bold sm:text-3xl leading-snug">
                Nippia Live Akbar: Rasakan Atmosfer Tryout Nasional Bersama Ribuan Peserta
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                Bukan sekadar simulasi sendirian. Daftar event terjadwal, masuk ruang tunggu resmi dengan hitung mundur
                tersinkron dari server, kerjakan 110 soal dengan perlindungan auto-save, dan bandingkan peringkat
                Anda secara objektif di papan peringkat event.
              </p>
              <div className="grid gap-2.5 sm:grid-cols-2 pt-1 text-xs text-slate-200">
                {[
                  'Waktu server tersinkron untuk semua peserta',
                  'Auto-submit & pemulihan jawaban saat putus koneksi',
                  'Papan peringkat resmi & analisis subtes lengkap',
                  'Sertifikat partisipasi & pembahasan pasca-ujian',
                ].map((pt) => (
                  <p key={pt} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{pt}</span>
                  </p>
                ))}
              </div>
              <div className="pt-2">
                <Link to="/register">
                  <Button variant="indigo" size="md">
                    Daftar & Ikuti Event Live Akbar <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-700/80 bg-slate-800/70 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <Badge className="bg-indigo-500/20 text-indigo-200 border-indigo-400/30">
                    Jadwal Event Akbar
                  </Badge>
                  <span className="text-xs font-semibold text-emerald-400">Pendaftaran Dibuka</span>
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Tryout Akbar SKD Nasional</h3>
                  <p className="mt-1 text-xs text-slate-300">
                    110 Soal Standar (30 TWK • 35 TIU • 45 TKP) • Durasi 100 Menit
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-900/80 p-3 text-center">
                  <div>
                    <p className="text-[10px] text-slate-400">Ruang Tunggu</p>
                    <p className="text-xs font-bold text-white">Tersinkron</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400">Auto-Save</p>
                    <p className="text-xs font-bold text-emerald-400">Real-Time</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400">Sertifikat</p>
                    <p className="text-xs font-bold text-indigo-300">Otomatis</p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-400 border-t border-slate-700/70 pt-3">
                  <span>Ranking berdasarkan Skor & Kecepatan</span>
                  <span className="font-semibold text-white">Gratis</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Full Feature Ecosystem Grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <Badge variant="indigo">Ekosistem Belajar Lengkap</Badge>
          <h2 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
            9 Fitur Unggulan yang Saling Terhubung Otomatis
          </h2>
          <p className="mt-2 text-slate-600">
            Setiap sesi latihan, Campaign harian, atau Simulasi CAT langsung memperbarui peta kelemahan,
            Buku Kesalahan, progres XP, dan jadwal belajar Anda.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {coreFeatures.map((f) => {
            const Icon = f.icon;
            return (
              <Card key={f.title} className="hover:border-indigo-300 transition-all hover:shadow-sm">
                <CardContent className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    <Badge variant="neutral" className="text-[11px]">{f.badge}</Badge>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{f.desc}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* 4. Interactive Preview Highlights: Campaign & Flashcards */}
      <section className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Campaign Spotlight */}
            <Card className="border-indigo-200/90 bg-gradient-to-br from-indigo-50/50 via-white to-white">
              <CardContent className="p-6 sm:p-8 space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="navy">
                    <Zap className="h-3.5 w-3.5 text-amber-400" /> Skema Campaign Harian
                  </Badge>
                  <span className="text-xs font-semibold text-indigo-700">10 Soal per Unit</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Belajar Konsisten Seperti Bermain Level, Tanpa Kewalahan
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  Alih-alih bingung memilih dari ratusan soal, kerjakan 1 unit berisi <strong>10 soal</strong> terarah
                  pada jalur TWK, TIU, atau TKP. Unit berikutnya otomatis terbuka setelah Anda menuntaskan unit sebelumnya.
                </p>
                <div className="space-y-2 pt-1">
                  {[
                    { unit: 'Unit 1 • Nasionalisme', status: 'Selesai • ★★★ (45/50)', tone: 'border-emerald-200 bg-emerald-50/70 text-emerald-900' },
                    { unit: 'Unit 2 • Integritas & Antikorupsi', status: 'Terbuka • Siap Dikerjakan', tone: 'border-indigo-300 bg-indigo-50/80 text-indigo-950' },
                    { unit: 'Unit 3 • Bela Negara', status: 'Terkunci • Tuntaskan Unit 2', tone: 'border-slate-200 bg-slate-50 text-slate-500' },
                  ].map((u) => (
                    <div key={u.unit} className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-semibold ${u.tone}`}>
                      <span>{u.unit}</span>
                      <span>{u.status}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Buku Kesalahan & Kartu Hafalan Spotlight */}
            <Card className="border-slate-200 bg-gradient-to-br from-emerald-50/40 via-white to-white">
              <CardContent className="p-6 sm:p-8 space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="success">
                    <BookOpen className="h-3.5 w-3.5" /> Retensi Jangka Panjang
                  </Badge>
                  <span className="text-xs font-semibold text-emerald-700">Buku Kesalahan + 3D Flashcards</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Jangan Ulangi Kesalahan yang Sama Saat Hari Ujian
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  Setiap kekeliruan saat latihan maupun simulasi langsung tercatat di <strong>Buku Kesalahan</strong> dengan
                  perbandingan jawaban Anda vs pembahasan lengkap jawaban benar, gambar figural, dan catatan pribadi.
                </p>
                <div className="grid gap-3 sm:grid-cols-2 pt-1">
                  <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-1">
                    <p className="text-xs font-bold text-slate-900">75 Kartu Hafalan 3D</p>
                    <p className="text-xs text-slate-600">
                      Mencakup seluruh 24 topik: pasal UUD 1945, rumus cepat TIU, figural, dan sikap skor 5 TKP.
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-1">
                    <p className="text-xs font-bold text-slate-900">Kontrol Kualitas Kolaboratif</p>
                    <p className="text-xs text-slate-600">
                      Menemukan typo atau kunci membingungkan? Gunakan ikon{' '}
                      <Flag className="inline h-3 w-3 text-rose-500" /> Report di setiap soal agar segera diperbaiki admin.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 5. 24 Topik Resmi Kisi-Kisi SKD */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <Badge variant="navy">Kisi-Kisi Lengkap TWK • TIU • TKP</Badge>
          <h2 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
            Cakupan 24 Topik Sesuai Struktur Ujian SKD
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Seluruh bank soal, Pusat Materi, Kartu Hafalan, dan Campaign disusun mengikuti kisi-kisi terbaru.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {kisiKisiGroups.map((g) => (
            <Card key={g.code}>
              <CardContent className="p-6 space-y-4">
                <div>
                  <Badge variant={g.badge}>{g.code}</Badge>
                  <h3 className="mt-2.5 text-lg font-bold text-slate-900">{g.title}</h3>
                  <p className="text-xs text-slate-500">{g.subtitle}</p>
                </div>
                <ul className="space-y-2 border-t border-slate-100 pt-3">
                  {g.topics.map((tp) => (
                    <li key={tp} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{tp}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* 6. Timeline Tracking Seleksi CPNS */}
      <TimelineTrackingSection id="timeline" />

      {/* 7. Tingkat Keketatan Instansi */}
      <InstansiCompetitionSection id="keketatan" />

      {/* 8. Alur Belajar 4 Langkah */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <Badge variant="indigo">Alur Persiapan Efektif</Badge>
            <h2 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
              Dari Pemula hingga Siap Tempur dalam 4 Langkah
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((st) => (
              <div key={st.num} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-slate-900 text-xs font-extrabold text-white">
                  {st.num}
                </span>
                <h3 className="text-sm font-bold text-slate-900">{st.title}</h3>
                <p className="text-xs leading-relaxed text-slate-600">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ & Final CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 space-y-12">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            {
              q: 'Apakah bisa langsung daftar dan coba fitur secara gratis?',
              a: 'Ya. Anda dapat mendaftar gratis menggunakan akun Google atau Email, ataupun masuk memakai akun demo untuk mencoba Campaign harian, Simulasi CAT, Pusat Materi, dan Flashcard.',
            },
            {
              q: 'Apakah soal TIU Figural sudah memiliki gambar?',
              a: 'Ya. Tersedia ratusan soal Figural (Serial, Analogi, dan Penalaran Matriks 3×3) yang tampil lengkap dengan diagram SVG presisi baik di latihan, CAT, pembahasan, maupun Buku Kesalahan.',
            },
            {
              q: 'Bagaimana sistem skor Simulasi CAT dan TKP di Nippia?',
              a: 'TWK & TIU dinilai benar +5 dan salah/kosong 0, sedangkan setiap opsi A–E pada TKP dinilai individual pada skala 1–5. Konfigurasi passing grade dapat diperbarui Admin sesuai aturan tahun berjalan.',
            },
            {
              q: 'Apakah Nippia berafiliasi dengan BKN atau KemenPAN-RB?',
              a: 'Tidak. Nippia adalah platform pembelajaran mandiri independen untuk membantu calon peserta berlatih. Seluruh aturan resmi seleksi tetap mengacu pada pengumuman pemerintah.',
            },
          ].map((faq) => (
            <Card key={faq.q}>
              <CardContent className="p-5 space-y-1.5">
                <h3 className="text-sm font-bold text-slate-900">{faq.q}</h3>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-600">{faq.a}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4">
          <p className="text-xs sm:text-sm text-slate-600">
            Punya pertanyaan seputar paket Pro, pembayaran iPaymu, kebijakan pengembalian dana, atau pengelola layanan (<strong className="font-semibold text-slate-800">Kulitech</strong>)?
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-semibold text-indigo-600">
            <Link to="/faq" className="hover:underline">
              Lihat Semua FAQ →
            </Link>
            <Link to="/refund" className="hover:underline">
              Kebijakan Refund →
            </Link>
            <Link to="/contact" className="hover:underline">
              Hubungi Kontak Resmi →
            </Link>
          </div>
        </div>

        <div className="rounded-3xl bg-indigo-600 px-6 py-10 text-center text-white shadow-xl sm:px-12">
          <Target className="mx-auto h-9 w-9 text-indigo-200" />
          <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
            Siap Membangun Konsistensi Lolos SKD?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm sm:text-base text-indigo-100">
            Mulai dari Unit 1 Campaign hari ini, pantau perkembangan skor per topik, dan ukur kesiapan Anda
            di Simulasi CAT maupun Live Akbar.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/register">
              <Button size="lg" className="bg-white text-indigo-700 hover:bg-indigo-50">
                Daftar Gratis Sekarang <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline" className="border-indigo-300 bg-indigo-700/40 text-white hover:bg-indigo-700">
                Masuk / Coba Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}

export function TimelinePage() {
  return (
    <PublicLayout>
      <TimelineTrackingSection id="timeline" headingLevel="h1" />
    </PublicLayout>
  );
}

export function KeketatanPage() {
  return (
    <PublicLayout>
      <InstansiCompetitionSection id="keketatan" headingLevel="h1" />
    </PublicLayout>
  );
}

export function FeaturesPage() {
  const modules = [
    {
      badge: 'Kisi-Kisi Lengkap',
      title: 'Cakupan 24 Topik Resmi TWK, TIU, dan TKP (420+ Soal)',
      points: [
        'TWK: Nasionalisme, Integritas, Bela Negara, Pancasila, UUD 1945, NKRI, Bhinneka Tunggal Ika, Bahasa Indonesia.',
        'TIU Verbal, Numerik, dan Figural dengan diagram SVG interaktif untuk soal Serial, Analogi, dan Penalaran Matriks 3×3.',
        'TKP: Pelayanan Publik, Jejaring Kerja, Sosial Budaya, TIK, Profesionalisme, dan Anti Radikalisme dengan pembobotan 1–5.',
      ],
    },
    {
      badge: 'Campaign & Live Akbar',
      title: 'Campaign Harian 10 Soal/Unit & Tryout Nasional Live Akbar',
      points: [
        'Campaign bertahap membuka unit berikutnya setelah unit sebelumnya tuntas, lengkap dengan sistem 3 bintang dan bonus XP.',
        'Nippia Live Akbar menyediakan ruang tunggu tersinkron, timer server otoritatif, auto-save, peringkat resmi, dan sertifikat.',
        'Simulasi CAT 110 soal / 100 menit dengan mesin skor terversi dan dukungan waktu tambahan disabilitas.',
      ],
    },
    {
      badge: 'Ekosistem Retensi',
      title: 'Buku Kesalahan, Kartu Hafalan 3D & Pusat Materi',
      points: [
        'Jawaban keliru otomatis tersimpan ke Buku Kesalahan lengkap dengan pembahasan langkah demi langkah, gambar figural, dan jadwal ulang berjarak.',
        '75 Kartu Hafalan 3D interaktif serta 24 modul Pusat Materi untuk pasal UUD 1945, rumus cepat TIU, dan prinsip kompetensi TKP.',
        'Setiap soal dilengkapi tombol laporan kesalahan (ikon bendera) yang langsung masuk panel moderasi Admin.',
      ],
    },
  ];

  return (
    <PublicLayout>
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 space-y-10">
        <div>
          <Badge variant="indigo">Kapabilitas Platform</Badge>
          <h1 className="mt-3 text-3xl font-bold text-slate-900">Fitur Lengkap Nippia — SKD Master</h1>
          <p className="mt-2 text-slate-600">
            Seluruh modul dibangun untuk membantu pemula maupun peserta berpengalaman meningkatkan skor SKD secara terstruktur.
          </p>
        </div>

        <div className="space-y-6">
          {modules.map((m) => (
            <Card key={m.title}>
              <CardContent className="p-6">
                <Badge variant="navy">{m.badge}</Badge>
                <h2 className="mt-3 text-xl font-bold text-slate-900">{m.title}</h2>
                <ul className="mt-4 space-y-2.5">
                  {m.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </PublicLayout>
  );
}

export function AboutPage() {
  return (
    <PublicLayout>
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="indigo">Tentang Nippia &amp; Kulitech</Badge>
          <Badge variant="neutral">Dikembangkan oleh Kulitech</Badge>
        </div>
        <h1 className="text-3xl font-bold text-slate-900">Misi Kami untuk Calon ASN Indonesia</h1>
        <Card>
          <CardContent className="p-6 space-y-4 text-sm leading-relaxed text-slate-700">
            <p>
              <strong>Nippia — SKD Master</strong> (<span className="font-medium">https://nippia.my.id</span>)
              adalah platform edukasi digital yang <strong>dibangun dan dikelola oleh Kulitech</strong>, unit
              pengembang perangkat lunak dan produk teknologi pendidikan yang berdomisili di{' '}
              <strong>Lombok Timur, Nusa Tenggara Barat, Indonesia</strong>.
            </p>
            <p>
              Platform ini lahir dari kebutuhan akan persiapan CPNS Seleksi Kompetensi Dasar (TWK, TIU, TKP)
              yang tidak hanya menyajikan latihan soal, melainkan membimbing proses belajar harian dengan
              data yang jujur, analitik kelemahan yang akurat, dan pembahasan yang mendidik.
            </p>
            <p>
              Kami percaya keberhasilan dalam ujian CAT SKD ditentukan oleh kebiasaan belajar yang
              konsisten, kesadaran atas topik kelemahan pribadi, pemahaman konsep di balik soal, serta
              ketenangan mengelola waktu ujian.
            </p>

            <div className="grid gap-3 sm:grid-cols-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
              <div className="space-y-1">
                <p className="font-bold text-slate-900">Identitas Pengembang</p>
                <p>Nama Usaha / Pengelola: <strong>Kulitech</strong></p>
                <p>
                  Website Kulitech:{' '}
                  <a
                    href="https://kulitech.my.id"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-indigo-600 hover:underline"
                  >
                    https://kulitech.my.id
                  </a>
                </p>
                <p>Alamat Usaha: <strong>Lombok Timur, Nusa Tenggara Barat, Indonesia</strong></p>
                <p>
                  Email Kulitech:{' '}
                  <a href="mailto:support@kulitech.my.id" className="font-semibold text-indigo-600 hover:underline">
                    support@kulitech.my.id
                  </a>
                </p>
              </div>
              <div className="space-y-1">
                <p className="font-bold text-slate-900">Layanan Produk (Nippia)</p>
                <p>
                  Email Nippia:{' '}
                  <a href="mailto:support@nippia.my.id" className="font-semibold text-indigo-600 hover:underline">
                    support@nippia.my.id
                  </a>
                </p>
                <p>
                  No. Telepon / WhatsApp:{' '}
                  <a href="tel:083129679506" className="font-semibold text-indigo-600 hover:underline">
                    083129679506
                  </a>
                </p>
                <p>
                  Halaman Terkait:{' '}
                  <Link to="/contact" className="font-semibold text-indigo-600 hover:underline">Kontak</Link>
                  {' • '}
                  <Link to="/faq" className="font-semibold text-indigo-600 hover:underline">FAQ</Link>
                  {' • '}
                  <Link to="/refund" className="font-semibold text-indigo-600 hover:underline">Refund</Link>
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-950">
              <div className="flex items-center gap-2 font-semibold">
                <ShieldCheck className="h-4 w-4 text-amber-700" />
                Pernyataan Independensi
              </div>
              <p className="mt-1 text-xs leading-relaxed">
                Nippia oleh Kulitech adalah platform persiapan mandiri dan <strong>bukan</strong> lembaga
                pemerintah serta tidak berafiliasi dengan Badan Kepegawaian Negara (BKN) atau Kementerian
                PAN-RB. Seluruh soal merupakan soal latihan orisinal untuk pembelajaran. Peraturan dan nilai
                ambang batas resmi selalu mengacu pada pengumuman resmi pemerintah pada tahun seleksi terkait.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </PublicLayout>
  );
}

export function PrivacyPage() {
  return (
    <PublicLayout>
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="indigo">Privasi &amp; Keamanan Data</Badge>
          <Badge variant="neutral">Pengelola: Kulitech</Badge>
        </div>
        <h1 className="text-3xl font-bold text-slate-900">Kebijakan Privasi</h1>
        <Card>
          <CardContent className="p-6 space-y-4 text-sm leading-relaxed text-slate-700">
            <p>
              Kami menghargai privasi setiap pengguna <strong>Nippia — SKD Master</strong> yang dikelola oleh{' '}
              <strong>Kulitech</strong> (Lombok Timur, Nusa Tenggara Barat, Indonesia). Data yang dikumpulkan
              meliputi informasi akun (nama, alamat email, kata sandi terenkripsi), preferensi belajar,
              riwayat jawaban latihan, serta catatan transaksi paket langganan.
            </p>
            <p>
              <strong>Keamanan Transaksi Pembayaran:</strong> Pemrosesan pembayaran online dilakukan melalui
              gerbang pembayaran resmi <strong>iPaymu</strong> yang terenkripsi. Nippia maupun Kulitech tidak
              pernah menyimpan data sensitif kartu pembayaran atau kredensial perbankan Anda secara langsung.
            </p>
            <p>
              <strong>Kontrol Peringkat Publik:</strong> Anda memiliki kendali penuh di menu Pengaturan
              untuk menampilkan atau menyembunyikan profil Anda dari papan peringkat publik.
            </p>
            <p>
              <strong>Keamanan Data &amp; Penghapusan Akun:</strong> Kata sandi dienkripsi dengan aman di sisi
              server. Data pribadi pengguna tidak dijual kepada pihak ketiga mana pun. Untuk permintaan terkait
              data pribadi, hubungi{' '}
              <a href="mailto:support@nippia.my.id" className="font-semibold text-indigo-600 hover:underline">
                support@nippia.my.id
              </a>{' '}
              atau{' '}
              <a href="mailto:support@kulitech.my.id" className="font-semibold text-indigo-600 hover:underline">
                support@kulitech.my.id
              </a>{' '}
              (Telepon: 083129679506).
            </p>
          </CardContent>
        </Card>
      </div>
    </PublicLayout>
  );
}

const TERMS_SECTIONS: Array<{
  title: string;
  paragraphs: string[];
  bullets?: string[];
}> = [
  {
    title: '1. Ketentuan Penggunaan & Identitas Pengelola (Conditions of Use)',
    paragraphs: [
      'Layanan Nippia — SKD Master ("Nippia", dapat diakses melalui https://nippia.my.id) dibangun dan dikelola secara resmi oleh Kulitech (beralamat usaha di Lombok Timur, Nusa Tenggara Barat, Indonesia). Layanan disediakan kepada Anda sebagai pengguna dengan syarat Anda menyetujui seluruh syarat, ketentuan, Kebijakan Refund, dan pemberitahuan yang tercantum di halaman ini maupun halaman terkait di dalam platform.',
    ],
  },
  {
    title: '2. Gambaran Umum (Overview)',
    paragraphs: [
      'Dengan mengakses, mendaftar, atau menggunakan layanan Nippia, Anda menyatakan telah membaca, memahami, dan menyetujui untuk terikat oleh Syarat & Ketentuan ini beserta Kebijakan Privasi dan Kebijakan Refund kami tanpa pengecualian. Apabila Anda tidak menyetujui bagian mana pun dari ketentuan ini, Anda wajib menghentikan penggunaan platform Nippia.',
    ],
  },
  {
    title: '3. Perubahan Situs & Syarat Ketentuan (Modification of Terms & Pricing)',
    paragraphs: [
      'Kulitech dan Nippia berhak mengubah, memperbarui, menangguhkan, atau menghentikan sebagian atau seluruh fitur, materi, harga paket langganan, dan ketentuan layanan dari waktu ke waktu. Kami berhak menyesuaikan tarif paket Pro maupun menolak atau membatalkan pesanan apabila terjadi kekeliruan teknis pencantuman harga atau indikasi penyalahgunaan promo. Penggunaan berkelanjutan setelah pembaruan berarti Anda menyetujui perubahan tersebut.',
    ],
  },
  {
    title: '4. Pendaftaran Akun & Keamanan Akses (Sign Up)',
    paragraphs: [
      'Untuk mengakses bank soal, simulasi CAT, dan pembelian paket langganan Nippia Pro, Anda wajib mendaftarkan akun menggunakan data yang akurat dan terkini (melalui formulir pendaftaran atau Google Sign-In).',
    ],
    bullets: [
      'Anda bertanggung jawab penuh menjaga kerahasiaan kata sandi, token sesi, serta seluruh aktivitas yang terjadi melalui akun Anda.',
      'Anda dilarang membagikan akun berbayar kepada pihak lain, menyamar sebagai individu atau institusi lain, maupun memanipulasi identitas atau afiliasi.',
    ],
  },
  {
    title: '5. Pemberian Lisensi Penggunaan (Grant of License)',
    paragraphs: [
      'Nippia oleh Kulitech memberikan hak akses dan lisensi terbatas, non-eksklusif, tidak dapat dipindahtangankan, dan hanya untuk keperluan belajar mandiri (non-komersial) selama akun atau masa aktif langganan Anda berlaku. Anda dilarang untuk:',
    ],
    bullets: [
      'Memodifikasi, menyadur massal, mendekompilasi, membongkar (reverse engineer), atau melakukan scraping otomatis terhadap seluruh atau sebagian sistem Nippia.',
      'Menyalin, menggandakan, menjual kembali, atau mendistribusikan soal latihan, pembahasan, flashcard, maupun modul materi Nippia tanpa izin tertulis dari Kulitech.',
    ],
  },
  {
    title: '6. Hak Cipta & Kekayaan Intelektual (Proprietary Rights & Copyrights)',
    paragraphs: [
      'Seluruh konten, naskah soal orisinal, pembahasan, modul ringkas, ilustrasi figural, desain antarmuka, kode sumber, merek dagang, dan logo yang tampil di Nippia — SKD Master adalah milik Kulitech serta dilindungi oleh peraturan hak cipta yang berlaku di Republik Indonesia dan hukum internasional.',
    ],
  },
  {
    title: '7. Biaya Langganan, Pembayaran iPaymu & Kebijakan Pengembalian (Fees & Refund Policy)',
    paragraphs: [
      'Layanan Nippia menyediakan paket Gratis (Free) serta paket berlangganan digital prabayar Nippia Pro (seperti Nippia Pro Bulanan Rp 25.000 / 30 hari dan Nippia Pro 2 Bulan Rp 45.000 / 60 hari sesuai daftar harga terbaru di halaman Langganan). Tidak ada perpanjangan otomatis (auto-debit) tanpa persetujuan transaksi Anda.',
    ],
    bullets: [
      'Pembayaran online diproses melalui penyedia gerbang pembayaran resmi iPaymu (QRIS, Virtual Account Bank, e-wallet, gerai retail, atau metode pembayaran resmi lain yang tersedia pada halaman checkout) maupun transfer manual terverifikasi apabila dipilih.',
      'Karena paket Nippia Pro merupakan produk digital dengan aktivasi akses instan (digital goods), transaksi yang telah sukses dan mengaktifkan status Pro pada akun pada dasarnya bersifat non-refundable.',
      'Pengembalian dana (refund) sebesar 100% diberikan apabila terjadi kegagalan aktivasi layanan yang tidak tertangani dalam 1×24 jam kerja setelah pembayaran terkonfirmasi berhasil, atau terjadi pendebitan ganda (double payment) terverifikasi. Pengajuan dilakukan maksimal 7 (tujuh) hari kalender sejak tanggal transaksi sesuai rincian pada halaman Kebijakan Refund (/refund).',
    ],
  },
  {
    title: '8. Kelayakan Pengguna & Komunikasi Elektronik (Eligibility & Electronic Communications)',
    paragraphs: [
      'Layanan ini ditujukan bagi individu yang mempersiapkan diri menghadapi seleksi CPNS SKD secara mandiri. Dengan menggunakan Nippia, Anda menyetujui pengiriman komunikasi elektronik terkait verifikasi akun, status transaksi langganan, jadwal Tryout Live Akbar, serta informasi pembaruan layanan melalui email atau notifikasi di dalam platform.',
    ],
  },
  {
    title: '9. Dukungan Layanan & Pelaporan (Support)',
    paragraphs: [
      'Pengguna dapat menyampaikan laporan kualitas soal melalui fitur Laporan Soal di dalam aplikasi, atau menghubungi tim dukungan Nippia & Kulitech melalui email resmi support@nippia.my.id / support@kulitech.my.id maupun telepon / WhatsApp resmi 083129679506 (Lombok Timur, Nusa Tenggara Barat, Indonesia).',
    ],
  },
  {
    title: '10. Penghentian & Penangguhan Layanan (Terms of Termination)',
    paragraphs: [
      'Nippia dan Kulitech berhak menangguhkan sementara atau menghentikan akses akun Anda dengan segera tanpa kewajiban ganti rugi apabila:',
    ],
    bullets: [
      'Terdeteksi aktivitas yang membahayakan stabilitas atau keamanan server platform (termasuk serangan siber, bot otomatis, atau eksploitasi celah sistem).',
      'Pengguna melakukan pelanggaran material atas Syarat & Ketentuan ini, kecurangan pada event Tryout Live Akbar, atau penyalahgunaan sistem referral/komisi mitra.',
    ],
  },
  {
    title: '11. Keamanan, Kerahasiaan & Kewajiban Pengguna (Security & Your Obligations)',
    paragraphs: [
      'Nippia menerapkan langkah keamanan standar industri (enkripsi kata sandi, proteksi sesi, dan verifikasi callback kriptografis gateway pembayaran iPaymu) untuk menjaga interaksi pengguna dan tidak menyimpan nomor kartu atau kredensial pembayaran sensitif secara langsung. Di sisi lain, Anda menjamin bahwa setiap teks, laporan, atau berkas gambar yang dikirim ke platform:',
    ],
    bullets: [
      'Bebas dari virus, worm, Trojan, atau skrip berbahaya.',
      'Tidak melanggar hukum, hak kekayaan intelektual pihak lain, tidak bersifat ancaman, pornografi, penipuan, maupun ujaran kebencian SARA.',
    ],
  },
  {
    title: '12. Kebijakan Privasi (Privacy Policy)',
    paragraphs: [
      'Informasi pribadi yang Anda berikan (seperti nama, email, preferensi belajar, dan riwayat simulasi) hanya digunakan untuk penyelenggaraan layanan Nippia serta pemrosesan pesanan langganan Anda, dan tidak diperjualbelikan kepada pihak ketiga mana pun. Penjelasan lengkap tercantum pada halaman Kebijakan Privasi (/privacy).',
    ],
  },
  {
    title: '13. Sangkalan & Ganti Rugi (Disclaimer & Indemnity)',
    paragraphs: [
      'Nippia oleh Kulitech adalah platform persiapan mandiri independen dan tidak berafiliasi dengan Badan Kepegawaian Negara (BKN) maupun KemenPAN-RB. Skor simulasi, klasifikasi penguasaan topik, dan analitik kelemahan bersifat estimasi edukatif untuk membantu persiapan Anda serta tidak menjamin kelulusan seleksi resmi CPNS. Kami terus menyediakan saluran koreksi aktif untuk penyempurnaan soal.',
      'Anda setuju untuk membebaskan dan melindungi Nippia beserta Kulitech sebagai pengelola dari segala tuntutan, kerugian, atau klaim pihak ketiga yang timbul akibat penyalahgunaan platform atau pelanggaran Syarat & Ketentuan oleh Anda.',
    ],
  },
  {
    title: '14. Hukum yang Berlaku (Applicable Laws)',
    paragraphs: [
      'Syarat & Ketentuan ini diatur, ditafsirkan, dan dilaksanakan berdasarkan hukum yang berlaku di Negara Kesatuan Republik Indonesia.',
    ],
  },
  {
    title: '15. Pertanyaan, Alamat Usaha & Pemberitahuan Legal (Questions & Legal Notice)',
    paragraphs: [
      'Kami menyambut pertanyaan, masukan, pengajuan refund, dan klarifikasi legal terkait Nippia — SKD Master melalui situs resmi https://nippia.my.id, email layanan support@nippia.my.id, email pengelola (Kulitech) support@kulitech.my.id, atau telepon / WhatsApp resmi 083129679506.',
      'Alamat Usaha Pengelola: Kulitech — Lombok Timur, Nusa Tenggara Barat, Indonesia.',
      'Legal Notice: Nippia — SKD Master by Kulitech (nippia.my.id). Hak Cipta © 2026 Seluruh Hak Dilindungi.',
    ],
  },
];

export function TermsPage() {
  return (
    <PublicLayout>
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 space-y-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="indigo">Dokumen Legal &amp; Layanan Digital</Badge>
            <Badge variant="neutral">Dikelola oleh Kulitech</Badge>
            <Badge variant="neutral">Diperbarui: 8 Desember 2026</Badge>
          </div>
          <h1 className="text-3xl font-bold text-slate-900">Syarat &amp; Ketentuan Layanan (Terms &amp; Conditions)</h1>
          <p className="text-sm text-slate-600">
            Aturan penggunaan layanan pembelajaran dan transaksi langganan digital{' '}
            <span className="font-semibold text-slate-800">Nippia — SKD Master</span> (https://nippia.my.id)
            yang dibangun dan dikelola oleh <span className="font-semibold text-slate-800">Kulitech</span>.
          </p>
        </div>

        <Card>
          <CardContent className="p-6 sm:p-8 space-y-6 text-sm leading-relaxed text-slate-700">
            {TERMS_SECTIONS.map((section) => (
              <section key={section.title} className="space-y-2.5 border-b border-slate-100 pb-5 last:border-b-0 last:pb-0">
                <h2 className="text-base font-bold text-slate-900">{section.title}</h2>
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
                    {section.bullets.map((b, idx) => (
                      <li key={idx}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
              <span>Pelajari prosedur pengembalian dana, tanya jawab, atau hubungi kami secara langsung:</span>
              <div className="flex flex-wrap items-center gap-4 font-semibold text-indigo-600">
                <Link to="/refund" className="hover:underline">
                  Kebijakan Refund →
                </Link>
                <Link to="/faq" className="hover:underline">
                  FAQ →
                </Link>
                <Link to="/contact" className="hover:underline">
                  Kontak Resmi →
                </Link>
                <Link to="/privacy" className="hover:underline">
                  Kebijakan Privasi →
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </PublicLayout>
  );
}

const REFUND_SECTIONS: Array<{
  title: string;
  paragraphs: string[];
  bullets?: string[];
}> = [
  {
    title: '1. Ruang Lingkup Produk Digital Nippia',
    paragraphs: [
      'Nippia — SKD Master (dikelola oleh Kulitech) menyediakan layanan akses belajar dan berlangganan produk digital prabayar berupa paket Nippia Pro (seperti paket 30 hari Rp 25.000 dan paket 2 bulan / 60 hari Rp 45.000) yang memberikan pembukaan fitur penuh secara instan pada akun pengguna setelah pembayaran terverifikasi.',
    ],
  },
  {
    title: '2. Kondisi yang Memenuhi Syarat Pengembalian Dana (100% Refund)',
    paragraphs: [
      'Kami menjamin hak pengembalian dana penuh (100% tanpa potongan dari pihak Nippia / Kulitech) apabila pelanggan mengalami salah satu dari kondisi berikut:',
    ],
    bullets: [
      'Kegagalan Aktivasi Sistem: Pembayaran melalui gerbang pembayaran iPaymu (QRIS, Virtual Account, e-wallet, atau kanal resmi lainnya) maupun transfer manual telah berstatus berhasil (settled), namun paket Nippia Pro gagal aktif dan tidak tertangani dalam waktu maksimal 1×24 jam kerja setelah laporan diterima.',
      'Transaksi / Pendebitan Ganda (Double Payment): Pelanggan tidak sengaja tertagih lebih dari satu kali untuk kode pesanan atau periode aktivasi yang sama dalam satu waktu transaksi.',
      'Gangguan Layanan Berkepanjangan: Terjadi gangguan teknis kritis dari sisi server Nippia yang membuat platform tidak dapat diakses sama sekali selama lebih dari 72 jam berturut-turut tanpa pemberitahuan pemeliharaan atau kompensasi perpanjangan masa aktif yang disepakati.',
    ],
  },
  {
    title: '3. Kondisi yang Tidak Memenuhi Syarat Pengembalian Dana',
    paragraphs: [
      'Karena seluruh layanan Nippia bersifat produk digital dengan akses konten seketika, pengembalian dana tidak dapat diproses untuk kondisi berikut:',
    ],
    bullets: [
      'Status langganan Nippia Pro sudah aktif dengan normal pada akun Anda dan layanan atau simulasi telah digunakan.',
      'Perubahan keputusan pribadi, ketidaksesuaian perangkat pengguna, atau kekeliruan memilih durasi paket (1 bulan vs 2 bulan) setelah akses Pro berhasil diaktifkan.',
      'Akun yang ditangguhkan atau dihentikan akibat pelanggaran Syarat & Ketentuan (seperti penyalahgunaan akun bersama, kecurangan event Live Akbar, atau aktivitas perusakan sistem).',
    ],
  },
  {
    title: '4. Prosedur & Langkah Pengajuan Refund Pelanggan',
    paragraphs: [
      'Untuk mengajukan pengembalian dana, silakan ikuti langkah resmi berikut selambat-lambatnya 7 (tujuh) hari kalender sejak tanggal transaksi dilakukan:',
    ],
    bullets: [
      'Langkah 1 — Hubungi Saluran Resmi: Kirim permohonan refund melalui email ke support@nippia.my.id atau support@kulitech.my.id (subjek: "Permohonan Refund - [Kode Order]"), atau hubungi WhatsApp / Telepon resmi di 083129679506.',
      'Langkah 2 — Lampirkan Data Verifikasi: Sertakan email akun Nippia yang terdaftar, Kode Order (contoh: NIP-...), tanggal serta nominal pembayaran, metode pembayaran (QRIS / Virtual Account / e-wallet via iPaymu), tangkapan layar bukti transaksi sukses, alasan refund, serta nama bank dan nomor rekening tujuan pengembalian dana.',
      'Langkah 3 — Verifikasi Tim Dukungan (1–2 Hari Kerja): Tim layanan pelanggan Nippia / Kulitech akan mencocokkan log transaksi pada sistem kami dan gateway pembayaran iPaymu serta mengonfirmasi hasil verifikasi kepada Anda melalui email atau WhatsApp.',
      'Langkah 4 — Pencairan Dana (3–5 Hari Kerja): Setelah permohonan disetujui, dana akan ditransfer ke rekening bank atau saluran pengembalian dana pelanggan maksimal dalam 3–5 hari kerja dan bukti transfer pengembalian dikirimkan langsung ke email Anda.',
    ],
  },
  {
    title: '5. Identitas Pengelola & Bantuan Pengembalian Dana',
    paragraphs: [
      'Seluruh proses verifikasi dan penyelesaian pengembalian dana ditangani langsung oleh tim operasional resmi:',
      'Pengelola: Kulitech (Nippia — SKD Master) • Alamat Usaha: Lombok Timur, Nusa Tenggara Barat, Indonesia • Email: support@nippia.my.id / support@kulitech.my.id • Telepon / WhatsApp: 083129679506.',
    ],
  },
];

export function RefundPolicyPage() {
  return (
    <PublicLayout>
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 space-y-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="indigo">
              <RefreshCw className="h-3.5 w-3.5" />
              Prosedur Resmi Pengembalian Dana
            </Badge>
            <Badge variant="neutral">Dikelola oleh Kulitech</Badge>
            <Badge variant="neutral">Diperbarui: 8 Desember 2026</Badge>
          </div>
          <h1 className="text-3xl font-bold text-slate-900">Kebijakan Pengembalian Dana (Refund Policy)</h1>
          <p className="text-sm text-slate-600">
            Ketentuan dan prosedur pengajuan pengembalian dana pelanggan untuk transaksi paket digital{' '}
            <span className="font-semibold text-slate-800">Nippia — SKD Master</span> oleh{' '}
            <span className="font-semibold text-slate-800">Kulitech</span>.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="border-slate-200 bg-white">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Batas Pengajuan</p>
                <p className="text-sm font-bold text-slate-900">Maks. 7 Hari Kalender</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-slate-200 bg-white">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <Wallet className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Verifikasi Transaksi</p>
                <p className="text-sm font-bold text-slate-900">1–2 Hari Kerja</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-slate-200 bg-white">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Proses Pencairan Dana</p>
                <p className="text-sm font-bold text-slate-900">3–5 Hari Kerja (100%)</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardContent className="p-6 sm:p-8 space-y-6 text-sm leading-relaxed text-slate-700">
            {REFUND_SECTIONS.map((section) => (
              <section key={section.title} className="space-y-2.5 border-b border-slate-100 pb-5 last:border-b-0 last:pb-0">
                <h2 className="text-base font-bold text-slate-900">{section.title}</h2>
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
                    {section.bullets.map((b, idx) => (
                      <li key={idx}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 text-xs text-slate-700">
              <span>Perlu mengajukan refund atau verifikasi transaksi sekarang?</span>
              <div className="flex flex-wrap items-center gap-3">
                <a href="mailto:support@nippia.my.id?subject=Permohonan%20Refund%20Nippia%20Pro">
                  <Button variant="indigo" size="sm">
                    Kirim Email Pengajuan Refund <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </a>
                <Link to="/contact" className="font-semibold text-indigo-700 hover:underline">
                  Lihat Kontak Lengkap →
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </PublicLayout>
  );
}

const FAQ_CATEGORIES: Array<{
  category: string;
  items: Array<{ q: string; a: string }>;
}> = [
  {
    category: '1. Tentang Nippia & Pengelola (Kulitech)',
    items: [
      {
        q: 'Apa itu Nippia — SKD Master dan siapa yang mengelolanya?',
        a: 'Nippia — SKD Master (https://nippia.my.id) adalah platform belajar mandiri online khusus persiapan Seleksi Kompetensi Dasar (SKD) CPNS yang mencakup subtes TWK, TIU, dan TKP. Platform ini dibangun dan dikelola secara resmi oleh Kulitech yang beralamat usaha di Lombok Timur, Nusa Tenggara Barat, Indonesia.',
      },
      {
        q: 'Apakah Nippia berafiliasi resmi dengan BKN atau KemenPAN-RB?',
        a: 'Tidak. Nippia oleh Kulitech adalah platform pendidikan mandiri independen dan bukan merupakan lembaga pemerintah. Seluruh regulasi, formasi, dan nilai ambang batas resmi tetap merujuk pada pengumuman resmi BKN dan KemenPAN-RB.',
      },
    ],
  },
  {
    category: '2. Paket Layanan & Pembayaran Online (iPaymu)',
    items: [
      {
        q: 'Apa perbedaan akun Gratis (Free) dan paket Nippia Pro?',
        a: 'Pengguna Gratis sudah dapat mengakses Campaign Unit 1, 1× Simulasi CAT SKD lengkap 110 soal (100 menit + opsi waktu tambahan disabilitas), pratinjau Pusat Materi, Flashcard dasar, dan laporan topik. Sementara Nippia Pro membuka seluruh 41 unit Campaign, Simulasi CAT tanpa batas, Pusat Materi 24 topik & 75 Kartu Hafalan 3D penuh, Buku Kesalahan Pintar lengkap, serta jadwal belajar 14 hari.',
      },
      {
        q: 'Berapa harga langganan Nippia Pro dan apakah ada perpanjangan otomatis?',
        a: 'Harga paket resmi saat ini adalah Nippia Pro Bulanan sebesar Rp 25.000 (masa aktif 30 hari) dan Nippia Pro 2 Bulan sebesar Rp 45.000 (masa aktif 60 hari). Sistem pembayaran kami bersifat prabayar satu kali bayar sesuai durasi yang dipilih—tidak ada penagihan berulang atau auto-debit otomatis.',
      },
      {
        q: 'Metode pembayaran apa saja yang tersedia saat checkout?',
        a: 'Transaksi online diproses secara aman melalui penyedia gerbang pembayaran resmi iPaymu yang mendukung QRIS (semua e-wallet dan m-banking), Virtual Account bank nasional, e-wallet, serta opsi kanal resmi iPaymu lainnya yang tercantum di halaman checkout.',
      },
      {
        q: 'Berapa lama akun Pro aktif setelah pembayaran selesai?',
        a: 'Pembayaran melalui gerbang pembayaran iPaymu terverifikasi secara otomatis secara real-time sehingga status Nippia Pro langsung aktif dalam hitungan detik setelah transaksi berhasil. Jika status belum berubah setelah lebih dari 5 menit, Anda dapat menekan tombol cek status di Riwayat Transaksi atau menghubungi dukungan di support@nippia.my.id / 083129679506.',
      },
    ],
  },
  {
    category: '3. Pembatalan & Kebijakan Refund',
    items: [
      {
        q: 'Apakah dana pembayaran bisa dikembalikan (refund) jika terjadi masalah transaksi?',
        a: 'Bisa. Anda berhak memperoleh pengembalian dana 100% apabila terjadi kegagalan aktivasi Nippia Pro lebih dari 1×24 jam kerja setelah pembayaran iPaymu sukses, atau terjadi pembayaran ganda (double payment). Namun untuk akun Pro yang sudah berhasil aktif dan digunakan, transaksi produk digital tidak dapat dibatalkan.',
      },
      {
        q: 'Bagaimana cara mengajukan refund dan berapa lama dana cair?',
        a: 'Ajukan permohonan maksimal 7 hari kalender setelah tanggal transaksi ke support@nippia.my.id, support@kulitech.my.id, atau WhatsApp/Telepon 083129679506 dengan melampirkan Kode Order, email akun, dan bukti bayar. Verifikasi memakan waktu 1–2 hari kerja dan pencairan dana ke rekening Anda selesai dalam 3–5 hari kerja. Selengkapnya lihat halaman Kebijakan Refund (/refund).',
      },
    ],
  },
  {
    category: '4. Fitur Latihan & Bantuan Teknis',
    items: [
      {
        q: 'Apakah soal TIU Figural sudah mendukung tampilan gambar SVG dan simulasi CAT 110 soal?',
        a: 'Ya. Soal Figural (Serial, Analogi, dan Penalaran Matriks 3×3) ditampilkan menggunakan diagram SVG tajam di semua ukuran layar, lengkap dengan pembobotan CAT standar (TWK & TIU +5/0, TKP skala 1–5 per opsi).',
      },
      {
        q: 'Bagaimana cara menghubungi tim dukungan jika mengalami kendala login atau soal?',
        a: 'Gunakan fitur Laporan Soal (ikon bendera) untuk melaporkan soal langsung dari sesi latihan, atau hubungi layanan pelanggan Nippia (support@nippia.my.id), pengelola Kulitech (support@kulitech.my.id), serta Telepon / WhatsApp 083129679506 pada jam operasional Senin–Sabtu pukul 08.00–17.00 WITA.',
      },
    ],
  },
];

export function FaqPage() {
  return (
    <PublicLayout>
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 space-y-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="indigo">
              <HelpCircle className="h-3.5 w-3.5" />
              Pusat Bantuan &amp; Tanya Jawab
            </Badge>
            <Badge variant="neutral">Nippia by Kulitech</Badge>
          </div>
          <h1 className="text-3xl font-bold text-slate-900">Pertanyaan yang Sering Diajukan (FAQ)</h1>
          <p className="text-sm text-slate-600">
            Temukan jawaban cepat mengenai platform{' '}
            <span className="font-semibold text-slate-800">Nippia — SKD Master</span> oleh{' '}
            <span className="font-semibold text-slate-800">Kulitech</span>, pembayaran via iPaymu, prosedur
            refund, serta penggunaan fitur latihan SKD.
          </p>
        </div>

        <div className="space-y-6">
          {FAQ_CATEGORIES.map((group) => (
            <Card key={group.category}>
              <CardContent className="p-6 space-y-4">
                <h2 className="text-base font-bold text-slate-900">{group.category}</h2>
                <div className="space-y-2.5">
                  {group.items.map((item, idx) => (
                    <details
                      key={item.q}
                      open={idx === 0}
                      className="group rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-slate-900 hover:text-indigo-700">
                        <span>{item.q}</span>
                        <ChevronDown className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-open:rotate-180" />
                      </summary>
                      <p className="mt-2.5 border-t border-slate-200/70 pt-2.5 text-xs sm:text-sm leading-relaxed text-slate-600">
                        {item.a}
                      </p>
                    </details>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-xs sm:text-sm text-slate-600">
          <span>Pertanyaan Anda belum terjawab di sini?</span>
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/contact">
              <Button variant="indigo" size="sm">
                Hubungi Kami <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
            <Link to="/refund" className="font-semibold text-indigo-600 hover:underline">
              Kebijakan Refund →
            </Link>
            <Link to="/terms" className="font-semibold text-indigo-600 hover:underline">
              Syarat &amp; Ketentuan →
            </Link>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}

export function ContactPage() {
  return (
    <PublicLayout>
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 space-y-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="indigo">Layanan Pelanggan &amp; Pengelola</Badge>
            <Badge variant="neutral">Kulitech • Nippia SKD Master</Badge>
          </div>
          <h1 className="text-3xl font-bold text-slate-900">Hubungi Kami (Kontak Resmi)</h1>
          <p className="text-sm text-slate-600">
            Saluran komunikasi resmi untuk dukungan pengguna <strong className="font-semibold text-slate-800">Nippia — SKD Master</strong>,
            verifikasi pembayaran iPaymu, pengajuan refund, maupun kemitraan bersama{' '}
            <strong className="font-semibold text-slate-800">Kulitech</strong>.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="border-slate-200 bg-white">
            <CardContent className="p-5 flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                <Mail className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Email Layanan Nippia
                </p>
                <a
                  href="mailto:support@nippia.my.id"
                  className="block text-base font-bold text-indigo-700 hover:underline"
                >
                  support@nippia.my.id
                </a>
                <p className="text-xs text-slate-600">
                  Untuk kendala akun, konfirmasi transaksi, laporan soal, dan pengajuan refund pelanggan.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-white">
            <CardContent className="p-5 flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                <Building2 className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Pengelola &amp; Email Kulitech
                </p>
                <a
                  href="mailto:support@kulitech.my.id"
                  className="block text-base font-bold text-violet-700 hover:underline"
                >
                  support@kulitech.my.id
                </a>
                <p className="text-xs text-slate-600">
                  Kontak resmi pengembang &amp; pemilik usaha Kulitech untuk administrasi, legal, dan kemitraan.
                </p>
                <a
                  href="https://kulitech.my.id"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-violet-700 hover:underline"
                >
                  Website Kulitech (kulitech.my.id) →
                </a>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-white">
            <CardContent className="p-5 flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <Phone className="h-5 w-5" />
              </div>
              <div className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Nomor Telepon / WhatsApp
                </p>
                <a
                  href="tel:083129679506"
                  className="block text-base font-bold text-emerald-700 hover:underline"
                >
                  083129679506
                </a>
                <p className="text-xs text-slate-600">
                  Layanan telepon &amp; WhatsApp dukungan cepat untuk pelanggan.
                </p>
                <a
                  href="https://wa.me/6283129679506"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline"
                >
                  Chat via WhatsApp →
                </a>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-white">
            <CardContent className="p-5 flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
                <MapPin className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Alamat Usaha
                </p>
                <p className="text-base font-bold text-slate-900">
                  Lombok Timur, Nusa Tenggara Barat, Indonesia
                </p>
                <p className="text-xs text-slate-600">
                  Dikelola oleh{' '}
                  <a
                    href="https://kulitech.my.id"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-indigo-600 hover:underline"
                  >
                    Kulitech (kulitech.my.id)
                  </a>{' '}
                  — Pengembang Platform Edukasi Nippia (https://nippia.my.id).
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardContent className="p-6 space-y-4 text-sm text-slate-700">
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />
              <div className="space-y-1">
                <h2 className="font-bold text-slate-900">Jam Operasional &amp; Waktu Respons</h2>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                  Tim dukungan Nippia dan Kulitech aktif melayani pada hari{' '}
                  <strong className="text-slate-800">Senin – Sabtu, pukul 08.00 – 17.00 WITA</strong>.
                  Pesan email atau WhatsApp di luar jam operasional akan dibalas maksimal dalam{' '}
                  <strong className="text-slate-800">1×24 jam kerja</strong>.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
              <span className="text-slate-600">Halaman kebijakan &amp; bantuan terkait:</span>
              <div className="flex flex-wrap items-center gap-4 font-semibold text-indigo-600">
                <Link to="/faq" className="hover:underline">FAQ →</Link>
                <Link to="/refund" className="hover:underline">Kebijakan Refund →</Link>
                <Link to="/terms" className="hover:underline">Syarat &amp; Ketentuan →</Link>
                <Link to="/privacy" className="hover:underline">Kebijakan Privasi →</Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </PublicLayout>
  );
}
