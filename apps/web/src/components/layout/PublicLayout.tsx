import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { Button } from '../ui';
import { NippiaLogo } from '../ui/NippiaLogo';
import { useAuthStore } from '../../stores/authStore';

export function PublicLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore();

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 text-slate-900 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <Link to="/" className="flex shrink-0 items-center">
            <NippiaLogo variant="wordmark" size="md" showSubtitle />
          </Link>

          <nav aria-label="Navigasi Utama" className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <Link to="/" className="whitespace-nowrap hover:text-slate-900 transition-colors">
              Home
            </Link>
            <Link to="/features" className="whitespace-nowrap hover:text-slate-900 transition-colors">
              Fitur
            </Link>
            <Link to="/kisi-kisi" className="whitespace-nowrap hover:text-slate-900 transition-colors">
              Kisi-Kisi 2026
            </Link>
            <Link to="/timeline" className="whitespace-nowrap hover:text-slate-900 transition-colors">
              Timeline
            </Link>
            <Link to="/keketatan" className="whitespace-nowrap hover:text-slate-900 transition-colors">
              Keketatan Instansi
            </Link>
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            {isAuthenticated ? (
              <Link to="/dashboard">
                <Button variant="primary" size="sm">
                  Masuk ke Dasbor
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    Masuk
                  </Button>
                </Link>
                <Link to="/register">
                  <Button variant="indigo" size="sm">
                    Mulai Gratis
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>

        <nav
          aria-label="Navigasi Mobile"
          className="flex items-center gap-4 overflow-x-auto border-t border-slate-100 px-4 py-2 text-xs font-medium text-slate-600 md:hidden"
        >
          <Link to="/" className="shrink-0 hover:text-slate-900 transition-colors">
            Home
          </Link>
          <Link to="/features" className="shrink-0 hover:text-slate-900 transition-colors">
            Fitur
          </Link>
          <Link to="/kisi-kisi" className="shrink-0 text-indigo-700 font-semibold hover:text-indigo-900 transition-colors">
            Kisi-Kisi 2026
          </Link>
          <Link to="/timeline" className="shrink-0 text-indigo-700 font-semibold hover:text-indigo-900 transition-colors">
            Timeline
          </Link>
          <Link to="/keketatan" className="shrink-0 text-indigo-700 font-semibold hover:text-indigo-900 transition-colors">
            Keketatan Instansi
          </Link>
        </nav>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-slate-200 bg-white py-10 text-slate-600">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-6">
          <div className="grid gap-8 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5 space-y-2.5">
              <NippiaLogo variant="wordmark" size="sm" showSubtitle />
              <p className="max-w-xl text-xs text-slate-600 leading-relaxed">
                Platform persiapan mandiri CPNS SKD (TWK, TIU, TKP) berbasis analitik dan latihan adaptif
                yang dibangun dan dikelola oleh{' '}
                <a
                  href="https://kulitech.my.id"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-indigo-700 hover:underline"
                >
                  Kulitech
                </a>{' '}
                (<span className="font-medium text-slate-700">kulitech.my.id</span>).
              </p>
              <p className="max-w-xl text-[11px] text-slate-500 leading-relaxed">
                Nippia adalah platform persiapan independen dan tidak berafiliasi dengan BKN atau
                KemenPAN-RB. Seluruh aturan resmi ujian mengacu pada pengumuman resmi pemerintah
                pada tahun seleksi berjalan.
              </p>
            </div>

            <div className="md:col-span-4 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-800">
                Pengelola &amp; Informasi Kontak
              </p>
              <div className="space-y-1.5 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <Building2 className="h-3.5 w-3.5 shrink-0 text-indigo-600" />
                  <span>
                    Pengelola: <strong className="font-semibold text-slate-800">Kulitech</strong>
                  </span>
                </div>
                <a
                  href="https://kulitech.my.id"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 hover:text-indigo-600 transition-colors"
                >
                  <Globe className="h-3.5 w-3.5 shrink-0 text-indigo-600" />
                  <span>
                    Website Kulitech: <strong className="font-semibold text-slate-800">kulitech.my.id</strong>
                  </span>
                </a>
                <a
                  href="mailto:support@nippia.my.id"
                  className="flex items-center gap-2 hover:text-indigo-600 transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-indigo-600" />
                  <span>
                    Email Nippia: <strong className="font-semibold text-slate-800">support@nippia.my.id</strong>
                  </span>
                </a>
                <a
                  href="mailto:support@kulitech.my.id"
                  className="flex items-center gap-2 hover:text-indigo-600 transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-indigo-600" />
                  <span>
                    Email Kulitech: <strong className="font-semibold text-slate-800">support@kulitech.my.id</strong>
                  </span>
                </a>
                <a
                  href="tel:083129679506"
                  className="flex items-center gap-2 hover:text-indigo-600 transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>
                    No. Telp / WhatsApp:{' '}
                    <strong className="font-semibold text-slate-800">083129679506</strong>
                  </span>
                </a>
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600" />
                  <span>
                    Alamat Usaha:{' '}
                    <strong className="font-semibold text-slate-800">
                      Lombok Timur, Nusa Tenggara Barat, Indonesia
                    </strong>
                  </span>
                </div>
              </div>
            </div>

            <div className="md:col-span-3 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-800">
                Informasi &amp; Legal
              </p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-medium text-slate-600">
                <Link to="/" className="hover:text-slate-900 transition-colors">
                  Home
                </Link>
                <Link to="/faq" className="hover:text-slate-900 transition-colors">
                  FAQ
                </Link>
                <Link to="/features" className="hover:text-slate-900 transition-colors">
                  Fitur
                </Link>
                <Link to="/contact" className="hover:text-slate-900 transition-colors">
                  Kontak
                </Link>
                <Link to="/kisi-kisi" className="hover:text-slate-900 transition-colors">
                  Kisi-Kisi SKD 2026
                </Link>
                <Link to="/refund" className="hover:text-slate-900 transition-colors">
                  Kebijakan Refund
                </Link>
                <Link to="/timeline" className="hover:text-slate-900 transition-colors">
                  Timeline
                </Link>
                <Link to="/keketatan" className="hover:text-slate-900 transition-colors">
                  Keketatan Instansi
                </Link>
                <Link to="/terms" className="hover:text-slate-900 transition-colors">
                  Syarat &amp; Ketentuan
                </Link>
                <Link to="/about" className="hover:text-slate-900 transition-colors">
                  Tentang &amp; Kulitech
                </Link>
                <Link to="/privacy" className="hover:text-slate-900 transition-colors">
                  Kebijakan Privasi
                </Link>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
            <span>
              © 2026 Nippia — SKD Master oleh{' '}
              <a
                href="https://kulitech.my.id"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-slate-700 hover:text-indigo-600 hover:underline"
              >
                Kulitech
              </a>{' '}
              (kulitech.my.id • nippia.my.id). Seluruh hak dilindungi.
            </span>
            <span>Lombok Timur, NTB • support@nippia.my.id • support@kulitech.my.id • 083129679506</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
