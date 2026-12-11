export const SITE_URL = 'https://nippia.my.id';

export interface RouteSeoMeta {
  title: string;
  description: string;
  canonicalPath: string;
  robots: string;
  ogTitle: string;
  ogDescription: string;
}

const DEFAULT_SEO: RouteSeoMeta = {
  title: 'Nippia — SKD Master | Platform Persiapan CPNS SKD Terstruktur',
  description:
    'Nippia — SKD Master adalah platform latihan dan simulasi CAT CPNS SKD (TWK, TIU, TKP) terstruktur dengan 1.195 soal pembahasan lengkap, Campaign bertahap, Tryout Live Akbar, dan analitik kelemahan 26 topik.',
  canonicalPath: '/',
  robots: 'index, follow',
  ogTitle: 'Nippia — SKD Master | Platform Persiapan CPNS SKD Terstruktur',
  ogDescription:
    'Latihan harian adaptif, Campaign bertahap, 26 topik latihan kisi-kisi BKN, simulasi CAT 110 soal, dan Tryout Live Akbar serentak.',
};

const ROUTE_SEO_MAP: Record<string, RouteSeoMeta> = {
  '/': DEFAULT_SEO,
  '/features': {
    title: 'Fitur Lengkap — Nippia SKD Master | Campaign, Simulasi CAT & Live Akbar',
    description:
      'Jelajahi fitur Nippia — SKD Master: 26 topik latihan TWK, TIU, TKP sesuai kisi-kisi, Campaign 10 soal/unit, Simulasi CAT 110 soal, Tryout Live Akbar, Buku Kesalahan Pintar, dan Kartu Hafalan 3D.',
    canonicalPath: '/features',
    robots: 'noindex, follow',
    ogTitle: 'Fitur Lengkap — Nippia SKD Master',
    ogDescription:
      'Campaign harian, Simulasi CAT 110 soal, Tryout Live Akbar, Buku Kesalahan Pintar, dan 75 Kartu Hafalan 3D untuk persiapan CPNS SKD.',
  },
  '/kisi-kisi': {
    title: 'Kisi-Kisi Resmi SKD CPNS 2026 (KepmenPAN-RB No. 674/2026) — Nippia SKD Master',
    description:
      'Kisi-kisi resmi materi Seleksi Kompetensi Dasar (SKD) CPNS 2026 berdasarkan KepmenPAN-RB Nomor 674 Tahun 2026: 5 materi TWK, 10 submateri TIU, dan 6 aspek TKP (total 21 submateri).',
    canonicalPath: '/kisi-kisi',
    robots: 'index, follow',
    ogTitle: 'Kisi-Kisi Resmi SKD CPNS 2026 (KepmenPAN-RB No. 674/2026) — Nippia SKD Master',
    ogDescription:
      'Daftar lengkap 21 submateri resmi SKD CPNS 2026 (TWK, TIU, TKP) berdasarkan Keputusan Menteri PAN-RB Nomor 674 Tahun 2026.',
  },
  '/timeline': {
    title: 'Timeline Tracking Seleksi CPNS 2026–2027 — Nippia SKD Master',
    description:
      'Pantau jadwal dan status terkini 15 tahapan seleksi CPNS/ASN 2026–2027 mulai dari pengumuman lowongan, pendaftaran, SKD, SKB, hingga pengisian DRH.',
    canonicalPath: '/timeline',
    robots: 'index, follow',
    ogTitle: 'Timeline Tracking Seleksi CPNS 2026–2027 — Nippia SKD Master',
    ogDescription:
      'Daftar lengkap 15 tahapan jadwal seleksi ASN/CPNS 2026–2027 beserta status berlangsung, akan datang, dan selesai.',
  },
  '/keketatan': {
    title: 'Formasi, Pelamar & Peluang Kelulusan Per Instansi CPNS 2026 — Nippia SKD Master',
    description:
      'Data total formasi CPNS 2026, jumlah pelamar (1.170.816 di 23 instansi terpantau), jumlah submit (539.239), rasio pendaftar vs formasi, dan peluang kelulusan hingga 11 Desember 2026 pukul 12.30 WIB.',
    canonicalPath: '/keketatan',
    robots: 'index, follow',
    ogTitle: 'Formasi & Tingkat Keketatan Instansi CPNS 2026 — Nippia SKD Master',
    ogDescription:
      'Bandingkan kuota formasi, jumlah pendaftar, rasio keketatan, dan rasio peluang kelulusan di 23 kementerian dan lembaga negara (update BKN 11 Desember 2026 pukul 12.30 WIB).',
  },
  '/about': {
    title: 'Tentang Nippia — SKD Master | Misi & Pernyataan Independensi',
    description:
      'Pelajari misi Nippia — SKD Master dalam membantu persiapan mandiri calon ASN menghadapi seleksi CPNS SKD secara terukur, berbasis data, dan independen.',
    canonicalPath: '/about',
    robots: 'noindex, follow',
    ogTitle: 'Tentang Nippia — SKD Master',
    ogDescription:
      'Platform pembelajaran mandiri independen untuk persiapan CPNS SKD (TWK, TIU, TKP) berbasis analitik kelemahan dan latihan terstruktur.',
  },
  '/privacy': {
    title: 'Kebijakan Privasi — Nippia SKD Master',
    description:
      'Kebijakan Privasi Nippia — SKD Master mengenai pengumpulan, keamanan, dan kontrol data pribadi pengguna platform persiapan CPNS SKD.',
    canonicalPath: '/privacy',
    robots: 'noindex, follow',
    ogTitle: 'Kebijakan Privasi — Nippia SKD Master',
    ogDescription:
      'Informasi pengelolaan dan perlindungan data pribadi pengguna di platform Nippia — SKD Master.',
  },
  '/terms': {
    title: 'Syarat & Ketentuan Layanan — Nippia SKD Master',
    description:
      'Syarat dan Ketentuan penggunaan platform pembelajaran dan layanan langganan digital Nippia — SKD Master (nippia.my.id).',
    canonicalPath: '/terms',
    robots: 'noindex, follow',
    ogTitle: 'Syarat & Ketentuan Layanan — Nippia SKD Master',
    ogDescription:
      'Ketentuan penggunaan akun, lisensi materi belajar, langganan Nippia Pro, dan kebijakan pengembalian layanan.',
  },
  '/terms-and-conditions': {
    title: 'Syarat & Ketentuan Layanan — Nippia SKD Master',
    description:
      'Syarat dan Ketentuan penggunaan platform pembelajaran dan layanan langganan digital Nippia — SKD Master oleh Kulitech (nippia.my.id).',
    canonicalPath: '/terms',
    robots: 'noindex, follow',
    ogTitle: 'Syarat & Ketentuan Layanan — Nippia SKD Master',
    ogDescription:
      'Ketentuan penggunaan akun, lisensi materi belajar, langganan Nippia Pro via iPaymu, dan kebijakan layanan.',
  },
  '/refund': {
    title: 'Kebijakan Pengembalian Dana (Refund Policy) — Nippia SKD Master',
    description:
      'Prosedur pengajuan pengembalian dana (refund) transaksi Nippia Pro oleh Kulitech untuk kegagalan aktivasi atau pembayaran ganda.',
    canonicalPath: '/refund',
    robots: 'noindex, follow',
    ogTitle: 'Kebijakan Pengembalian Dana — Nippia SKD Master by Kulitech',
    ogDescription:
      'Panduan lengkap syarat dan langkah pengajuan refund transaksi digital Nippia Pro.',
  },
  '/kebijakan-refund': {
    title: 'Kebijakan Pengembalian Dana (Refund Policy) — Nippia SKD Master',
    description:
      'Prosedur pengajuan pengembalian dana (refund) transaksi Nippia Pro oleh Kulitech untuk kegagalan aktivasi atau pembayaran ganda.',
    canonicalPath: '/refund',
    robots: 'noindex, follow',
    ogTitle: 'Kebijakan Pengembalian Dana — Nippia SKD Master by Kulitech',
    ogDescription:
      'Panduan lengkap syarat dan langkah pengajuan refund transaksi digital Nippia Pro.',
  },
  '/refund-policy': {
    title: 'Kebijakan Pengembalian Dana (Refund Policy) — Nippia SKD Master',
    description:
      'Prosedur pengajuan pengembalian dana (refund) transaksi Nippia Pro oleh Kulitech untuk kegagalan aktivasi atau pembayaran ganda.',
    canonicalPath: '/refund',
    robots: 'noindex, follow',
    ogTitle: 'Kebijakan Pengembalian Dana — Nippia SKD Master by Kulitech',
    ogDescription:
      'Panduan lengkap syarat dan langkah pengajuan refund transaksi digital Nippia Pro.',
  },
  '/faq': {
    title: 'Pertanyaan yang Sering Diajukan (FAQ) — Nippia SKD Master',
    description:
      'Jawaban seputar platform Nippia — SKD Master oleh Kulitech, harga paket Pro, pembayaran online via iPaymu, kebijakan refund, dan bantuan teknis.',
    canonicalPath: '/faq',
    robots: 'noindex, follow',
    ogTitle: 'FAQ — Nippia SKD Master by Kulitech',
    ogDescription:
      'Pusat tanya jawab seputar layanan, langganan, pembayaran iPaymu, dan refund Nippia.',
  },
  '/contact': {
    title: 'Kontak Resmi & Identitas Pengelola (Kulitech) — Nippia SKD Master',
    description:
      'Hubungi Nippia — SKD Master & pengelola Kulitech (Lombok Timur, Nusa Tenggara Barat, Indonesia) melalui email support@nippia.my.id, support@kulitech.my.id, atau telepon 083129679506.',
    canonicalPath: '/contact',
    robots: 'noindex, follow',
    ogTitle: 'Kontak Resmi — Nippia SKD Master by Kulitech',
    ogDescription:
      'Email support@nippia.my.id / support@kulitech.my.id, telepon 083129679506, alamat usaha Lombok Timur, NTB.',
  },
  '/kontak': {
    title: 'Kontak Resmi & Identitas Pengelola (Kulitech) — Nippia SKD Master',
    description:
      'Hubungi Nippia — SKD Master & pengelola Kulitech (Lombok Timur, Nusa Tenggara Barat, Indonesia) melalui email support@nippia.my.id, support@kulitech.my.id, atau telepon 083129679506.',
    canonicalPath: '/contact',
    robots: 'noindex, follow',
    ogTitle: 'Kontak Resmi — Nippia SKD Master by Kulitech',
    ogDescription:
      'Email support@nippia.my.id / support@kulitech.my.id, telepon 083129679506, alamat usaha Lombok Timur, NTB.',
  },
  '/login': {
    title: 'Masuk Akun — Nippia SKD Master',
    description:
      'Masuk ke akun Nippia — SKD Master untuk melanjutkan Campaign harian, Simulasi CAT, dan analitik persiapan CPNS SKD Anda.',
    canonicalPath: '/login',
    robots: 'noindex, follow',
    ogTitle: 'Masuk Akun — Nippia SKD Master',
    ogDescription: 'Masuk ke platform persiapan CPNS SKD Nippia — SKD Master.',
  },
  '/register': {
    title: 'Daftar Gratis — Nippia SKD Master',
    description:
      'Buat akun gratis di Nippia — SKD Master dan mulai latihan CPNS SKD (TWK, TIU, TKP) secara terstruktur.',
    canonicalPath: '/register',
    robots: 'noindex, follow',
    ogTitle: 'Daftar Gratis — Nippia SKD Master',
    ogDescription: 'Daftar gratis untuk memulai persiapan CPNS SKD bersama Nippia.',
  },
  '/forgot-password': {
    title: 'Lupa Kata Sandi — Nippia SKD Master',
    description: 'Pulihkan akses akun Nippia — SKD Master Anda melalui tautan atur ulang kata sandi.',
    canonicalPath: '/forgot-password',
    robots: 'noindex, follow',
    ogTitle: 'Lupa Kata Sandi — Nippia SKD Master',
    ogDescription: 'Atur ulang kata sandi akun Nippia — SKD Master.',
  },
  '/reset-password': {
    title: 'Atur Ulang Kata Sandi — Nippia SKD Master',
    description: 'Buat kata sandi baru untuk akun Nippia — SKD Master Anda.',
    canonicalPath: '/reset-password',
    robots: 'noindex, follow',
    ogTitle: 'Atur Ulang Kata Sandi — Nippia SKD Master',
    ogDescription: 'Perbarui kata sandi akun Nippia — SKD Master.',
  },
};

export const PRERENDER_ROUTES = [
  '/',
  '/features',
  '/kisi-kisi',
  '/timeline',
  '/keketatan',
  '/about',
  '/privacy',
  '/terms',
  '/terms-and-conditions',
  '/refund',
  '/faq',
  '/contact',
  '/login',
  '/register',
] as const;

export function getRouteSeo(pathname: string): RouteSeoMeta {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname || '/';
  const matched = ROUTE_SEO_MAP[normalized];
  if (matched) return matched;

  return {
    ...DEFAULT_SEO,
    canonicalPath: '/',
    robots: 'noindex, nofollow',
  };
}

function upsertMetaTag(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonicalLink(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function syncDocumentSeo(pathname: string): void {
  if (typeof document === 'undefined') return;

  const meta = getRouteSeo(pathname);
  const canonicalUrl = `${SITE_URL}${meta.canonicalPath}`;

  document.title = meta.title;
  upsertCanonicalLink(canonicalUrl);
  upsertMetaTag('meta[name="description"]', 'name', 'description', meta.description);
  upsertMetaTag('meta[name="robots"]', 'name', 'robots', meta.robots);
  upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.ogTitle);
  upsertMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.ogDescription);
  upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
}
