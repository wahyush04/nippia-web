import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Award,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Clock,
  FileCheck2,
  FolderCheck,
  Laptop,
  Megaphone,
  MonitorCheck,
  Sparkles,
} from 'lucide-react';
import { Badge, Button, Card, CardContent } from '../ui';

export type TimelineStageStatus = 'completed' | 'active' | 'upcoming';
type TimelineFilter = 'all' | TimelineStageStatus;

export interface TimelineStage {
  step: number;
  id: string;
  title: string;
  dateLabel: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  category: 'Administrasi' | 'SKD' | 'SKB' | 'Integrasi & DRH';
  summary: string;
  details?: string[];
  isSkdFocus?: boolean;
  icon: React.ComponentType<{ className?: string }>;
}

const TIMELINE_STAGES: TimelineStage[] = [
  {
    step: 1,
    id: 'pengumuman-lowongan',
    title: 'Pengumuman Lowongan',
    dateLabel: '25 Nov – 9 Des 2026',
    startDate: '2026-11-25',
    endDate: '2026-12-09',
    category: 'Administrasi',
    summary: 'Publikasi formasi instansi pusat & daerah, kualifikasi pendidikan, serta syarat khusus pelamar.',
    icon: Megaphone,
  },
  {
    step: 2,
    id: 'pendaftaran',
    title: 'Pendaftaran',
    dateLabel: '27 Nov – 21 Des 2026',
    startDate: '2026-11-27',
    endDate: '2026-12-21',
    category: 'Administrasi',
    summary: 'Pembuatan akun, pemilihan formasi instansi, serta pengunggahan dokumen persyaratan administrasi.',
    details: [
      'Pastikan NIK, nomor KK, ijazah, dan transkrip nilai sesuai format serta batas ukuran unggahan resmi.',
      'Periksa ulang syarat akreditasi, sertifikat pendukung, dan ketentuan e-meterai sebelum melakukan finalisasi resume.',
      'Sambil menunggu verifikasi administrasi, mulai bangun rutinitas latihan TWK, TIU, dan TKP di Nippia.',
    ],
    icon: ClipboardList,
  },
  {
    step: 3,
    id: 'hasil-seleksi-administrasi',
    title: 'Pengumuman Hasil Seleksi Administrasi',
    dateLabel: '5 – 8 Jan 2027',
    startDate: '2027-01-05',
    endDate: '2027-01-08',
    category: 'Administrasi',
    summary: 'Pengumuman status Memenuhi Syarat (MS) atau Tidak Memenuhi Syarat (TMS) hasil verifikasi berkas.',
    icon: FileCheck2,
  },
  {
    step: 4,
    id: 'masa-sanggah-administrasi',
    title: 'Masa Sanggah Administrasi',
    dateLabel: '9 – 11 Jan 2027',
    startDate: '2027-01-09',
    endDate: '2027-01-11',
    category: 'Administrasi',
    summary: 'Kesempatan pelamar mengajukan sanggahan apabila terdapat kekeliruan verifikasi dari panitia instansi.',
    icon: AlertCircle,
  },
  {
    step: 5,
    id: 'pasca-sanggah-administrasi',
    title: 'Pengumuman Pasca Sanggah Administrasi',
    dateLabel: '14 – 16 Jan 2027',
    startDate: '2027-01-14',
    endDate: '2027-01-16',
    category: 'Administrasi',
    summary: 'Pengumuman final daftar pelamar yang lolos seleksi administrasi dan berhak mengikuti SKD.',
    icon: Megaphone,
  },
  {
    step: 6,
    id: 'jadwal-skd',
    title: 'Pengumuman Jadwal SKD/Selkom',
    dateLabel: '27 Jan – 1 Feb 2027',
    startDate: '2027-01-27',
    endDate: '2027-02-01',
    category: 'SKD',
    summary: 'Rilis daftar peserta, lokasi titik ujian, tanggal, dan sesi ujian SKD serta pencetakan kartu peserta.',
    icon: CalendarClock,
  },
  {
    step: 7,
    id: 'pelaksanaan-skd',
    title: 'Pelaksanaan SKD/Selkom',
    dateLabel: '2 – 21 Feb 2027',
    startDate: '2027-02-02',
    endDate: '2027-02-21',
    category: 'SKD',
    summary: 'Ujian CAT 110 soal (TWK, TIU, TKP) dalam 100 menit. Fokus utama persiapan di platform Nippia — SKD Master.',
    isSkdFocus: true,
    icon: MonitorCheck,
  },
  {
    step: 8,
    id: 'hasil-skd',
    title: 'Pengumuman Hasil SKD/Selkom',
    dateLabel: '1 – 7 Mar 2027',
    startDate: '2027-03-01',
    endDate: '2027-03-07',
    category: 'SKD',
    summary: 'Publikasi nilai SKD dan penetapan peserta yang memenuhi passing grade serta berhak lanjut ke tahap SKB.',
    icon: Award,
  },
  {
    step: 9,
    id: 'jadwal-skb',
    title: 'Pengumuman Jadwal SKB/SKT/SKTT',
    dateLabel: '24 – 29 Mar 2027',
    startDate: '2027-03-24',
    endDate: '2027-03-29',
    category: 'SKB',
    summary: 'Pengumuman jadwal, titik lokasi, dan pembagian sesi Seleksi Kompetensi Bidang (SKB).',
    icon: CalendarClock,
  },
  {
    step: 10,
    id: 'pelaksanaan-skb-cat',
    title: 'Pelaksanaan SKB CAT/SKT CAT/SKTT CAT Metode CAT',
    dateLabel: '30 Mar – 6 Apr 2027',
    startDate: '2027-03-30',
    endDate: '2027-04-06',
    category: 'SKB',
    summary: 'Pelaksanaan Seleksi Kompetensi Bidang menggunakan sistem Computer Assisted Test (CAT).',
    icon: Laptop,
  },
  {
    step: 11,
    id: 'pelaksanaan-skb-non-cat',
    title: 'Pelaksanaan SKB Tambahan/SKT non CAT/SKTT non CAT',
    dateLabel: '3 – 12 Apr 2027',
    startDate: '2027-04-03',
    endDate: '2027-04-12',
    category: 'SKB',
    summary: 'Ujian SKB tambahan instansi (wawancara, praktik kerja, kesamaptaan, atau psikotes sesuai formasi).',
    icon: ClipboardList,
  },
  {
    step: 12,
    id: 'pra-sanggah-akhir',
    title: 'Pengumuman Pra Sanggah Hasil Integrasi Akhir',
    dateLabel: '15 – 20 Apr 2027',
    startDate: '2027-04-15',
    endDate: '2027-04-20',
    category: 'Integrasi & DRH',
    summary: 'Pengumuman hasil integrasi nilai SKD dan SKB sebelum masa sanggah akhir.',
    icon: Megaphone,
  },
  {
    step: 13,
    id: 'masa-sanggah-akhir',
    title: 'Masa Sanggah Hasil Integrasi Akhir',
    dateLabel: '21 – 23 Apr 2027',
    startDate: '2027-04-21',
    endDate: '2027-04-23',
    category: 'Integrasi & DRH',
    summary: 'Pengajuan sanggah atas hasil integrasi nilai akhir SKD dan SKB oleh peserta.',
    icon: AlertCircle,
  },
  {
    step: 14,
    id: 'pasca-sanggah-akhir',
    title: 'Pengumuman Pasca Sanggah Hasil Integrasi Akhir',
    dateLabel: '29 Apr – 2 Mei 2027',
    startDate: '2027-04-29',
    endDate: '2027-05-02',
    category: 'Integrasi & DRH',
    summary: 'Penetapan final daftar peserta yang dinyatakan lulus seleksi dan siap menuju tahap pemberkasan.',
    icon: Megaphone,
  },
  {
    step: 15,
    id: 'pengisian-drh',
    title: 'Pengisian DRH',
    dateLabel: '3 – 17 Mei 2027',
    startDate: '2027-05-03',
    endDate: '2027-05-17',
    category: 'Integrasi & DRH',
    summary: 'Pengisian Daftar Riwayat Hidup (DRH) dan pemberkasan dokumen usul penetapan NIP.',
    icon: FolderCheck,
  },
];

interface PlainDateTuple {
  year: number;
  month: number;
  day: number;
}

function parsePlainDate(isoDate: string): PlainDateTuple {
  const [y, m, d] = isoDate.split('-').map(Number);
  return { year: y, month: m, day: d };
}

function getTodayJakartaIso(): string {
  const temporalGlobal = (globalThis as { Temporal?: { Now?: { plainDateISO?: (tz: string) => { toString: () => string } } } }).Temporal;
  if (temporalGlobal?.Now?.plainDateISO) {
    return temporalGlobal.Now.plainDateISO('Asia/Jakarta').toString();
  }

  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Jakarta',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
  } catch {
    return '2026-12-04';
  }
}

function toEpochDay(isoDate: string): number {
  const { year, month, day } = parsePlainDate(isoDate);
  return Math.floor(Date.UTC(year, month - 1, day) / 86_400_000);
}

function computeStageStatus(stage: TimelineStage, todayIso: string): TimelineStageStatus {
  if (todayIso < stage.startDate) return 'upcoming';
  if (todayIso > stage.endDate) return 'completed';
  return 'active';
}

function getRelativeDayLabel(stage: TimelineStage, status: TimelineStageStatus, todayIso: string): string {
  const todayDays = toEpochDay(todayIso);
  if (status === 'active') {
    const remaining = toEpochDay(stage.endDate) - todayDays;
    if (remaining <= 0) return 'Berakhir hari ini';
    return `Sisa ${remaining} hari lagi`;
  }
  if (status === 'upcoming') {
    const untilStart = toEpochDay(stage.startDate) - todayDays;
    if (untilStart === 1) return 'Mulai besok';
    return `Mulai dalam ${untilStart} hari`;
  }
  return 'Tahap telah berakhir';
}

const STATUS_STYLE: Record<
  TimelineStageStatus,
  {
    badgeLabel: string;
    badgeVariant: 'warning' | 'success' | 'neutral';
    cardClass: string;
    nodeClass: string;
    railClass: string;
  }
> = {
  active: {
    badgeLabel: 'Sedang Berlangsung',
    badgeVariant: 'warning',
    cardClass: 'border-amber-300 bg-gradient-to-br from-amber-50/80 via-white to-white shadow-sm',
    nodeClass: 'border-amber-400 bg-amber-500 text-white shadow-sm ring-4 ring-amber-100',
    railClass: 'bg-amber-300',
  },
  completed: {
    badgeLabel: 'Selesai',
    badgeVariant: 'success',
    cardClass: 'border-emerald-200/80 bg-emerald-50/25',
    nodeClass: 'border-emerald-500 bg-emerald-600 text-white',
    railClass: 'bg-emerald-300',
  },
  upcoming: {
    badgeLabel: 'Akan Datang',
    badgeVariant: 'neutral',
    cardClass: 'border-slate-200 bg-white hover:border-indigo-200',
    nodeClass: 'border-slate-300 bg-white text-slate-500',
    railClass: 'bg-slate-200',
  },
};

export function TimelineTrackingSection({
  id = 'timeline',
  headingLevel = 'h2',
}: {
  id?: string;
  headingLevel?: 'h1' | 'h2';
}) {
  const todayIso = useMemo(() => getTodayJakartaIso(), []);
  const [filter, setFilter] = useState<TimelineFilter>('all');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const enrichedStages = useMemo(
    () =>
      TIMELINE_STAGES.map((stage) => {
        const status = computeStageStatus(stage, todayIso);
        return {
          ...stage,
          status,
          relativeLabel: getRelativeDayLabel(stage, status, todayIso),
        };
      }),
    [todayIso],
  );

  const counts = useMemo(() => {
    const active = enrichedStages.filter((s) => s.status === 'active').length;
    const upcoming = enrichedStages.filter((s) => s.status === 'upcoming').length;
    const completed = enrichedStages.filter((s) => s.status === 'completed').length;
    return { all: enrichedStages.length, active, upcoming, completed };
  }, [enrichedStages]);

  const filteredStages = useMemo(() => {
    if (filter === 'all') return enrichedStages;
    return enrichedStages.filter((s) => s.status === filter);
  }, [enrichedStages, filter]);

  const progressPct = Math.round(
    ((counts.completed + counts.active * 0.5) / enrichedStages.length) * 100,
  );

  const tabs: Array<{ id: TimelineFilter; label: string; count: number }> = [
    { id: 'all', label: 'Semua Tahapan', count: counts.all },
    { id: 'active', label: 'Sedang Berlangsung', count: counts.active },
    { id: 'upcoming', label: 'Akan Datang', count: counts.upcoming },
    { id: 'completed', label: 'Selesai', count: counts.completed },
  ];

  const handleTabKeyDown = (idx: number, e: React.KeyboardEvent<HTMLButtonElement>) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = tabs.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      setFilter(tabs[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const HeadingTag = headingLevel;

  return (
    <section
      id={id}
      className="scroll-mt-20 border-y border-slate-200 bg-slate-50/70 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header & Live Status Summary */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Badge variant="indigo">
              <CalendarClock className="h-3.5 w-3.5" />
              Timeline Tracking Seleksi ASN 2026–2027
            </Badge>
            <HeadingTag className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Pantau Status &amp; Jadwal Lengkap Tahapan Seleksi
            </HeadingTag>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Status setiap tahapan diperbarui otomatis berdasarkan tanggal berjalan (WIB) agar Anda selalu
              siap sebelum jadwal seleksi dimulai.
            </p>
          </div>

          <Card className="border-slate-200/90 bg-white lg:min-w-[340px]">
            <CardContent className="p-4 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                <span>Progres Rangkaian Seleksi</span>
                <span className="text-indigo-600">{progressPct}% Berjalan</span>
              </div>
              <div
                className="h-2 w-full overflow-hidden rounded-full bg-slate-100"
                role="progressbar"
                aria-valuenow={progressPct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Progres rangkaian tahapan seleksi"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-500 to-indigo-600 transition-all"
                  style={{ width: `${Math.max(progressPct, 4)}%` }}
                />
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-600">
                <span className="inline-flex items-center gap-1.5 font-medium text-amber-700">
                  <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
                  {counts.active} Aktif
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3 w-3 text-slate-400" />
                  {counts.upcoming} Akan Datang
                </span>
                <span className="inline-flex items-center gap-1.5 text-emerald-700">
                  <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                  {counts.completed} Selesai
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Status Filter Tabs (single non-wrapping row with shape + color indicator) */}
        <div
          role="tablist"
          aria-label="Filter status tahapan seleksi"
          className="mt-8 flex flex-nowrap items-center gap-1 overflow-x-auto border-b border-slate-200"
        >
          {tabs.map((tab, idx) => {
            const isSelected = filter === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`timeline-tab-${tab.id}`}
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setFilter(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(idx, e)}
                className={`relative shrink-0 inline-flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-inset ${
                  isSelected
                    ? 'text-indigo-700'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    isSelected
                      ? 'bg-indigo-100 text-indigo-700'
                      : 'bg-slate-200/80 text-slate-700'
                  }`}
                >
                  {tab.count}
                </span>
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 border-b-[3px] border-indigo-600"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Timeline List Panel */}
        <div
          role="tabpanel"
          aria-labelledby={`timeline-tab-${filter}`}
          className="mt-6"
        >
          {filteredStages.length === 0 ? (
            <Card className="border-dashed border-slate-300 bg-white">
              <CardContent className="py-10 text-center text-sm text-slate-500">
                Belum ada tahapan pada status ini untuk tanggal saat ini.
              </CardContent>
            </Card>
          ) : (
            <ol className="space-y-4">
              {filteredStages.map((stage, index) => {
                const style = STATUS_STYLE[stage.status];
                const Icon = stage.icon;
                const isLast = index === filteredStages.length - 1;

                return (
                  <li key={stage.id} className="relative flex gap-3.5 sm:gap-5">
                    {/* Vertical Track & Status Node */}
                    <div className="flex flex-col items-center">
                      <div
                        className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-all ${style.nodeClass}`}
                        aria-hidden="true"
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      {!isLast && (
                        <div
                          aria-hidden="true"
                          className={`mt-1.5 w-0.5 flex-1 rounded-full ${style.railClass}`}
                        />
                      )}
                    </div>

                    {/* Stage Card */}
                    <div
                      className={`flex-1 rounded-2xl border p-4 sm:p-5 transition-all ${style.cardClass}`}
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                              Tahap {String(stage.step).padStart(2, '0')} • {stage.category}
                            </span>
                            <Badge variant={style.badgeVariant} className="text-[11px]">
                              {stage.status === 'active' && (
                                <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
                              )}
                              {stage.status === 'completed' && (
                                <CheckCircle2 className="h-3 w-3" />
                              )}
                              {stage.status === 'upcoming' && (
                                <Clock className="h-3 w-3" />
                              )}
                              {style.badgeLabel}
                            </Badge>
                            {stage.isSkdFocus && (
                              <Badge variant="indigo" className="text-[11px]">
                                <Sparkles className="h-3 w-3" />
                                Fokus Latihan Nippia
                              </Badge>
                            )}
                          </div>

                          <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                            {stage.title}
                          </h3>
                          <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                            {stage.summary}
                          </p>
                        </div>

                        <div className="shrink-0 sm:text-right space-y-1">
                          <p className="inline-flex sm:flex sm:justify-end items-center gap-1.5 rounded-lg bg-slate-900/5 px-2.5 py-1 text-xs font-bold text-slate-800">
                            <CalendarClock className="h-3.5 w-3.5 text-indigo-600" />
                            <span>{stage.dateLabel}</span>
                          </p>
                          <p
                            className={`text-[11px] font-semibold ${
                              stage.status === 'active'
                                ? 'text-amber-700'
                                : stage.status === 'completed'
                                  ? 'text-emerald-700'
                                  : 'text-slate-500'
                            }`}
                          >
                            {stage.relativeLabel}
                          </p>
                        </div>
                      </div>

                      {stage.details && stage.details.length > 0 && (
                        <details className="group mt-3 rounded-xl border border-amber-200/80 bg-white/80 px-3.5 py-2.5 text-xs text-slate-700">
                          <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-indigo-700 hover:text-indigo-800">
                            <span>Selengkapnya — Panduan &amp; Checklist Tahap Ini</span>
                            <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                          </summary>
                          <ul className="mt-2.5 space-y-1.5 border-t border-slate-100 pt-2.5 text-slate-600 list-disc pl-4">
                            {stage.details.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </details>
                      )}

                      {stage.isSkdFocus && (
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-200 bg-indigo-50/70 px-3.5 py-2.5">
                          <span className="text-xs font-medium text-indigo-950">
                            Latihan rutin Campaign 10 soal/hari dan Simulasi CAT 110 soal sebelum jadwal SKD dimulai.
                          </span>
                          <Link to="/register">
                            <Button variant="indigo" size="sm">
                              Mulai Persiapan SKD <ArrowRight className="h-3.5 w-3.5" />
                            </Button>
                          </Link>
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          )}
        </div>
      </div>
    </section>
  );
}
