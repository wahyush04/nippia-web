import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Award, Bell, CalendarDays, CheckCircle2, Crown, Eye, EyeOff, Flame, KeyRound, Link2, Lock, LogOut, Shield, SlidersHorizontal, Target, Trophy, Unlink, User } from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { useAuthStore } from '../../stores/authStore';
import { GoogleSignInButton } from '../../components/auth/GoogleSignInButton';
import { AppLayout } from '../../components/layout/AppLayout';
import { ProBadge } from '../../components/ui/ProBadge';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  LoadingState,
  ProgressBar,
  Textarea,
} from '../../components/ui';

interface GamificationData {
  totalXp: number;
  levelInfo: { name: string; minXp: number; nextXp: number | null; nextLevelName: string | null; progressPct: number };
  streak: { currentStreak: number; longestStreak: number; historyDates: string[] } | null;
  achievements: Array<{
    id: string;
    code: string;
    title: string;
    description: string;
    xpReward: number;
    category: string;
    unlocked: boolean;
    unlockedAt: string | null;
  }>;
  xpHistory: Array<{ id: string; amount: number; source: string; note: string; createdAt: string }>;
  dailyChallenges: Array<{ id: string; title: string; progress: number; target: number; completed: boolean; rewardXp: number }>;
  leaderboards: {
    weeklyXp: Array<{ rank: number; userId: string; name: string; isMe: boolean; isPro?: boolean; totalXp: number; levelName: string; currentStreak: number }>;
    simulationScore: Array<{ rank: number; userId: string; name: string; isMe: boolean; isPro?: boolean; bestSimScore: number; levelName: string }>;
  };
}

export function LeaderboardPage() {
  const [tab, setTab] = useState<'weekly' | 'sim'>('weekly');
  const { user } = useAuthStore();
  const { data, isLoading } = useQuery({
    queryKey: ['gamification'],
    queryFn: () => apiFetch<GamificationData>('/dashboard/gamification'),
  });

  if (isLoading || !data) {
    return (
      <AppLayout>
        <LoadingState label="Memuat papan peringkat..." />
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Badge variant="indigo">Komunitas Pejuang ASN</Badge>
            <h1 className="mt-2 text-2xl font-bold text-slate-900">Papan Peringkat</h1>
            <p className="mt-1 text-sm text-slate-600">
              Menampilkan pengguna yang mengaktifkan visibilitas peringkat publik di menu Pengaturan.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {user?.preferences?.isLeaderboardPublic === false && (
              <Badge variant="warning">
                <EyeOff className="h-3.5 w-3.5" /> Mode Privat Aktif (Nama Disembunyikan)
              </Badge>
            )}
            <Link to="/settings">
              <Button size="sm" variant="outline">
                <SlidersHorizontal className="h-3.5 w-3.5" /> Atur Privasi Peringkat
              </Button>
            </Link>
          </div>
        </div>

        {user?.preferences?.isLeaderboardPublic === false && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs text-amber-950">
            <span>
              Nama Anda saat ini <strong>disembunyikan (Privat)</strong> dari Papan Peringkat Poin maupun Simulasi CAT, dan disamarkan pada Papan Peringkat Live Akbar.
            </span>
            <Link to="/settings" className="font-bold text-indigo-700 hover:underline">
              Ubah di Pengaturan →
            </Link>
          </div>
        )}

        <div className="flex gap-2">
          <button
            onClick={() => setTab('weekly')}
            className={`rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer ${
              tab === 'weekly' ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600'
            }`}
          >
            Peringkat XP Belajar
          </button>
          <button
            onClick={() => setTab('sim')}
            className={`rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer ${
              tab === 'sim' ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600'
            }`}
          >
            Skor Tertinggi Simulasi CAT
          </button>
        </div>

        <Card>
          <CardContent className="p-0 divide-y divide-slate-100">
            {tab === 'weekly' ? (
              data.leaderboards.weeklyXp.map((row) => (
                <div
                  key={row.userId}
                  className={`flex items-center justify-between px-5 py-4 ${
                    row.isMe ? 'bg-indigo-50/70' : ''
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-800">
                      #{row.rank}
                    </span>
                    <div>
                      <p className="flex flex-wrap items-center gap-1.5 text-sm font-bold text-slate-900">
                        <span>{row.name}</span>
                        {row.isPro && <ProBadge size="xs" />}
                        {row.isMe && <Badge variant="indigo">Anda</Badge>}
                      </p>
                      <p className="text-xs text-slate-500">
                        {row.levelName} • Streak {row.currentStreak} hari
                      </p>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-indigo-700">{row.totalXp} XP</p>
                </div>
              ))
            ) : data.leaderboards.simulationScore.length === 0 ? (
              <p className="p-6 text-sm text-slate-500">Belum ada skor simulasi tercatat.</p>
            ) : (
              data.leaderboards.simulationScore.map((row) => (
                <div
                  key={row.userId}
                  className={`flex items-center justify-between px-5 py-4 ${
                    row.isMe ? 'bg-indigo-50/70' : ''
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-800">
                      #{row.rank}
                    </span>
                    <div>
                      <p className="flex flex-wrap items-center gap-1.5 text-sm font-bold text-slate-900">
                        <span>{row.name}</span>
                        {row.isPro && <ProBadge size="xs" />}
                        {row.isMe && <Badge variant="indigo">Anda</Badge>}
                      </p>
                      <p className="text-xs text-slate-500">{row.levelName}</p>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-emerald-700">{row.bestSimScore} / 550</p>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}

export function AchievementsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['gamification'],
    queryFn: () => apiFetch<GamificationData>('/dashboard/gamification'),
  });

  if (isLoading || !data) {
    return (
      <AppLayout>
        <LoadingState label="Memuat lencana & pencapaian..." />
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="bg-slate-900 text-white">
            <CardContent className="p-5 space-y-2">
              <p className="text-xs text-indigo-300">Level Saat Ini</p>
              <p className="text-2xl font-bold">{data.levelInfo.name}</p>
              <ProgressBar value={data.levelInfo.progressPct} colorClass="bg-indigo-400" />
              <p className="text-xs text-slate-300">
                {data.totalXp} XP {data.levelInfo.nextXp ? `• Menuju ${data.levelInfo.nextLevelName} (${data.levelInfo.nextXp} XP)` : '• Level Tertinggi'}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5 space-y-1">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-amber-700">
                <Flame className="h-4 w-4 text-amber-500" /> Rekor Streak
              </p>
              <p className="text-2xl font-bold text-slate-900">
                {data.streak?.currentStreak ?? 0} Hari Aktif
              </p>
              <p className="text-xs text-slate-500">
                Terpanjang: {data.streak?.longestStreak ?? 0} hari berturut-turut
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5 space-y-2">
              <p className="text-xs font-semibold text-slate-500">Tantangan Harian</p>
              {data.dailyChallenges.map((c) => (
                <div key={c.id} className="flex items-center justify-between text-xs">
                  <span className={c.completed ? 'line-through text-slate-400' : 'text-slate-700'}>
                    {c.title}
                  </span>
                  <Badge variant={c.completed ? 'success' : 'neutral'}>
                    {c.progress}/{c.target}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-4 w-4 text-indigo-600" />
              Daftar Lencana Pencapaian
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {data.achievements.map((a) => (
              <div
                key={a.id}
                className={`rounded-xl border p-4 ${
                  a.unlocked
                    ? 'border-emerald-200 bg-emerald-50/50'
                    : 'border-slate-200 bg-slate-50/60 opacity-75'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Badge variant={a.unlocked ? 'success' : 'neutral'}>
                    {a.unlocked ? <CheckCircle2 className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
                    {a.unlocked ? 'Terbuka' : 'Terkunci'}
                  </Badge>
                  <span className="text-xs font-bold text-indigo-600">+{a.xpReward} XP</span>
                </div>
                <p className="mt-2.5 text-sm font-bold text-slate-900">{a.title}</p>
                <p className="mt-1 text-xs text-slate-600">{a.description}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}

export function ProfilePage() {
  const { user, fetchMe } = useAuthStore();
  const [name, setName] = useState(user?.name ?? '');
  const [bio, setBio] = useState(user?.profile?.bio ?? '');
  const [targetAgency, setTargetAgency] = useState(user?.profile?.targetAgency ?? '');
  const [targetScore, setTargetScore] = useState(user?.profile?.targetScore ?? 380);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiFetch('/auth/profile', {
        method: 'PUT',
        body: JSON.stringify({ name, bio, targetAgency, targetScore }),
      });
      await fetchMe();
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppLayout>
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white">
              <User className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-slate-900">Profil Peserta</h1>
                {user?.isPro ? <ProBadge /> : <Badge variant="neutral">Paket Free</Badge>}
              </div>
              <p className="text-xs text-slate-500">{user?.email}</p>
            </div>
          </div>
          <Link to="/subscription">
            <Button variant={user?.isPro ? 'outline' : 'indigo'} size="sm">
              <Crown className="h-4 w-4" />
              {user?.isPro ? 'Kelola Langganan Pro' : 'Upgrade ke Pro — Rp 25.000/bln'}
            </Button>
          </Link>
        </div>

        <Card className={user?.isPro ? 'border-amber-300/80 bg-amber-50/40' : 'border-slate-200'}>
          <CardContent className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div className="space-y-0.5">
              <p className="text-sm font-bold text-slate-900 flex items-center gap-2">
                {user?.isPro ? (
                  <>
                    Status Keanggotaan: Nippia Pro <ProBadge size="xs" />
                  </>
                ) : (
                  'Status Keanggotaan: Paket Free'
                )}
              </p>
              <p className="text-xs text-slate-600">
                {user?.subscription
                  ? `${user.subscription.planName} • Aktif hingga ${new Date(user.subscription.expiresAt).toLocaleDateString('id-ID', { dateStyle: 'medium' })} (${user.subscription.daysRemaining} hari lagi)`
                  : user?.isPro
                    ? 'Akses Penuh Pro Aktif'
                    : 'Upgrade ke Nippia Pro (Rp 25.000/bulan) untuk membuka seluruh 41 Unit Campaign, 420+ soal, dan Simulasi CAT unlimited.'}
              </p>
            </div>
            <Link to="/subscription" className="text-xs font-semibold text-indigo-700 hover:underline">
              Lihat Detail Paket →
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Nama Lengkap</label>
                <Input value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Instansi Tujuan (Opsional)</label>
                <Input
                  placeholder="Contoh: Kementerian Keuangan / Pemprov DKI"
                  value={targetAgency}
                  onChange={(e) => setTargetAgency(e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Target Skor SKD</label>
                <Input
                  type="number"
                  min={150}
                  max={550}
                  value={targetScore}
                  onChange={(e) => setTargetScore(Number(e.target.value))}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Bio Singkat</label>
                <Textarea value={bio} onChange={(e) => setBio(e.target.value)} />
              </div>
              <Button type="submit" variant="indigo" isLoading={saving}>
                {saved ? 'Profil Tersimpan ✓' : 'Simpan Perubahan'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}

export function SettingsPage() {
  const { user, fetchMe } = useAuthStore();
  const queryClient = useQueryClient();
  const [isPublic, setIsPublic] = useState(user?.preferences?.isLeaderboardPublic ?? true);
  const [showTricks, setShowTricks] = useState(user?.preferences?.showQuickTricks ?? true);
  const [disabilityExtraTime, setDisabilityExtraTime] = useState(
    user?.preferences?.disabilityExtraTime ?? false,
  );
  const [emailReminders, setEmailReminders] = useState(user?.preferences?.emailReminders ?? true);

  // Target & Jadwal Belajar
  const [dailyTwkTarget, setDailyTwkTarget] = useState(user?.preferences?.dailyTwkTarget ?? 10);
  const [dailyTiuTarget, setDailyTiuTarget] = useState(user?.preferences?.dailyTiuTarget ?? 10);
  const [dailyTkpTarget, setDailyTkpTarget] = useState(user?.preferences?.dailyTkpTarget ?? 10);
  const [preferredStudyDays, setPreferredStudyDays] = useState<number[]>(
    user?.preferences?.preferredStudyDays ?? [1, 2, 3, 4, 5],
  );
  const [dailyStudyMinutes, setDailyStudyMinutes] = useState(user?.profile?.dailyStudyMinutes ?? 45);
  const [targetScore, setTargetScore] = useState(user?.profile?.targetScore ?? 380);
  const [targetExamDate, setTargetExamDate] = useState(
    user?.profile?.targetExamDate ? String(user.profile.targetExamDate).slice(0, 10) : '',
  );

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [savingStudy, setSavingStudy] = useState(false);
  const [savedStudyMsg, setSavedStudyMsg] = useState<string | null>(null);
  const [studyError, setStudyError] = useState<string | null>(null);
  const [togglingPrivacy, setTogglingPrivacy] = useState(false);
  const [privacyMessage, setPrivacyMessage] = useState<string | null>(null);
  const [privacyError, setPrivacyError] = useState<string | null>(null);

  // Account Binding, Password & Security state
  const [bindMessage, setBindMessage] = useState<string | null>(null);
  const [bindError, setBindError] = useState<string | null>(null);
  const [unlinking, setUnlinking] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [savingPassword, setSavingPassword] = useState(false);
  const [revokingSessions, setRevokingSessions] = useState(false);

  useEffect(() => {
    if (user?.preferences) {
      setIsPublic(user.preferences.isLeaderboardPublic);
      setShowTricks(user.preferences.showQuickTricks);
      setDisabilityExtraTime(user.preferences.disabilityExtraTime);
      setEmailReminders(user.preferences.emailReminders);
      setDailyTwkTarget(user.preferences.dailyTwkTarget);
      setDailyTiuTarget(user.preferences.dailyTiuTarget);
      setDailyTkpTarget(user.preferences.dailyTkpTarget);
      if (Array.isArray(user.preferences.preferredStudyDays)) {
        setPreferredStudyDays(user.preferences.preferredStudyDays);
      }
    }
    if (user?.profile) {
      setDailyStudyMinutes(user.profile.dailyStudyMinutes);
      setTargetScore(user.profile.targetScore);
      setTargetExamDate(
        user.profile.targetExamDate ? String(user.profile.targetExamDate).slice(0, 10) : '',
      );
    }
  }, [user]);

  const invalidateRelatedQueries = async () => {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ['gamification'] }),
      queryClient.invalidateQueries({ queryKey: ['live-event-leaderboard'] }),
      queryClient.invalidateQueries({ queryKey: ['dashboard-overview'] }),
    ]);
  };

  const handleToggleHideLeaderboard = async () => {
    const nextPublic = !isPublic;
    setIsPublic(nextPublic);
    setTogglingPrivacy(true);
    setPrivacyMessage(null);
    setPrivacyError(null);
    try {
      await apiFetch('/auth/preferences', {
        method: 'PUT',
        body: JSON.stringify({ isLeaderboardPublic: nextPublic }),
      });
      await Promise.all([fetchMe(), invalidateRelatedQueries()]);
      setPrivacyMessage(
        nextPublic
          ? 'Mode Publik aktif: nama dan peringkat Anda kini ditampilkan di Papan Peringkat.'
          : 'Mode Privat (Hide) aktif: nama Anda kini disembunyikan dari Papan Peringkat.',
      );
    } catch (err) {
      setIsPublic(!nextPublic);
      setPrivacyError(err instanceof Error ? err.message : 'Gagal memperbarui privasi peringkat.');
    } finally {
      setTogglingPrivacy(false);
    }
  };

  const handleToggleStudyDay = (dayIdx: number) => {
    setPreferredStudyDays((prev) => {
      if (prev.includes(dayIdx)) {
        return prev.length > 1 ? prev.filter((d) => d !== dayIdx) : prev;
      }
      return [...prev, dayIdx].sort((a, b) => a - b);
    });
  };

  const handleSaveStudyTargets = async () => {
    setSavingStudy(true);
    setSavedStudyMsg(null);
    setStudyError(null);
    try {
      const safeTwk = Math.min(50, Math.max(1, Math.round(dailyTwkTarget || 1)));
      const safeTiu = Math.min(50, Math.max(1, Math.round(dailyTiuTarget || 1)));
      const safeTkp = Math.min(60, Math.max(1, Math.round(dailyTkpTarget || 1)));
      const safeMin = Math.min(480, Math.max(10, Math.round(dailyStudyMinutes || 10)));
      const safeScore = Math.min(550, Math.max(150, Math.round(targetScore || 380)));

      await Promise.all([
        apiFetch('/auth/preferences', {
          method: 'PUT',
          body: JSON.stringify({
            dailyTwkTarget: safeTwk,
            dailyTiuTarget: safeTiu,
            dailyTkpTarget: safeTkp,
            preferredStudyDays,
          }),
        }),
        apiFetch('/auth/profile', {
          method: 'PUT',
          body: JSON.stringify({
            dailyStudyMinutes: safeMin,
            targetScore: safeScore,
            targetExamDate: targetExamDate || null,
          }),
        }),
      ]);
      await Promise.all([fetchMe(), invalidateRelatedQueries()]);
      setSavedStudyMsg('Target soal, jadwal hari belajar, dan tanggal ujian berhasil disimpan.');
    } catch (err) {
      setStudyError(err instanceof Error ? err.message : 'Gagal menyimpan target belajar.');
    } finally {
      setSavingStudy(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setPrivacyError(null);
    try {
      await apiFetch('/auth/preferences', {
        method: 'PUT',
        body: JSON.stringify({
          isLeaderboardPublic: isPublic,
          showQuickTricks: showTricks,
          disabilityExtraTime,
          emailReminders,
        }),
      });
      await Promise.all([fetchMe(), invalidateRelatedQueries()]);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      setPrivacyError(err instanceof Error ? err.message : 'Gagal menyimpan pengaturan.');
    } finally {
      setSaving(false);
    }
  };

  const handleLinkGoogle = async (credential: string) => {
    setBindError(null);
    setBindMessage(null);
    const res = await apiFetch<{ googleEmail: string | null }>('/auth/google/link', {
      method: 'POST',
      body: JSON.stringify({ credential }),
    });
    await fetchMe();
    setBindMessage(
      `Akun Google (${res.googleEmail || 'terverifikasi'}) berhasil ditautkan! Anda kini bisa masuk via Google maupun email.`,
    );
  };

  const handleUnlinkGoogle = async () => {
    setBindError(null);
    setBindMessage(null);
    setUnlinking(true);
    try {
      await apiFetch('/auth/google/link', { method: 'DELETE' });
      await fetchMe();
      setBindMessage('Tautan akun Google berhasil diputuskan.');
    } catch (err) {
      setBindError(err instanceof Error ? err.message : 'Gagal memutus tautan Google.');
    } finally {
      setUnlinking(false);
    }
  };

  const handleSetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setBindError(null);
    setBindMessage(null);
    if (hasPassword && !currentPassword) {
      setBindError('Masukkan kata sandi saat ini terlebih dahulu.');
      return;
    }
    if (newPassword.length < 8) {
      setBindError('Kata sandi baru minimal 8 karakter.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setBindError('Konfirmasi kata sandi tidak cocok.');
      return;
    }
    setSavingPassword(true);
    try {
      await apiFetch('/auth/set-password', {
        method: 'POST',
        body: JSON.stringify(
          hasPassword
            ? { currentPassword, password: newPassword }
            : { password: newPassword }
        ),
      });
      await fetchMe();
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setBindMessage(
        hasPassword
          ? 'Kata sandi akun berhasil diperbarui.'
          : 'Kata sandi lokal berhasil dibuat. Anda kini bisa masuk menggunakan email atau Google.'
      );
    } catch (err) {
      setBindError(err instanceof Error ? err.message : 'Gagal menyimpan kata sandi.');
    } finally {
      setSavingPassword(false);
    }
  };

  const handleLogoutAll = async () => {
    setBindError(null);
    setBindMessage(null);
    setRevokingSessions(true);
    try {
      const res = await apiFetch<{ message?: string }>('/auth/logout-all', { method: 'POST' });
      setBindMessage(res?.message || 'Semua sesi login di perangkat lain telah dicabut.');
    } catch (err) {
      setBindError(err instanceof Error ? err.message : 'Gagal mencabut sesi perangkat lain.');
    } finally {
      setRevokingSessions(false);
    }
  };

  const googleLinked = Boolean(user?.googleLinked);
  const hasPassword = user?.hasPassword ?? user?.authProvider !== 'GOOGLE';

  return (
    <AppLayout>
      <div className="mx-auto max-w-2xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Pengaturan Akun & Belajar</h1>
          <p className="mt-1 text-sm text-slate-600">
            Kelola penautan akun Google, metode masuk, privasi peringkat, dan preferensi ujian CAT.
          </p>
        </div>

        {/* Account Binding Card */}
        <Card>
          <CardHeader className="border-b border-slate-100">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <Link2 className="h-4 w-4 text-indigo-600" />
                Koneksi Akun & Metode Masuk (Binding Google)
              </CardTitle>
              <Badge variant={googleLinked ? 'success' : 'neutral'}>
                {googleLinked && hasPassword
                  ? 'Email + Google (Hybrid)'
                  : googleLinked
                    ? 'Google Terhubung'
                    : 'Akun Email Lokal'}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5 text-xs space-y-1">
              <p className="text-slate-500">Email Akun Nippia:</p>
              <p className="font-semibold text-slate-900">{user?.email}</p>
            </div>

            {bindMessage && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800">
                {bindMessage}
              </div>
            )}
            {bindError && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                {bindError}
              </div>
            )}

            {googleLinked ? (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold text-emerald-950 flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Akun Google Terhubung
                  </p>
                  <p className="text-xs text-emerald-900">
                    Tertaut ke: <strong>{user?.googleEmail || user?.email}</strong>
                  </p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  isLoading={unlinking}
                  disabled={!hasPassword}
                  onClick={handleUnlinkGoogle}
                  title={
                    !hasPassword
                      ? 'Buat kata sandi lokal terlebih dahulu sebelum memutus tautan Google'
                      : 'Putuskan tautan akun Google'
                  }
                >
                  <Unlink className="h-3.5 w-3.5" /> Putuskan Tautan
                </Button>
              </div>
            ) : (
              <div className="rounded-xl border border-indigo-200/80 bg-indigo-50/40 p-4 space-y-3">
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-slate-900">Tautkan dengan Akun Google</p>
                  <p className="text-xs leading-relaxed text-slate-600">
                    Hubungkan akun email manual ini dengan akun Google Anda (meskipun alamat Gmail berbeda)
                    agar dapat login langsung dengan tombol <strong>Sign In with Google</strong> tanpa kehilangan progres.
                  </p>
                </div>
                <div className="max-w-sm">
                  <GoogleSignInButton
                    mode="signin"
                    onCredential={handleLinkGoogle}
                    onError={(msg) => setBindError(msg)}
                  />
                </div>
              </div>
            )}

            <form
              onSubmit={handleSetPassword}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
            >
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-slate-900 flex items-center gap-1.5">
                  <KeyRound className="h-4 w-4 text-indigo-600" />{' '}
                  {hasPassword ? 'Ubah Kata Sandi' : 'Tambah Kata Sandi Lokal'}
                </p>
                <p className="text-xs text-slate-600">
                  {hasPassword
                    ? 'Perbarui kata sandi akun Anda secara berkala untuk menjaga keamanan akses.'
                    : 'Akun ini dibuat lewat Google. Atur kata sandi jika ingin bisa masuk juga lewat form email & sandi.'}
                </p>
              </div>
              {hasPassword && (
                <Input
                  type="password"
                  placeholder="Kata sandi saat ini"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
              )}
              <div className="grid gap-2.5 sm:grid-cols-2">
                <Input
                  type="password"
                  placeholder="Kata sandi baru (min. 8 karakter)"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
                <Input
                  type="password"
                  placeholder="Ulangi kata sandi baru"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
              <Button type="submit" size="sm" variant="secondary" isLoading={savingPassword}>
                {hasPassword ? 'Perbarui Kata Sandi' : 'Simpan Kata Sandi Lokal'}
              </Button>
            </form>

            <div className="flex flex-col gap-3 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-slate-900 flex items-center gap-1.5">
                  <LogOut className="h-4 w-4 text-rose-600" /> Keamanan Sesi Perangkat
                </p>
                <p className="text-xs text-slate-500">
                  Cabut semua refresh token di browser atau perangkat lain jika Anda merasa akun terbuka di tempat lain.
                </p>
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={handleLogoutAll}
                isLoading={revokingSessions}
              >
                Keluar dari Semua Perangkat Lain
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Privasi Papan Peringkat (Mode Hide / Privat) */}
        <Card>
          <CardHeader className="border-b border-slate-100">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <Shield className="h-4 w-4 text-indigo-600" />
                Privasi Papan Peringkat (Hide / Mode Privat)
              </CardTitle>
              <Badge variant={!isPublic ? 'warning' : 'success'}>
                {!isPublic ? (
                  <>
                    <EyeOff className="h-3 w-3" /> Privat (Nama Disembunyikan)
                  </>
                ) : (
                  <>
                    <Eye className="h-3 w-3" /> Publik (Nama Tampil)
                  </>
                )}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-6 space-y-3.5">
            <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-slate-900">
                  Sembunyikan Nama Saya di Papan Peringkat
                </p>
                <p className="text-xs leading-relaxed text-slate-500">
                  Saat aktif (Mode Privat), nama Anda tidak ditampilkan di Papan Peringkat XP & Simulasi CAT,
                  serta disamarkan menjadi <em>Peserta Privat</em> di Papan Peringkat Live Akbar.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={!isPublic}
                aria-label="Sembunyikan Nama Saya di Papan Peringkat"
                disabled={togglingPrivacy}
                onClick={handleToggleHideLeaderboard}
                className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer disabled:opacity-60 ${
                  !isPublic ? 'bg-indigo-600' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                    !isPublic ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {privacyMessage && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800">
                {privacyMessage}
              </div>
            )}
            {privacyError && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                {privacyError}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Target className="h-4 w-4 text-indigo-600" /> Target & Ritme Belajar SKD
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Sesuaikan target soal harian, hari belajar favorit, durasi sesi, dan target skor akhir SKD Anda.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: 'Ringan (5/5/5)', twk: 5, tiu: 5, tkp: 5, mins: 30 },
                  { label: 'Standar (10/10/10)', twk: 10, tiu: 10, tkp: 10, mins: 60 },
                  { label: 'Intensif (15/15/20)', twk: 15, tiu: 15, tkp: 20, mins: 90 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setDailyTwkTarget(preset.twk);
                      setDailyTiuTarget(preset.tiu);
                      setDailyTkpTarget(preset.tkp);
                      setDailyStudyMinutes(preset.mins);
                    }}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {studyError && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
                {studyError}
              </div>
            )}
            {savedStudyMsg && (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-700">
                {savedStudyMsg}
              </div>
            )}

            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Target Soal TWK / Hari
                </label>
                <Input
                  type="number"
                  min={1}
                  max={50}
                  value={dailyTwkTarget}
                  onChange={(e) => setDailyTwkTarget(Number(e.target.value) || 1)}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Target Soal TIU / Hari
                </label>
                <Input
                  type="number"
                  min={1}
                  max={50}
                  value={dailyTiuTarget}
                  onChange={(e) => setDailyTiuTarget(Number(e.target.value) || 1)}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Target Soal TKP / Hari
                </label>
                <Input
                  type="number"
                  min={1}
                  max={60}
                  value={dailyTkpTarget}
                  onChange={(e) => setDailyTkpTarget(Number(e.target.value) || 1)}
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Durasi Belajar / Hari (menit)
                </label>
                <Input
                  type="number"
                  min={10}
                  max={480}
                  value={dailyStudyMinutes}
                  onChange={(e) => setDailyStudyMinutes(Number(e.target.value) || 30)}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Target Skor Total SKD (150–550)
                </label>
                <Input
                  type="number"
                  min={150}
                  max={550}
                  value={targetScore}
                  onChange={(e) => setTargetScore(Number(e.target.value) || 400)}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Perkiraan Tanggal Ujian SKD
                </label>
                <Input
                  type="date"
                  value={targetExamDate}
                  onChange={(e) => setTargetExamDate(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5 text-indigo-600" /> Hari Belajar Aktif (untuk Perencana Jadwal)
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  { day: 1, label: 'Sen' },
                  { day: 2, label: 'Sel' },
                  { day: 3, label: 'Rab' },
                  { day: 4, label: 'Kam' },
                  { day: 5, label: 'Jum' },
                  { day: 6, label: 'Sab' },
                  { day: 0, label: 'Min' },
                ].map((item) => {
                  const active = preferredStudyDays.includes(item.day);
                  return (
                    <button
                      key={item.day}
                      type="button"
                      onClick={() => handleToggleStudyDay(item.day)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        active
                          ? 'border-indigo-600 bg-indigo-600 text-white'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-300'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <Button type="button" variant="indigo" onClick={handleSaveStudyTargets} isLoading={savingStudy}>
              Simpan Target Belajar
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 space-y-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">Preferensi Ujian, Pembahasan & Notifikasi</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Atur tampilan pembahasan, pengingat email, dan mode aksesibilitas simulasi CAT.
              </p>
            </div>

            <label className="flex items-start gap-3 rounded-xl border border-slate-200 p-4 cursor-pointer">
              <input
                type="checkbox"
                checked={emailReminders}
                onChange={(e) => setEmailReminders(e.target.checked)}
                className="mt-1 accent-indigo-600"
              />
              <div>
                <p className="text-sm font-semibold text-slate-900 flex items-center gap-1.5">
                  <Bell className="h-4 w-4 text-indigo-600" /> Pengingat & Pembaruan Belajar via Email
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Terima pengingat latihan harian, informasi jadwal Live Akbar, dan ringkasan progres belajar melalui email.
                </p>
              </div>
            </label>

            <label className="flex items-start gap-3 rounded-xl border border-slate-200 p-4 cursor-pointer">
              <input
                type="checkbox"
                checked={showTricks}
                onChange={(e) => setShowTricks(e.target.checked)}
                className="mt-1 accent-indigo-600"
              />
              <div>
                <p className="text-sm font-semibold text-slate-900">Tampilkan Trik Cepat pada Pembahasan</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Menampilkan bagian trik ringkas yang dapat dibuka-tutup di bawah pembahasan soal.
                </p>
              </div>
            </label>

            <label className="flex items-start gap-3 rounded-xl border border-slate-200 p-4 cursor-pointer">
              <input
                type="checkbox"
                checked={disabilityExtraTime}
                onChange={(e) => setDisabilityExtraTime(e.target.checked)}
                className="mt-1 accent-indigo-600"
              />
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Durasi Khusus Formasi Disabilitas Sensorik Netra (130 Menit)
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Menyesuaikan timer Simulasi CAT penuh dari 100 menit menjadi 130 menit (serta penyesuaian waktu CAT Mini) sesuai konfigurasi aktif untuk semua akun.
                </p>
              </div>
            </label>

            <Button variant="indigo" onClick={handleSave} isLoading={saving}>
              {saved ? 'Pengaturan Disimpan ✓' : 'Simpan Pengaturan'}
            </Button>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
