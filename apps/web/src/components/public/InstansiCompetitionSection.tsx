import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpDown,
  BarChart3,
  Building2,
  Flame,
  Search,
  TrendingUp,
  Users,
} from 'lucide-react';
import { Badge, Button, Card, CardContent, Input } from '../ui';

export type KeketatanLevel = 'Sangat Ketat' | 'Ketat' | 'Moderat' | 'Relatif Rendah';
type KeketatanFilter = 'all' | KeketatanLevel;
type SortColumn = 'rank' | 'instansi' | 'pelamar' | 'submit' | 'rasio';
type SortDirection = 'ascending' | 'descending';

export interface InstansiStatRow {
  rank: number;
  instansi: string;
  pelamar: number;
  submit: number;
}

const DATA_UPDATED_LABEL = 'Data hingga 4 Desember 2026 Pukul 11.00 WIB';

const RAW_INSTANSI_STATS: InstansiStatRow[] = [
  { rank: 1, instansi: 'Kementerian Kehutanan', pelamar: 97788, submit: 36262 },
  { rank: 2, instansi: 'Kementerian Hukum', pelamar: 67288, submit: 28817 },
  { rank: 3, instansi: 'Kementerian Hak Asasi Manusia', pelamar: 51403, submit: 21761 },
  { rank: 4, instansi: 'Kementerian Imigrasi dan Pemasyarakatan', pelamar: 62059, submit: 20454 },
  { rank: 5, instansi: 'Badan Pengawasan Keuangan dan Pembangunan', pelamar: 29724, submit: 11784 },
  { rank: 6, instansi: 'Kementerian Koperasi', pelamar: 27315, submit: 11208 },
  { rank: 7, instansi: 'Kementerian Pertanian', pelamar: 26942, submit: 9456 },
  { rank: 8, instansi: 'Badan Pusat Statistik', pelamar: 28378, submit: 9191 },
  { rank: 9, instansi: 'Badan Pemeriksa Keuangan', pelamar: 25861, submit: 7770 },
  { rank: 10, instansi: 'Kementerian Kelautan dan Perikanan', pelamar: 16415, submit: 6169 },
  { rank: 11, instansi: 'Badan Gizi Nasional', pelamar: 21353, submit: 5639 },
  { rank: 12, instansi: 'Kementerian Keuangan', pelamar: 11426, submit: 4093 },
  { rank: 13, instansi: 'Mahkamah Agung RI', pelamar: 29982, submit: 4013 },
  { rank: 14, instansi: 'Kementerian Kesehatan', pelamar: 12074, submit: 3577 },
  { rank: 15, instansi: 'Kementerian Pendidikan Dasar dan Menengah', pelamar: 18442, submit: 3242 },
  { rank: 16, instansi: 'Kementerian Agama', pelamar: 8395, submit: 3049 },
  { rank: 17, instansi: 'Kepolisian Negara', pelamar: 8329, submit: 1698 },
  { rank: 18, instansi: 'Badan Siber dan Sandi Negara', pelamar: 16337, submit: 1426 },
  {
    rank: 19,
    instansi: 'Kementerian Kependudukan Dan Pembangunan Keluarga/BKKBN',
    pelamar: 4641,
    submit: 1024,
  },
  { rank: 20, instansi: 'Kejaksaan Republik Indonesia', pelamar: 2811, submit: 345 },
  { rank: 21, instansi: 'Kementerian Luar Negeri', pelamar: 1620, submit: 294 },
  { rank: 22, instansi: 'Badan Intelijen Negara', pelamar: 1963, submit: 154 },
];

const numberFmt = new Intl.NumberFormat('id-ID');
const percentFmt = new Intl.NumberFormat('id-ID', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});
const textCollator = new Intl.Collator('id', { numeric: true, sensitivity: 'base' });

function classifyKeketatan(row: InstansiStatRow): KeketatanLevel {
  if (row.submit >= 20000 || row.pelamar >= 50000) return 'Sangat Ketat';
  if (row.submit >= 5000 || row.pelamar >= 20000) return 'Ketat';
  if (row.submit >= 1500 || row.pelamar >= 8000) return 'Moderat';
  return 'Relatif Rendah';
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
  pelamar: 'Pelamar',
  submit: 'Submit',
  rasio: 'Rasio Submit',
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
    return RAW_INSTANSI_STATS.map((row) => ({
      ...row,
      rasioSubmit: row.pelamar > 0 ? (row.submit / row.pelamar) * 100 : 0,
      level: classifyKeketatan(row),
    }));
  }, []);

  const totals = useMemo(() => {
    const totalPelamar = rows.reduce((acc, r) => acc + r.pelamar, 0);
    const totalSubmit = rows.reduce((acc, r) => acc + r.submit, 0);
    const maxPelamar = Math.max(...rows.map((r) => r.pelamar));
    const maxSubmit = Math.max(...rows.map((r) => r.submit));
    const avgRatio = totalPelamar > 0 ? (totalSubmit / totalPelamar) * 100 : 0;
    return {
      totalInstansi: rows.length,
      totalPelamar,
      totalSubmit,
      maxPelamar,
      maxSubmit,
      avgRatio,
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
      if (sortCol === 'pelamar') return factor * (a.pelamar - b.pelamar);
      if (sortCol === 'submit') return factor * (a.submit - b.submit);
      if (sortCol === 'rasio') return factor * (a.rasioSubmit - b.rasioSubmit);
      return factor * (a.rank - b.rank);
    });
  }, [rows, filter, query, sortCol, sortDir]);

  const handleSort = (col: SortColumn) => {
    let nextDir: SortDirection = 'ascending';
    if (sortCol === col) {
      nextDir = sortDir === 'ascending' ? 'descending' : 'ascending';
    } else if (col === 'pelamar' || col === 'submit' || col === 'rasio') {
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
              Statistik Pelamar &amp; Tingkat Keketatan Per Instansi
            </HeadingTag>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Pantau perbandingan jumlah pelamar dan pelamar yang sudah <em>submit</em> di 22 instansi
              untuk memetakan tingkat kepadatan persaingan sebelum penutupan pendaftaran.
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
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Instansi Terdata</p>
                <p className="text-lg font-extrabold text-slate-900">
                  {totals.totalInstansi} Instansi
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
                <p className="text-xs text-slate-500">Total Pelamar Terdaftar</p>
                <p className="text-lg font-extrabold text-slate-900">
                  {numberFmt.format(totals.totalPelamar)}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-slate-50/70">
            <CardContent className="p-4 flex items-center gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <Flame className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Total Sudah Submit</p>
                <p className="text-lg font-extrabold text-slate-900">
                  {numberFmt.format(totals.totalSubmit)}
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
                <p className="text-xs text-slate-500">Rata-Rata Rasio Submit</p>
                <p className="text-lg font-extrabold text-slate-900">
                  {percentFmt.format(totals.avgRatio)}%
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
            <table className="w-full min-w-[740px] border-collapse text-left">
              <caption id="keketatan-table-caption" className="sr-only">
                Jumlah Pelamar, Submit, Rasio Submit, dan Tingkat Keketatan 22 Instansi ({DATA_UPDATED_LABEL})
              </caption>
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/90 text-xs font-semibold uppercase tracking-wide text-slate-700">
                  <th
                    scope="col"
                    aria-sort={sortCol === 'rank' ? sortDir : undefined}
                    className="w-16 p-0"
                  >
                    <button
                      type="button"
                      aria-description="Sortable"
                      onClick={() => handleSort('rank')}
                      className="flex h-full min-h-10 w-full items-center gap-1.5 px-4 py-3 text-left font-semibold hover:bg-slate-100/80 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-inset"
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
                      className="flex h-full min-h-10 w-full items-center gap-1.5 px-4 py-3 text-left font-semibold hover:bg-slate-100/80 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-inset"
                    >
                      <span>Instansi</span>
                      {renderSortIcon('instansi')}
                    </button>
                  </th>
                  <th
                    scope="col"
                    aria-sort={sortCol === 'pelamar' ? sortDir : undefined}
                    className="w-40 p-0"
                  >
                    <button
                      type="button"
                      aria-description="Sortable"
                      onClick={() => handleSort('pelamar')}
                      className="flex h-full min-h-10 w-full items-center justify-end gap-1.5 px-4 py-3 text-right font-semibold hover:bg-slate-100/80 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-inset"
                    >
                      <span>Pelamar</span>
                      {renderSortIcon('pelamar')}
                    </button>
                  </th>
                  <th
                    scope="col"
                    aria-sort={sortCol === 'submit' ? sortDir : undefined}
                    className="w-44 p-0"
                  >
                    <button
                      type="button"
                      aria-description="Sortable"
                      onClick={() => handleSort('submit')}
                      className="flex h-full min-h-10 w-full items-center justify-end gap-1.5 px-4 py-3 text-right font-semibold hover:bg-slate-100/80 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-inset"
                    >
                      <span>Submit</span>
                      {renderSortIcon('submit')}
                    </button>
                  </th>
                  <th
                    scope="col"
                    aria-sort={sortCol === 'rasio' ? sortDir : undefined}
                    className="w-36 p-0"
                  >
                    <button
                      type="button"
                      aria-description="Sortable"
                      onClick={() => handleSort('rasio')}
                      className="flex h-full min-h-10 w-full items-center justify-end gap-1.5 px-4 py-3 text-right font-semibold hover:bg-slate-100/80 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-inset"
                    >
                      <span>Rasio Submit</span>
                      {renderSortIcon('rasio')}
                    </button>
                  </th>
                  <th scope="col" className="w-40 px-4 py-3 text-left font-semibold">
                    Tingkat Keketatan
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredAndSortedRows.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-10 text-center text-sm text-slate-500">
                      Tidak ada instansi yang cocok dengan pencarian &ldquo;{query}&rdquo;.
                    </td>
                  </tr>
                ) : (
                  filteredAndSortedRows.map((row) => {
                    const levelMeta = KEKETATAN_BADGE[row.level];
                    const submitBarPct = Math.max(
                      Math.round((row.submit / totals.maxSubmit) * 100),
                      2,
                    );

                    return (
                      <tr
                        key={row.rank}
                        className="hover:bg-indigo-50/35 transition-colors align-middle"
                      >
                        <td className="px-4 py-3.5 text-xs font-bold text-slate-500 tabular-nums">
                          #{row.rank}
                        </td>
                        <th scope="row" className="px-4 py-3.5 font-semibold text-slate-900">
                          {row.instansi}
                        </th>
                        <td
                          data-value={row.pelamar}
                          className="px-4 py-3.5 text-right font-medium text-slate-700 tabular-nums"
                        >
                          {numberFmt.format(row.pelamar)}
                        </td>
                        <td
                          data-value={row.submit}
                          className="px-4 py-3.5 text-right tabular-nums"
                        >
                          <div className="font-bold text-slate-900">
                            {numberFmt.format(row.submit)}
                          </div>
                          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                            <div
                              className={`h-full rounded-full ${levelMeta.barColor}`}
                              style={{ width: `${submitBarPct}%` }}
                            />
                          </div>
                        </td>
                        <td
                          data-value={row.rasioSubmit}
                          className="px-4 py-3.5 text-right font-semibold text-slate-700 tabular-nums"
                        >
                          {percentFmt.format(row.rasioSubmit)}%
                        </td>
                        <td className="px-4 py-3.5">
                          <Badge variant={levelMeta.variant}>{row.level}</Badge>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          <p className="mt-3 text-xs text-slate-500">
            Catatan: Kategori tingkat keketatan (<em>Sangat Ketat</em>, <em>Ketat</em>, <em>Moderat</em>,{' '}
            <em>Relatif Rendah</em>) merupakan klasifikasi relatif berdasarkan volume pelamar &amp; submit{' '}
            {DATA_UPDATED_LABEL}. Persaingan aktual tiap formasi juga bergantung pada kuota formasi masing-masing instansi.
          </p>
        </div>
      </div>
    </section>
  );
}
