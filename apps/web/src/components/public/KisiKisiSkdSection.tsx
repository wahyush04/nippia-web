import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookCheck,
  Brain,
  CheckCircle2,
  FileText,
  Layers,
  Scale,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { Badge, Button, Card, CardContent } from '../ui';

type SkdTab = 'all' | 'TWK' | 'TIU' | 'TKP';

interface TwkTopic {
  num: number;
  title: string;
  lead: string;
  bullets: Array<{ label?: string; text: string }>;
  closing?: string;
}

interface TiuSubtopic {
  letter: string;
  title: string;
  lead: string;
  bullets?: string[];
}

interface TiuGroup {
  num: number;
  title: string;
  lead: string;
  subtopics: TiuSubtopic[];
}

interface TkpAspect {
  num: number;
  title: string;
  lead: string;
  bullets?: string[];
}

const TWK_TOPICS: TwkTopic[] = [
  {
    num: 1,
    title: 'Nasionalisme',
    lead: 'Mengukur kemampuan memahami, menghayati, dan mengaktualisasikan nilai-nilai nasionalisme yang diwujudkan melalui:',
    bullets: [
      { text: 'Sikap cinta tanah air.' },
      { text: 'Kesadaran berbangsa dan bernegara.' },
      { text: 'Penghargaan terhadap keberagaman.' },
      { text: 'Komitmen menjaga persatuan dan kesatuan bangsa.' },
      { text: 'Mewujudkan cita-cita dan tujuan nasional dengan tetap mempertahankan identitas nasional.' },
    ],
  },
  {
    num: 2,
    title: 'Integritas',
    lead: 'Mengukur kemampuan memahami dan menerapkan nilai-nilai integritas yang tercermin dalam keselarasan antara pikiran, perkataan, sikap, dan tindakan berdasarkan prinsip:',
    bullets: [
      { text: 'Kejujuran.' },
      { text: 'Tanggung jawab.' },
      { text: 'Konsistensi.' },
      { text: 'Keteguhan moral.' },
      { text: 'Komitmen terhadap kepentingan bangsa dan negara.' },
    ],
  },
  {
    num: 3,
    title: 'Bela Negara',
    lead: 'Mengukur kemampuan memahami dan mengaktualisasikan nilai-nilai dasar bela negara melalui:',
    bullets: [
      { text: 'Kecintaan kepada tanah air.' },
      { text: 'Kesadaran berbangsa dan bernegara.' },
      { text: 'Kesetiaan kepada Pancasila sebagai ideologi negara.' },
      { text: 'Kerelaan berkorban untuk bangsa dan negara.' },
      { text: 'Kemampuan awal bela negara sesuai peran, tanggung jawab, dan ketentuan peraturan perundang-undangan.' },
    ],
    closing: 'Tujuannya adalah menjaga kedaulatan negara, keutuhan wilayah, dan keselamatan bangsa.',
  },
  {
    num: 4,
    title: 'Empat Konsensus Kebangsaan',
    lead: 'Mengukur kemampuan memahami, menganalisis, dan menerapkan nilai-nilai yang terkandung dalam empat konsensus kebangsaan, yaitu:',
    bullets: [
      { label: 'Pancasila', text: 'Dasar negara dan ideologi negara.' },
      { label: 'UUD NRI Tahun 1945', text: 'Hukum dasar tertulis.' },
      { label: 'NKRI', text: 'Bentuk negara.' },
      { label: 'Bhinneka Tunggal Ika', text: 'Semboyan negara yang menegaskan persatuan dalam keberagaman.' },
    ],
    closing: 'Keempat konsensus tersebut menjadi landasan kehidupan bermasyarakat, berbangsa, dan bernegara.',
  },
  {
    num: 5,
    title: 'Bahasa Indonesia',
    lead: 'Mengukur pengetahuan tentang bahasa (kebahasaan) dan kemampuan menggunakan bahasa (berbahasa) Indonesia sebagai bahasa nasional dan bahasa negara dengan baik dan/atau benar untuk:',
    bullets: [
      { text: 'Memahami informasi.' },
      { text: 'Menggunakan informasi.' },
      { text: 'Mengevaluasi informasi.' },
      { text: 'Merefleksi informasi dalam berbagai bidang kehidupan bermasyarakat, berbangsa, dan bernegara.' },
    ],
  },
];

const TIU_GROUPS: TiuGroup[] = [
  {
    num: 1,
    title: 'Kemampuan Verbal',
    lead: 'Kemampuan verbal terdiri atas tiga jenis materi:',
    subtopics: [
      {
        letter: 'a',
        title: 'Silogisme',
        lead: 'Mengukur kemampuan bernalar secara deduktif dengan menghubungkan premis-premis yang diberikan untuk menarik satu kesimpulan logis yang pasti benar tanpa menambahkan asumsi di luar informasi.',
      },
      {
        letter: 'b',
        title: 'Penalaran Induktif',
        lead: 'Mengukur kemampuan mengidentifikasi pola hubungan, tren, atau prinsip umum dari serangkaian informasi untuk merumuskan:',
        bullets: [
          'Generalisasi.',
          'Penjelasan.',
          'Perkiraan yang paling berpeluang benar.',
        ],
      },
      {
        letter: 'c',
        title: 'Analitis',
        lead: 'Mengukur kemampuan untuk:',
        bullets: [
          'Mengurai informasi kompleks.',
          'Memetakan struktur hubungan antarvariabel.',
          'Menyusun atau mengevaluasi kombinasi keputusan yang valid berdasarkan seperangkat syarat dan batasan.',
        ],
      },
    ],
  },
  {
    num: 2,
    title: 'Kemampuan Numerik',
    lead: 'Kemampuan numerik terdiri atas empat jenis materi:',
    subtopics: [
      {
        letter: 'a',
        title: 'Berhitung',
        lead: 'Mengukur kemampuan melakukan perhitungan sederhana.',
      },
      {
        letter: 'b',
        title: 'Deret Angka',
        lead: 'Mengukur kemampuan individu dalam melihat pola hubungan angka.',
      },
      {
        letter: 'c',
        title: 'Perbandingan Kuantitatif',
        lead: 'Mengukur kemampuan individu untuk menarik kesimpulan berdasarkan dua atau tiga data kuantitatif.',
      },
      {
        letter: 'd',
        title: 'Soal Cerita',
        lead: 'Mengukur kemampuan individu untuk melakukan analisis kuantitatif berdasarkan informasi yang diberikan.',
      },
    ],
  },
  {
    num: 3,
    title: 'Kemampuan Figural',
    lead: 'Kemampuan figural terdiri atas tiga jenis materi:',
    subtopics: [
      {
        letter: 'a',
        title: 'Serial',
        lead: 'Mengukur kemampuan individu dalam melihat pola hubungan dalam bentuk gambar.',
      },
      {
        letter: 'b',
        title: 'Analogi',
        lead: 'Mengukur kemampuan individu dalam bernalar melalui perbandingan dua gambar yang memiliki hubungan tertentu, kemudian menerapkan konsep hubungan tersebut pada situasi lain.',
      },
      {
        letter: 'c',
        title: 'Penalaran Matriks',
        lead: 'Mengukur kemampuan individu dalam memahami pola melalui berbagai macam perspektif dan menentukan perspektif yang dapat menyelesaikan permasalahan.',
      },
    ],
  },
];

const TKP_ASPECTS: TkpAspect[] = [
  {
    num: 1,
    title: 'Pelayanan Publik',
    lead: 'Mengukur kemampuan memberikan pelayanan terbaik kepada publik sesuai tugas melalui:',
    bullets: [
      'Sikap ramah.',
      'Respons yang cekatan.',
      'Pelayanan tanpa pamrih.',
      'Upaya memperbaiki kualitas pelayanan secara berkesinambungan.',
    ],
  },
  {
    num: 2,
    title: 'Jejaring Kerja',
    lead: 'Mengukur kemampuan membangun dan memelihara kolaborasi internal maupun eksternal yang mendorong peran aktif berbagai pihak untuk mencapai tujuan organisasi.',
  },
  {
    num: 3,
    title: 'Sosial Budaya',
    lead: 'Mengukur kemampuan membangun hubungan sosial yang positif dengan orang lain berdasarkan penghargaan terhadap keragaman latar belakang sosial budaya untuk mewujudkan komunitas sosial yang harmonis dan terintegrasi.',
  },
  {
    num: 4,
    title: 'Adaptasi terhadap Perkembangan Teknologi Informasi dan Komunikasi',
    lead: 'Mengukur kemampuan menyesuaikan diri terhadap perkembangan dan perubahan teknologi informasi dan komunikasi melalui:',
    bullets: [
      'Penerimaan terhadap perkembangan TIK.',
      'Pemanfaatan TIK secara bijak.',
      'Penggunaan teknologi untuk mempermudah penyelesaian tugas.',
      'Kepatuhan terhadap prinsip-prinsip etis yang relevan.',
    ],
  },
  {
    num: 5,
    title: 'Profesionalisme',
    lead: 'Mengukur kemampuan untuk:',
    bullets: [
      'Menampilkan keahlian dalam bidangnya.',
      'Mengedepankan akuntabilitas dan integritas.',
      'Menunjukkan komitmen dalam bekerja.',
      'Berkontribusi dalam organisasi.',
    ],
  },
  {
    num: 6,
    title: 'Anti Radikalisme',
    lead: 'Mengukur kemampuan berpikir dan bertindak secara bijak dengan:',
    bullets: [
      'Menolak segala bentuk perilaku kekerasan.',
      'Menolak pemaksaan kehendak atas keyakinan pribadi (agama, politik, atau aliran).',
      'Menerima perbedaan ideologi yang tidak bertentangan dengan ideologi bangsa.',
    ],
  },
];

const SUMMARY_ROWS = [
  {
    code: 'TWK',
    badge: 'navy' as const,
    groups: 'Nasionalisme, Integritas, Bela Negara, Empat Konsensus Kebangsaan, Bahasa Indonesia',
    count: 5,
  },
  {
    code: 'TIU',
    badge: 'indigo' as const,
    groups: 'Verbal, Numerik, Figural',
    count: 10,
  },
  {
    code: 'TKP',
    badge: 'success' as const,
    groups: 'Pelayanan Publik, Jejaring Kerja, Sosial Budaya, Adaptasi TIK, Profesionalisme, Anti Radikalisme',
    count: 6,
  },
];

export function KisiKisiSkdSection({
  id = 'kisi-kisi',
  headingLevel = 'h2',
}: {
  id?: string;
  headingLevel?: 'h1' | 'h2';
}) {
  const [activeTab, setActiveTab] = useState<SkdTab>('all');

  const HeadingTag = headingLevel;
  const showTwk = activeTab === 'all' || activeTab === 'TWK';
  const showTiu = activeTab === 'all' || activeTab === 'TIU';
  const showTkp = activeTab === 'all' || activeTab === 'TKP';

  return (
    <section
      id={id}
      className="border-t border-slate-200 bg-gradient-to-b from-slate-50 via-white to-slate-50/70 py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-10">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="navy">
                <Scale className="h-3.5 w-3.5" />
                Kisi-Kisi Resmi SKD CPNS 2026
              </Badge>
              <Badge variant="indigo">
                <FileText className="h-3.5 w-3.5" />
                KepmenPAN-RB No. 674 Tahun 2026
              </Badge>
            </div>

            <HeadingTag className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              Materi Seleksi Kompetensi Dasar (SKD) CPNS 2026
            </HeadingTag>

            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Berdasarkan{' '}
              <strong className="font-semibold text-slate-800">
                Keputusan Menteri Pendayagunaan Aparatur Negara dan Reformasi Birokrasi Republik
                Indonesia Nomor 674 Tahun 2026
              </strong>
              , materi Seleksi Kompetensi Dasar (SKD) terdiri atas tiga jenis tes, yaitu{' '}
              <strong className="font-semibold text-slate-800">
                Tes Wawasan Kebangsaan (TWK), Tes Intelegensia Umum (TIU), dan Tes Karakteristik
                Pribadi (TKP)
              </strong>{' '}
              dengan total <strong className="font-semibold text-slate-800">21 submateri</strong>.
            </p>
          </div>

          {headingLevel === 'h2' && (
            <div className="shrink-0">
              <Link to="/kisi-kisi">
                <Button variant="outline" size="md">
                  Buka Halaman Kisi-Kisi Lengkap
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* Summary KPI Strip */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="border-slate-200 bg-white">
            <CardContent className="p-4 flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500">A. Tes Wawasan Kebangsaan</p>
                <p className="text-lg font-extrabold text-slate-900">5 Materi Inti</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-white">
            <CardContent className="p-4 flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">
                <Brain className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500">B. Tes Intelegensia Umum</p>
                <p className="text-lg font-extrabold text-slate-900">3 Kelompok • 10 Submateri</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-white">
            <CardContent className="p-4 flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500">C. Tes Karakteristik Pribadi</p>
                <p className="text-lg font-extrabold text-slate-900">6 Aspek Pribadi</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-indigo-200 bg-indigo-50/70">
            <CardContent className="p-4 flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-700 text-white">
                <Layers className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-indigo-700">Total Cakupan Resmi</p>
                <p className="text-lg font-extrabold text-indigo-950">3 Jenis Tes • 21 Submateri</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter Kelompok Materi SKD"
          className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm"
        >
          {[
            { id: 'all' as const, label: 'Semua Materi (21 Submateri)' },
            { id: 'TWK' as const, label: 'A. TWK (5 Materi)' },
            { id: 'TIU' as const, label: 'B. TIU (10 Submateri)' },
            { id: 'TKP' as const, label: 'C. TKP (6 Aspek)' },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* A. TWK */}
        {showTwk && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Badge variant="navy">BAGIAN A</Badge>
                  <span className="text-xs font-semibold text-slate-500">5 Materi Utama</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">
                  A. Tes Wawasan Kebangsaan (TWK)
                </h3>
                <p className="text-sm text-slate-600">
                  TWK bertujuan untuk menilai penguasaan pengetahuan dan kemampuan dalam
                  mengimplementasikan nilai-nilai kebangsaan yang meliputi:
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {TWK_TOPICS.map((topic) => (
                <Card key={topic.num} className="border-slate-200 bg-white h-full">
                  <CardContent className="p-5 sm:p-6 flex flex-col justify-between gap-4 h-full">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-xs font-bold text-white">
                          {topic.num}
                        </span>
                        <h4 className="text-base font-bold text-slate-900">{topic.title}</h4>
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                        {topic.lead}
                      </p>
                      <ul className="space-y-2 pt-1">
                        {topic.bullets.map((b, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                            <span>
                              {b.label ? (
                                <>
                                  <strong className="font-semibold text-slate-900">
                                    {b.label}:
                                  </strong>{' '}
                                  {b.text}
                                </>
                              ) : (
                                b.text
                              )}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {topic.closing && (
                      <p className="rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-600">
                        {topic.closing}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* B. TIU */}
        {showTiu && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Badge variant="indigo">BAGIAN B</Badge>
                  <span className="text-xs font-semibold text-slate-500">
                    3 Kelompok • 10 Submateri
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">
                  B. Tes Intelegensia Umum (TIU)
                </h3>
                <p className="text-sm text-slate-600">
                  TIU bertujuan untuk menilai penguasaan pengetahuan dan kemampuan dalam
                  mengimplementasikan tiga kelompok kemampuan utama.
                </p>
              </div>
            </div>

            <div className="grid gap-5 lg:grid-cols-3">
              {TIU_GROUPS.map((group) => (
                <Card key={group.num} className="border-indigo-100 bg-white">
                  <CardContent className="p-5 sm:p-6 space-y-4">
                    <div className="space-y-1.5 border-b border-slate-100 pb-3">
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold text-white">
                          {group.num}
                        </span>
                        <h4 className="text-base font-bold text-slate-900">{group.title}</h4>
                      </div>
                      <p className="text-xs text-slate-500">{group.lead}</p>
                    </div>

                    <div className="space-y-3.5">
                      {group.subtopics.map((sub) => (
                        <div
                          key={sub.letter}
                          className="rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 space-y-1.5"
                        >
                          <p className="text-xs sm:text-sm font-bold text-slate-900">
                            {sub.letter}. {sub.title}
                          </p>
                          <p className="text-xs leading-relaxed text-slate-600">{sub.lead}</p>
                          {sub.bullets && (
                            <ul className="space-y-1 pt-1">
                              {sub.bullets.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2 text-xs text-slate-700"
                                >
                                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-600" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* C. TKP */}
        {showTkp && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Badge variant="success">BAGIAN C</Badge>
                  <span className="text-xs font-semibold text-slate-500">
                    6 Aspek Karakteristik Pribadi
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">
                  C. Tes Karakteristik Pribadi (TKP)
                </h3>
                <p className="text-sm text-slate-600">
                  TKP bertujuan untuk menilai penguasaan pengetahuan dan kemampuan dalam
                  mengimplementasikan enam aspek karakteristik pribadi berikut.
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {TKP_ASPECTS.map((aspect) => (
                <Card key={aspect.num} className="border-emerald-100 bg-white">
                  <CardContent className="p-5 sm:p-6 space-y-3">
                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-xs font-bold text-white">
                        {aspect.num}
                      </span>
                      <h4 className="text-base font-bold text-slate-900 leading-snug">
                        {aspect.title}
                      </h4>
                    </div>

                    <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                      {aspect.lead}
                    </p>

                    {aspect.bullets && (
                      <ul className="space-y-1.5 pt-1">
                        {aspect.bullets.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Ringkasan Materi SKD Table */}
        <Card className="border-slate-200 bg-white overflow-hidden">
          <CardContent className="p-0">
            <div className="border-b border-slate-200 bg-slate-50/90 px-5 py-4 sm:px-6 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BookCheck className="h-4 w-4 text-indigo-600" />
                <h3 className="text-base font-bold text-slate-900">Ringkasan Materi SKD</h3>
              </div>
              <span className="text-xs font-medium text-slate-500">
                Acuan KepmenPAN-RB No. 674 Tahun 2026
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-white text-xs font-bold uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-3 sm:px-6">Jenis Tes</th>
                    <th className="px-5 py-3 sm:px-6">Kelompok Materi</th>
                    <th className="px-5 py-3 sm:px-6 text-right">Jumlah Submateri</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {SUMMARY_ROWS.map((row) => (
                    <tr key={row.code} className="hover:bg-slate-50/70 transition-colors">
                      <td className="px-5 py-3.5 sm:px-6 font-bold text-slate-900 whitespace-nowrap">
                        <Badge variant={row.badge}>{row.code}</Badge>
                      </td>
                      <td className="px-5 py-3.5 sm:px-6 text-xs sm:text-sm text-slate-700">
                        {row.groups}
                      </td>
                      <td className="px-5 py-3.5 sm:px-6 text-right font-bold text-slate-900 tabular-nums">
                        {row.count}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="border-t-2 border-slate-200 bg-slate-50 font-bold text-slate-900">
                  <tr>
                    <td className="px-5 py-3.5 sm:px-6">Total</td>
                    <td className="px-5 py-3.5 sm:px-6 text-xs sm:text-sm">3 jenis tes</td>
                    <td className="px-5 py-3.5 sm:px-6 text-right tabular-nums">21 submateri</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Bottom Practice CTA */}
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-indigo-200 bg-indigo-600 px-6 py-6 text-white shadow-lg sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-indigo-100">
              <Sparkles className="h-3.5 w-3.5" /> Latihan Terstruktur Sesuai Kisi-Kisi 2026
            </p>
            <p className="text-base sm:text-lg font-bold">
              Siap kuasai seluruh 21 submateri TWK, TIU, dan TKP di Nippia?
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link to="/register">
              <Button size="md" className="bg-white text-indigo-700 hover:bg-indigo-50">
                Mulai Latihan Gratis
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
