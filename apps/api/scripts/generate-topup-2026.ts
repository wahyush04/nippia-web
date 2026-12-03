/**
 * Generator & Validator Top-Up Bank Soal SKD CPNS 2026 (+318 soal)
 * Menyeimbangkan seluruh 24 topik ke minimal 40 soal per topik (total 960 soal).
 *
 * Output:
 *   apps/api/data/questions/topup-2026-twk.json (168 soal)
 *   apps/api/data/questions/topup-2026-tiu.json (135 soal)
 *   apps/api/data/questions/topup-2026-tkp.json (15 soal)
 *
 * Cara jalankan (dari apps/api):
 *   npx tsx scripts/generate-topup-2026.ts
 */
import * as fs from 'node:fs';
import * as path from 'node:path';
import type { QuestionBankJsonItem } from './paket-builder';
import { TOPUP_2026_TWK_PART1 } from './topup-2026-twk-part1';
import { TOPUP_2026_TWK_PART2 } from './topup-2026-twk-part2';
import { TOPUP_2026_TIU_PART1 } from './topup-2026-tiu-part1';
import { TOPUP_2026_TIU_PART2 } from './topup-2026-tiu-part2';
import { TOPUP_2026_TIU_FIGURAL } from './topup-2026-tiu-figural';
import { TOPUP_2026_TIU_TABEL } from './topup-2026-tiu-tabel';
import { TOPUP_2026_TKP } from './topup-2026-tkp-data';

const DATA_DIR = path.resolve(process.cwd(), 'data', 'questions');
const OUT_FILES = new Set(['topup-2026-twk.json', 'topup-2026-tiu.json', 'topup-2026-tiu-tabel.json', 'topup-2026-tkp.json']);

const EXPECTED_ADDED_BY_TOPIC: Record<string, number> = {
  // TWK (+168)
  pancasila: 28,
  nasionalisme: 20,
  integritas: 20,
  'bela-negara': 20,
  'uud-1945': 20,
  nkri: 20,
  'bhinneka-tunggal-ika': 20,
  'bahasa-indonesia': 20,
  // TIU (+135 + 40 TIU Tabel = +175)
  'penalaran-induktif': 20,
  silogisme: 19,
  analitis: 18,
  berhitung: 18,
  'deret-angka': 48,
  'perbandingan-kuantitatif': 23,
  'soal-cerita': 23,
  'penalaran-matriks': 4,
  'figural-serial': 1,
  'figural-analogi': 1,
  // TKP (+15)
  'jejaring-kerja': 4,
  'sosial-budaya': 4,
  'anti-radikalisme': 4,
  'pelayanan-publik': 1,
  'adaptasi-tik': 1,
  profesionalisme: 1,
};

const DRAFT_LEAK_PATTERNS = [/tunggu\s*[—:-]/i, /mari revisi/i, /lihat penataan/i, /\bFIXME\b/i, /\bTODO\b/i];
const OPT_KEYS = ['A', 'B', 'C', 'D', 'E'] as const;
const LETTER_REF_RE = /\b(opsi|pilihan|kalimat)\s+[A-E]\b|\b[A-E]\s+(salah|benar|kurang|ambigu)/i;

function normText(s: string): string {
  return s.toLowerCase().replace(/\s+/g, ' ').trim();
}

function hasLetterRef(q: QuestionBankJsonItem): boolean {
  const blob = JSON.stringify({ o: q.options, e: q.explanation });
  return LETTER_REF_RE.test(blob);
}

/**
 * Merotasi kunci opsi ABCDE secara deterministik agar distribusi kunci jawaban A..E merata,
 * tanpa menyentuh butir MCQ yang teks pembahasannya menyebut huruf opsi tertentu.
 */
function balanceMcqKeys(items: QuestionBankJsonItem[]): QuestionBankJsonItem[] {
  const counts: Record<string, number> = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  for (const q of items) {
    if (hasLetterRef(q)) counts[q.correctOption]++;
  }

  return items.map((q, idx) => {
    if (hasLetterRef(q)) return q;
    // Pilih kunci target dengan jumlah paling sedikit sejauh ini (tie-break rotasi idx)
    let targetKey = OPT_KEYS[idx % 5];
    for (let offset = 0; offset < 5; offset++) {
      const cand = OPT_KEYS[(idx + offset) % 5];
      if (counts[cand] < counts[targetKey]) targetKey = cand;
    }
    counts[targetKey]++;

    const oldIdx = OPT_KEYS.indexOf(q.correctOption as (typeof OPT_KEYS)[number]);
    const newIdx = OPT_KEYS.indexOf(targetKey);
    const shift = (newIdx - oldIdx + 5) % 5;
    if (shift === 0) return q;

    const newOpts = new Array(5);
    const newDistractors: Record<string, string> = {};
    for (let i = 0; i < 5; i++) {
      const destKey = OPT_KEYS[(i + shift) % 5];
      const srcOpt = q.options[i];
      newOpts[(i + shift) % 5] = { ...srcOpt, key: destKey };
      if (!srcOpt.isCorrect) {
        newDistractors[destKey] = q.explanation.distractorAnalysis[srcOpt.key] ?? srcOpt.rationale;
      }
    }

    return {
      ...q,
      options: newOpts,
      correctOption: targetKey,
      explanation: {
        ...q.explanation,
        distractorAnalysis: newDistractors,
      },
    };
  });
}

function balanceTkpKeys(items: QuestionBankJsonItem[]): QuestionBankJsonItem[] {
  return items.map((q, idx) => {
    const targetKey = OPT_KEYS[(idx * 2 + 1) % 5]; // 3 kali per huruf A..E untuk 15 soal
    const bestOpt = q.options.find((o) => o.score === 5)!;
    const oldIdx = OPT_KEYS.indexOf(bestOpt.key as (typeof OPT_KEYS)[number]);
    const newIdx = OPT_KEYS.indexOf(targetKey);
    const shift = (newIdx - oldIdx + 5) % 5;
    if (shift === 0) return q;

    const newOpts = new Array(5);
    const newDistractors: Record<string, string> = {};
    for (let i = 0; i < 5; i++) {
      const destKey = OPT_KEYS[(i + shift) % 5];
      const srcOpt = q.options[i];
      newOpts[(i + shift) % 5] = { ...srcOpt, key: destKey };
      if (srcOpt.score !== 5) {
        newDistractors[destKey] = q.explanation.distractorAnalysis[srcOpt.key] ?? srcOpt.rationale;
      }
    }

    return {
      ...q,
      options: newOpts,
      correctOption: targetKey,
      explanation: {
        ...q.explanation,
        correctReason: q.explanation.correctReason.replace(/^Opsi [A-E] \(skor 5\):/, `Opsi ${targetKey} (skor 5):`),
        distractorAnalysis: newDistractors,
      },
    };
  });
}

function validateNewBatch(items: QuestionBankJsonItem[], expectedSubject: 'TWK' | 'TIU' | 'TKP', expectedCount: number) {
  if (items.length !== expectedCount) {
    throw new Error(`[${expectedSubject}] Jumlah soal ${items.length}, diharapkan ${expectedCount}`);
  }
  const keyDist: Record<string, number> = { A: 0, B: 0, C: 0, D: 0, E: 0 };

  for (const q of items) {
    if (q.subject !== expectedSubject) {
      throw new Error(`${q.id}: subject=${q.subject}, diharapkan=${expectedSubject}`);
    }
    if (!q.stem || q.stem.trim().length < 10) {
      throw new Error(`${q.id}: stem terlalu pendek atau kosong`);
    }
    if (q.options.length !== 5) {
      throw new Error(`${q.id}: harus memiliki 5 opsi ABCDE`);
    }
    const keys = q.options.map((o) => o.key).join('');
    if (keys !== 'ABCDE') {
      throw new Error(`${q.id}: kunci opsi harus ABCDE, ditemukan ${keys}`);
    }

    for (const pat of DRAFT_LEAK_PATTERNS) {
      if (pat.test(q.stem) || pat.test(q.explanation.tip) || pat.test(q.explanation.correctReason)) {
        throw new Error(`${q.id}: terdeteksi teks draf yang tertinggal`);
      }
      for (const o of q.options) {
        if (pat.test(o.text) || pat.test(q.explanation.distractorAnalysis[o.key] ?? '')) {
          throw new Error(`${q.id} opsi ${o.key}: terdeteksi teks draf yang tertinggal`);
        }
      }
    }

    if (expectedSubject === 'TKP') {
      const scores = q.options.map((o) => o.score).sort().join(',');
      if (scores !== '1,2,3,4,5') {
        throw new Error(`${q.id}: skor TKP harus permutasi 1..5, ditemukan ${scores}`);
      }
      const best = q.options.find((o) => o.score === 5)!;
      keyDist[best.key]++;
    } else {
      const correctOpts = q.options.filter((o) => o.isCorrect);
      if (correctOpts.length !== 1 || correctOpts[0].score !== 5) {
        throw new Error(`${q.id}: harus tepat 1 jawaban benar dengan skor 5`);
      }
      const wrongScores = q.options.filter((o) => !o.isCorrect).every((o) => o.score === 0);
      if (!wrongScores) {
        throw new Error(`${q.id}: opsi salah wajib bernilai skor 0`);
      }
      keyDist[correctOpts[0].key]++;
    }
  }
  console.log(`[${expectedSubject}] Tervalidasi ${items.length} soal. Distribusi kunci/skor-5:`, keyDist);
}

function main() {
  const twk = balanceMcqKeys([...TOPUP_2026_TWK_PART1, ...TOPUP_2026_TWK_PART2]);
  const tiu = balanceMcqKeys([...TOPUP_2026_TIU_PART1, ...TOPUP_2026_TIU_PART2, ...TOPUP_2026_TIU_FIGURAL]);
  const tiuTabel = balanceMcqKeys([...TOPUP_2026_TIU_TABEL]);
  const tkp = balanceTkpKeys([...TOPUP_2026_TKP]);

  validateNewBatch(twk, 'TWK', 168);
  validateNewBatch(tiu, 'TIU', 135);
  validateNewBatch(tiuTabel, 'TIU', 40);
  validateNewBatch(tkp, 'TKP', 15);

  for (const q of tiuTabel) {
    const vs = q.visualSpec as { kind?: string; rows?: unknown[] } | null | undefined;
    if (!vs || vs.kind !== 'table' || !Array.isArray(vs.rows) || vs.rows.length === 0) {
      throw new Error(`${q.id}: visualSpec harus berupa table valid`);
    }
  }

  const allNew = [...twk, ...tiu, ...tiuTabel, ...tkp];

  // Cek distribusi penambahan per topik
  const addedCounts: Record<string, number> = {};
  for (const q of allNew) {
    addedCounts[q.topicSlug] = (addedCounts[q.topicSlug] ?? 0) + 1;
  }
  for (const [slug, expected] of Object.entries(EXPECTED_ADDED_BY_TOPIC)) {
    const actual = addedCounts[slug] ?? 0;
    if (actual !== expected) {
      throw new Error(`Topik ${slug}: ditambah ${actual} soal, diharapkan ${expected}`);
    }
  }

  // Muat seluruh bank soal eksisting untuk cek kolisi ID/stem dan total per topik
  const seenIds = new Set<string>();
  const seenStems = new Set<string>();
  const existingCounts: Record<string, number> = {};
  let existingTotal = 0;

  const existingFiles = fs.readdirSync(DATA_DIR).filter((f) => f.endsWith('.json') && !OUT_FILES.has(f));
  for (const file of existingFiles) {
    const raw = JSON.parse(fs.readFileSync(path.join(DATA_DIR, file), 'utf-8')) as QuestionBankJsonItem[];
    for (const q of raw) {
      existingTotal++;
      if (seenIds.has(q.id)) throw new Error(`Duplikat ID pada bank eksisting: ${q.id}`);
      seenIds.add(q.id);
      seenStems.add(`${q.subject}:${normText(q.stem)}`);
      existingCounts[q.topicSlug] = (existingCounts[q.topicSlug] ?? 0) + 1;
    }
  }

  // Cek keunikan global soal baru vs bank eksisting & sesama soal baru
  for (const q of allNew) {
    if (seenIds.has(q.id)) throw new Error(`Tabrakan ID soal baru: ${q.id}`);
    seenIds.add(q.id);
    if (!q.visualSpec) {
      const stemKey = `${q.subject}:${normText(q.stem)}`;
      if (seenStems.has(stemKey)) {
        throw new Error(`Teks soal kembar terdeteksi pada ${q.id}: "${q.stem.slice(0, 70)}..."`);
      }
      seenStems.add(stemKey);
    }
  }

  console.log(`\nTotal eksisting: ${existingTotal} | Ditambahkan: ${allNew.length} | Grand Total: ${existingTotal + allNew.length}`);
  console.log('\nRekapitulasi Per Topik (Eksisting + Baru = Total):');
  let minFinal = Infinity;
  for (const slug of Object.keys(EXPECTED_ADDED_BY_TOPIC)) {
    const ex = existingCounts[slug] ?? 0;
    const add = addedCounts[slug] ?? 0;
    const tot = ex + add;
    if (tot < minFinal) minFinal = tot;
    console.log(`  - ${slug.padEnd(26)} ${String(ex).padStart(2)} + ${String(add).padStart(2)} = ${tot}`);
    if (tot < 40) {
      throw new Error(`Topik ${slug} masih di bawah 40 (${tot})`);
    }
  }
  console.log(`\nMinimum soal per topik sekarang: ${minFinal} (>= 40 TERPENUHI!)`);

  fs.writeFileSync(path.join(DATA_DIR, 'topup-2026-twk.json'), JSON.stringify(twk, null, 2), 'utf-8');
  fs.writeFileSync(path.join(DATA_DIR, 'topup-2026-tiu.json'), JSON.stringify(tiu, null, 2), 'utf-8');
  fs.writeFileSync(path.join(DATA_DIR, 'topup-2026-tiu-tabel.json'), JSON.stringify(tiuTabel, null, 2), 'utf-8');
  fs.writeFileSync(path.join(DATA_DIR, 'topup-2026-tkp.json'), JSON.stringify(tkp, null, 2), 'utf-8');
  console.log('Berhasil menulis topup-2026-twk.json, topup-2026-tiu.json, topup-2026-tiu-tabel.json, dan topup-2026-tkp.json.');
}

main();
