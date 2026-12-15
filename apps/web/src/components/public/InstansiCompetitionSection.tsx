import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpDown,
  BarChart3,
  Briefcase,
  Scale,
  Search,
  TrendingUp,
  Users,
} from 'lucide-react';
import { Badge, Button, Card, CardContent, Input } from '../ui';

export type KeketatanLevel = 'Sangat Ketat' | 'Ketat' | 'Moderat' | 'Relatif Rendah';
type KeketatanFilter = 'all' | KeketatanLevel;
type SortColumn =
  | 'rank'
  | 'instansi'
  | 'formasi'
  | 'pelamar'
  | 'submit'
  | 'rasioPendaftar'
  | 'peluang';
type SortDirection = 'ascending' | 'descending';

export interface InstansiStatRow {
  rank: number;
  instansi: string;
  formasi: number;
  pelamar: number;
  submit: number;
}

const DATA_UPDATED_LABEL = 'Data pelamar hingga 15 Desember 2026 Pukul 15.00 WIB (BKN)';

const RAW_INSTANSI_STATS: InstansiStatRow[] = [
  { rank: 1, instansi: 'Kementerian Kehutanan', formasi: 70000, pelamar: 258903, submit: 141670 },
  { rank: 2, instansi: 'Kementerian Imigrasi dan Pemasyarakatan', formasi: 10629, pelamar: 218606, submit: 118994 },
  { rank: 3, instansi: 'Kementerian Hukum', formasi: 1297, pelamar: 155774, submit: 91522 },
  { rank: 4, instansi: 'Badan Pusat Statistik', formasi: 7285, pelamar: 141033, submit: 77351 },
  { rank: 5, instansi: 'Kementerian Hak Asasi Manusia', formasi: 1000, pelamar: 118535, submit: 69431 },
  { rank: 6, instansi: 'Kementerian Pertanian', formasi: 2364, pelamar: 94978, submit: 51910 },
  { rank: 7, instansi: 'Kementerian Pendidikan Dasar dan Menengah', formasi: 3187, pelamar: 76019, submit: 32109 },
  { rank: 8, instansi: 'Badan Pengawasan Keuangan dan Pembangunan', formasi: 2007, pelamar: 69341, submit: 38765 },
  { rank: 9, instansi: 'Mahkamah Agung RI', formasi: 4430, pelamar: 68227, submit: 23147 },
  { rank: 10, instansi: 'Badan Gizi Nasional', formasi: 1618, pelamar: 64026, submit: 29634 },
  {
    rank: 11,
    instansi: 'Kementerian Pendidikan Tinggi, Sains, dan Teknologi',
    formasi: 10456,
    pelamar: 58245,
    submit: 25509,
  },
  { rank: 12, instansi: 'Kementerian Koperasi', formasi: 986, pelamar: 52197, submit: 29557 },
  { rank: 13, instansi: 'Kementerian Kelautan dan Perikanan', formasi: 2132, pelamar: 47570, submit: 26134 },
  { rank: 14, instansi: 'Badan Pemeriksa Keuangan', formasi: 952, pelamar: 44648, submit: 21372 },
  { rank: 15, instansi: 'Kementerian Kesehatan', formasi: 12612, pelamar: 40899, submit: 20907 },
  { rank: 16, instansi: 'Kementerian Keuangan', formasi: 1915, pelamar: 37242, submit: 20076 },
  { rank: 17, instansi: 'Kementerian Agama', formasi: 5840, pelamar: 29500, submit: 16976 },
  { rank: 18, instansi: 'Badan Siber dan Sandi Negara', formasi: 200, pelamar: 21386, submit: 4590 },
  {
    rank: 19,
    instansi:
      'Kementerian Kependudukan Dan Pembangunan Keluarga/Badan Kependudukan Dan Keluarga Berencana Nasional (BKKBN)',
    formasi: 1049,
    pelamar: 19719,
    submit: 9388,
  },
  { rank: 20, instansi: 'Kepolisian Negara', formasi: 750, pelamar: 15692, submit: 6237 },
  { rank: 21, instansi: 'Kejaksaan Republik Indonesia', formasi: 1660, pelamar: 8435, submit: 2917 },
  { rank: 22, instansi: 'Kementerian Luar Negeri', formasi: 285, pelamar: 6436, submit: 2395 },
  { rank: 23, instansi: 'Badan Intelijen Negara', formasi: 300, pelamar: 6070, submit: 1340 },
];

const numberFmt = new Intl.NumberFormat('id-ID');
const decimalFmt = new Intl.NumberFormat('id-ID', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});
const percentFmt = new Intl.NumberFormat('id-ID', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});
const textCollator = new Intl.Collator('id', { numeric: true, sensitivity: 'base' });

function classifyKeketatan(rasioPendaftar: number): KeketatanLevel {
  if (rasioPendaftar >= 25) return 'Sangat Ketat';
  if (rasioPendaftar >= 10) return 'Ketat';
  if (rasioPendaftar >= 4) return 'Moderat';
  return 'Relatif Rendah';
}

function getChancePalette(peluangPct: number) {
  if (peluangPct >= 25) return { textClass: 'text-emerald-700', barClass: 'bg-emerald-500' };
  if (peluangPct >= 10) return { textClass: 'text-indigo-700', barClass: 'bg-indigo-500' };
  if (peluangPct >= 4) return { textClass: 'text-amber-700', barClass: 'bg-amber-500' };
  return { textClass: 'text-rose-700', barClass: 'bg-rose-500' };
}

const KEKETATAN_BADGE: Record<
  KeketatanLevel,
  { variant: 'danger' | 'warning' | 'indigo' | 'success'; barColor: string }
> = {
  'Sangat Ketat': { variant: 'danger', barColor: 'bg-rose-500' },
  Ketat: { variant: 'warning', barColor: 'bg-amber-500' },
  Moderat: { variant: 'indigo', barColor: 'bg-indigo-500' },
  'Relatif Rendah': { variant: 'success', barColor: 'bg-emerald-500' },
};

const SORT_LABELS: Record<SortColumn, string> = {
  rank: 'No.',
  instansi: 'Instansi',
  formasi: 'Total Formasi',
  pelamar: 'Pelamar',
  submit: 'Submit',
  rasioPendaftar: 'Pendaftar : Formasi',
  peluang: 'Peluang Lulus',
};

export function InstansiCompetitionSection({
  id = 'keketatan',
  headingLevel = 'h2',
}: {
  id?: string;
  headingLevel?: 'h1' | 'h2';
}) {
  const [filter, setFilter] = useState<KeketatanFilter>('all');
  const [query, setQuery] = useState('');
  const [sortCol, setSortCol] = useState<SortColumn>('rank');
  const [sortDir, setSortDir] = useState<SortDirection>('ascending');
  const [sortAnnouncement, setSortAnnouncement] = useState('');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const rows = useMemo(() => {
    return RAW_INSTANSI_STATS.map((row) => {
      const rasioSubmit = row.pelamar > 0 ? (row.submit / row.pelamar) * 100 : 0;
      const rasioPendaftar = row.formasi > 0 ? row.pelamar / row.formasi : 0;
      const rasioSubmitFormasi = row.formasi > 0 ? row.submit / row.formasi : 0;
      const peluangPct = row.pelamar > 0 ? Math.min((row.formasi / row.pelamar) * 100, 100) : 0;
      return {
        ...row,
        rasioSubmit,
        rasioPendaftar,
        rasioSubmitFormasi,
        peluangPct,
        level: classifyKeketatan(rasioPendaftar),
      };
    });
  }, []);

  const totals = useMemo(() => {
    const totalFormasi = rows.reduce((acc, r) => acc + r.formasi, 0);
    const totalPelamar = rows.reduce((acc, r) => acc + r.pelamar, 0);
    const totalSubmit = rows.reduce((acc, r) => acc + r.submit, 0);
    const maxSubmit = Math.max(...rows.map((r) => r.submit));
    const avgSubmitPct = totalPelamar > 0 ? (totalSubmit / totalPelamar) * 100 : 0;
    const avgRasioPendaftar = totalFormasi > 0 ? totalPelamar / totalFormasi : 0;
    const avgPeluangPct = totalPelamar > 0 ? Math.min((totalFormasi / totalPelamar) * 100, 100) : 0;
    return {
      totalInstansi: rows.length,
      totalFormasi,
      totalPelamar,
      totalSubmit,
      maxSubmit,
      avgSubmitPct,
      avgRasioPendaftar,
      avgPeluangPct,
    };
  }, [rows]);

  const counts = useMemo(() => {
    return {
      all: rows.length,
      'Sangat Ketat': rows.filter((r) => r.level === 'Sangat Ketat').length,
      Ketat: rows.filter((r) => r.level === 'Ketat').length,
      Moderat: rows.filter((r) => r.level === 'Moderat').length,
      'Relatif Rendah': rows.filter((r) => r.level === 'Relatif Rendah').length,
    };
  }, [rows]);

  const filteredAndSortedRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = rows.filter((r) => {
      if (filter !== 'all' && r.level !== filter) return false;
      if (q && !r.instansi.toLowerCase().includes(q)) return false;
      return true;
    });

    const factor = sortDir === 'ascending' ? 1 : -1;
    return [...filtered].sort((a, b) => {
      if (sortCol === 'instansi') {
        return factor * textCollator.compare(a.instansi, b.instansi);
      }
      if (sortCol === 'formasi') return factor * (a.formasi - b.formasi);
      if (sortCol === 'pelamar') return factor * (a.pelamar - b.pelamar);
      if (sortCol === 'submit') return factor * (a.submit - b.submit);
      if (sortCol === 'rasioPendaftar') return factor * (a.rasioPendaftar - b.rasioPendaftar);
      if (sortCol === 'peluang') return factor * (a.peluangPct - b.peluangPct);
      return factor * (a.rank - b.rank);
    });
  }, [rows, filter, query, sortCol, sortDir]);

  const handleSort = (col: SortColumn) => {
    let nextDir: SortDirection = 'ascending';
    if (sortCol === col) {
      nextDir = sortDir === 'ascending' ? 'descending' : 'ascending';
    } else if (col !== 'rank' && col !== 'instansi') {
      nextDir = 'descending';
    }
    setSortCol(col);
    setSortDir(nextDir);
    setSortAnnouncement(
      `Tabel diurutkan berdasarkan ${SORT_LABELS[col]} (${nextDir === 'ascending' ? 'menaik' : 'menurun'}), ${filteredAndSortedRows.length} instansi ditampilkan.`,
    );
  };

  const tabs: Array<{ id: KeketatanFilter; label: string; count: number }> = [
    { id: 'all', label: 'Semua Instansi', count: counts.all },
    { id: 'Sangat Ketat', label: 'Sangat Ketat', count: counts['Sangat Ketat'] },
    { id: 'Ketat', label: 'Ketat', count: counts.Ketat },
    { id: 'Moderat', label: 'Moderat', count: counts.Moderat },
    { id: 'Relatif Rendah', label: 'Relatif Rendah', count: counts['Relatif Rendah'] },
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

  const renderSortIcon = (col: SortColumn) => {
    if (sortCol !== col) {
      return <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />;
    }
    return sortDir === 'ascending' ? (
      <ArrowUp className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
    ) : (
      <ArrowDown className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
    );
  };

  const HeadingTag = headingLevel;

  return (
    <section
      id={id}
      className="scroll-mt-20 border-b border-slate-200 bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Badge variant="indigo">
              <BarChart3 className="h-3.5 w-3.5" />
              Tingkat Keketatan Instansi • {DATA_UPDATED_LABEL}
            </Badge>
            <HeadingTag className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Formasi, Pelamar &amp; Peluang Kelulusan Per Instansi
            </HeadingTag>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Bandingkan total kuota formasi CPNS 2026 terhadap jumlah pendaftar, pelamar yang sudah{' '}
              <em>submit</em>, rasio persaingan per kursi, serta estimasi rasio peluang kelulusan di{' '}
              {totals.totalInstansi} instansi.
            </p>
          </div>

          <Link to="/register" className="shrink-0">
            <Button variant="indigo" size="md">
              Siapkan Skor SKD Anda <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        {/* Summary KPI Grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="border-slate-200 bg-slate-50/70">
            <CardContent className="p-4 flex items-center gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                <Briefcase className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Total Formasi ({totals.totalInstansi} Instansi)</p>
                <p className="text-lg font-extrabold text-slate-900">
                  {numberFmt.format(totals.totalFormasi)} Kursi
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-slate-50/70">
            <CardContent className="p-4 flex items-center gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Total Pelamar &amp; Submit</p>
                <p className="text-lg font-extrabold text-slate-900">
                  {numberFmt.format(totals.totalPelamar)}
                </p>
                <p className="text-[11px] font-medium text-slate-500">
                  {numberFmt.format(totals.totalSubmit)} submit ({percentFmt.format(totals.avgSubmitPct)}%)
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-slate-50/70">
            <CardContent className="p-4 flex items-center gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <Scale className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Rasio Pelamar : Formasi</p>
                <p className="text-lg font-extrabold text-slate-900">
                  {decimalFmt.format(totals.avgRasioPendaftar)} : 1
                </p>
                <p className="text-[11px] font-medium text-slate-500">
                  Rata-rata agregat pendaftar / kursi
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-slate-50/70">
            <CardContent className="p-4 flex items-center gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <TrendingUp className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Rasio Peluang Kelulusan</p>
                <p className="text-lg font-extrabold text-slate-900">
                  {percentFmt.format(totals.avgPeluangPct)}%
                </p>
                <p className="text-[11px] font-medium text-slate-500">
                  Agregat total formasi ÷ pelamar
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filter Tabs + Search Bar */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter tingkat keketatan instansi"
            className="flex flex-nowrap items-center gap-1 overflow-x-auto border-b border-slate-200"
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
                  id={`keketatan-tab-${tab.id}`}
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setFilter(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(idx, e)}
                  className={`relative shrink-0 inline-flex items-center gap-2 px-3.5 py-2.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-inset ${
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
                        : 'bg-slate-100 text-slate-700'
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

          <div className="relative w-full lg:w-72">
            <label htmlFor="keketatan-search" className="sr-only">
              Cari nama instansi
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <Input
              id="keketatan-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari instansi (mis. Kemenkum, BPK)..."
              className="pl-9"
            />
          </div>
        </div>

        {/* Screen reader live sort status */}
        <div role="status" className="sr-only">
          {sortAnnouncement}
        </div>

        {/* Tabpanel with Responsive Sortable Table */}
        <div
          role="tabpanel"
          aria-labelledby={`keketatan-tab-${filter}`}
          className="mt-5"
        >
          <div
            tabIndex={0}
            role="region"
            aria-labelledby="keketatan-table-caption"
            className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <table className="w-full min-w-[980px] border-collapse text-left">
              <caption id="keketatan-table-caption" className="sr-only">
                Total Formasi, Pelamar, Submit, Perbandingan Pelamar vs Formasi, dan Rasio Peluang Kelulusan {totals.totalInstansi} Instansi ({DATA_UPDATED_LABEL})
              </caption>
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/90 text-xs font-semibold uppercase tracking-wide text-slate-700">
                  <th
                    scope="col"
                    aria-sort={sortCol === 'rank' ? sortDir : undefined}
                    className="w-14 p-0"
                  >
                    <button
                      type="button"
                      aria-description="Sortable"
                      onClick={() => handleSort('rank')}
                      className="flex h-full min-h-10 w-full items-center gap-1.5 px-3.5 py-3 text-left font-semibold hover:bg-slate-100/80 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-inset"
                    >
                      <span>No.</span>
                      {renderSortIcon('rank')}
                    </button>
                  </th>
                  <th
                    scope="col"
                    aria-sort={sortCol === 'instansi' ? sortDir : undefined}
                    className="p-0"
                  >
                    <button
                      type="button"
                      aria-description="Sortable"
                      onClick={() => handleSort('instansi')}
                      className="flex h-full min-h-10 w-full items-center gap-1.5 px-3.5 py-3 text-left font-semibold hover:bg-slate-100/80 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-inset"
                    >
                      <span>Instansi</span>
                      {renderSortIcon('instansi')}
                    </button>
                  </th>
                  <th
                    scope="col"
                    aria-sort={sortCol === 'formasi' ? sortDir : undefined}
                    className="w-28 p-0"
                  >
                    <button
                      type="button"
                      aria-description="Sortable"
                      onClick={() => handleSort('formasi')}
                      className="flex h-full min-h-10 w-full items-center justify-end gap-1.5 px-3.5 py-3 text-right font-semibold hover:bg-slate-100/80 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-inset"
                    >
                      <span>Formasi</span>
                      {renderSortIcon('formasi')}
                    </button>
                  </th>
                  <th
                    scope="col"
                    aria-sort={sortCol === 'pelamar' ? sortDir : undefined}
                    className="w-28 p-0"
                  >
                    <button
                      type="button"
                      aria-description="Sortable"
                      onClick={() => handleSort('pelamar')}
                      className="flex h-full min-h-10 w-full items-center justify-end gap-1.5 px-3.5 py-3 text-right font-semibold hover:bg-slate-100/80 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-inset"
                    >
                      <span>Pelamar</span>
                      {renderSortIcon('pelamar')}
                    </button>
                  </th>
                  <th
                    scope="col"
                    aria-sort={sortCol === 'submit' ? sortDir : undefined}
                    className="w-36 p-0"
                  >
                    <button
                      type="button"
                      aria-description="Sortable"
                      onClick={() => handleSort('submit')}
                      className="flex h-full min-h-10 w-full items-center justify-end gap-1.5 px-3.5 py-3 text-right font-semibold hover:bg-slate-100/80 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-inset"
                    >
                      <span>Submit</span>
                      {renderSortIcon('submit')}
                    </button>
                  </th>
                  <th
                    scope="col"
                    aria-sort={sortCol === 'rasioPendaftar' ? sortDir : undefined}
                    className="w-40 p-0"
                  >
                    <button
                      type="button"
                      aria-description="Sortable"
                      onClick={() => handleSort('rasioPendaftar')}
                      className="flex h-full min-h-10 w-full items-center justify-end gap-1.5 px-3.5 py-3 text-right font-semibold hover:bg-slate-100/80 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-inset"
                    >
                      <span>Pendaftar : Formasi</span>
                      {renderSortIcon('rasioPendaftar')}
                    </button>
                  </th>
                  <th
                    scope="col"
                    aria-sort={sortCol === 'peluang' ? sortDir : undefined}
                    className="w-36 p-0"
                  >
                    <button
                      type="button"
                      aria-description="Sortable"
                      onClick={() => handleSort('peluang')}
                      className="flex h-full min-h-10 w-full items-center justify-end gap-1.5 px-3.5 py-3 text-right font-semibold hover:bg-slate-100/80 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-inset"
                    >
                      <span>Peluang Lulus</span>
                      {renderSortIcon('peluang')}
                    </button>
                  </th>
                  <th scope="col" className="w-36 px-3.5 py-3 text-left font-semibold">
                    Tingkat Keketatan
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredAndSortedRows.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-4 py-10 text-center text-sm text-slate-500">
                      Tidak ada instansi yang cocok dengan pencarian &ldquo;{query}&rdquo;.
                    </td>
                  </tr>
                ) : (
                  filteredAndSortedRows.map((row) => {
                    const levelMeta = KEKETATAN_BADGE[row.level];
                    const chancePalette = getChancePalette(row.peluangPct);
                    const submitBarPct = Math.max(
                      Math.round((row.submit / totals.maxSubmit) * 100),
                      2,
                    );
                    const chanceBarPct = Math.max(Math.round(row.peluangPct), 3);

                    return (
                      <tr
                        key={row.rank}
                        className="hover:bg-indigo-50/35 transition-colors align-middle"
                      >
                        <td className="px-3.5 py-3.5 text-xs font-bold text-slate-500 tabular-nums">
                          #{row.rank}
                        </td>
                        <th scope="row" className="px-3.5 py-3.5 font-semibold text-slate-900">
                          {row.instansi}
                        </th>
                        <td
                          data-value={row.formasi}
                          className="px-3.5 py-3.5 text-right font-bold text-indigo-700 tabular-nums"
                        >
                          {numberFmt.format(row.formasi)}
                        </td>
                        <td
                          data-value={row.pelamar}
                          className="px-3.5 py-3.5 text-right font-medium text-slate-700 tabular-nums"
                        >
                          {numberFmt.format(row.pelamar)}
                        </td>
                        <td
                          data-value={row.submit}
                          className="px-3.5 py-3.5 text-right tabular-nums"
                        >
                          <div className="flex items-baseline justify-end gap-1.5">
                            <span className="font-bold text-slate-900">
                              {numberFmt.format(row.submit)}
                            </span>
                            <span className="text-[11px] font-medium text-slate-500">
                              ({percentFmt.format(row.rasioSubmit)}%)
                            </span>
                          </div>
                          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                            <div
                              className={`h-full rounded-full ${levelMeta.barColor}`}
                              style={{ width: `${submitBarPct}%` }}
                            />
                          </div>
                        </td>
                        <td
                          data-value={row.rasioPendaftar}
                          className="px-3.5 py-3.5 text-right tabular-nums"
                        >
                          <div className="font-bold text-slate-900">
                            {decimalFmt.format(row.rasioPendaftar)} : 1
                          </div>
                          <div className="text-[11px] font-medium text-slate-500">
                            Submit: {decimalFmt.format(row.rasioSubmitFormasi)} : 1
                          </div>
                        </td>
                        <td
                          data-value={row.peluangPct}
                          className="px-3.5 py-3.5 text-right tabular-nums"
                        >
                          <div className={`font-extrabold ${chancePalette.textClass}`}>
                            {percentFmt.format(row.peluangPct)}%
                          </div>
                          {row.formasi > row.pelamar && (
                            <div className="text-[10px] font-semibold text-emerald-700">
                              Pelamar &lt; kuota
                            </div>
                          )}
                          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                            <div
                              className={`h-full rounded-full ${chancePalette.barClass}`}
                              style={{ width: `${chanceBarPct}%` }}
                            />
                          </div>
                        </td>
                        <td className="px-3.5 py-3.5">
                          <Badge variant={levelMeta.variant}>{row.level}</Badge>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            Catatan: {DATA_UPDATED_LABEL}; data total formasi CPNS 2026 merujuk pengumuman resmi masing-masing
            instansi &amp; SSCASN BKN. <strong>Pendaftar : Formasi</strong> ={' '}
            <em>Pelamar ÷ Formasi</em> (perkiraan pesaing memperebutkan 1 kursi), dan{' '}
            <strong>Peluang Lulus</strong> = <em>(Formasi ÷ Pelamar) × 100%</em> (maksimal 100% jika pelamar
            sementara masih di bawah kuota). Tingkat keketatan dikelompokkan berdasarkan rasio persaingan:
            <em> Sangat Ketat</em> (&ge; 25:1), <em>Ketat</em> (10–24,9:1), <em>Moderat</em> (4–9,9:1), dan{' '}
            <em>Relatif Rendah</em> (&lt; 4:1). Persaingan aktual tiap jabatan bergantung pada kuota spesifik
            dan kualifikasi pendidikan.
          </p>
        </div>
      </div>
    </section>
  );
}
